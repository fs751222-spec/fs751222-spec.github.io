/* ==========================================================================
   SemiCoach PWA — Application Logic & Gemini API Integration
   ========================================================================== */

const STATE_KEY = 'semicoach_app_state_v1';
const API_KEY_STORAGE = 'semicoach_gemini_api_key';

const BUILTIN_CARDS = [
  { id: 't1', cat: 'toeic', term: 'postpone ↔ push back / put off / reschedule', zh: '【多益 900 同義替換】延後會議或維修排程（Part 3 & Part 7 必考替換組）', ex: 'Due to a delayed shipment of spare parts, we had to push back the scheduled inspection until Friday.' },
  { id: 't2', cat: 'toeic', term: 'malfunction ↔ out of order / defective', zh: '【多益 900 同義替換】設備故障異常（聽力講 out of order，選項常換成 malfunctioning）', ex: 'Please submit a maintenance request immediately if any assembly equipment begins to malfunction.' },
  { id: 't3', cat: 'toeic', term: 'mandatory ↔ compulsory / required', zh: '【多益 900 同義替換】強制性的規範（如潔淨室安全訓練或防護衣規定）', ex: 'Attending the annual safety briefing is mandatory for all technicians entering the facility.' },
  { id: 't4', cat: 'toeic', term: 'tentative ↔ subject to change / provisional', zh: '【多益 900 同義替換】暫定的（排程尚未最終拍板，Part 7 信件常考陷阱）', ex: 'Attached is the tentative itinerary for the headquarters audit; final times remain subject to change.' },
  { id: 't5', cat: 'toeic', term: 'reimburse ↔ compensate / cover expenses', zh: '【多益 900 同義替換】核銷報帳（外商出差支援機台差旅費必備字）', ex: 'Keep all original receipts so the accounting department can reimburse your travel expenses.' },
  { id: 't6', cat: 'toeic', term: 'complimentary ↔ free of charge / at no cost', zh: '【多益 900 同義替換】免費附贈的（保固期免費檢測或研討會福利高頻詞）', ex: 'The vendor offered a complimentary diagnostic check as part of our extended warranty agreement.' },
  { id: 'b1', cat: 'semi', term: 'Unscheduled Downtime (UDT) vs. PM', zh: '非預期當機 vs. 預防性保養（外商設備最核心 KPI）', ex: 'Our primary goal this quarter is cutting unscheduled downtime after wet-clean PMs.' },
  { id: 'b2', cat: 'semi', term: 'MTBF / MTTR', zh: '平均故障間隔（可靠度）／平均修復時間（FSE 核心戰力指標）', ex: 'Using the pre-check SOP reduced our average MTTR by 30 minutes.' },
  { id: 'b3', cat: 'semi', term: 'Throughput (WPH - Wafers Per Hour)', zh: '每小時晶圓產出片數（客戶產線最敏感的效能數據）', ex: 'This recipe widens the process window while keeping throughput steady at 85 WPH.' },
  { id: 'b4', cat: 'semi', term: 'Chamber Seasoning / Conditioning', zh: '開腔保養後的暖腔／預鍍膜穩定流程，跳過極易造成微粒超標', ex: 'Skipping the 90-minute chamber seasoning carries a high risk of particle excursion.' },
  { id: 'b5', cat: 'semi', term: 'Process Window & Recipe Margin', zh: '製程容許視窗（參數偏移多少仍能維持良率）', ex: 'At advanced nodes, the EUV focus-exposure process window becomes very narrow.' },
  { id: 'b6', cat: 'semi', term: 'Wafer Scrap / Lot on Hold', zh: '晶圓報廢（產線天條）／整批貨暫扣等待工程判定', ex: 'The hardware interlock tripped in time, preventing wafer scrap and putting the lot on hold.' },
  { id: 'b7', cat: 'rca', term: 'Particle / Defect Excursion', zh: '微粒或缺陷數突發性飆高超標', ex: 'We observed a sudden particle excursion on Chamber B right after swapping the O-ring.' },
  { id: 'b8', cat: 'rca', term: 'Containment Action vs. Root Cause', zh: '緊急止血措施（先控制災情）vs. 根本原因', ex: 'As an immediate containment action, we took Chamber C offline while isolating the root cause.' },
  { id: 'b9', cat: 'rca', term: 'Rule Out (Eliminate a Hypothesis)', zh: '在排查中排除某個可能原因（Troubleshooting 回報必備片語）', ex: 'We swapped the RF match box and the alarm persisted, so we can rule out the match network.' },
  { id: 'b10', cat: 'rca', term: 'Intermittent Glitch / Hard to Reproduce', zh: '偶發性異常／難以穩定重現的故障', ex: 'It looks like an intermittent pressure sensor glitch triggered under high thermal load.' },
  { id: 'b11', cat: 'rca', term: 'Escalate to L2 / Global HQ Support', zh: '升級通報給二線支援或國外原廠研發團隊', ex: 'If the helium leak test passes, we will escalate the diagnostic logs to our Eindhoven L3 team.' },
  { id: 'b12', cat: 'concall', term: 'Sorry to jump in here, [Name]—', zh: '【插話】多人跨國會議中禮貌切入補充關鍵資訊', ex: 'Sorry to jump in here, Marc—before we move off the vacuum alarm, let me share one local log finding.' },
  { id: 'b13', cat: 'concall', term: 'Just to make sure we are aligned...', zh: '【確認重口音數據】用「對齊規格數字」取代尷尬的 Pardon?', ex: 'Just to make sure we are aligned on the threshold, did you say 12 millitorr or 20 millitorr?' },
  { id: 'b14', cat: 'concall', term: 'I understand the urgency; however...', zh: '【禮貌 Push Back】先同理客戶急迫感，再用風險與 SOP 守住底線', ex: 'I completely understand the urgency to recover the tool; however, skipping calibration risks wafer scrap.' },
  { id: 'b15', cat: 'concall', term: 'Let me verify the trace and circle back by...', zh: '【爭取查證時間】不瞎猜，給出明確查證動作與回報時間點', ex: 'I do not want to guess without raw data—let me pull the RF trace and circle back by 3 PM.' },
  { id: 'b16', cat: 'concall', term: 'Let me quickly recap our action items.', zh: '【收斂結論】掛電話前主動複誦雙方分工與 ETA，展現 Ownership', ex: 'Before we drop off, let me quickly recap our top two action items and target ETA.' }
];

const DEFAULT_ARTICLE = {
  topicBadge: '內建多益＋設備雙棲範例（免 Key 可直接刷題與朗讀）',
  title: 'Subject: Urgent Rescheduling of Line 3 Vacuum Pump Inspection',
  body: `Dear Facility Engineering Team,\n\nPlease be advised that the quarterly preventive maintenance for the Line 3 turbomolecular vacuum system, originally slated for Tuesday, March 10, has been postponed to Thursday, March 12 at 08:00 AM. Our supplier notified us this morning that the replacement sealing kit is still in transit due to customs clearance delays.\n\nIn the meantime, technicians monitoring Line 3 must log foreline pressure readings every two hours. Should the pressure exceed 15 millitorr, please place the affected production batch on hold immediately rather than attempting manual calibration.\n\nThank you for your cooperation,\nMarcus Vance, Senior Equipment Supervisor`,
  takeawayZh: '💡 850 → 900+ 奪金解析：這封信同時涵蓋「新制多益 Part 7 科技製造業通知信」與「外商設備保養語境」。注意三大高分同義替換：slated for = scheduled for（原定於）、postponed = pushed back（延後）、in transit = on the way（運送途中）。',
  quizzes: [
    {
      q: '1. Why was the maintenance schedule changed?',
      options: [
        '(A) A technician requested personal leave.',
        '(B) Essential replacement components have not arrived yet.',
        '(C) Line 3 already passed its annual inspection.',
        '(D) The foreline pressure sensor was permanently damaged.'
      ],
      answerIdx: 1,
      expZh: '同義替換考點：內文 "the replacement sealing kit is still in transit" 對應選項 (B) 替換零件尚未送達。'
    },
    {
      q: '2. Even though the new calibration tool is _______ efficient, technicians must still follow safety interlock steps.',
      options: [
        '(A) remark',
        '(B) remarkable',
        '(C) remarkably',
        '(D) remarked'
      ],
      answerIdx: 2,
      expZh: 'Part 5 秒殺題：空格修飾後方形容詞 efficient，不需看完整句即可在 5 秒內秒選副詞 (C) remarkably！'
    }
  ],
  terms: [
    { term: 'slated for (= scheduled for)', zh: '【多益高頻】原定於、排定於某時間', ex: 'The software upgrade is slated for next Monday morning.' },
    { term: 'in transit', zh: '【多益高頻】貨物／零件正在運輸途中', ex: 'Two spare RF generators are currently in transit from our Singapore warehouse.' },
    { term: 'place [something] on hold', zh: '【多益＆產線雙棲】將排程或生產批號暫停扣留', ex: 'We placed the lot on hold pending further defect inspection.' }
  ]
};

const PHASE_BANNERS = {
  '1': '📌 Stage 1 (M1–M4 語感復健)：喚醒你 2018 年 850 分的底子！白天練多益 Part 5 秒殺與商務信件掃讀，晚間跟讀複述防啞巴英文。',
  '2': '📌 Stage 2 (M5–M9 奪金衝刺)：鎖定明年重考拿下 900+ 金色證書（效期兩年完美覆蓋轉職期）！專攻同義字替換、英澳口音意圖題與三篇閱讀配速。',
  '3': '📌 Stage 3 (M10–M16 外商特化測驗)：金證到手後無縫切換！專攻 Versant / 領思「聽音即刻原句複誦」、HireVue 90秒限時錄影回答與半導體四大製程短文。',
  '4': '📌 Stage 4 (M17–M24 轉職實戰收割)：攻克荷蘭／印度工程口音、Tool Down 四步回報、跨國會議 Push Back 與 6 個非本科轉職 STAR 英文故事。'
};

const SLOTS_BY_PHASE = {
  toeic: [
    { id: 's1', mins: 8, badge: '空檔 1｜8m', title: '白天刷題：新制多益 Part 5 秒殺＋Part 7 雙篇精讀', desc: '去「AI 精讀」生成今日多益高分陷阱題組，找回不逐字翻譯的掃描速度。', jumpView: 'reader', jumpLabel: '刷多益題組' },
    { id: 's2', mins: 10, badge: '空檔 2｜10m', title: '午休聽力：英／澳／美多益口音 1.15x 意圖特訓', desc: '切換英國／澳洲口音朗讀信件，或點開下方新制多益 Part 3/4 聽力題組抓轉折詞。', jumpView: 'reader', jumpLabel: '練多國口音' },
    { id: 's3', mins: 3, badge: '空檔 3｜3m', title: '下午茶水間：刷「多益 900+ 同義替換」字卡', desc: '850 衝 900+ 的關鍵就是同義改寫！花 3 分鐘掃描高頻替換字與昨晚改寫紀錄。', jumpView: 'cards', jumpLabel: '看多益字卡' },
    { id: 's4', mins: 15, badge: '空檔 4｜15m', title: '睡前喚醒：多益情境跟讀＆口頭摘要（防啞巴英文）', desc: '進口說室做 12 分鐘聽音跟讀與商務異常摘要，為下一階段外商口說測驗提前熱身！', jumpView: 'voice', jumpLabel: '進口說室' }
  ],
  vendor: [
    { id: 's1', mins: 8, badge: '空檔 1｜8m', title: '白天無聲精讀：外商英檢克漏字＆半導體製程短文', desc: '用 900+ 的閱讀速度快速吸收微影、蝕刻、薄膜、高真空常識與領思商務題。', jumpView: 'reader', jumpLabel: '去 AI 精讀' },
    { id: 's2', mins: 10, badge: '空檔 2｜10m', title: '午休多國工程口音：荷蘭／印度／美商會議語感', desc: '切換印度／歐洲口音聽短文，或看 ASML / NPTEL 影片適應非母語工程口音。', jumpView: 'reader', jumpLabel: '開朗讀／片單' },
    { id: 's3', mins: 3, badge: '空檔 3｜3m', title: '下午茶水間：掃描設備製程／RCA／會議攻防字卡', desc: '花 3 分鐘複習昨晚 AI 從對練中幫你抓出的外商升級句型與設備術語。', jumpView: 'cards', jumpLabel: '看字卡複盤' },
    { id: 's4', mins: 15, badge: '空檔 4｜15m', title: '睡前實戰：Versant 聽音複誦／HireVue 90s／主管對練', desc: '開啟「純聽力盲測」練 Versant 原句複誦、HireVue 限時錄音或外商 STAR 面試！', jumpView: 'voice', jumpLabel: '進測驗口說室' }
  ]
};

const FALLBACK_SLOTS = [
  { id: 'fb1', mins: 5, badge: '加班保底｜5m', title: '⚡ 低電量不斷鏈：2 分鐘隨口講＋AI 自動改寫', desc: '再累也不中斷習慣！進 AI 口說室選「5 分鐘加班保底」，隨口講 2 分鐘今天學到或做的一件事即收工。', jumpView: 'voice', jumpLabel: '5m 口說保底' }
];

/* -------------------- State Management -------------------- */

function loadState() {
  const defaults = {
    theme: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    phase: '1',
    lowBattery: false,
    streak: 0,
    lastCheckIn: '',
    doneSlots: {},
    model: 'gemini-3.5-flash-lite',
    customModel: '',
    speechRate: '1.0',
    voiceURI: '',
    blindListen: false,
    masteredIds: {},
    customCards: [],
    upgradeNotes: [],
    currentArticle: DEFAULT_ARTICLE
  };
  try {
    const raw = localStorage.getItem(STATE_KEY);
    const merged = raw ? Object.assign(defaults, JSON.parse(raw)) : defaults;
    // Auto-migrate retired Gemini 2.x model IDs to Gemini 3.5 Flash-Lite
    if (!merged.model || /^gemini-2\./i.test(merged.model)) {
      merged.model = 'gemini-3.5-flash-lite';
    }
    return merged;
  } catch (_) {
    return defaults;
  }
}

let state = loadState();
let currentCardFilter = 'all';
let expandedCardIds = {};
let chatHistory = []; // { role: 'user'|'model', text: string, coachTip?: string, revealed?: boolean }

// Timer state
let timerTotal = 900;
let timerRemain = 900;
let timerId = null;

// Audio Recorder state
let mediaRecorder = null;
let audioChunks = [];
let isRecordingAudio = false;

function saveState() {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function getApiKey() {
  return (localStorage.getItem(API_KEY_STORAGE) || '').trim();
}

function getActiveModelId() {
  if (state.model === '__custom__') {
    return (state.customModel || '').trim() || 'gemini-3.5-flash-lite';
  }
  return state.model || 'gemini-3.5-flash-lite';
}

function showToast(msg) {
  const el = document.getElementById('toastMsg');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._tid);
  showToast._tid = setTimeout(() => el.classList.remove('show'), 2600);
}

/* -------------------- Theme & Navigation -------------------- */

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
}

function switchView(viewName) {
  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* -------------------- Gemini REST API Client (Gemini 3.5 / 3.8 / 4 Ready) -------------------- */

async function callGemini({ systemInstruction, contents, jsonSchema = null }) {
  const apiKey = getApiKey();
  if (!apiKey) {
    openSettingsModal();
    throw new Error('請先在設定視窗貼上你的免費 Gemini API Key');
  }

  const model = getActiveModelId();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  // Note: Sampling parameters (temperature/top_p/top_k) are omitted per Gemini 3.5/3.8/4 API specification
  const payload = { contents };

  if (systemInstruction) {
    payload.systemInstruction = { parts: [{ text: systemInstruction }] };
  }

  if (jsonSchema) {
    payload.generationConfig = {
      responseMimeType: 'application/json',
      responseSchema: jsonSchema
    };
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg = (data && data.error && data.error.message) ? data.error.message : `HTTP ${res.status}`;
    throw new Error(`Gemini API (${model}) 呼叫失敗：${errMsg}`);
  }

  const rawParts = data?.candidates?.[0]?.content?.parts || [];
  // Filter out internal thinking parts (part.thought === true) returned by Gemini 3.5 / 3.8 / 4 models
  const answerParts = rawParts.filter(p => !p.thought);
  const text = (answerParts.length > 0 ? answerParts : rawParts).map(p => p.text || '').join('').trim();
  if (!text) {
    throw new Error('Gemini 未回傳內容，請再試一次');
  }
  return jsonSchema ? JSON.parse(text) : text;
}

async function syncModelsFromApi() {
  const key = (document.getElementById('apiKeyInput').value || getApiKey()).trim();
  const resSpan = document.getElementById('keyTestResult');
  if (!key) {
    resSpan.style.color = 'var(--status-danger)';
    resSpan.textContent = '請先在上方輸入 API Key 再同步清單';
    return;
  }

  const btn = document.getElementById('refreshModelsBtn');
  btn.disabled = true;
  btn.textContent = '同步中...';

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error?.message || `HTTP ${res.status}`);
    }

    const models = (data.models || [])
      .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, ''))
      .filter(id => /^gemini-(3|4|5)/i.test(id) && !/(tts|image|embedding|veo)/i.test(id));

    if (models.length > 0) {
      const sel = document.getElementById('geminiModelSelect');
      const currentVal = getActiveModelId();
      sel.innerHTML = models.map(id => `<option value="${escapeHtml(id)}">${escapeHtml(id)}</option>`).join('') +
        '<option value="__custom__">手動輸入自訂模型代碼...</option>';
      if (models.includes(currentVal)) {
        sel.value = currentVal;
        state.model = currentVal;
      } else {
        sel.value = models[0];
        state.model = models[0];
      }
      syncCustomModelVisibility();
      saveState();
      resSpan.style.color = 'var(--status-ok)';
      resSpan.textContent = `✓ 已從官方同步 ${models.length} 個最新可用模型`;
    } else {
      showToast('未篩選出新模型，維持預設推薦清單');
    }
  } catch (err) {
    resSpan.style.color = 'var(--status-danger)';
    resSpan.textContent = '同步失敗：' + err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = '🔄 同步最新清單';
  }
}

/* -------------------- Speech Synthesis (Multi-Accent TTS) -------------------- */

let availableVoices = [];

function populateVoices() {
  if (!('speechSynthesis' in window)) return;
  const all = window.speechSynthesis.getVoices() || [];
  availableVoices = all.filter(v => /^en(-|_)/i.test(v.lang));
  const sel = document.getElementById('ttsVoiceSelect');
  if (!sel) return;

  if (availableVoices.length === 0) {
    sel.innerHTML = '<option value="">系統預設英文語音</option>';
    return;
  }

  sel.innerHTML = '<option value="">自動選擇預設英文口音</option>' + availableVoices.map(v => {
    let accentTag = v.lang;
    if (/IN/i.test(v.lang)) accentTag = '🇮🇳 印度工程口音 (' + v.lang + ')';
    else if (/GB/i.test(v.lang)) accentTag = '🇬🇧 英國／歐洲語感 (' + v.lang + ')';
    else if (/AU/i.test(v.lang)) accentTag = '🇦🇺 澳洲口音 (' + v.lang + ')';
    else if (/US/i.test(v.lang)) accentTag = '🇺🇸 美式口音 (' + v.lang + ')';
    return `<option value="${escapeHtml(v.voiceURI)}" ${state.voiceURI === v.voiceURI ? 'selected' : ''}>${escapeHtml(v.name)} — ${escapeHtml(accentTag)}</option>`;
  }).join('');
}

function speakEnglish(text) {
  if (!('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = parseFloat(state.speechRate || '1.0');
  if (state.voiceURI && availableVoices.length > 0) {
    const match = availableVoices.find(v => v.voiceURI === state.voiceURI);
    if (match) {
      utter.voice = match;
      utter.lang = match.lang;
    }
  }
  window.speechSynthesis.speak(utter);
}

/* -------------------- Settings Modal -------------------- */

function syncCustomModelVisibility() {
  const sel = document.getElementById('geminiModelSelect');
  const customInput = document.getElementById('customModelInput');
  if (!sel || !customInput) return;
  customInput.style.display = sel.value === '__custom__' ? 'block' : 'none';
}

function updateApiPill() {
  const pill = document.getElementById('openSettingsBtn');
  const txt = document.getElementById('apiStatusText');
  const hasKey = !!getApiKey();
  pill.classList.toggle('connected', hasKey);
  pill.classList.toggle('missing', !hasKey);
  txt.textContent = hasKey ? 'Gemini 已就緒' : '設定 API Key';
}

function openSettingsModal() {
  document.getElementById('apiKeyInput').value = getApiKey();
  const sel = document.getElementById('geminiModelSelect');
  const desired = state.model || 'gemini-3.5-flash-lite';
  if ([...sel.options].some(o => o.value === desired)) {
    sel.value = desired;
  } else {
    sel.value = '__custom__';
    state.customModel = desired;
  }
  document.getElementById('customModelInput').value = state.customModel || '';
  syncCustomModelVisibility();

  document.getElementById('speechRateSelect').value = state.speechRate || '1.0';
  document.getElementById('keyTestResult').textContent = '';
  populateVoices();
  document.getElementById('settingsModal').classList.add('open');
}

function closeSettingsModal() {
  document.getElementById('settingsModal').classList.remove('open');
}

async function saveAndTestApiKey() {
  const val = document.getElementById('apiKeyInput').value.trim();
  const resSpan = document.getElementById('keyTestResult');
  state.model = document.getElementById('geminiModelSelect').value;
  state.customModel = document.getElementById('customModelInput').value.trim();
  state.speechRate = document.getElementById('speechRateSelect').value;
  state.voiceURI = document.getElementById('ttsVoiceSelect').value;
  saveState();

  if (!val) {
    resSpan.style.color = 'var(--status-danger)';
    resSpan.textContent = '請先貼上 API Key';
    return;
  }

  localStorage.setItem(API_KEY_STORAGE, val);
  updateApiPill();
  resSpan.style.color = 'var(--text-secondary)';
  resSpan.textContent = `正在連線測試 ${getActiveModelId()}...`;

  try {
    await callGemini({
      contents: [{ role: 'user', parts: [{ text: 'Reply with OK only.' }] }]
    });
    resSpan.style.color = 'var(--status-ok)';
    resSpan.textContent = `✓ ${getActiveModelId()} 連線成功！`;
    showToast('Gemini API 連線成功！');
    setTimeout(() => closeSettingsModal(), 900);
  } catch (err) {
    resSpan.style.color = 'var(--status-danger)';
    resSpan.textContent = err.message;
  }
}

/* -------------------- View 1: Today Cockpit & Timer -------------------- */

function renderTodayView() {
  document.getElementById('streakCount').textContent = state.streak || 0;
  document.getElementById('phaseSelect').value = state.phase || '1';
  document.getElementById('phaseFocusBanner').textContent = PHASE_BANNERS[state.phase] || PHASE_BANNERS['1'];

  const todayStr = new Date().toISOString().slice(0, 10);
  const checkBtn = document.getElementById('checkInTodayBtn');
  checkBtn.textContent = state.lastCheckIn === todayStr ? '今日已完成 ✓' : '完成今日打卡';

  const lbBtn = document.getElementById('lowBatteryBtn');
  lbBtn.textContent = state.lowBattery ? '切回標準 35m 課表' : '⚡ 加班 5m 保底';

  const stageSlotGroup = (state.phase === '1' || state.phase === '2') ? SLOTS_BY_PHASE.toeic : SLOTS_BY_PHASE.vendor;
  const slots = state.lowBattery ? FALLBACK_SLOTS : stageSlotGroup;
  const listEl = document.getElementById('dailySlotsList');
  listEl.innerHTML = slots.map(s => {
    const done = !!state.doneSlots[s.id];
    return `
      <div class="slot-item ${done ? 'done' : ''}">
        <label class="slot-left">
          <input type="checkbox" class="slot-check" data-slot="${s.id}" ${done ? 'checked' : ''} />
          <div>
            <span class="badge ${s.id === 'fb1' ? 'badge-amber' : ''}">${escapeHtml(s.badge)}</span>
            <div class="slot-title">${escapeHtml(s.title)}</div>
            <p class="slot-desc">${escapeHtml(s.desc)}</p>
          </div>
        </label>
        <div class="slot-actions">
          <button type="button" class="btn btn-soft btn-sm slot-jump-btn" data-jump="${s.jumpView}" data-mins="${s.mins}" data-title="${escapeHtml(s.title)}">${escapeHtml(s.jumpLabel)}</button>
          <button type="button" class="btn btn-secondary btn-sm slot-timer-btn" data-mins="${s.mins}" data-title="${escapeHtml(s.title)}">計時 ${s.mins}m</button>
        </div>
      </div>
    `;
  }).join('');
}

function formatSec(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function updateTimerDisplay() {
  document.getElementById('timerDisplay').textContent = formatSec(timerRemain);
  const pct = timerTotal > 0 ? ((timerTotal - timerRemain) / timerTotal) * 100 : 0;
  document.getElementById('timerProgressFill').style.width = Math.min(100, Math.max(0, pct)) + '%';
}

function setTimer(mins, label) {
  stopTimer();
  timerTotal = mins * 60;
  timerRemain = timerTotal;
  document.getElementById('timerTaskName').textContent = '目前計時：' + label;
  updateTimerDisplay();
}

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.28);
  } catch (_) {}
}

function toggleTimer() {
  const btn = document.getElementById('timerStartPauseBtn');
  if (timerId) {
    stopTimer();
    return;
  }
  if (timerRemain <= 0) timerRemain = timerTotal;
  btn.textContent = '暫停';
  timerId = setInterval(() => {
    timerRemain--;
    if (timerRemain <= 0) {
      timerRemain = 0;
      stopTimer();
      playChime();
      showToast('⏱️ 計時完成！做得好！');
    }
    updateTimerDisplay();
  }, 1000);
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  document.getElementById('timerStartPauseBtn').textContent = '開始計時';
}

/* -------------------- View 2: Gemini AI Live Voice Roleplay -------------------- */

function buildRoleplaySystemPrompt() {
  const stage = document.getElementById('roleplayStageSelect').value;
  const topic = document.getElementById('roleplayTopicSelect').value;
  const persona = document.getElementById('roleplayPersonaSelect').value;

  const stageDirectives = {
    toeic_warmup: `Scenario: TOEIC 900+ Listening & Speaking Revival on "${topic}". The user scored 850 in 2018 and is waking up rusty English. Speak a realistic 2-3 sentence TOEIC workplace/manufacturing announcement or voicemail, then ask 1 question testing implied meaning or ask the user to summarize the schedule/action change in their own words.`,
    versant: `Scenario: Foreign-vendor online English test (Versant / Cambridge Linguaskill "Sentence Repeat & Short Question") on "${topic}". In each turn of "managerReply", say ONLY ONE natural 13-to-18-word business/engineering sentence for the user to repeat verbatim (do NOT add extra chatter so TTS reads cleanly!). On the next turn, check the user's transcript: put exact word accuracy & missed prepositions/endings in "coachTip" (in Traditional Chinese), and output the next new sentence in "managerReply".`,
    hirevue: `Scenario: Foreign semiconductor equipment vendor (ASML / Applied Materials / Lam Research) HireVue One-Way Timed Video Interview on "${topic}". Give 1 realistic HireVue prompt at a time (behavioral or technical troubleshooting). After the user responds, score their 90-second structure (STAR / PREP clarity, conciseness, impact) in "coachTip" (Traditional Chinese + 1 upgraded power sentence), then ask 1 sharp follow-up or the next HireVue question in "managerReply".`,
    p1: `Scenario: 60-second structured semiconductor technical explanation on "${topic}". Push the user to explain clearly using [Conclusion -> Engineering Mechanism -> Fab Impact] and ask 1 realistic what-if follow-up question.`,
    p2: `Scenario: Urgent Tool Down / Excursion escalation call on "${topic}". Push the user to report systematically: [Symptom & Lot Impact -> Containment & What Was Ruled Out -> Root Cause Hypothesis -> Next Action & ETA]. Challenge vague guesses.`,
    p3: `Scenario: High-pressure cross-border conference call on "${topic}". Push the user (e.g., demand skipping a conditioning/safety step or set a tight deadline) so they practice clarifying numbers, empathizing with urgency, and pushing back professionally with SOP/yield risk.`,
    p4: `Scenario: Job interview at a global semiconductor equipment vendor (ASML / Applied Materials / Lam / KLA) for an FSE/CSE/PE role, focusing on "${topic}". The candidate has a non-semiconductor STEM background and TOEIC 850+ foundation. Probe STAR details (individual actions, root-cause verification, safety mindset).`,
    fb: `Scenario: Friendly 5-minute overtime low-battery check-in. Ask the user to casually explain 1 concept they learned recently or 1 engineering task from today in 60 seconds, then encourage them warmly.`
  };

  return `You are acting as a ${persona} training an engineer preparing for TOEIC 900+ and semiconductor FSE/CSE/PE/AE roles.\n` +
    `${stageDirectives[stage] || stageDirectives.toeic_warmup}\n` +
    `IMPORTANT RULES:\n` +
    `- Keep your spoken "managerReply" natural, realistic, and concise (1 to 4 sentences max) so the user gets maximum practice.\n` +
    `- In "coachTip", provide 1 brief, practical coaching tip in Traditional Chinese with an upgraded English phrase when helpful (otherwise set coachTip to "").`;
}

const TURN_JSON_SCHEMA = {
  type: 'OBJECT',
  properties: {
    userTranscript: { type: 'STRING', description: 'Exact English transcript of user audio if audio was provided; empty string if text was provided.' },
    coachTip: { type: 'STRING', description: '1-line concise Traditional Chinese + English phrasing upgrade tip for the user, or empty string.' },
    managerReply: { type: 'STRING', description: 'Your concise 2-4 sentence spoken English response in character.' }
  },
  required: ['userTranscript', 'coachTip', 'managerReply']
};

function renderChatLog() {
  const box = document.getElementById('chatLog');
  if (chatHistory.length === 0) {
    box.innerHTML = `
      <div style="margin:auto; text-align:center; padding:24px 12px; color:var(--text-muted); font-size:0.84rem;">
        點擊上方 <strong>「▶ 讓外商主管先開口出題」</strong>，<br/>或直接按下方 <strong>「🎙️ 錄音直傳 Gemini」</strong> 開始對講！
      </div>
    `;
    return;
  }

  box.innerHTML = chatHistory.map((m, idx) => {
    if (m.role === 'user') {
      return `
        <div class="msg-bubble msg-user">
          <div class="msg-role"><span>你（Engineer）</span></div>
          <div>${escapeHtml(m.text)}</div>
        </div>
      `;
    } else {
      const hideText = state.blindListen && !m.revealed;
      return `
        <div class="msg-bubble msg-ai">
          <div class="msg-role">
            <span>外商主管（AI Coach）</span>
            <button type="button" class="btn btn-secondary btn-sm replay-tts-btn" data-idx="${idx}" style="padding:2px 7px; font-size:0.7rem;">🔊 重聽</button>
          </div>
          ${hideText
            ? `<div class="blind-mask reveal-msg-btn" data-idx="${idx}">👂 純聽力盲測中（點擊顯示英文字幕）</div>`
            : `<div>${escapeHtml(m.text)}</div>`
          }
          ${m.coachTip ? `<div class="coach-tip">💡 微調建議：${escapeHtml(m.coachTip)}</div>` : ''}
        </div>
      `;
    }
  }).join('');

  box.scrollTop = box.scrollHeight;
}

function buildHistoryContents() {
  return chatHistory.map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));
}

async function startRoleplayByManager() {
  const btn = document.getElementById('startRoleplayBtn');
  btn.disabled = true;
  btn.textContent = '主管連線中...';
  try {
    chatHistory = [];
    const res = await callGemini({
      systemInstruction: buildRoleplaySystemPrompt(),
      contents: [{ role: 'user', parts: [{ text: 'Start our voice call now with a realistic opening question or scenario prompt in character.' }] }],
      jsonSchema: TURN_JSON_SCHEMA
    });
    chatHistory.push({ role: 'model', text: res.managerReply, coachTip: '', revealed: false });
    renderChatLog();
    speakEnglish(res.managerReply);
  } catch (err) {
    showToast(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = '▶ 讓外商主管先開口出題';
  }
}

async function sendUserTextTurn(userText) {
  const clean = (userText || '').trim();
  if (!clean) return;

  chatHistory.push({ role: 'user', text: clean });
  renderChatLog();
  document.getElementById('chatTextInput').value = '';

  const sendBtn = document.getElementById('sendTextBtn');
  sendBtn.disabled = true;
  sendBtn.textContent = '思考中...';

  try {
    const res = await callGemini({
      systemInstruction: buildRoleplaySystemPrompt(),
      contents: buildHistoryContents(),
      jsonSchema: TURN_JSON_SCHEMA
    });
    chatHistory.push({ role: 'model', text: res.managerReply, coachTip: res.coachTip || '', revealed: false });
    renderChatLog();
    speakEnglish(res.managerReply);
  } catch (err) {
    showToast(err.message);
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = '送出';
  }
}

async function toggleAudioRecording() {
  const btn = document.getElementById('recordAudioBtn');

  if (!getApiKey()) {
    openSettingsModal();
    showToast('請先設定 Gemini API Key');
    return;
  }

  if (isRecordingAudio && mediaRecorder) {
    mediaRecorder.stop();
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast('此瀏覽器不支援錄音，請改用鍵盤麥克風聽寫');
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
    const supported = candidates.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
    mediaRecorder = supported ? new MediaRecorder(stream, { mimeType: supported }) : new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      isRecordingAudio = false;
      btn.classList.remove('recording');
      btn.textContent = '⏳ Gemini 聽取分析中...';
      btn.disabled = true;
      stream.getTracks().forEach(t => t.stop());

      try {
        const rawMime = (mediaRecorder.mimeType || 'audio/webm').split(';')[0];
        const blob = new Blob(audioChunks, { type: rawMime });
        const base64Audio = await blobToBase64(blob);

        const priorContents = buildHistoryContents();
        priorContents.push({
          role: 'user',
          parts: [
            { text: 'Listen to my spoken English response in this audio clip. First transcribe what I said into "userTranscript", give a brief "coachTip" if my phrasing/structure can be sharper, and reply in character in "managerReply".' },
            { inlineData: { mimeType: rawMime, data: base64Audio } }
          ]
        });

        const res = await callGemini({
          systemInstruction: buildRoleplaySystemPrompt(),
          contents: priorContents,
          jsonSchema: TURN_JSON_SCHEMA
        });

        const spokenText = (res.userTranscript || '').trim() || '(語音訊息已傳送)';
        chatHistory.push({ role: 'user', text: spokenText });
        chatHistory.push({ role: 'model', text: res.managerReply, coachTip: res.coachTip || '', revealed: false });
        renderChatLog();
        speakEnglish(res.managerReply);
      } catch (err) {
        showToast(err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = '🎙️ 點一下錄音直傳 Gemini';
      }
    };

    mediaRecorder.start();
    isRecordingAudio = true;
    btn.classList.add('recording');
    btn.textContent = '⏹ 講完點此送出（錄音中...）';
  } catch (err) {
    showToast('無法開啟麥克風權限：' + err.message);
  }
}

function startWebSpeechToText() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showToast('建議直接點左側「🎙️ 錄音直傳 Gemini」或用手機鍵盤麥克風！');
    return;
  }
  const btn = document.getElementById('speechToTextBtn');
  const rec = new SR();
  rec.lang = 'en-US';
  rec.interimResults = false;
  btn.textContent = '👂 請說英文...';
  rec.onresult = (e) => {
    const transcript = e.results?.[0]?.[0]?.transcript || '';
    if (transcript) {
      document.getElementById('chatTextInput').value = transcript;
    }
  };
  rec.onerror = () => showToast('語音辨識未偵測到聲音，可改用左側錄音直傳');
  rec.onend = () => { btn.textContent = '🗣️ 語音轉文字輸入'; };
  rec.start();
}

async function finishAndSummarizeSession() {
  const userTurns = chatHistory.filter(m => m.role === 'user');
  if (userTurns.length === 0) {
    showToast('請先至少進行 1 輪英文對話再整理重點喔！');
    return;
  }

  const btn = document.getElementById('finishAndSummarizeBtn');
  btn.disabled = true;
  btn.textContent = '✨ 正在萃取 3 重點存入字卡...';

  const summarySchema = {
    type: 'OBJECT',
    properties: {
      upgrades: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            original: { type: 'STRING' },
            upgraded: { type: 'STRING' },
            reasonZh: { type: 'STRING' }
          },
          required: ['original', 'upgraded', 'reasonZh']
        }
      },
      newCards: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            term: { type: 'STRING' },
            zh: { type: 'STRING' },
            ex: { type: 'STRING' }
          },
          required: ['term', 'zh', 'ex']
        }
      }
    },
    required: ['upgrades', 'newCards']
  };

  const transcriptText = chatHistory.map(m => `${m.role === 'user' ? 'Engineer' : 'Manager'}: ${m.text}`).join('\n');

  try {
    const res = await callGemini({
      contents: [{
        role: 'user',
        parts: [{
          text: `Review my semiconductor English voice practice transcript below:\n\n${transcriptText}\n\n` +
            `1. Pick up to 3 sentences from "Engineer" and upgrade them into crisp, natural foreign-vendor engineering English (explain why in Traditional Chinese in reasonZh).\n` +
            `2. Extract 3 high-value semiconductor equipment, troubleshooting, or con-call phrases from this session as flashcards (zh in Traditional Chinese, ex as a 1-line practical fab sentence).`
        }]
      }],
      jsonSchema: summarySchema
    });

    const today = new Date().toISOString().slice(0, 10);
    (res.upgrades || []).forEach(u => {
      state.upgradeNotes.unshift({
        date: today,
        original: u.original,
        upgraded: u.upgraded,
        reasonZh: u.reasonZh
      });
    });
    state.upgradeNotes = state.upgradeNotes.slice(0, 30);

    (res.newCards || []).forEach((c, idx) => {
      const exists = getAllCards().some(existing => existing.term.toLowerCase() === c.term.toLowerCase());
      if (!exists) {
        state.customCards.unshift({
          id: 'ai_' + Date.now() + '_' + idx,
          cat: 'ai',
          term: c.term,
          zh: c.zh,
          ex: c.ex
        });
      }
    });

    saveState();
    currentCardFilter = 'ai';
    renderCardsView();
    switchView('cards');
    showToast('🎉 已自動整理 3 句升級講法＋3 張新字卡！');
  } catch (err) {
    showToast(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = '✨ 結束並自動抓 3 重點存字卡';
  }
}

/* -------------------- View 3: Daytime TOEIC 900+ & Semiconductor Reader -------------------- */

let selectedQuizAnswers = {}; // { [qIdx]: chosenOptionIdx }

function renderReaderView() {
  const art = state.currentArticle || DEFAULT_ARTICLE;
  document.getElementById('articleTopicBadge').textContent = art.topicBadge || 'AI 客製題組／短文';
  document.getElementById('articleTitle').textContent = art.title;
  document.getElementById('articleBody').textContent = art.body;
  document.getElementById('articleTakeaway').textContent = art.takeawayZh;

  // Render Interactive Quizzes
  const quizSection = document.getElementById('articleQuizSection');
  const quizList = document.getElementById('articleQuizList');
  const quizzes = Array.isArray(art.quizzes) && art.quizzes.length > 0 ? art.quizzes : (DEFAULT_ARTICLE.quizzes || []);

  if (quizSection && quizList) {
    quizSection.style.display = quizzes.length > 0 ? 'block' : 'none';
    quizList.innerHTML = quizzes.map((qz, qIdx) => {
      const picked = selectedQuizAnswers[qIdx];
      const answered = typeof picked === 'number';
      return `
        <div class="quiz-card">
          <div class="quiz-q">${escapeHtml(qz.q)}</div>
          <div class="quiz-opts">
            ${(qz.options || []).map((opt, oIdx) => {
              let cls = 'quiz-opt';
              if (answered) {
                if (oIdx === qz.answerIdx) cls += ' correct';
                else if (oIdx === picked) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" data-qidx="${qIdx}" data-oidx="${oIdx}">${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${answered ? `<div class="quiz-exp">${picked === qz.answerIdx ? '✅ 答對了！' : '❌ 再看一眼解析：'} ${escapeHtml(qz.expZh || '')}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  const termsEl = document.getElementById('articleTermsList');
  termsEl.innerHTML = (art.terms || []).map((t, idx) => `
    <div class="term-row">
      <div>
        <strong style="font-size:0.86rem;">${escapeHtml(t.term)}</strong>
        <div class="slot-desc">${escapeHtml(t.zh)}</div>
        <div style="font-family:var(--font-mono); font-size:0.76rem; margin-top:4px; color:var(--text-secondary);">"${escapeHtml(t.ex)}"</div>
      </div>
      <button type="button" class="btn btn-soft btn-sm save-article-term-btn" data-idx="${idx}" style="flex-shrink:0;">＋存字卡</button>
    </div>
  `).join('');
}

async function generateDailyArticle() {
  const topic = document.getElementById('readerTopicSelect').value;
  const btn = document.getElementById('generateArticleBtn');
  btn.disabled = true;
  btn.textContent = '✨ Gemini 出題與撰寫中...';

  const articleSchema = {
    type: 'OBJECT',
    properties: {
      title: { type: 'STRING' },
      body: { type: 'STRING', description: 'Reading passage, email pair, or contextual notes (~160-200 words) separated by \\n\\n.' },
      takeawayZh: { type: 'STRING', description: 'Traditional Chinese key grammar/paraphrasing/engineering summary starting with 💡.' },
      quizzes: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            q: { type: 'STRING' },
            options: { type: 'ARRAY', items: { type: 'STRING' } },
            answerIdx: { type: 'INTEGER', description: '0-based index (0 to 3) of the correct option.' },
            expZh: { type: 'STRING', description: 'Concise Traditional Chinese explanation highlighting the TOEIC trap or paraphrasing clue.' }
          },
          required: ['q', 'options', 'answerIdx', 'expZh']
        }
      },
      terms: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            term: { type: 'STRING' },
            zh: { type: 'STRING' },
            ex: { type: 'STRING' }
          },
          required: ['term', 'zh', 'ex']
        }
      }
    },
    required: ['title', 'body', 'takeawayZh', 'quizzes', 'terms']
  };

  let promptInstruction = '';
  let badgeLabel = '✨ Gemini 即時生成短文';

  if (topic === 'TOEIC_P5') {
    badgeLabel = '🎯 多益 900+ Part 5 秒殺特訓';
    promptInstruction = `Create a high-scoring New TOEIC 900+ Gold Certificate drill set set in a tech manufacturing / equipment company context for an engineer who previously scored 850. In "body", write a short 100-word workplace memo providing context. In "quizzes", generate 3 authentic, challenging TOEIC Part 5 incomplete-sentence questions (testing part-of-speech speed solving, conjunctions vs prepositions like despite/although, or precise business collocations) with 4 options labeled (A)-(D), exact 0-3 answerIdx, and Traditional Chinese speed-solving explanations. Include 3 high-frequency TOEIC paraphrasing pairs in "terms".`;
  } else if (topic === 'TOEIC_P7') {
    badgeLabel = '🎯 多益 900+ Part 7 雙篇閱讀';
    promptInstruction = `Create an authentic New TOEIC Part 7 Double-Passage set (e.g., Email 1: Factory equipment maintenance/order issue + Email 2: Vendor response with schedule/invoice update, ~190 words total in "body"). In "quizzes", create 2 high-difficulty TOEIC 900+ questions requiring cross-referencing between both texts and synonym paraphrasing, with 4 options (A)-(D) and Traditional Chinese explanations. Include 3 paraphrasing pairs in "terms".`;
  } else if (topic === 'VENDOR_TEST') {
    badgeLabel = '🧪 外商適性英檢（領思 Linguaskill 風格）';
    promptInstruction = `Create a Cambridge Linguaskill / corporate English assessment reading & cloze passage (~170 words in "body") set in a global semiconductor vendor environment (project alignment, safety audit, or customer escalation). Include 2 nuanced multiple-choice questions testing tone, subtle collocations, and detail accuracy, plus 3 workplace expressions in "terms".`;
  } else {
    badgeLabel = '🔬 半導體外商技術精讀';
    promptInstruction = `Write a crisp, high-value 180-word semiconductor engineering mini-article on "${topic}" written like an ASML / Applied Materials / Lam Research technical brief for an engineer with TOEIC 850+ foundation new to fabs. Include 3 short paragraphs, a Traditional Chinese engineering takeaway, 2 reading comprehension / troubleshooting check questions (4 options A-D), and 3 essential domain terms.`;
  }

  try {
    const res = await callGemini({
      contents: [{ role: 'user', parts: [{ text: promptInstruction }] }],
      jsonSchema: articleSchema
    });

    selectedQuizAnswers = {};
    state.currentArticle = {
      topicBadge: badgeLabel,
      title: res.title,
      body: res.body,
      takeawayZh: res.takeawayZh,
      quizzes: (res.quizzes || []).slice(0, 3),
      terms: (res.terms || []).slice(0, 3)
    };
    saveState();
    renderReaderView();
    showToast('今日專屬題組與短文已生成！');
  } catch (err) {
    showToast(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = '✨ 用 Gemini 生成今日題組／短文';
  }
}

/* -------------------- View 4: Flashcards & Review Notebook -------------------- */

function getAllCards() {
  return [...(state.customCards || []), ...BUILTIN_CARDS];
}

function renderCardsView() {
  const allCards = getAllCards();
  const unmasteredTotal = allCards.filter(c => !state.masteredIds[c.id]).length;
  document.getElementById('unmasteredCounter').textContent = unmasteredTotal;

  document.querySelectorAll('.card-filter-btn').forEach(b => {
    const active = b.dataset.cat === currentCardFilter;
    b.className = `btn ${active ? 'btn-primary' : 'btn-secondary'} btn-sm card-filter-btn`;
  });

  const onlyUnmastered = document.getElementById('onlyUnmasteredCheck').checked;
  const filtered = allCards.filter(c => {
    if (currentCardFilter !== 'all' && c.cat !== currentCardFilter) return false;
    if (onlyUnmastered && state.masteredIds[c.id]) return false;
    return true;
  });

  const catNames = { toeic: '🎯 多益 900+', semi: '設備製程', rca: '異常排查', concall: '會議攻防', ai: '✨ AI 新增' };
  const grid = document.getElementById('flashcardsGrid');

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card" style="grid-column: 1 / -1; text-align:center; color:var(--text-muted); font-size:0.85rem;">目前此分類沒有待複習字卡！可切換其他分類或到 AI 口說室自動累積新卡。</div>`;
  } else {
    grid.innerHTML = filtered.map(c => {
      const exp = !!expandedCardIds[c.id];
      const mastered = !!state.masteredIds[c.id];
      return `
        <div class="flashcard" data-cardid="${c.id}">
          <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;">
            <div>
              <span class="badge ${c.cat === 'ai' ? 'badge-amber' : ''}">${catNames[c.cat] || '實戰詞彙'}</span>
              <div style="font-weight:700; font-size:0.92rem; margin-top:5px;">${escapeHtml(c.term)}</div>
            </div>
            <div style="display:flex; gap:5px; flex-shrink:0;">
              <button type="button" class="btn btn-secondary btn-sm speak-card-btn" data-speak="${escapeHtml(c.ex)}" title="朗讀例句">🔊</button>
              <button type="button" class="btn ${mastered ? 'btn-primary' : 'btn-secondary'} btn-sm master-card-btn" data-id="${c.id}">
                ${mastered ? '已熟 ✓' : '待練'}
              </button>
            </div>
          </div>
          ${exp ? `
            <div style="margin-top:9px; padding-top:8px; border-top:1px solid var(--border-subtle); font-size:0.82rem;">
              <div><strong>現場語境：</strong>${escapeHtml(c.zh)}</div>
              <div class="flashcard-example">"${escapeHtml(c.ex)}"</div>
            </div>
          ` : `<div style="margin-top:6px; font-size:0.76rem; color:var(--text-muted);">點擊展開語境與外商例句 ▾</div>`}
        </div>
      `;
    }).join('');
  }

  // Render Upgrade Notes
  const notesEl = document.getElementById('upgradeNotesList');
  if (!state.upgradeNotes || state.upgradeNotes.length === 0) {
    notesEl.innerHTML = `<div style="font-size:0.82rem; color:var(--text-muted); padding:8px 0;">尚無自動改寫紀錄。晚間在「AI 口說室」練完按一下「✨ 結束並自動抓 3 重點存字卡」，你的專屬改寫就會自動出現在這裡！</div>`;
  } else {
    notesEl.innerHTML = state.upgradeNotes.map(n => `
      <div class="upgrade-item">
        <div style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(n.date || '')}</div>
        <div style="color:var(--text-secondary);">❌ 原句：${escapeHtml(n.original)}</div>
        <div style="font-weight:700; color:var(--brand-primary);">✅ 外商升級：${escapeHtml(n.upgraded)}</div>
        <div style="font-size:0.77rem; color:var(--text-secondary);">💡 ${escapeHtml(n.reasonZh)}</div>
      </div>
    `).join('');
  }
}

/* -------------------- Utilities & Event Wiring -------------------- */

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = String(reader.result || '');
      const commaIdx = dataUrl.indexOf(',');
      resolve(commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function bindEvents() {
  // Navigation
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Theme Toggle
  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  // Settings Modal
  document.getElementById('openSettingsBtn').addEventListener('click', openSettingsModal);
  document.getElementById('closeSettingsBtn').addEventListener('click', closeSettingsModal);
  document.getElementById('settingsModal').addEventListener('click', (e) => {
    if (e.target.id === 'settingsModal') closeSettingsModal();
  });

  document.getElementById('toggleKeyVisibilityBtn').addEventListener('click', (e) => {
    const input = document.getElementById('apiKeyInput');
    const isPwd = input.type === 'password';
    input.type = isPwd ? 'text' : 'password';
    e.currentTarget.textContent = isPwd ? '隱藏' : '顯示';
  });

  document.getElementById('saveAndTestKeyBtn').addEventListener('click', saveAndTestApiKey);
  document.getElementById('clearKeyBtn').addEventListener('click', () => {
    localStorage.removeItem(API_KEY_STORAGE);
    document.getElementById('apiKeyInput').value = '';
    document.getElementById('keyTestResult').textContent = '已清除本機 API Key';
    updateApiPill();
  });

  document.getElementById('refreshModelsBtn').addEventListener('click', syncModelsFromApi);

  document.getElementById('geminiModelSelect').addEventListener('change', (e) => {
    state.model = e.target.value;
    syncCustomModelVisibility();
    saveState();
  });

  document.getElementById('customModelInput').addEventListener('input', (e) => {
    state.customModel = e.target.value.trim();
    saveState();
  });

  document.getElementById('speechRateSelect').addEventListener('change', (e) => {
    state.speechRate = e.target.value;
    saveState();
  });

  document.getElementById('ttsVoiceSelect').addEventListener('change', (e) => {
    state.voiceURI = e.target.value;
    saveState();
  });

  // Today View Events
  document.getElementById('checkInTodayBtn').addEventListener('click', () => {
    const todayStr = new Date().toISOString().slice(0, 10);
    if (state.lastCheckIn !== todayStr) {
      state.streak = (state.streak || 0) + 1;
      state.lastCheckIn = todayStr;
      state.doneSlots = {};
      saveState();
      showToast(`🔥 連續打卡第 ${state.streak} 天！距離外商更近一步！`);
    } else {
      showToast('今天已經完成打卡囉！');
    }
    renderTodayView();
  });

  document.getElementById('phaseSelect').addEventListener('change', (e) => {
    state.phase = e.target.value;
    const voiceMap = { '1': 'toeic_warmup', '2': 'toeic_warmup', '3': 'versant', '4': 'p4' };
    const readerMap = {
      '1': 'TOEIC_P5',
      '2': 'TOEIC_P7',
      '3': 'VENDOR_TEST',
      '4': 'Preventive Maintenance (PM), Chamber Seasoning & Particle Control'
    };
    document.getElementById('roleplayStageSelect').value = voiceMap[state.phase] || 'toeic_warmup';
    document.getElementById('readerTopicSelect').value = readerMap[state.phase] || 'TOEIC_P5';
    if (state.phase === '3') {
      state.blindListen = true;
      document.getElementById('blindListenToggle').checked = true;
    }
    saveState();
    renderTodayView();
  });

  document.getElementById('lowBatteryBtn').addEventListener('click', () => {
    state.lowBattery = !state.lowBattery;
    if (state.lowBattery) {
      document.getElementById('roleplayStageSelect').value = 'fb';
      setTimer(5, '加班低電量保底（5m）');
    } else {
      setTimer(15, '睡前 AI 語音對練（15m）');
    }
    saveState();
    renderTodayView();
  });

  document.getElementById('timerStartPauseBtn').addEventListener('click', toggleTimer);
  document.getElementById('timerResetBtn').addEventListener('click', () => {
    stopTimer();
    timerRemain = timerTotal;
    updateTimerDisplay();
  });

  document.querySelectorAll('.timer-preset').forEach(btn => {
    btn.addEventListener('click', () => setTimer(Number(btn.dataset.mins), btn.dataset.label));
  });

  document.getElementById('dailySlotsList').addEventListener('click', (e) => {
    const check = e.target.closest('.slot-check');
    if (check) {
      const id = check.dataset.slot;
      state.doneSlots[id] = check.checked;
      saveState();
      renderTodayView();
      return;
    }
    const timerBtn = e.target.closest('.slot-timer-btn');
    if (timerBtn) {
      setTimer(Number(timerBtn.dataset.mins), timerBtn.dataset.title);
      showToast(`已設定計時 ${timerBtn.dataset.mins} 分鐘`);
      return;
    }
    const jumpBtn = e.target.closest('.slot-jump-btn');
    if (jumpBtn) {
      setTimer(Number(jumpBtn.dataset.mins), jumpBtn.dataset.title);
      switchView(jumpBtn.dataset.jump);
    }
  });

  // Voice Roleplay Events
  document.getElementById('blindListenToggle').checked = !!state.blindListen;
  document.getElementById('blindListenToggle').addEventListener('change', (e) => {
    state.blindListen = e.target.checked;
    saveState();
    renderChatLog();
  });

  document.getElementById('startRoleplayBtn').addEventListener('click', startRoleplayByManager);
  document.getElementById('finishAndSummarizeBtn').addEventListener('click', finishAndSummarizeSession);
  document.getElementById('clearChatBtn').addEventListener('click', () => {
    chatHistory = [];
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    renderChatLog();
  });

  document.getElementById('recordAudioBtn').addEventListener('click', toggleAudioRecording);
  document.getElementById('speechToTextBtn').addEventListener('click', startWebSpeechToText);
  document.getElementById('sendTextBtn').addEventListener('click', () => {
    sendUserTextTurn(document.getElementById('chatTextInput').value);
  });
  document.getElementById('chatTextInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      sendUserTextTurn(e.target.value);
    }
  });

  document.getElementById('chatLog').addEventListener('click', (e) => {
    const replayBtn = e.target.closest('.replay-tts-btn');
    if (replayBtn) {
      const m = chatHistory[Number(replayBtn.dataset.idx)];
      if (m) speakEnglish(m.text);
      return;
    }
    const revealBtn = e.target.closest('.reveal-msg-btn');
    if (revealBtn) {
      const m = chatHistory[Number(revealBtn.dataset.idx)];
      if (m) {
        m.revealed = true;
        renderChatLog();
      }
    }
  });

  // Reader Events
  document.getElementById('generateArticleBtn').addEventListener('click', generateDailyArticle);
  document.getElementById('readArticleAloudBtn').addEventListener('click', () => {
    const art = state.currentArticle || DEFAULT_ARTICLE;
    speakEnglish(`${art.title}. ${art.body}`);
  });
  document.getElementById('stopSpeechBtn').addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  });

  document.getElementById('articleQuizList').addEventListener('click', (e) => {
    const optBtn = e.target.closest('.quiz-opt');
    if (!optBtn) return;
    const qIdx = Number(optBtn.dataset.qidx);
    const oIdx = Number(optBtn.dataset.oidx);
    selectedQuizAnswers[qIdx] = oIdx;
    renderReaderView();
  });

  document.getElementById('articleTermsList').addEventListener('click', (e) => {
    const saveBtn = e.target.closest('.save-article-term-btn');
    if (!saveBtn) return;
    const art = state.currentArticle || DEFAULT_ARTICLE;
    const termObj = (art.terms || [])[Number(saveBtn.dataset.idx)];
    if (!termObj) return;

    const exists = getAllCards().some(c => c.term.toLowerCase() === termObj.term.toLowerCase());
    if (exists) {
      showToast('這張術語已經在你的字卡庫裡囉！');
      return;
    }
    state.customCards.unshift({
      id: 'ai_' + Date.now(),
      cat: 'ai',
      term: termObj.term,
      zh: termObj.zh,
      ex: termObj.ex
    });
    saveState();
    renderCardsView();
    showToast(`已將「${termObj.term}」加入字卡庫！`);
  });

  // Flashcards Events
  document.querySelectorAll('.card-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCardFilter = btn.dataset.cat;
      renderCardsView();
    });
  });

  document.getElementById('onlyUnmasteredCheck').addEventListener('change', renderCardsView);

  document.getElementById('flashcardsGrid').addEventListener('click', (e) => {
    const speakBtn = e.target.closest('.speak-card-btn');
    if (speakBtn) {
      e.stopPropagation();
      speakEnglish(speakBtn.dataset.speak);
      return;
    }
    const masterBtn = e.target.closest('.master-card-btn');
    if (masterBtn) {
      e.stopPropagation();
      const id = masterBtn.dataset.id;
      state.masteredIds[id] = !state.masteredIds[id];
      saveState();
      renderCardsView();
      return;
    }
    const cardEl = e.target.closest('.flashcard');
    if (cardEl) {
      const id = cardEl.dataset.cardid;
      expandedCardIds[id] = !expandedCardIds[id];
      renderCardsView();
    }
  });
}

/* -------------------- Bootstrap & PWA Registration -------------------- */

function initApp() {
  applyTheme();
  updateApiPill();
  bindEvents();
  renderTodayView();
  renderChatLog();
  renderReaderView();
  renderCardsView();
  updateTimerDisplay();

  if ('speechSynthesis' in window) {
    populateVoices();
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', initApp);
