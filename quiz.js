/* ============================================================
   Quiz @eufelipe.de: funil estático (prévia local)
   Checkouts Kiwify (LP_URL_*). Abrir na mesma aba.
   ============================================================ */

const LP_URL_VAGAS = "https://pay.kiwify.com.br/fMEkQhA";
const LP_URL_VETOR = "https://pay.kiwify.com.br/XnMLLsG";

/* TODO: destino dos leads.
   Hoje não há backend/ferramenta grátis já ligada a este projeto.
   Nome e WhatsApp/e-mail ficam só no localStorage deste aparelho.
   Quando houver destino (planilha, WhatsApp Business, e-mail da Kiwify, etc.),
   ligar o envio aqui, sem ferramenta paga inventada. */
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
    /* storage cheio ou bloqueado, o quiz continua */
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

/* ------------------------ Ilustrações ------------------------ */

const STROKE = 'stroke="#E8C572" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const STROKE_SOFT = 'stroke="#C9A15B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"';

function svgWrap(viewBox, body) {
  return `<svg viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
}

const ILLU = {
  hook: svgWrap(
    "0 0 320 150",
    `
    <circle cx="88" cy="78" r="54" fill="#E8C572" fill-opacity="0.08"/>
    <circle cx="232" cy="78" r="54" fill="#E8C572" fill-opacity="0.08"/>
    <path d="M28 128h264" stroke="#E8C572" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="46" y="118" width="84" height="5" rx="1" fill="#E8C572" fill-opacity="0.2" stroke="#E8C572" stroke-width="1.5"/>
    <rect x="48" y="80" width="12" height="39" fill="#E8C572" fill-opacity="0.12" stroke="#E8C572" stroke-width="1.55"/>
    <rect x="116" y="80" width="12" height="39" fill="#E8C572" fill-opacity="0.12" stroke="#E8C572" stroke-width="1.55"/>
    <rect x="67" y="84" width="5" height="35" fill="#E8C572" fill-opacity="0.1" stroke="#E8C572" stroke-width="1.45"/>
    <rect x="79" y="84" width="5" height="35" fill="#E8C572" fill-opacity="0.1" stroke="#E8C572" stroke-width="1.45"/>
    <rect x="91" y="84" width="5" height="35" fill="#E8C572" fill-opacity="0.1" stroke="#E8C572" stroke-width="1.45"/>
    <rect x="103" y="84" width="5" height="35" fill="#E8C572" fill-opacity="0.1" stroke="#E8C572" stroke-width="1.45"/>
    <rect x="45" y="73" width="86" height="8" rx="1" fill="#E8C572" fill-opacity="0.18" stroke="#E8C572" stroke-width="1.55"/>
    <rect x="62" y="61" width="52" height="12" rx="1" fill="#E8C572" fill-opacity="0.12" stroke="#E8C572" stroke-width="1.55"/>
    <path d="M70 61v-11M80 61v-13M96 61v-13M106 61v-11" stroke="#E8C572" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M78 51h20" stroke="#E8C572" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M86 45l4-6 4 6" stroke="#E8C572" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="28" y="112" width="12" height="9" rx="1.2" ${STROKE_SOFT}/>
    <path d="M31 112v-2h6v2" ${STROKE_SOFT}/>
    <path d="M160 36v86" stroke="#E8C572" stroke-opacity="0.3" stroke-width="1.2" stroke-dasharray="2.5 4.5"/>
    <circle cx="160" cy="78" r="11" fill="#12110F" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M160 72l5 6-5 6-5-6z" fill="#E8C572"/>
    <path d="M188 86l8-16h60l8 16H188z" fill="#E8C572" fill-opacity="0.14" stroke="#E8C572" stroke-width="1.55" stroke-linejoin="round"/>
    <path d="M204 70v16M220 70v16M236 70v16M252 70v16" stroke="#E8C572" stroke-opacity="0.55" stroke-width="1.2"/>
    <rect x="194" y="86" width="64" height="36" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.55"/>
    <path d="M208 122v-22h14v22" stroke="#E8C572" stroke-width="1.5"/>
    <circle cx="219.5" cy="113" r="0.9" fill="#E8C572"/>
    <rect x="230" y="96" width="18" height="14" rx="1" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M239 96v14M230 103h18" stroke="#E8C572" stroke-opacity="0.7" stroke-width="1.1"/>
    <path d="M266 114h16l-1.5 14h-13L266 114z" stroke="#E8C572" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M270 114v-3a4 4 0 0 1 8 0v3" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M290 108a13 13 0 1 0-2 12" ${STROKE_SOFT}/>
    <path d="M290 101v8h-7" ${STROKE_SOFT}/>
    `
  ),

  fork: svgWrap(
    "0 0 200 110",
    `
    <circle cx="62" cy="58" r="36" fill="#E8C572" fill-opacity="0.08"/>
    <circle cx="138" cy="58" r="36" fill="#E8C572" fill-opacity="0.08"/>
    <path d="M22 92h156" stroke="#E8C572" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="34" y="84" width="56" height="4" rx="1" fill="#E8C572" fill-opacity="0.2" stroke="#E8C572" stroke-width="1.4"/>
    <rect x="36" y="56" width="8" height="29" fill="#E8C572" fill-opacity="0.12" stroke="#E8C572" stroke-width="1.4"/>
    <rect x="80" y="56" width="8" height="29" fill="#E8C572" fill-opacity="0.12" stroke="#E8C572" stroke-width="1.4"/>
    <rect x="48.5" y="59" width="4" height="25" stroke="#E8C572" stroke-width="1.3"/>
    <rect x="58" y="59" width="4" height="25" stroke="#E8C572" stroke-width="1.3"/>
    <rect x="67.5" y="59" width="4" height="25" stroke="#E8C572" stroke-width="1.3"/>
    <rect x="34" y="50" width="56" height="6.5" rx="1" fill="#E8C572" fill-opacity="0.16" stroke="#E8C572" stroke-width="1.4"/>
    <rect x="45" y="41" width="34" height="9" rx="1" stroke="#E8C572" stroke-width="1.4"/>
    <path d="M50 41v-8M57 41v-10M67 41v-10M74 41v-8M55 33h16" stroke="#E8C572" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M100 28v56" stroke="#E8C572" stroke-opacity="0.3" stroke-width="1.15" stroke-dasharray="2 4"/>
    <circle cx="100" cy="56" r="8" fill="#12110F" stroke="#E8C572" stroke-width="1.4"/>
    <path d="M100 51.5l3.6 4.5-3.6 4.5-3.6-4.5z" fill="#E8C572"/>
    <path d="M116 62l6-12h40l6 12H116z" fill="#E8C572" fill-opacity="0.14" stroke="#E8C572" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M128 50v12M138 50v12M148 50v12M158 50v12" stroke="#E8C572" stroke-opacity="0.55" stroke-width="1.1"/>
    <rect x="120" y="62" width="44" height="26" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.4"/>
    <path d="M130 88v-16h10v16" stroke="#E8C572" stroke-width="1.35"/>
    <rect x="146" y="70" width="12" height="10" rx="1" stroke="#E8C572" stroke-width="1.3"/>
    `
  ),

  tie: svgWrap(
    "0 0 200 110",
    `
    <circle cx="100" cy="56" r="40" fill="#E8C572" fill-opacity="0.08"/>
    <circle cx="100" cy="62" r="22" stroke="#E8C572" stroke-width="1.6"/>
    <path d="M100 40v44M78 62h44" stroke="#E8C572" stroke-width="1.35" stroke-opacity="0.7"/>
    <ellipse cx="100" cy="62" rx="10" ry="22" stroke="#E8C572" stroke-width="1.35" stroke-opacity="0.8"/>
    <path d="M100 18v16" stroke="#E8C572" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M100 18l-3.5 8h7L100 18z" fill="#E8C572"/>
    <path d="M100 96l-4-8h8l-4 8z" fill="#C9A15B"/>
    <circle cx="100" cy="62" r="3" fill="#E8C572"/>
    `
  ),

  "eu-situacao": svgWrap(
    "0 0 200 110",
    `
    <rect x="36" y="22" width="128" height="78" rx="8" fill="#E8C572" fill-opacity="0.07" stroke="#E8C572" stroke-width="1.55"/>
    <path d="M36 42h128M52 22v78M148 22v78" stroke="#E8C572" stroke-opacity="0.28" stroke-width="1.2"/>
    <path d="M44 30h8M44 36h6" stroke="#E8C572" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M78 78c2-10 8-18 14-22 4-3 8-3 10 1 3 5 8 6 12 2 5-5 12-6 18-1 4 3 8 2 11-4" stroke="#E8C572" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M90 70c6-8 16-14 28-12" stroke="#E8C572" stroke-opacity="0.6" stroke-width="1.3"/>
    <path d="M118 48s8-6 8-14a8 8 0 1 0-16 0c0 8 8 14 8 14z" fill="#E8C572" fill-opacity="0.2" stroke="#E8C572" stroke-width="1.55"/>
    <circle cx="118" cy="34" r="2.2" fill="#E8C572"/>
    `
  ),

  "eu-idioma": svgWrap(
    "0 0 200 110",
    `
    <circle cx="86" cy="54" r="38" fill="#E8C572" fill-opacity="0.07"/>
    <path d="M46 30h70a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H74l-16 12v-12H46a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10z" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.6"/>
    <path d="M62 46h38M62 58h26" stroke="#E8C572" stroke-width="1.55" stroke-linecap="round"/>
    <path d="M108 58h50a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-20l-12 9v-9h-18a8 8 0 0 1-8-8V66a8 8 0 0 1 8-8z" fill="#12110F" stroke="#C9A15B" stroke-width="1.55"/>
    <path d="M122 70h28M122 80h16" stroke="#C9A15B" stroke-width="1.45" stroke-linecap="round"/>
    `
  ),

  "eu-visto": svgWrap(
    "0 0 200 110",
    `
    <circle cx="100" cy="56" r="40" fill="#E8C572" fill-opacity="0.08"/>
    <rect x="62" y="20" width="76" height="80" rx="6" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.6"/>
    <path d="M62 36h76" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M74 28h24" stroke="#E8C572" stroke-width="1.4" stroke-linecap="round"/>
    <rect x="74" y="46" width="22" height="26" rx="2" stroke="#E8C572" stroke-width="1.45"/>
    <path d="M104 50h22M104 58h22M104 66h14" stroke="#E8C572" stroke-width="1.4" stroke-linecap="round"/>
    <circle cx="112" cy="84" r="10" stroke="#E8C572" stroke-width="1.5" fill="#E8C572" fill-opacity="0.12"/>
    <path d="M107.5 84l3 3 6.5-7" stroke="#E8C572" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    `
  ),

  "eu-duvida": svgWrap(
    "0 0 200 110",
    `
    <circle cx="100" cy="56" r="40" fill="#E8C572" fill-opacity="0.08"/>
    <rect x="40" y="24" width="44" height="56" rx="4" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M48 36h28M48 44h20M48 52h24" stroke="#E8C572" stroke-width="1.35" stroke-linecap="round"/>
    <path d="M92 26h56l-16 28v10l-12 8-12-8V54L92 26z" fill="#E8C572" fill-opacity="0.1" stroke="#E8C572" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M108 54v16M108 70l-12 8h24l-12-8z" stroke="#E8C572" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="78" y="84" width="28" height="8" rx="2" fill="#E8C572" fill-opacity="0.15" stroke="#E8C572" stroke-width="1.3"/>
    <path d="M154 78l8 8 8-8M162 86v-20" stroke="#C9A15B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    `
  ),

  "em-situacao": svgWrap(
    "0 0 200 110",
    `
    <circle cx="100" cy="58" r="40" fill="#E8C572" fill-opacity="0.08"/>
    <path d="M40 94h120" stroke="#E8C572" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M58 70l10-20h64l10 20H58z" fill="#E8C572" fill-opacity="0.14" stroke="#E8C572" stroke-width="1.55" stroke-linejoin="round"/>
    <path d="M76 50v20M92 50v20M108 50v20M124 50v20" stroke="#E8C572" stroke-opacity="0.55" stroke-width="1.15"/>
    <rect x="64" y="70" width="72" height="24" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.55"/>
    <path d="M86 94V78h16v16" stroke="#E8C572" stroke-width="1.5"/>
    <rect x="108" y="78" width="18" height="12" rx="1" stroke="#E8C572" stroke-width="1.4"/>
    <path d="M117 78v12M108 84h18" stroke="#E8C572" stroke-opacity="0.7" stroke-width="1.1"/>
    <path d="M48 78c0-10 6-14 6-22" stroke="#C9A15B" stroke-width="1.5"/>
    <path d="M54 64c-6-2-10 2-10 8" stroke="#C9A15B" stroke-width="1.5"/>
    `
  ),

  "em-trava": svgWrap(
    "0 0 200 110",
    `
    <circle cx="100" cy="56" r="40" fill="#E8C572" fill-opacity="0.08"/>
    <rect x="46" y="30" width="108" height="64" rx="8" fill="#E8C572" fill-opacity="0.07" stroke="#E8C572" stroke-width="1.55"/>
    <path d="M46 46h108" stroke="#E8C572" stroke-width="1.4"/>
    <path d="M62 38h10M80 38h10M98 38h10" stroke="#E8C572" stroke-width="1.3" stroke-linecap="round"/>
    <rect x="60" y="74" width="12" height="12" rx="1.5" fill="#E8C572" fill-opacity="0.18" stroke="#E8C572" stroke-width="1.3"/>
    <rect x="84" y="62" width="12" height="24" rx="1.5" fill="#E8C572" fill-opacity="0.18" stroke="#E8C572" stroke-width="1.3"/>
    <rect x="108" y="70" width="12" height="16" rx="1.5" fill="#E8C572" fill-opacity="0.18" stroke="#E8C572" stroke-width="1.3"/>
    <rect x="132" y="56" width="12" height="30" rx="1.5" fill="#E8C572" fill-opacity="0.18" stroke="#E8C572" stroke-width="1.3"/>
    <path d="M64 80l26-22 22 10 26-18" stroke="#C9A15B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    `
  ),

  "em-duvida": svgWrap(
    "0 0 200 110",
    `
    <circle cx="100" cy="56" r="40" fill="#E8C572" fill-opacity="0.08"/>
    <path d="M100 24v20" stroke="#E8C572" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="100" cy="48" r="5" fill="#E8C572"/>
    <path d="M100 53c-22 10-38 20-46 34" stroke="#E8C572" stroke-width="1.6"/>
    <path d="M100 53c22 10 38 20 46 34" stroke="#E8C572" stroke-width="1.6"/>
    <path d="M54 84h-12M146 84h12" stroke="#E8C572" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M48 78v12M154 78v12" stroke="#E8C572" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="36" y="90" width="20" height="4" rx="1" fill="#E8C572" fill-opacity="0.3" stroke="#E8C572" stroke-width="1.2"/>
    <rect x="144" y="90" width="20" height="4" rx="1" fill="#E8C572" fill-opacity="0.3" stroke="#E8C572" stroke-width="1.2"/>
    `
  ),

  "em-onde": svgWrap(
    "0 0 200 110",
    `
    <circle cx="100" cy="58" r="36" stroke="#E8C572" stroke-width="1.6" fill="#E8C572" fill-opacity="0.07"/>
    <ellipse cx="100" cy="58" rx="16" ry="36" stroke="#E8C572" stroke-width="1.3" stroke-opacity="0.75"/>
    <path d="M64 58h72M70 40h60M70 76h60" stroke="#E8C572" stroke-width="1.25" stroke-opacity="0.7"/>
    <path d="M72 44s10-8 10-16a8 8 0 1 0-16 0c0 8 8 16 8 16z" fill="#E8C572" fill-opacity="0.18" stroke="#E8C572" stroke-width="1.5"/>
    <circle cx="74" cy="28" r="2" fill="#E8C572"/>
    <path d="M132 62s10-8 10-16a8 8 0 1 0-16 0c0 8 8 16 8 16z" fill="#E8C572" fill-opacity="0.18" stroke="#E8C572" stroke-width="1.5"/>
    <circle cx="134" cy="46" r="2" fill="#E8C572"/>
    `
  ),

  resultEuropa: svgWrap(
    "0 0 280 130",
    `
    <circle cx="96" cy="68" r="54" fill="#E8C572" fill-opacity="0.07"/>
    <circle cx="186" cy="68" r="48" fill="#E8C572" fill-opacity="0.05"/>
    <g transform="translate(42 20) rotate(-6 50 54)">
      <rect x="0" y="0" width="100" height="108" rx="7" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.65"/>
      <rect x="12" y="14" width="22" height="26" rx="2" stroke="#E8C572" stroke-width="1.45"/>
      <path d="M44 18h42M44 28h32M44 38h28" stroke="#E8C572" stroke-width="1.45" stroke-linecap="round"/>
      <path d="M12 54h76M12 66h76M12 78h52" stroke="#E8C572" stroke-opacity="0.75" stroke-width="1.4" stroke-linecap="round"/>
    </g>
    <path d="M152 22h76L204 62H176L152 22z" fill="#E8C572" fill-opacity="0.1" stroke="#E8C572" stroke-width="1.65" stroke-linejoin="round"/>
    <path d="M164 38h52M172 50h36" stroke="#E8C572" stroke-opacity="0.7" stroke-width="1.3" stroke-linecap="round"/>
    <rect x="176" y="62" width="28" height="10" rx="1" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M183 72v8h14v-8" stroke="#E8C572" stroke-width="1.5"/>
    <rect x="180" y="80" width="20" height="16" rx="2" fill="#E8C572" fill-opacity="0.12" stroke="#E8C572" stroke-width="1.4"/>
    <path d="M184 85h12M184 90h8" stroke="#E8C572" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="232" cy="100" r="16" fill="#12110F" stroke="#E8C572" stroke-width="1.6"/>
    <path d="M225 100l5 5 10-11" stroke="#E8C572" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    `
  ),

  resultVetor: svgWrap(
    "0 0 280 130",
    `
    <circle cx="140" cy="68" r="54" fill="#E8C572" fill-opacity="0.08"/>
    <path d="M36 108h208" stroke="#E8C572" stroke-opacity="0.28" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M96 70l12-24h64l12 24H96z" fill="#E8C572" fill-opacity="0.14" stroke="#E8C572" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M116 46v24M132 46v24M148 46v24M164 46v24" stroke="#E8C572" stroke-opacity="0.55" stroke-width="1.15"/>
    <rect x="102" y="70" width="76" height="32" fill="#E8C572" fill-opacity="0.08" stroke="#E8C572" stroke-width="1.6"/>
    <path d="M124 102V80h18v22" stroke="#E8C572" stroke-width="1.5"/>
    <rect x="150" y="80" width="18" height="14" rx="1" stroke="#E8C572" stroke-width="1.4"/>
    <path d="M159 80v14M150 87h18" stroke="#E8C572" stroke-opacity="0.7" stroke-width="1.1"/>
    <path d="M58 86c-2-10 4-16 14-16 8 0 12 6 12 12" stroke="#C9A15B" stroke-width="1.55"/>
    <circle cx="72" cy="70" r="8" stroke="#E8C572" stroke-width="1.5" fill="#E8C572" fill-opacity="0.1"/>
    <path d="M62 102v-20c0-6 5-10 10-10s10 4 10 10v20" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M208 86c2-10-4-16-14-16-8 0-12 6-12 12" stroke="#C9A15B" stroke-width="1.55"/>
    <circle cx="208" cy="70" r="8" stroke="#E8C572" stroke-width="1.5" fill="#E8C572" fill-opacity="0.1"/>
    <path d="M198 102v-20c0-6 5-10 10-10s10 4 10 10v20" stroke="#E8C572" stroke-width="1.5"/>
    <path d="M48 48a22 22 0 0 0-8 28" ${STROKE_SOFT}/>
    <path d="M40 68l-7 1 3-7" ${STROKE_SOFT}/>
    <path d="M232 48a22 22 0 0 1 8 28" ${STROKE_SOFT}/>
    <path d="M240 68l7 1-3-7" ${STROKE_SOFT}/>
    `
  ),
};

const ICONS = {
  europa:
    '<path d="M12 21s7-5.4 7-11.2A7 7 0 1 0 5 9.8C5 15.6 12 21 12 21z"/><circle cx="12" cy="9.6" r="2.2"/>',
  empreender:
    '<path d="M4 11l2.2-5h11.6L20 11H4z"/><path d="M5 11v9h14v-9"/><path d="M10 20v-6h4v6"/><rect x="14.5" y="13" width="3.5" height="3.5" rx="0.4"/>',
  "nao-sei":
    '<circle cx="12" cy="12" r="8"/><path d="M12 8.2c1.5 0 2.6 1 2.6 2.3 0 1.5-1.5 2-2.2 2.5-.5.4-.7.7-.7 1.5"/><circle cx="12" cy="16.7" r="0.7" fill="#E8C572" stroke="none"/>',
  planejando:
    '<path d="M4 11l8-7 8 7"/><path d="M6 10.5V20h12v-9.5"/><path d="M10 20v-6h4v6"/>',
  procurando:
    '<circle cx="10.5" cy="10.5" r="5.5"/><path d="M14.8 14.8L20 20"/>',
  trocar:
    '<path d="M7 8h11"/><path d="M15 5l3 3-3 3"/><path d="M17 16H6"/><path d="M9 13l-3 3 3 3"/>',
  visto:
    '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 8h12"/><circle cx="12" cy="14.5" r="3"/>',
  zero:
    '<path d="M5 5h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5l-5 3.5V17H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/>',
  a1:
    '<path d="M4 5h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5l-5 3.5V17H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/><path d="M8 9v5M8 14h4.5"/>',
  a2:
    '<path d="M4 5h11a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5l-5 3.5V17H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"/><path d="M7.5 14l2.3-6 2.3 6M8.2 12h3.2"/>',
  ingles:
    '<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="4" ry="8"/><path d="M4 12h16M6.2 8h11.6M6.2 16h11.6"/>',
  nao:
    '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 12h6"/>',
  encaminhado:
    '<rect x="4" y="4" width="12" height="16" rx="2"/><path d="M7 8h6M7 12h4"/><path d="M14 16h6"/><path d="M17 13l3 3-3 3"/>',
  sim:
    '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 13l2.2 2.2L15.5 10"/>',
  vaga:
    '<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M4 13h16"/>',
  cv:
    '<rect x="6" y="3" width="12" height="18" rx="2"/><rect x="8" y="6" width="3.5" height="4" rx="0.4"/><path d="M13 7h3M13 9.5h2.5M8 13h8M8 16h6"/>',
  idioma:
    '<path d="M3 5h9.5A2.5 2.5 0 0 1 15 7.5V12a2.5 2.5 0 0 1-2.5 2.5H8L5 17v-2.5H3A2 2 0 0 1 1 12.5v-5A2.5 2.5 0 0 1 3 5z"/><path d="M11 11h8a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2h-3L13.5 21v-2.5H11a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2z"/>',
  dinheiro:
    '<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9.5 9.2c.8-1 4.4-1.2 4.4 1.3 0 3-5.8 1.6-5.8 4 0 2.4 3.3 2.6 4.8 1.4"/>',
  "nao-comecei":
    '<path d="M12 20V9"/><path d="M12 10c-4-1-6 2-6 5"/><path d="M12 12c4-2 6 1 6 4"/><circle cx="12" cy="7" r="2"/>',
  comeco:
    '<path d="M5 20V10l7-6 7 6v10"/><path d="M10 20v-6h4v6"/><path d="M12 11v-3"/>',
  instavel:
    '<path d="M4 18h16"/><path d="M5 18V14M9 18V8M13 18V12M17 18V6"/><path d="M5 14l4-6 4 4 4-6"/>',
  emprego:
    '<rect x="4" y="8" width="16" height="12" rx="2"/><circle cx="9" cy="14" r="2"/><path d="M13 12.5h5M13 15.5h3.5"/><path d="M8 8V6.5A1.5 1.5 0 0 1 9.5 5h5A1.5 1.5 0 0 1 16 6.5V8"/>',
  comecar:
    '<path d="M6 21V4"/><path d="M6 4h11l-2.5 3.5L17 11H6"/>',
  clientes:
    '<circle cx="8" cy="8" r="3"/><path d="M3 19v-2.2C3 14.5 5 13 8 13s5 1.5 5 3.8V19"/><circle cx="16.5" cy="8.5" r="2.5"/><path d="M14 19v-2c0-1.6 1.2-2.8 3.5-2.8 2.2 0 3.5 1.2 3.5 2.8V19"/>',
  voltar:
    '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4.5V9h-4.5"/>',
  sozinho:
    '<circle cx="12" cy="8" r="3.2"/><path d="M5 20v-2.4C5 14.7 7.6 13 12 13s7 1.7 7 4.6V20"/>',
  vale:
    '<path d="M12 4v4"/><path d="M6 9h12"/><path d="M6 9l-3 9h6L6 9zM18 9l-3 9h6l-3-9z"/><circle cx="12" cy="6.2" r="1.3" fill="#E8C572" stroke="none"/>',
  viver:
    '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/><path d="M8 14h2M12 14h2M8 17h2"/>',
  erro:
    '<path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 4v5h-5"/><path d="M9 12h6"/>',
  dois:
    '<path d="M12 4v8"/><path d="M12 12L5 20"/><path d="M12 12l7 8"/>',
  brasil:
    '<path d="M12 21s7-5.4 7-11.2A7 7 0 1 0 5 9.8C5 15.6 12 21 12 21z"/><circle cx="12" cy="9.6" r="2.2"/><path d="M9.8 9.6h4.4"/>',
  juntar:
    '<path d="M8 13s5-4 5-8a4.5 4.5 0 1 0-9 0c0 4 4 8 4 8z"/><circle cx="8" cy="5" r="1.4" fill="#E8C572" stroke="none"/>',
  default:
    '<circle cx="12" cy="12" r="7"/>',
};

// juntar: two pins - complete the icon properly below by overwrite
ICONS.juntar =
  '<path d="M7 14s5-4.2 5-8.2A4.5 4.5 0 1 0 3 5.8C3 9.8 7 14 7 14z"/><circle cx="7" cy="5.6" r="1.4"/><path d="M16 20s5-4.2 5-8.2A4.5 4.5 0 1 0 12 11.8C12 15.8 16 20 16 20z"/><circle cx="16" cy="11.6" r="1.4"/><path d="M10 9.5l3 3"/>';

function illustration(name, variant) {
  const svg = ILLU[name];
  if (!svg) return "";
  return `<div class="illu illu-${variant}" aria-hidden="true">${svg}</div>`;
}

function optionIcon(id) {
  const inner = ICONS[id] || ICONS.default;
  return `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#E8C572" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${inner}</svg></span>`;
}

/* ------------------------ Árvore ------------------------ */

const QUESTIONS = {
  fork: {
    id: "fork",
    illu: "fork",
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
    illu: "tie",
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
        { id: "dinheiro", label: "Se vale a pena: quanto sobra no fim do mês" },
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
      "Você ainda está do lado de cá, pesando se vale a pena mudar. Essa dúvida é justa, e não se resolve no feeling.",
    procurando:
      "Você já está na Europa e procurando vaga. É nessa hora que a pressa manda currículo pra tudo que aparece, e é aí que eu me perdi no começo.",
    trocar:
      "Você já trabalha aqui e quer trocar de vaga. O filtro continua o mesmo: idioma que você fala de verdade, o que você não fala, e o horário que você topa.",
    visto:
      "O visto está caminhando. Quando a busca de vaga começar de verdade, o que muda o jogo não é a quantidade de currículo.",
  };
  if (sitCopy[sit]) parts.push(sitCopy[sit]);

  const langCopy = {
    zero: "O idioma ainda está no começo. Isso não impede o planejamento, mas a vaga certa precisa aceitar o nível que você tem de verdade, não o que você gostaria de ter.",
    a1: "Alemão A1 não te tira do jogo. Eu recebi três propostas nesse nível, em vaga operacional de entrada, não em escritório exigente.",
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
      "Pelo que você respondeu, você ainda não pode trabalhar, ou isso ainda não está claro. O Prompt de Vagas é pra busca de vaga, principalmente pra quem já pode trabalhar ou está com o visto encaminhado. Se o visto ainda é o primeiro degrau, guarda isso pro momento da busca."
    );
  } else {
    let readyCopy =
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
      "Pelo que você respondeu, o caminho agora é o negócio, não a mudança de país."
    );
  }

  const sitCopy = {
    "nao-comecei":
      "Você quer empreender, mas ainda não começou. O risco aqui não é falta de motivação: é sair da ideia (ou do emprego) sem um chão.",
    comeco:
      "O negócio já saiu do papel, mas ainda está no começo. Essa fase pede clareza no que está acontecendo, não mais um atalho.",
    instavel:
      "O negócio já fatura, mas o mês ainda oscila. Isso cansa, e costuma ser menos “falta de esforço” e mais falta de ver o que se repete, ou não se repete, na operação.",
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
          ${optionIcon(opt.id)}
          <span class="label">${escapeHtml(opt.label)}</span>
        </button>`
        )
        .join("")}
    </div>`;
}

function renderHook() {
  $stage.innerHTML = `
    <section class="screen is-hero" data-screen="hook">
      ${illustration("hook", "hero")}
      <p class="kicker">Quiz de 2 minutos</p>
      <h1>O próximo passo é a Europa, ou&nbsp;o&nbsp;seu&nbsp;negócio?</h1>
      <p class="lede">Umas poucas perguntas. No final eu te mostro o caminho que faz mais sentido pra sua situação agora. Sem enrolação, sem papo de guru e sem promessa vazia.</p>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-action="start">Começar</button>
      </div>
    </section>`;
}

function renderQuestion(q, withBack, action) {
  $stage.innerHTML = `
    <section class="screen" data-screen="${q.id}">
      ${withBack ? backButton() : ""}
      ${illustration(q.illu || q.id, "spot")}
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
      <p class="lede">Nome e WhatsApp ou e-mail. É opcional: você pode pular e ver o resultado agora.</p>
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
      ${illustration("resultEuropa", "result")}
      <p class="kicker">Seu resultado</p>
      <h1>Busca de vaga na Europa, com filtro, não no escuro.</h1>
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
          <p>Não garante emprego. Esse foi o meu resultado. Cada cidade e cada contrato muda. Faz mais sentido pra quem já pode trabalhar na Alemanha ou está com o visto encaminhado, em vaga operacional ou de entrada que aceita A1.</p>
        </div>
      </article>
      ${lpCta("vagas", "Quero o Prompt de Vagas")}
    </section>`;
}

function renderResultVetor() {
  $stage.innerHTML = `
    <section class="screen" data-screen="result-vetor">
      ${backButton()}
      ${illustration("resultVetor", "result")}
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
