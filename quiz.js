/* ============================================================
   Quiz @eufelipe.de — funil estático (prévia local)
   Checkouts Kiwify (LP_URL_*). Abrir na mesma aba.
   ============================================================ */

const LP_URL_VAGAS = "https://pay.kiwify.com.br/fMEkQhA";
const LP_URL_VETOR = "https://pay.kiwify.com.br/XnMLLsG";

/* TODO: destino dos leads.
   Hoje não há backend/ferramenta grátis já ligada a este projeto.
   Nome e WhatsApp/e-mail ficam só no localStorage deste aparelho.
   Quando houver destino (planilha, WhatsApp Business, e-mail da Kiwify, etc.),
   ligar o envio aqui — sem ferramenta paga inventada. */
const LEAD_STORAGE_KEY = "eufelipe-quiz-lead";
const ANSWER_STORAGE_KEY = "eufelipe-quiz-answers";

const $stage = document.getElementById("stage");
const $progressWrap = document.getElementById("progress-wrap");
const $progressBar = document.getElementById("progress-bar");
const $progressLabel = document.getElementById("progress-label");

const state = {
  step: "hook",
  path: null, // "europa" | "empreender"
  answers: {},
  history: [],
};

function isPlaceholder(url) {
  return !url || url === "#" || url.startsWith("#");
}

function saveAnswers() {
  try {
    localStorage.setItem(
      ANSWER_STORAGE_KEY,
      JSON.stringify({
        path: state.path,
        answers: state.answers,
        savedAt: new Date().toISOString(),
      })
    );
  } catch (err) {
    /* storage cheio ou bloqueado — o quiz continua */
  }
}

function saveLead(lead) {
  try {
    localStorage.setItem(
      LEAD_STORAGE_KEY,
      JSON.stringify({ ...lead, savedAt: new Date().toISOString() })
    );
  } catch (err) {
    /* ignore */
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message) {
  const prev = document.querySelector(".toast");
  if (prev) prev.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/* ------------------------ Árvore ------------------------ */

const QUESTIONS = {
  fork: {
    id: "fork",
    kicker: "Primeiro filtro",
    title: "O que você está buscando agora?",
    options: [
      { id: "europa", label: "Morar ou trabalhar na Europa" },
      { id: "empreender", label: "Crescer um negócio / empreender" },
      { id: "nao-sei", label: "Ainda não sei direito" },
    ],
  },
  tie: {
    id: "tie",
    kicker: "Pra te encaminhar",
    title: "O que mais te puxa hoje?",
    options: [
      {
        id: "europa",
        label: "Entender a vida na Europa e como trabalhar lá",
      },
      {
        id: "empreender",
        label: "Fazer o negócio andar de verdade",
      },
    ],
  },
  europa: [
    {
      id: "eu-situacao",
      kicker: "Sua situação",
      title: "Onde você está nessa história?",
      options: [
        { id: "planejando", label: "No Brasil, ainda planejando" },
        { id: "procurando", label: "Já estou na Europa e procurando vaga" },
        { id: "trocar", label: "Já trabalho aqui e quero trocar de vaga" },
        { id: "visto", label: "Meu visto está em andamento" },
      ],
    },
    {
      id: "eu-idioma",
      kicker: "Idioma",
      title: "Como está o alemão (ou o idioma do país)?",
      options: [
        { id: "zero", label: "Ainda não comecei" },
        { id: "a1", label: "Básico / A1" },
        { id: "a2", label: "A2 ou mais" },
        { id: "ingles", label: "Me viro em inglês no trabalho" },
      ],
    },
    {
      id: "eu-visto",
      kicker: "Direito de trabalhar",
      title: "Você já pode trabalhar na Europa?",
      options: [
        { id: "nao", label: "Ainda não" },
        { id: "encaminhado", label: "O visto está encaminhado" },
        { id: "sim", label: "Sim, já posso trabalhar" },
        { id: "nao-sei", label: "Não sei exatamente" },
      ],
    },
    {
      id: "eu-duvida",
      kicker: "O que trava",
      title: "O que mais te trava hoje?",
      options: [
        { id: "vaga", label: "Achar vaga que combine comigo" },
        { id: "cv", label: "Currículo e como se candidatar" },
        { id: "idioma", label: "O idioma" },
        { id: "dinheiro", label: "Se vale a pena — quanto sobra no fim do mês" },
      ],
    },
  ],
  empreender: [
    {
      id: "em-situacao",
      kicker: "Sua situação",
      title: "Onde está o seu negócio hoje?",
      options: [
        { id: "nao-comecei", label: "Ainda não comecei, mas quero" },
        { id: "comeco", label: "Comecei, ainda está no começo" },
        { id: "instavel", label: "Já fatura, mas o mês é instável" },
        { id: "emprego", label: "Tenho emprego e penso em sair pra empreender" },
      ],
    },
    {
      id: "em-trava",
      kicker: "O que trava",
      title: "O que mais está travado agora?",
      options: [
        { id: "comecar", label: "Não sei por onde começar" },
        { id: "clientes", label: "Preciso de mais clientes" },
        { id: "voltar", label: "O mês oscila e falta previsibilidade" },
        { id: "sozinho", label: "Tempo, organização, fazer sozinho" },
      ],
    },
    {
      id: "em-duvida",
      kicker: "A dúvida",
      title: "Qual é a sua maior dúvida?",
      options: [
        { id: "vale", label: "Se vale investir tempo nisso" },
        { id: "viver", label: "Como viver disso com mais previsibilidade" },
        { id: "erro", label: "Como não repetir um erro que já me custou caro" },
        { id: "dois", label: "Se eu deveria focar nisso ou na Europa" },
      ],
    },
    {
      id: "em-onde",
      kicker: "Onde você está",
      title: "De onde você está tocando isso?",
      options: [
        { id: "brasil", label: "No Brasil" },
        { id: "europa", label: "Já moro na Europa" },
        { id: "juntar", label: "Pensando em juntar as duas coisas" },
      ],
    },
  ],
};

/* ------------------------ Navegação ------------------------ */

function pathQuestions() {
  return QUESTIONS[state.path] || [];
}

function currentQuestionIndex() {
  if (!state.step.startsWith("q:")) return -1;
  return Number(state.step.slice(2));
}

function go(step, record = true) {
  if (record && state.step && state.step !== step) {
    state.history.push(state.step);
  }
  state.step = step;
  saveAnswers();
  render();
}

function back() {
  const prev = state.history.pop();
  if (!prev) {
    state.step = "hook";
  } else {
    state.step = prev;
  }
  render();
}

function chooseFork(id) {
  state.answers.fork = id;
  if (id === "nao-sei") {
    go("tie");
    return;
  }
  state.path = id;
  go("q:0");
}

function chooseTie(id) {
  state.answers.tie = id;
  state.path = id;
  go("q:0");
}

function chooseQuestion(optionId) {
  const i = currentQuestionIndex();
  const q = pathQuestions()[i];
  if (!q) return;
  state.answers[q.id] = optionId;
  if (i < pathQuestions().length - 1) {
    go("q:" + (i + 1));
  } else {
    go("lead");
  }
}

function openLp(which) {
  const url = which === "vagas" ? LP_URL_VAGAS : LP_URL_VETOR;
  if (isPlaceholder(url)) {
    showToast("Prévia: o link da página de venda ainda não foi definido.");
    return;
  }
  window.location.href = url;
}

/* ------------------------ Copy dos resultados ------------------------ */

function europaDiagnosis() {
  const sit = state.answers["eu-situacao"];
  const lang = state.answers["eu-idioma"];
  const visa = state.answers["eu-visto"];
  const doubt = state.answers["eu-duvida"];
  const parts = [];

  const sitCopy = {
    planejando:
      "Você ainda está do lado de cá, pesando se vale a pena mudar. Essa dúvida é justa — e não se resolve no feeling.",
    procurando:
      "Você já está na Europa e procurando vaga. É nessa hora que a pressa manda currículo pra tudo que aparece — e é aí que eu me perdi no começo.",
    trocar:
      "Você já trabalha aqui e quer trocar de vaga. O filtro continua o mesmo: idioma que você fala de verdade, o que você não fala, e o horário que você topa.",
    visto:
      "O visto está caminhando. Quando a busca de vaga começar de verdade, o que muda o jogo não é a quantidade de currículo.",
  };
  if (sitCopy[sit]) parts.push(sitCopy[sit]);

  const langCopy = {
    zero: "O idioma ainda está no começo. Isso não impede o planejamento, mas a vaga certa precisa aceitar o nível que você tem de verdade — não o que você gostaria de ter.",
    a1: "Alemão A1 não te tira do jogo. Eu recebi três propostas nesse nível — em vaga operacional de entrada, não em escritório exigente.",
    a2: "Com A2 ou mais, o filtro continua: não adianta mandar pra vaga que pede um nível que você não tem, nem ignorar as que aceitam o seu.",
    ingles:
      "Tem vaga que roda em inglês. Mesmo assim, o filtro (idioma real, horário, o que você não fala) evita o currículo no escuro.",
  };
  if (langCopy[lang]) parts.push(langCopy[lang]);

  if (doubt === "dinheiro") {
    parts.push(
      "A pergunta de quanto sobra no fim do mês é a certa. Eu não vou romantizar a Europa."
    );
  }

  const ready = visa === "sim" || visa === "encaminhado";
  if (!ready) {
    parts.push(
      "Pelo que você respondeu, você ainda não pode trabalhar — ou isso ainda não está claro. O Prompt de Vagas é pra busca de vaga, principalmente pra quem já pode trabalhar ou está com o visto encaminhado. Se o visto ainda é o primeiro degrau, guarda isso pro momento da busca."
    );
  } else {
    readyCopy =
      "Você já está (ou está chegando) no pedaço da busca. Eu comecei mandando currículo no escuro. Parei, filtrei, e vieram três propostas. Uma virou o contrato na DHL.";
    if (lang !== "a1") readyCopy += " Alemão A1, no meu caso.";
    parts.push(readyCopy);
  }

  return parts;
}

function vetorDiagnosis() {
  const sit = state.answers["em-situacao"];
  const doubt = state.answers["em-duvida"];
  const parts = [];

  if (state.answers.fork === "nao-sei") {
    parts.push(
      "Você não estava certo no começo, e encaminhei pelo que mais te puxa hoje: o negócio."
    );
  } else {
    parts.push(
      "Pelo que você respondeu, o caminho agora é o negócio — não a mudança de país."
    );
  }

  const sitCopy = {
    "nao-comecei":
      "Você quer empreender, mas ainda não começou. O risco aqui não é falta de motivação — é sair da ideia (ou do emprego) sem um chão.",
    comeco:
      "O negócio já saiu do papel, mas ainda está no começo. Essa fase pede clareza no que está acontecendo, não mais um atalho.",
    instavel:
      "O negócio já fatura, mas o mês ainda oscila. Isso cansa — e costuma ser menos “falta de esforço” e mais falta de ver o que se repete, ou não se repete, na operação.",
    emprego:
      "Você está no emprego e pensando em sair pra empreender. Uma coisa que eu faria diferente: começar o negócio ainda trabalhando, não esperar sair pra só então investir nisso.",
  };
  if (sitCopy[sit]) parts.push(sitCopy[sit]);

  if (doubt === "dois") {
    parts.push(
      "Estar no meio dos dois caminhos é comum. Pelas suas respostas, o negócio é o que está na frente agora."
    );
  }

  return parts;
}

function paragraphs(list) {
  return list.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
}

/* ------------------------ Render ------------------------ */

function updateProgress() {
  const i = currentQuestionIndex();
  const total = pathQuestions().length;
  const show = state.step.startsWith("q:");
  $progressWrap.hidden = !show;
  if (!show) {
    $progressWrap.querySelector(".progress").setAttribute("aria-valuenow", "0");
    return;
  }
  const pct = Math.round(((i + 1) / total) * 100);
  $progressBar.style.width = pct + "%";
  $progressLabel.textContent = `Pergunta ${i + 1} de ${total}`;
  $progressWrap.querySelector(".progress").setAttribute("aria-valuenow", String(pct));
}

function backButton() {
  return `<button type="button" class="back" data-action="back">← Voltar</button>`;
}

function choices(options, action) {
  return `
    <div class="actions">
      ${options
        .map(
          (opt) => `
        <button type="button" class="choice" data-action="${action}" data-id="${escapeHtml(
            opt.id
          )}">
          <span class="mark" aria-hidden="true"></span>
          <span class="label">${escapeHtml(opt.label)}</span>
        </button>`
        )
        .join("")}
    </div>`;
}

function renderHook() {
  $stage.innerHTML = `
    <section class="screen is-hero" data-screen="hook">
      <p class="kicker">Quiz de 2 minutos</p>
      <h1>O próximo passo é a Europa — ou o seu&nbsp;negócio?</h1>
      <p class="lede">Umas poucas perguntas. No final eu te mostro o caminho que faz mais sentido pra sua situação agora. Sem enrolação, sem papo de guru e sem promessa vazia.</p>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-action="start">Começar</button>
      </div>
    </section>`;
}

function renderQuestion(q, withBack, action) {
  $stage.innerHTML = `
    <section class="screen is-hero" data-screen="${q.id}">
      ${withBack ? backButton() : ""}
      <p class="kicker">${escapeHtml(q.kicker)}</p>
      <h1 class="headline">${escapeHtml(q.title)}</h1>
      ${choices(q.options, action)}
    </section>`;
}

function renderLead() {
  $stage.innerHTML = `
    <section class="screen" data-screen="lead">
      ${backButton()}
      <p class="kicker">Opcional</p>
      <h1 class="headline">Quer que eu te chame quando o próximo passo estiver pronto?</h1>
      <p class="lede">Nome e WhatsApp ou e-mail. É opcional — você pode pular e ver o resultado agora.</p>
      <form class="form" id="lead-form" novalidate>
        <label>
          Nome
          <input type="text" name="name" autocomplete="name" placeholder="Seu nome" />
        </label>
        <label>
          WhatsApp ou e-mail
          <input type="text" name="contact" autocomplete="tel" inputmode="text" placeholder="+49 … ou voce@email.com" />
        </label>
        <button type="submit" class="btn btn-primary">Guardar e ver o resultado</button>
      </form>
      <button type="button" class="link-btn" data-action="skip-lead">Pular e ver o resultado</button>
      <p class="todo">TODO: ainda não há um destino pra essa lista. Por enquanto o contato fica só neste aparelho (localStorage). Nada é enviado pra lugar nenhum.</p>
    </section>`;

  document.getElementById("lead-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const data = new FormData(ev.target);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    if (name || contact) {
      saveLead({ name, contact, path: state.path, answers: state.answers });
    }
    go("result");
  });
}

function lpCta(which, label) {
  const placeholder = isPlaceholder(
    which === "vagas" ? LP_URL_VAGAS : LP_URL_VETOR
  );
  return `
    <div class="actions">
      <button type="button" class="btn btn-primary" data-action="lp" data-which="${which}">
        ${escapeHtml(label)}
      </button>
    </div>
    ${
      placeholder
        ? `<p class="notice">Prévia: o botão está pronto, mas o link da página de venda ainda é um espaço reservado.</p>`
        : ""
    }`;
}

function renderResultEuropa() {
  $stage.innerHTML = `
    <section class="screen" data-screen="result-europa">
      ${backButton()}
      <p class="kicker">Seu resultado</p>
      <h1>Busca de vaga na Europa, com filtro — não no escuro.</h1>
      <div class="diag">${paragraphs(europaDiagnosis())}</div>
      <article class="offer">
        <h2 class="offer-name">Prompt de Vagas</h2>
        <p class="offer-price">R$ 27 · garantia de 7 dias</p>
        <p class="offer-access">Acesso imediato ao guia + bônus</p>
        <div class="offer-body">
          <p>O método que eu usei pra parar de mandar currículo no escuro e receber três propostas na Europa com alemão A1.</p>
          <p>É um PDF + prompts que você copia (funciona em IA gratuita):</p>
          <ul>
            <li>Guia + Prompt 1</li>
            <li>Prompts para currículo, mensagem de candidatura, responder recrutadores e entrevista/Probearbeit</li>
            <li>Bônus: modelos de e-mail + como montar um bom currículo</li>
          </ul>
          <p>Não garante emprego. Esse foi o meu resultado — cada cidade e cada contrato muda. Faz mais sentido pra quem já pode trabalhar na Alemanha ou está com o visto encaminhado, em vaga operacional ou de entrada que aceita A1.</p>
        </div>
      </article>
      ${lpCta("vagas", "Quero o Prompt de Vagas")}
    </section>`;
}

function renderResultVetor() {
  $stage.innerHTML = `
    <section class="screen" data-screen="result-vetor">
      ${backButton()}
      <p class="kicker">Seu resultado</p>
      <h1>O próximo passo, pelo que você respondeu, é o negócio.</h1>
      <div class="diag">${paragraphs(vetorDiagnosis())}</div>
      <article class="offer">
        <h2 class="offer-name">Vetor de Retorno</h2>
        <p class="offer-price">R$ 47 · garantia de 7 dias</p>
        <div class="offer-body">
          <p>É pra quem tem ou vai abrir um pequeno negócio e só pensa em atrair cliente novo.</p>
          <p>O que você recebe é o método pra fazer quem já comprou voltar a comprar: organizar a lista de clientes, escolher quem chamar primeiro, mensagens prontas de reativação e a oferta de retorno. Sem tráfego pago e sem promessa de faturamento.</p>
        </div>
      </article>
      ${lpCta("vetor", "Quero o Vetor de Retorno")}
    </section>`;
}

function render() {
  updateProgress();
  const step = state.step;

  if (step === "hook") renderHook();
  else if (step === "fork") renderQuestion(QUESTIONS.fork, true, "fork");
  else if (step === "tie") renderQuestion(QUESTIONS.tie, true, "tie");
  else if (step.startsWith("q:")) {
    const q = pathQuestions()[currentQuestionIndex()];
    if (q) renderQuestion(q, true, "answer");
  } else if (step === "lead") renderLead();
  else if (step === "result" && state.path === "europa") renderResultEuropa();
  else if (step === "result" && state.path === "empreender") renderResultVetor();
  else renderHook();

  const heading = $stage.querySelector("h1");
  if (heading) heading.setAttribute("tabindex", "-1");
  if (heading && state.step !== "hook") heading.focus({ preventScroll: true });
}

$stage.addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.getAttribute("data-action");
  const id = btn.getAttribute("data-id");

  if (action === "start") go("fork");
  else if (action === "back") back();
  else if (action === "fork") chooseFork(id);
  else if (action === "tie") chooseTie(id);
  else if (action === "answer") chooseQuestion(id);
  else if (action === "skip-lead") go("result");
  else if (action === "lp") openLp(btn.getAttribute("data-which"));
});

render();
