/* ==========================================================================
   SemiCoach 2.0 — Commercial Mobile EdTech Experience (Vanilla JS)
   Speak × Santa TOEIC × Duolingo × Quizlet Guided Flow + Gemini API
   ========================================================================== */

const STATE_KEY = 'semicoach_app_state_v1';
const API_KEY_STORAGE = 'semicoach_gemini_api_key';

/* -------------------- Curated Built-in Flashcards (22 Cards) -------------------- */

const BUILTIN_CARDS = [
  { id: 't1', cat: 'toeic', term: 'postpone ↔ push back / reschedule', ipa: '/poʊstˈpoʊn/ v.', zh: '【多益 900 同義替換】延後會議或保養排程（Part 3 & 7 必考）', ex: 'Due to a delayed shipment of spare parts, we had to push back the scheduled inspection until Friday.' },
  { id: 't2', cat: 'toeic', term: 'malfunction ↔ out of order / defective', ipa: '/ˌmælˈfʌŋkʃən/ v./n.', zh: '【多益 900 同義替換】設備異常故障（聽力講 out of order，選項換 malfunctioning）', ex: 'Please submit a maintenance ticket immediately if any assembly tool begins to malfunction.' },
  { id: 't3', cat: 'toeic', term: 'mandatory ↔ compulsory / required', ipa: '/ˈmændəˌtɔːri/ adj.', zh: '【多益 900 同義替換】強制規定的（如潔淨室安全簡報或防護裝備）', ex: 'Attending the annual safety briefing is mandatory for all engineers entering the cleanroom.' },
  { id: 't4', cat: 'toeic', term: 'tentative ↔ subject to change', ipa: '/ˈtentətɪv/ adj.', zh: '【多益 900 同義替換】暫定的（排程尚未最終確認，Part 7 常考陷阱）', ex: 'Attached is the tentative agenda for the headquarters audit; final times remain subject to change.' },
  { id: 't5', cat: 'toeic', term: 'reimburse ↔ cover travel expenses', ipa: '/ˌriːɪmˈbɜːrs/ v.', zh: '【多益 900 同義替換】核銷報帳（外商出差支援機台必備詞）', ex: 'Keep all original receipts so accounting can reimburse your travel expenses.' },
  { id: 't6', cat: 'toeic', term: 'complimentary ↔ free of charge', ipa: '/ˌkɑːmplɪˈmentəri/ adj.', zh: '【多益 900 同義替換】免費提供的（保固期免費檢測或研討會福利）', ex: 'The vendor offered a complimentary diagnostic check under our warranty agreement.' },
  { id: 'b1', cat: 'semi', term: 'Unscheduled Downtime (UDT) vs. PM', ipa: '/ʌnˈskedʒuːld ˈdaʊntaɪm/', zh: '非預期當機 vs. 預防性保養（外商設備最核心 KPI）', ex: 'Our primary goal this quarter is cutting unscheduled downtime after wet-clean PMs.' },
  { id: 'b2', cat: 'semi', term: 'MTBF / MTTR', ipa: '/ˌem tiː biː ˈef/ · /ˈef/', zh: '平均故障間隔（可靠度）／平均修復時間（FSE 戰力指標）', ex: 'Using the pre-check SOP reduced our average MTTR by 30 minutes.' },
  { id: 'b3', cat: 'semi', term: 'Throughput (WPH)', ipa: '/ˈθruːpʊt/ n.', zh: '每小時晶圓產出片數（客戶產線最敏感效能指標）', ex: 'This recipe widens the process window while keeping throughput steady at 85 WPH.' },
  { id: 'b4', cat: 'semi', term: 'Chamber Seasoning / Conditioning', ipa: '/ˈtʃeɪmbər ˈsiːzənɪŋ/', zh: '開腔保養後的暖腔／預鍍膜穩定流程，跳過極易微粒超標', ex: 'Skipping the 90-minute chamber seasoning carries a high risk of particle excursion.' },
  { id: 'b5', cat: 'semi', term: 'Process Window & Recipe Margin', ipa: '/ˈprɑːses ˈwɪndoʊ/', zh: '製程容許視窗（參數偏移多少仍能維持良率）', ex: 'At advanced nodes, the EUV focus-exposure process window becomes very narrow.' },
  { id: 'b6', cat: 'semi', term: 'Wafer Scrap / Lot on Hold', ipa: '/ˈweɪfər skræp/', zh: '晶圓報廢（產線天條）／整批貨暫扣等待工程判定', ex: 'The hardware interlock tripped in time, preventing wafer scrap and putting the lot on hold.' },
  { id: 'b7', cat: 'rca', term: 'Particle / Defect Excursion', ipa: '/ɪkˈskɜːrʒən/ n.', zh: '微粒或缺陷數突發性飆高超標', ex: 'We observed a sudden particle excursion on Chamber B right after swapping the O-ring.' },
  { id: 'b8', cat: 'rca', term: 'Containment Action vs. Root Cause', ipa: '/kənˈteɪnmənt ˈækʃən/', zh: '緊急止血措施（先控制災情）vs. 根本原因', ex: 'As an immediate containment action, we took Chamber C offline while isolating the root cause.' },
  { id: 'b9', cat: 'rca', term: 'Rule Out (Eliminate a Hypothesis)', ipa: '/ruːl aʊt/ phr.v.', zh: '排查中排除某項可能原因（回報邏輯必備動詞片語）', ex: 'We swapped the RF match box and the alarm persisted, so we can rule out the match network.' },
  { id: 'b10', cat: 'rca', term: 'Intermittent Glitch', ipa: '/ˌɪntərˈmɪtənt ɡlɪtʃ/', zh: '偶發性異常／難以穩定重現的故障', ex: 'It looks like an intermittent pressure sensor glitch triggered under high thermal load.' },
  { id: 'b11', cat: 'rca', term: 'Escalate to L2 / Global HQ', ipa: '/ˈeskəleɪt/ v.', zh: '升級通報給二線支援或國外原廠研發團隊', ex: 'If the helium leak test passes, we will escalate the diagnostic logs to our Eindhoven L3 team.' },
  { id: 'b12', cat: 'concall', term: 'Sorry to jump in here—', ipa: '/dʒʌmp ɪn/ phr.', zh: '【會議插話】多人跨國會議中禮貌切入補充關鍵資訊', ex: 'Sorry to jump in here, Marc—before we move off the vacuum alarm, let me share one local log finding.' },
  { id: 'b13', cat: 'concall', term: 'Just to make sure we are aligned...', ipa: '/əˈlaɪnd/ adj.', zh: '【確認數字】聽不清重口音時，用對齊規格取代尷尬的 Pardon?', ex: 'Just to make sure we are aligned on the threshold, did you say 12 millitorr or 20 millitorr?' },
  { id: 'b14', cat: 'concall', term: 'I understand the urgency; however...', ipa: '/ˈɜːrdʒənsi/ n.', zh: '【禮貌 Push Back】先同理急迫感，再用良率風險與 SOP 守住底線', ex: 'I completely understand the urgency to recover the tool; however, skipping calibration risks wafer scrap.' },
  { id: 'b15', cat: 'concall', term: 'verify the trace and circle back', ipa: '/ˈsɜːrkəl bæk/ phr.', zh: '【爭取查證】不瞎猜，給出明確查證動作與回報時間點', ex: 'I do not want to guess without raw data—let me pull the RF trace and circle back by 3 PM.' },
  { id: 'b16', cat: 'concall', term: 'recap our action items', ipa: '/ˈriːkæp/ v.', zh: '【收斂結論】掛電話前主動複誦雙方分工與 ETA，展現 Ownership', ex: 'Before we drop off, let me quickly recap our top two action items and target ETA.' }
];

/* -------------------- Offline Fallback Passages (Zero-Wait Instant Play) -------------------- */

const OFFLINE_PASSAGES = {
  TOEIC_P5: {
    topicBadge: '🎯 多益 900+ Part 5 秒殺特訓',
    title: 'Manufacturing Memo: Cleanroom Gowning & Equipment Calibration',
    body: `To: All Fab Operations & Vendor Support Staff\nFrom: Site Safety & Quality Assurance\n\nEffective April 1, updated gowning protocols will apply to Bay 4. All visiting field engineers must complete the online safety module prior to badge activation. Furthermore, quarterly calibration logs for optical inspection tools must be submitted electronically before 5:00 PM every Friday.`,
    takeawayZh: '💡 850 → 900+ 秒殺心法：Part 5 遇到選項是同一個單字的四種詞性變化時，絕對不要從頭翻譯整句！直接看空格前後 2 個字判斷結構（例如形容詞前必選副詞、介系詞與連接詞區別：despite + 名詞 vs. although + 子句）。',
    quizzes: [
      {
        q: '1. _______ the replacement optical sensor arrived behind schedule, the field team completed the installation on time.',
        options: ['(A) Despite', '(B) Although', '(C) Regardless', '(D) Owing to'],
        answerIdx: 1,
        expZh: '秒殺判斷：空格後有完整主詞動詞 (the replacement optical sensor arrived)，需選從屬連接詞 (B) Although；Despite 與 Owing to 後方只能接名詞片語。'
      },
      {
        q: '2. Even though the new diagnostic software is _______ accurate, engineers must verify anomalous readings manually.',
        options: ['(A) impress', '(B) impression', '(C) impressive', '(D) impressively'],
        answerIdx: 3,
        expZh: '5 秒詞性題：空格修飾後方形容詞 accurate，直接秒選副詞 (D) impressively！'
      }
    ],
    terms: [
      { term: 'prior to', ipa: '/ˈpraɪər tuː/ prep.', zh: '【多益必考】在……之前（= before）', ex: 'All safety interlocks must be verified prior to chamber startup.' },
      { term: 'behind schedule', ipa: '/bɪˈhaɪnd ˈskedʒuːl/', zh: '【多益高頻】進度落後於預定時程', ex: 'The facility expansion is running two weeks behind schedule.' },
      { term: 'anomalous', ipa: '/əˈnɑːmələs/ adj.', zh: '【多益＆工程雙棲】異常的、偏離常規的', ex: 'Engineers must manually verify any anomalous sensor readings.' }
    ]
  },
  SEMI_BRIEF: {
    topicBadge: '🔬 半導體外商技術精讀',
    title: 'Why Post-PM Chamber Seasoning Protects Wafer Yield',
    body: `When a Field Service Engineer opens a plasma etch or CVD chamber for preventive maintenance (PM), exposing internal surfaces to ambient air alters chamber wall chemistry. Moisture adsorbs onto quartz and anodized aluminum parts.\n\nIf production wafers enter immediately after pump-down, plasma radicals react unpredictably with bare walls, causing etch rate drift and severe particle excursions. Engineers therefore run "chamber seasoning" using dummy wafers to deposit a uniform conditioning layer before releasing the tool back to production.`,
    takeawayZh: '💡 非本科設備核心觀念：開腔保養（PM）接觸大氣後，腔壁吸附水氣會改變電漿化學環境。復機前必須跑控片（Dummy Wafers）進行「暖腔（Seasoning）」，否則第一批產品晶圓極易發生蝕刻率飄移與微粒超標。',
    quizzes: [
      {
        q: '1. What happens if production wafers are processed without chamber seasoning after a wet-clean PM?',
        options: [
          '(A) Vacuum pump-down becomes impossible.',
          '(B) Etch rate drift and particle excursions are likely to occur.',
          '(C) Wafer throughput permanently doubles.',
          '(D) The optical scanner loses alignment.'
        ],
        answerIdx: 1,
        expZh: '對應第二段：未經暖腔直接投產會導致 etch rate drift（蝕刻率飄移）與 particle excursions（微粒超標）。'
      },
      {
        q: '2. What are "dummy wafers" used for in this procedure?',
        options: [
          '(A) Shipping finished chips to customers',
          '(B) Stabilizing interior chamber walls prior to production',
          '(C) Replacing broken robotic arms',
          '(D) Measuring cleanroom humidity'
        ],
        answerIdx: 1,
        expZh: 'Dummy wafers（控片／擋片）用於預跑電漿鍍膜以穩定腔壁條件，保護真正昂貴的產品晶圓。'
      }
    ],
    terms: [
      { term: 'pump-down', ipa: '/ˈpʌmp daʊn/ n.', zh: '關腔後抽真空至基準壓力的過程', ex: 'Pump-down took longer than expected, indicating a minor O-ring leak.' },
      { term: 'dummy wafer', ipa: '/ˈdʌmi ˈweɪfər/ n.', zh: '用於暖腔與測試的非產品控片', ex: 'We ran 20 dummy wafers to condition the chamber after PM.' },
      { term: 'adsorb', ipa: '/ædˈsɔːrb/ v.', zh: '（水氣或分子於腔壁表面）吸附', ex: 'Moisture adsorbs onto quartz parts when the chamber is opened.' }
    ]
  }
};

/* -------------------- 4-Stage Roadmap & Daily Rotating Subtopics -------------------- */

const STAGES_META = {
  '1': {
    shortLabel: 'Stage 1 · 多益復健',
    title: 'Stage 1（M1–M4）｜喚醒 850 分語感 × 多益核心熱身',
    desc: '找回 8 年沒碰的閱讀掃描速度與英澳連音聽感，睡前用商務跟讀防止啞巴英文。'
  },
  '2': {
    shortLabel: 'Stage 2 · 多益奪金',
    title: 'Stage 2（M5–M9）｜新制多益 900+ 金色證書衝刺',
    desc: '鎖定明年重考拿下效期兩年的 900+ 金證！專攻同義字替換、三人對話意圖題與雙篇配速。'
  },
  '3': {
    shortLabel: 'Stage 3 · 外商測驗',
    title: 'Stage 3（M10–M16）｜外商特化測驗（Versant / HireVue）× 製程',
    desc: '金證到手後無縫切換：專攻聽音原句複誦、HireVue 90秒限時錄音與四大半導體製程。'
  },
  '4': {
    shortLabel: 'Stage 4 · 外商面試',
    title: 'Stage 4（M17–M24）｜跨國 Con-call 攻防 × 非本科 STAR 面試',
    desc: '特訓荷蘭／印度工程口音、Tool Down 四步回報、客戶 Push Back 與 6 大轉職故事。'
  }
};

const ROTATING_READER_POOL = {
  toeic: [
    { key: 'TOEIC_P5', label: '多益 Part 5 秒殺：詞性變化與讓步連接詞陷阱', sub: '製造業採購合約與設備驗收情境 · 3 題即時批改' },
    { key: 'TOEIC_P7', label: '多益 Part 7 雙篇：產線保養延期與零件清關通知', sub: '跨信件資訊比對與 900+ 同義字替換 · 2 題深度解析' },
    { key: 'TOEIC_P5', label: '多益 Part 5 秒殺：分詞構句與商務精準動詞搭配', sub: '跨國工廠差旅核銷與安全規範稽核 · 3 題即時批改' },
    { key: 'TOEIC_P7', label: '多益 Part 7 雙篇：精密儀器保固報修與客服回覆', sub: '攻克多益 850 卡關最常見的閱讀細節陷阱' }
  ],
  vendor: [
    { key: 'VENDOR_TEST', label: '領思 Linguaskill 外商適性克漏字與商務語氣判斷', sub: '模擬台積電與歐美設備商常見線上適性英檢' },
    { key: 'How EUV & DUV Lithography Scanners Expose Wafers', label: 'ASML 核心：EUV / DUV 微影曝光與晶圓對準原理', sub: '非本科必懂微影系統常識 · 含 2 題理解檢測' },
    { key: 'Plasma Etching Basics: Anisotropic Etch, RF Power & Selectivity', label: 'Lam / AMAT 核心：電漿蝕刻腔體與 RF 阻抗匹配', sub: '搞懂非等向性蝕刻、選擇比與常見 Interlock 異常' },
    { key: 'CVD vs PVD vs ALD Thin Film Deposition in Fabs', label: '薄膜沉積製程：CVD / PVD / ALD 機制與均勻度控制', sub: '用道地外商工程英文建立薄膜設備立體觀念' },
    { key: 'Vacuum Subsystems, Turbomolecular Pumps & Helium Leak Checks', label: '機台共通硬體：高真空渦輪分子泵浦與氦氣測漏排查', sub: 'FSE / CSE 現場最常遇到的抽氣超時與測漏英文' },
    { key: 'Preventive Maintenance (PM), Chamber Seasoning & Particle Control', label: '產線實務：PM 開腔保養、暖腔穩定與微粒超標控制', sub: '連接製程良率與設備維護的關鍵現場詞彙' }
  ]
};

const ROTATING_VOICE_POOL = {
  toeic: [
    { stage: 'toeic_warmup', topic: 'Factory Equipment Delivery Delay & Rescheduling', persona: 'clear international English examiner & encouraging coach', blind: false, timerSec: 0, label: '多益聽說復健：設備交期延誤語音留言摘要', sub: '聽考官唸出商務留言，練習抓轉折詞並用 2 句話口頭摘要' },
    { stage: 'toeic_warmup', topic: 'Annual Cleanroom Safety Audit & Mandatory Training', persona: 'clear international English examiner & encouraging coach', blind: false, timerSec: 0, label: '多益聽說復健：廠區安全稽核通知與弦外之音', sub: '喚醒英語耳力與開口直覺，為明年多益與口說雙線打底' },
    { stage: 'toeic_warmup', topic: 'Instrument Warranty Claim & Complimentary Inspection', persona: 'clear international English examiner & encouraging coach', blind: false, timerSec: 0, label: '多益聽說復健：保固索賠協調與關鍵細節確認', sub: '一來一往輕鬆開口，結束自動整理 3 句道地商務改寫' }
  ],
  stage3: [
    { stage: 'versant', topic: 'Semiconductor Fab Operations & Workplace Communication', persona: 'clear international English examiner & encouraging coach', blind: true, timerSec: 0, label: 'Versant / 領思特訓：純聽力「聽音即刻原句複誦」', sub: '外商英檢大魔王！不看字幕聽一句 15 字職場句，立刻原封不動唸出來' },
    { stage: 'hirevue', topic: 'Diagnosing an Unexpected Hardware or Process Failure Under Time Pressure', persona: 'direct Dutch/European equipment manager (concise, strict on safety & SOP)', blind: false, timerSec: 90, label: 'HireVue 單向視訊模擬：90 秒限時回答除錯經驗', sub: '內建 90 秒倒數計時條！訓練不看稿講完 STAR 結構' },
    { stage: 'p1', topic: 'EUV / DUV Lithography & High-Vacuum Subsystem Basics', persona: 'fast-paced US HQ senior engineer (data-driven, probes root cause)', blind: false, timerSec: 0, label: '設備原理 60 秒快講：微影與真空系統運作邏輯', sub: '訓練「結論 → 物理機制 → 產線影響」俐落工程表達' }
  ],
  stage4: [
    { stage: 'p2', topic: 'Particle Excursion & RF Match Interlock Alarm on Chamber B', persona: 'fast-paced US HQ senior engineer (data-driven, probes root cause)', blind: true, timerSec: 0, label: 'Tool Down 緊急升級回報：微粒超標與 RF 告警排查', sub: '套用四步結構：Symptom → Containment → Hypothesis → ETA' },
    { stage: 'p3', topic: 'Customer Pushing to Skip 90-Minute Post-PM Chamber Seasoning', persona: 'urgent Fab customer Process Engineer pushing for immediate recovery', blind: false, timerSec: 0, label: '跨國 Con-call 攻防：高壓客戶要求跳過暖腔（禮貌 Push Back）', sub: '先同理客戶急迫性，再用良率報廢風險與 SOP 守住專業底線' },
    { stage: 'p4', topic: 'Transferring Non-Semiconductor STEM Troubleshooting Experience to FSE/PE', persona: 'direct Dutch/European equipment manager (concise, strict on safety & SOP)', blind: false, timerSec: 0, label: '外商設備商全英文面試：非本科理工轉職 STAR 深挖', sub: '由歐洲外商主管追問個人貢獻、根因驗證與安全紀律' }
  ]
};

/* -------------------- Tab 2: Curated 1-Tap Scenario Cards -------------------- */

const SCENARIO_LIBRARY = [
  { id: 'sc_p5', cat: 'toeic', badge: '🎯 多益 900+ · 6m', title: 'Part 5 秒殺詞性與連接詞陷阱', sub: 'AI 即時生成 3 題高分秒殺題＋5 秒破題法解析', type: 'reader', readerKey: 'TOEIC_P5' },
  { id: 'sc_p7', cat: 'toeic', badge: '🎯 多益 900+ · 8m', title: 'Part 7 科技廠採購與維修雙篇信件', sub: '訓練跨文件快速定位與高頻同義字替換（Paraphrasing）', type: 'reader', readerKey: 'TOEIC_P7' },
  { id: 'sc_twarm', cat: 'toeic', badge: '🏆 聽說喚醒 · 10m', title: '多益商務語音留言：聽力意圖＆口頭摘要', sub: '擺脫 8 年沒講英文的生鏽感，邊練多益聽力邊開口', type: 'voice', stage: 'toeic_warmup', topic: 'Factory Equipment Procurement, Warranty & Maintenance Schedule', persona: 'clear international English examiner & encouraging coach', blind: false, timerSec: 0 },
  { id: 'sc_versant', cat: 'exam', badge: '🧪 外商英檢 · 盲測', title: 'Versant / 領思「聽音即刻原句複誦」', sub: '台積電與外商線上測驗必考！自動遮字幕測驗短期聽覺記憶', type: 'voice', stage: 'versant', topic: 'Global Tech Workplace & Equipment Engineering', persona: 'clear international English examiner & encouraging coach', blind: true, timerSec: 0 },
  { id: 'sc_hirevue', cat: 'exam', badge: '🎥 限時 90s · 模考', title: 'HireVue 外商單向視訊面試 90 秒計時考', sub: '模擬 AMAT / Lam / ASML 第一關 AI 錄影面試，附 90 秒倒數條', type: 'voice', stage: 'hirevue', topic: 'Solving an Urgent Technical Failure & Communicating with Stakeholders', persona: 'direct Dutch/European equipment manager (concise, strict on safety & SOP)', blind: false, timerSec: 90 },
  { id: 'sc_lingua', cat: 'exam', badge: '🧪 外商英檢 · 6m', title: 'Linguaskill 領思商務克漏字與細節判斷', sub: '針對外商線上適性閱讀測驗的精準用字與語氣訓練', type: 'reader', readerKey: 'VENDOR_TEST' },
  { id: 'sc_litho', cat: 'semi', badge: '🔬 製程精讀 · 6m', title: 'ASML 微影系統：EUV / DUV 曝光與對準', sub: '非本科理工快速建立微影機台常識與核心英文術語', type: 'reader', readerKey: 'How EUV & DUV Lithography Scanners Expose Wafers' },
  { id: 'sc_etch', cat: 'semi', badge: '🔬 製程精讀 · 6m', title: '電漿蝕刻與 CVD/ALD 薄膜沉積機制', sub: '掌握 RF 匹配、選擇比、腔體暖腔與均勻度英文表達', type: 'reader', readerKey: 'Plasma Etching Basics: Anisotropic Etch, RF Power & Selectivity' },
  { id: 'sc_vac', cat: 'semi', badge: '🔬 硬體精讀 · 6m', title: '高真空泵浦系統與氦氣測漏（Helium Leak Check）', sub: 'FSE 現場最常處理的 Pump-down Timeout 硬體排查英文', type: 'reader', readerKey: 'Vacuum Subsystems, Turbomolecular Pumps & Helium Leak Checks' },
  { id: 'sc_rca', cat: 'work', badge: '🚨 實戰通話 · 12m', title: 'Tool Down 緊急當機：向美商總部回報排查進度', sub: '練習 4 步結構化回報（現象 → 止血 → 根因假設 → ETA）', type: 'voice', stage: 'p2', topic: 'Vacuum Pump-Down Timeout & Particle Excursion on Chamber C', persona: 'fast-paced US HQ senior engineer (data-driven, probes root cause)', blind: true, timerSec: 0 },
  { id: 'sc_pushback', cat: 'work', badge: '🌍 會議攻防 · 12m', title: '跨國 Con-call：客戶要求跳過保養暖腔（禮貌 Push Back）', sub: '面對急迫產線 PE 催復機，用良率風險與 SOP 堅定溝通', type: 'voice', stage: 'p3', topic: 'Customer Demanding to Bypass Post-PM Calibration & Seasoning', persona: 'urgent Fab customer Process Engineer pushing for immediate recovery', blind: false, timerSec: 0 },
  { id: 'sc_star', cat: 'work', badge: '🎯 外商面試 · 15m', title: '非本科理工轉職 FSE/PE：全英文 STAR 面試深挖', sub: '荷蘭／美商主管輪番追問，將你過往理工經驗轉譯成外商亮點', type: 'voice', stage: 'p4', topic: 'My Non-Semiconductor STEM Problem-Solving & Safety Experience', persona: 'direct Dutch/European equipment manager (concise, strict on safety & SOP)', blind: false, timerSec: 0 },
  { id: 'med_toeic', cat: 'media', badge: '🎧 外部片單 · 10m', title: '新制多益 英／澳／美四國口音聽力實戰題組 ↗', sub: '午休打開 YouTube 練 Part 3 三人對話與圖表題敏銳度', type: 'link', url: 'https://www.youtube.com/results?search_query=TOEIC+Part+3+Part+4+British+Australian+accent+practice' },
  { id: 'med_asml', cat: 'media', badge: '🇳🇱 歐洲口音 · 10m', title: 'ASML Stories ＆ 荷蘭工程師真實訪談頻道 ↗', sub: '熟悉歐洲非母語工程師直接俐落的英文語調與企業文化', type: 'link', url: 'https://www.youtube.com/@asmlcompany' },
  { id: 'med_asian', cat: 'media', badge: '🇺🇸 製程神片 · 10m', title: 'Asianometry / Branch Education 半導體 3D 拆解 ↗', sub: '清晰美式口音，快速建立晶片製造全流程立體直覺', type: 'link', url: 'https://www.youtube.com/@Asianometry' },
  { id: 'med_india', cat: 'media', badge: '🇮🇳 印度口音 · 10m', title: 'NPTEL 印度理工學院 VLSI 製程英文課 ↗', sub: '一舉突破美商設備總部最常遇到的印度工程口音＋製程名詞', type: 'link', url: 'https://www.youtube.com/results?search_query=NPTEL+VLSI+Fabrication+Technology+plasma+etching' }
];

/* -------------------- State Management (100% Backwards-Compatible) -------------------- */

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getNowHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function parseLocalDate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || ''));
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
}

function addDaysStr(dateStr, deltaDays) {
  const dt = parseLocalDate(dateStr) || new Date();
  dt.setDate(dt.getDate() + deltaDays);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

function diffDays(fromStr, toStr) {
  const a = parseLocalDate(fromStr);
  const b = parseLocalDate(toStr);
  if (!a || !b) return 999;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

function formatDateSlash(dateStr) {
  return dateStr ? String(dateStr).replace(/-/g, '/') : '—';
}

function loadState() {
  const defaults = {
    theme: window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    phase: '1',
    lowBattery: false,
    streak: 0,
    streakStartDate: '',
    lastCheckIn: '',
    bestStreak: 0,
    bestStartDate: '',
    bestEndDate: '',
    checkInLog: {}, // { 'YYYY-MM-DD': { firstTime: 'HH:MM', lastTime: 'HH:MM', count: number } }
    doneDate: '',
    doneSteps: {}, // { read: bool, cards: bool, voice: bool, fb: bool }
    shuffleOffset: 0,
    model: 'gemini-3.5-flash-lite',
    customModel: '',
    speechRate: '1.0',
    voiceURI: '',
    blindListen: false,
    masteredIds: {},
    customCards: [],
    upgradeNotes: [],
    recentTopics: [],
    cachedDailyPassage: null
  };

  try {
    const raw = localStorage.getItem(STATE_KEY);
    const merged = raw ? Object.assign(defaults, JSON.parse(raw)) : defaults;
    if (!merged.model || /^gemini-2\./i.test(merged.model)) {
      merged.model = 'gemini-3.5-flash-lite';
    }
    if (!merged.checkInLog || typeof merged.checkInLog !== 'object') {
      merged.checkInLog = {};
    }

    const today = getTodayStr();
    if (merged.doneDate !== today) {
      merged.doneDate = today;
      merged.doneSteps = {};
    }

    // Backfill streakStartDate & checkInLog for existing users who already have streak > 0
    if (merged.streak > 0) {
      let endDate = parseLocalDate(merged.lastCheckIn) ? merged.lastCheckIn : today;
      if (diffDays(endDate, today) < 0) endDate = today;
      merged.lastCheckIn = endDate;

      if (!parseLocalDate(merged.streakStartDate)) {
        merged.streakStartDate = addDaysStr(endDate, -(merged.streak - 1));
      }
      for (let i = 0; i < merged.streak; i++) {
        const dKey = addDaysStr(merged.streakStartDate, i);
        if (!merged.checkInLog[dKey]) {
          merged.checkInLog[dKey] = { firstTime: '已打卡', lastTime: '已打卡', count: 1 };
        }
      }
      if (!merged.bestStreak || merged.streak >= merged.bestStreak) {
        merged.bestStreak = merged.streak;
        merged.bestStartDate = merged.streakStartDate;
        merged.bestEndDate = merged.lastCheckIn;
      }
    }
    return merged;
  } catch (_) {
    return defaults;
  }
}

let state = loadState();
let activeTab = 'today';
let practiceCat = 'all';
let vocabCat = 'all';
let expandedVocabIds = {};

/* Active Full-Screen Player Session State */
let player = {
  open: false,
  mode: 'reader', // 'reader' | 'voice' | 'flip'
  missionSlot: '', // 'read' | 'cards' | 'voice' | 'fb' | ''
  sessionStartHHMM: '',
  // Reader Mode
  passage: null,
  readerKey: 'TOEIC_P5',
  stepIdx: 0,
  quizAnswers: {},
  peekOpen: false,
  loading: false,
  // Voice Call Mode
  voiceCfg: null,
  chatHistory: [],
  showTextInput: false,
  elapsedSec: 0,
  countdownSec: 0,
  clockId: null,
  // Flip Deck Mode
  deck: [],
  deckIdx: 0,
  flipped: false
};

// Audio Recording State
let mediaRecorder = null;
let audioChunks = [];
let isRecordingAudio = false;
let recSec = 0;
let recTimerId = null;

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

function getDisplayStreakInfo() {
  const today = getTodayStr();
  if (!state.streak || !state.lastCheckIn) {
    return { activeStreak: 0, startDate: '', endDate: '' };
  }
  const gap = diffDays(state.lastCheckIn, today);
  // Streak remains active if last check-in was today (0) or yesterday (1)
  if (gap > 1) {
    return { activeStreak: 0, startDate: '', endDate: '' };
  }
  const start = state.streakStartDate || addDaysStr(state.lastCheckIn, -(state.streak - 1));
  return {
    activeStreak: state.streak,
    startDate: start,
    endDate: state.lastCheckIn
  };
}

function showToast(msg) {
  const el = document.getElementById('toastMsg');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._tid);
  showToast._tid = setTimeout(() => el.classList.remove('show'), 2600);
}

function completeMissionAndStreak(slotKey) {
  const today = getTodayStr();
  const endHHMM = getNowHHMM();
  const startHHMM = player.sessionStartHHMM || endHHMM;

  if (state.doneDate !== today) {
    state.doneDate = today;
    state.doneSteps = {};
  }
  if (slotKey) {
    state.doneSteps[slotKey] = true;
  }

  // Record daily practice start ~ end timestamps & completed unit count
  if (!state.checkInLog) state.checkInLog = {};
  const existingLog = state.checkInLog[today];
  if (!existingLog || existingLog.firstTime === '已打卡') {
    state.checkInLog[today] = {
      firstTime: startHHMM,
      lastTime: endHHMM,
      count: (existingLog?.count || 0) + 1
    };
  } else {
    existingLog.lastTime = endHHMM;
    existingLog.count = (existingLog.count || 1) + 1;
  }

  // True consecutive date calculation with start & end date tracking
  const isNewDayCheckIn = state.lastCheckIn !== today;
  if (isNewDayCheckIn) {
    if (state.lastCheckIn && diffDays(state.lastCheckIn, today) === 1 && state.streak > 0) {
      state.streak += 1;
      if (!state.streakStartDate) {
        state.streakStartDate = addDaysStr(today, -(state.streak - 1));
      }
    } else {
      state.streak = 1;
      state.streakStartDate = today;
    }
    state.lastCheckIn = today;

    if (!state.bestStreak || state.streak >= state.bestStreak) {
      state.bestStreak = state.streak;
      state.bestStartDate = state.streakStartDate;
      state.bestEndDate = state.lastCheckIn;
    }

    saveState();
    renderHeader();
    showToast(`🔥 連續第 ${state.streak} 天！（${formatDateSlash(state.streakStartDate)} – ${formatDateSlash(state.lastCheckIn)}）`);
  } else {
    saveState();
    renderHeader();
    showToast('✅ 單元完成！今日練習時間已更新');
  }

  renderTodayTab();
  renderReviewTab();
}

/* -------------------- Gemini REST API Client (3.5 / 3.8 / 4 Ready) -------------------- */

async function callGemini({ systemInstruction, contents, jsonSchema = null }) {
  const apiKey = getApiKey();
  if (!apiKey) {
    openSettingsModal();
    throw new Error('請先點右上角連結你的免費 Gemini API Key');
  }

  const model = getActiveModelId();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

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
    const errMsg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(`AI 連線失敗 (${model})：${errMsg}`);
  }

  const rawParts = data?.candidates?.[0]?.content?.parts || [];
  const answerParts = rawParts.filter(p => !p.thought);
  const text = (answerParts.length > 0 ? answerParts : rawParts).map(p => p.text || '').join('').trim();
  if (!text) throw new Error('AI 未回傳內容，請再試一次');
  return jsonSchema ? JSON.parse(text) : text;
}

/* -------------------- Multi-Accent Speech Synthesis & Real-Human Word Audio -------------------- */

const WORD_AUDIO_CACHE_KEY = 'semicoach_word_audio_cache_v1';
const NOVELTY_VOICE_RE = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox)\b/i;
const ROBOTIC_VOICE_RE = /\b(eloquence|espeak|festival|eddy|flo|fred|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
const GOOD_APPLE_VOICE_RE = /^(ava|allison|zoe|samantha|alex|nicky|aaron|evan|daniel|serena|martha|karen|lee|moira|tessa)\b/i;

let availableVoices = [];
let activeSpeakSeq = 0;
let sharedWordAudio = null;
const wordAudioInFlight = new Map();
let wordAudioCache = loadWordAudioCache();

function loadWordAudioCache() {
  try {
    const raw = localStorage.getItem(WORD_AUDIO_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveWordAudioCache() {
  try {
    const keys = Object.keys(wordAudioCache);
    if (keys.length > 250) {
      keys.slice(0, keys.length - 250).forEach(k => delete wordAudioCache[k]);
    }
    localStorage.setItem(WORD_AUDIO_CACHE_KEY, JSON.stringify(wordAudioCache));
  } catch (_) {}
}

function scoreVoice(v) {
  const name = v.name || '';
  const meta = `${name} ${v.voiceURI || ''}`;
  let score = 0;

  if (/\b(premium|neural|natural)\b|online \(natural\)/i.test(meta)) score += 140;
  else if (/\b(enhanced|siri)\b/i.test(meta)) score += 110;
  else if (/google us english|google uk english/i.test(meta)) score += 100;
  else if (/google/i.test(meta)) score += 65;

  if (/compact/i.test(meta)) score -= 35;
  if (ROBOTIC_VOICE_RE.test(meta)) score -= 90;
  if (NOVELTY_VOICE_RE.test(meta)) score -= 500;
  if (GOOD_APPLE_VOICE_RE.test(name)) score += 45;

  if (/^en[-_]US$/i.test(v.lang)) score += 30;
  else if (/^en[-_]GB$/i.test(v.lang)) score += 22;
  else if (/^en[-_]AU$/i.test(v.lang)) score += 18;
  else if (/^en[-_](CA|IE|NZ)$/i.test(v.lang)) score += 14;
  else score += 6;

  if (v.default) score += 3;
  return score;
}

function getVoiceQualityBadge(v) {
  const meta = `${v.name || ''} ${v.voiceURI || ''}`;
  if (/\b(premium|neural|natural)\b|online \(natural\)/i.test(meta)) return ' ✨高音質';
  if (/\b(enhanced|siri)\b/i.test(meta)) return ' ✨增強版';
  if (/google us english|google uk english/i.test(meta)) return ' ✨自然語音';
  return '';
}

function refreshAvailableVoices() {
  if (!('speechSynthesis' in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const enVoices = all.filter(v => /^en(-|_)/i.test(v.lang));
  const cleanVoices = enVoices.filter(v => !NOVELTY_VOICE_RE.test(`${v.name || ''} ${v.voiceURI || ''}`));
  availableVoices = (cleanVoices.length > 0 ? cleanVoices : enVoices)
    .slice()
    .sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return availableVoices;
}

function getPreferredEnglishVoice() {
  if (!('speechSynthesis' in window)) return null;
  if (availableVoices.length === 0) refreshAvailableVoices();
  if (state.voiceURI) {
    const exact = availableVoices.find(v => v.voiceURI === state.voiceURI)
      || (window.speechSynthesis.getVoices() || []).find(v => v.voiceURI === state.voiceURI);
    if (exact) return exact;
  }
  return availableVoices[0] || null;
}

function populateVoices() {
  if (!('speechSynthesis' in window)) return;
  refreshAvailableVoices();
  const sel = document.getElementById('ttsVoiceSelect');
  if (!sel) return;

  if (availableVoices.length === 0) {
    sel.innerHTML = '<option value="">系統預設英文口音</option>';
    return;
  }

  const best = availableVoices[0];
  const autoLabel = best
    ? `自動選擇最佳英文語音（目前：${best.name}${getVoiceQualityBadge(best)}）`
    : '自動選擇最佳英文語音';

  sel.innerHTML = `<option value="">${escapeHtml(autoLabel)}</option>` + availableVoices.map(v => {
    let label = v.lang;
    if (/IN/i.test(v.lang)) label = '🇮🇳 印度工程口音 (' + v.lang + ')';
    else if (/GB/i.test(v.lang)) label = '🇬🇧 英國／歐洲口音 (' + v.lang + ')';
    else if (/AU/i.test(v.lang)) label = '🇦🇺 澳洲多益口音 (' + v.lang + ')';
    else if (/US/i.test(v.lang)) label = '🇺🇸 美式口音 (' + v.lang + ')';
    const badge = getVoiceQualityBadge(v);
    return `<option value="${escapeHtml(v.voiceURI)}" ${state.voiceURI === v.voiceURI ? 'selected' : ''}>${escapeHtml(v.name)}${badge} — ${escapeHtml(label)}</option>`;
  }).join('');
}

function stopWordAudioOnly() {
  if (sharedWordAudio) {
    try {
      sharedWordAudio.onloadedmetadata = null;
      sharedWordAudio.pause();
      sharedWordAudio.currentTime = 0;
    } catch (_) {}
  }
}

function stopSpeaking() {
  activeSpeakSeq++;
  stopWordAudioOnly();
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function speakEnglish(text, rateOverride = null) {
  if (!('speechSynthesis' in window) || !text) return;
  stopSpeaking();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = getPreferredEnglishVoice();
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = 'en-US';
  }
  utter.rate = rateOverride !== null ? rateOverride : parseFloat(state.speechRate || '1.0');
  utter.pitch = 1.0;
  window.speechSynthesis.speak(utter);
}

function cleanTermForSpeech(rawTerm) {
  return String(rawTerm || '')
    .replace(/\(=.*?\)/g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/\[.*?\]/g, '')
    .replace(/[↔/]/g, ', ')
    .replace(/\bvs\.\b/gi, 'versus')
    .replace(/[—…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractLookupWord(rawTerm) {
  const primary = String(rawTerm || '')
    .split('↔')[0]
    .replace(/\(.*?\)/g, '')
    .replace(/\[.*?\]/g, '')
    .replace(/[—….,!?;:]+$/g, '')
    .trim();
  if (!primary || /\s/.test(primary)) return '';
  if (/^[A-Z]{2,}$/.test(primary)) return '';
  if (!/^[a-zA-Z]{2,}(?:-[a-zA-Z]{2,})?$/.test(primary)) return '';
  return primary.toLowerCase();
}

function normalizeAudioUrl(url) {
  const s = String(url || '').trim();
  if (!s) return '';
  return s.startsWith('//') ? `https:${s}` : s;
}

function pickAccentAudioUrl(entry) {
  if (!entry || typeof entry !== 'object') return '';
  const voice = getPreferredEnglishVoice();
  const lang = String(voice?.lang || 'en-US').toUpperCase();
  if (lang.includes('GB')) return entry.uk || entry.us || entry.au || entry.any || '';
  if (lang.includes('AU')) return entry.au || entry.uk || entry.us || entry.any || '';
  return entry.us || entry.uk || entry.au || entry.any || '';
}

async function fetchWordAudioEntry(word, timeoutMs = 2200) {
  if (!word) return null;
  if (Object.prototype.hasOwnProperty.call(wordAudioCache, word)) {
    return wordAudioCache[word];
  }
  if (wordAudioInFlight.has(word)) {
    return wordAudioInFlight.get(word);
  }

  const req = (async () => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const r = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
        controller ? { signal: controller.signal } : undefined
      );
      if (!r.ok) {
        if (r.status === 404) {
          wordAudioCache[word] = null;
          saveWordAudioCache();
        }
        return null;
      }
      const arr = await r.json();
      const entry = { us: '', uk: '', au: '', any: '' };
      (Array.isArray(arr) ? arr : []).forEach(item => {
        (item?.phonetics || []).forEach(p => {
          const url = normalizeAudioUrl(p?.audio);
          if (!url) return;
          if (!entry.any) entry.any = url;
          if (/-us\.mp3/i.test(url) && !entry.us) entry.us = url;
          else if (/-uk\.mp3/i.test(url) && !entry.uk) entry.uk = url;
          else if (/-au\.mp3/i.test(url) && !entry.au) entry.au = url;
        });
      });
      const result = entry.any ? entry : null;
      wordAudioCache[word] = result;
      saveWordAudioCache();
      return result;
    } catch (_) {
      return null;
    } finally {
      if (timer) clearTimeout(timer);
      wordAudioInFlight.delete(word);
    }
  })();

  wordAudioInFlight.set(word, req);
  return req;
}

function prefetchWordAudio(terms) {
  if (!Array.isArray(terms) || !navigator.onLine) return;
  const words = [];
  for (const raw of terms) {
    const w = extractLookupWord(raw);
    if (w && !Object.prototype.hasOwnProperty.call(wordAudioCache, w) && !words.includes(w)) {
      words.push(w);
    }
    if (words.length >= 8) break;
  }
  words.forEach((w, idx) => {
    setTimeout(() => { fetchWordAudioEntry(w, 2500); }, idx * 140);
  });
}

function getSharedWordAudio() {
  if (!sharedWordAudio) {
    sharedWordAudio = new Audio();
    sharedWordAudio.preload = 'auto';
    sharedWordAudio.setAttribute('playsinline', '');
  }
  return sharedWordAudio;
}

async function playRealAudioUrl(url, slowMode, seq) {
  if (!url || seq !== activeSpeakSeq) return false;
  try {
    const audio = getSharedWordAudio();
    const rate = slowMode ? 0.72 : 1.0;
    const applyRate = () => {
      try {
        audio.defaultPlaybackRate = rate;
        audio.playbackRate = rate;
        if ('preservesPitch' in audio) audio.preservesPitch = true;
        if ('webkitPreservesPitch' in audio) audio.webkitPreservesPitch = true;
        if ('mozPreservesPitch' in audio) audio.mozPreservesPitch = true;
      } catch (_) {}
    };

    audio.pause();
    audio.onloadedmetadata = applyRate;
    if (audio.src !== url) {
      audio.src = url;
    } else {
      audio.currentTime = 0;
    }
    applyRate();

    await audio.play();
    if (seq !== activeSpeakSeq) {
      audio.pause();
      return false;
    }
    applyRate();
    return true;
  } catch (_) {
    return false;
  }
}

let lastWordSpoken = '';
let lastWordSpokenAt = 0;

function speakWord(rawTerm, forceSlow = false) {
  const spoken = cleanTermForSpeech(rawTerm);
  if (!spoken) return;
  const now = Date.now();
  const isRepeatTap = !forceSlow && lastWordSpoken === spoken && (now - lastWordSpokenAt) < 3800;
  const slowMode = forceSlow || isRepeatTap;
  lastWordSpoken = slowMode ? '' : spoken;
  lastWordSpokenAt = now;

  const headword = extractLookupWord(rawTerm);
  if (slowMode) {
    showToast(`🐢 慢速清晰發音：${headword || spoken}`);
  }

  const fallbackTts = () => speakEnglish(spoken, slowMode ? 0.68 : 0.92);
  if (!headword) {
    fallbackTts();
    return;
  }

  stopSpeaking();
  const seq = activeSpeakSeq;

  // Fast synchronous path when already cached (zero-wait & 100% iOS Safari gesture-safe)
  if (Object.prototype.hasOwnProperty.call(wordAudioCache, headword)) {
    const cachedUrl = pickAccentAudioUrl(wordAudioCache[headword]);
    if (cachedUrl) {
      playRealAudioUrl(cachedUrl, slowMode, seq).then(ok => {
        if (!ok && seq === activeSpeakSeq) fallbackTts();
      });
    } else {
      fallbackTts();
    }
    return;
  }

  // First-time lookup: fetch real-human dictionary audio with short timeout, fallback seamlessly
  fetchWordAudioEntry(headword, 1200).then(async entry => {
    if (seq !== activeSpeakSeq) return;
    const url = pickAccentAudioUrl(entry);
    if (!url) {
      fallbackTts();
      return;
    }
    const ok = await playRealAudioUrl(url, slowMode, seq);
    if (!ok && seq === activeSpeakSeq) fallbackTts();
  });
}

async function backfillMissingPhonetics() {
  const missing = (state.customCards || []).filter(c => c && c.term && !c.ipa);
  if (missing.length === 0) return;

  // Path 1: Use Gemini API to batch-fill accurate American IPA + POS for all existing AI cards
  if (getApiKey()) {
    try {
      const schema = {
        type: 'OBJECT',
        properties: {
          items: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                term: { type: 'STRING' },
                ipa: { type: 'STRING' }
              },
              required: ['term', 'ipa']
            }
          }
        },
        required: ['items']
      };
      const termsToLookup = missing.slice(0, 25).map(c => c.term);
      const res = await callGemini({
        contents: [{
          role: 'user',
          parts: [{
            text: `Provide standard American English IPA phonetic transcription in slashes plus brief part-of-speech (e.g. "/dɪˈspætʃ/ v./n." or "/prəˈkjʊrmənt/ n.") for each of these vocabulary terms:\n${JSON.stringify(termsToLookup)}`
          }]
        }],
        jsonSchema: schema
      });

      let updated = false;
      (res.items || []).forEach(item => {
        const target = (state.customCards || []).find(c => !c.ipa && c.term.toLowerCase() === String(item.term || '').toLowerCase());
        if (target && item.ipa) {
          target.ipa = item.ipa;
          updated = true;
        }
      });

      if (updated) {
        saveState();
        renderReviewTab();
        if (player.open && player.mode === 'flip') renderFlipDeckStep();
      }
      return;
    } catch (_) {}
  }

  // Path 2: Zero-key fallback via Free Dictionary API for single words
  let updated = false;
  for (const card of missing.slice(0, 10)) {
    const headword = cleanTermForSpeech(card.term).split(/[,\s]+/)[0];
    if (!headword) continue;
    try {
      const r = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(headword)}`);
      if (!r.ok) continue;
      const arr = await r.json();
      const phonetic = arr?.[0]?.phonetic || arr?.[0]?.phonetics?.find(p => p.text)?.text || '';
      if (phonetic) {
        card.ipa = phonetic;
        updated = true;
      }
    } catch (_) {}
  }
  if (updated) {
    saveState();
    renderReviewTab();
  }
}

/* -------------------- Daily Auto-Rotating Plan Computation -------------------- */

function getDailyMissions() {
  const daySeed = Math.floor(Date.now() / 86400000) + (state.shuffleOffset || 0);
  const isToeicStage = state.phase === '1' || state.phase === '2';

  if (state.lowBattery) {
    return [
      {
        slot: 'fb',
        icon: '⚡',
        stepLabel: '今晚加班保底 · 5 分鐘',
        duration: '5 分鐘',
        title: '低電量不斷鏈：2 分鐘隨口講英文',
        desc: '不用看長文！直接跟 AI 隨口講 2 分鐘今天忙的一件事或學到的一個詞，自動改寫即打卡收工。',
        action: () => openVoicePlayer({
          stage: 'fb',
          topic: 'Casual 2-Minute Daily Work or Study Check-in',
          persona: 'clear international English examiner & encouraging coach',
          blind: false,
          timerSec: 0,
          title: '⚡ 5 分鐘加班保底口說'
        }, 'fb')
      }
    ];
  }

  const rPool = isToeicStage ? ROTATING_READER_POOL.toeic : ROTATING_READER_POOL.vendor;
  const rPick = rPool[Math.abs(daySeed) % rPool.length];

  const vPool = isToeicStage
    ? ROTATING_VOICE_POOL.toeic
    : (state.phase === '3' ? ROTATING_VOICE_POOL.stage3 : ROTATING_VOICE_POOL.stage4);
  const vPick = vPool[Math.abs(daySeed) % vPool.length];

  const unmasteredCount = getAllCards().filter(c => !state.masteredIds[c.id]).length;

  return [
    {
      slot: 'read',
      icon: '☀️',
      stepLabel: 'Step 1 of 3 · 白天空檔',
      duration: '6 分鐘',
      title: rPick.label,
      desc: rPick.sub,
      action: () => openReaderPlayer(rPick.key, 'read', false)
    },
    {
      slot: 'cards',
      icon: '⚡',
      stepLabel: 'Step 2 of 3 · 下午零碎',
      duration: '3 分鐘',
      title: isToeicStage ? '快刷 10 張多益 900+ 同義替換字卡' : '快刷 10 張半導體與會議攻防字卡',
      desc: `目前待熟記 ${unmasteredCount} 張 · 單手點擊翻面即完成`,
      action: () => openFlipDeckPlayer('cards')
    },
    {
      slot: 'voice',
      icon: '🌙',
      stepLabel: 'Step 3 of 3 · 睡前獨處',
      duration: '12 分鐘',
      title: vPick.label,
      desc: vPick.sub,
      action: () => openVoicePlayer({
        stage: vPick.stage,
        topic: vPick.topic,
        persona: vPick.persona,
        blind: vPick.blind,
        timerSec: vPick.timerSec,
        title: vPick.label
      }, 'voice')
    }
  ];
}

/* -------------------- Rendering Main 3 Tabs & Header -------------------- */

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme || 'dark');
}

function renderHeader() {
  const meta = STAGES_META[state.phase] || STAGES_META['1'];
  document.getElementById('stagePillText').textContent = meta.shortLabel;
  const sInfo = getDisplayStreakInfo();
  document.getElementById('streakCount').textContent = sInfo.activeStreak;

  const missingKeyPill = document.getElementById('missingKeyPill');
  missingKeyPill.classList.toggle('hidden', !!getApiKey());
}

function switchTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll('.tab-view').forEach(el => el.classList.remove('active'));
  const view = document.getElementById('view-' + tabName);
  if (view) view.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderTodayTab() {
  const missions = getDailyMissions();
  const doneCount = missions.filter(m => !!state.doneSteps[m.slot]).length;
  const hour = new Date().getHours();
  const greetPrefix = hour < 12 ? '早安' : (hour < 18 ? '午安' : '晚安');

  document.getElementById('greetingTitle').textContent = state.lowBattery
    ? `${greetPrefix}，今晚開啟保底模式`
    : `${greetPrefix}，今日進度 ${doneCount} / ${missions.length}`;

  const saverBtn = document.getElementById('lowBatteryToggleBtn');
  saverBtn.classList.toggle('active', !!state.lowBattery);
  saverBtn.textContent = state.lowBattery ? '⚡ 保底開啟中' : '⚡ 5m 保底';

  // Pick next incomplete mission as Hero (or last if all done)
  const nextMission = missions.find(m => !state.doneSteps[m.slot]) || missions[0];
  const allCompleted = doneCount === missions.length;

  const badgeEl = document.getElementById('heroStepBadge');
  badgeEl.className = allCompleted ? 'tag tag-ok' : (state.lowBattery ? 'tag tag-amber' : 'tag');
  badgeEl.textContent = allCompleted ? '🎉 今日目標已全數達成！' : nextMission.stepLabel;

  document.getElementById('heroDurationLabel').textContent = nextMission.duration;
  document.getElementById('heroMissionTitle').textContent = nextMission.title;
  document.getElementById('heroMissionDesc').textContent = nextMission.desc;

  const startBtn = document.getElementById('heroStartBtn');
  startBtn.textContent = allCompleted ? '▶ 再練一輪加分題' : '▶ 立即開始練習';
  startBtn.onclick = () => nextMission.action();

  const pathEl = document.getElementById('dailyPathList');
  pathEl.innerHTML = missions.map(m => {
    const isDone = !!state.doneSteps[m.slot];
    const isCurrent = !isDone && m.slot === nextMission.slot;
    return `
      <button type="button" class="path-step ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}" data-slot="${m.slot}">
        <div class="step-badge-circle">${isDone ? '✓' : m.icon}</div>
        <div class="step-info">
          <div class="step-title">${escapeHtml(m.title)}</div>
          <div class="step-meta">${escapeHtml(m.duration)} · ${isDone ? '已完成' : '點此直接開始'}</div>
        </div>
        <span class="step-arrow">›</span>
      </button>
    `;
  }).join('');

  pathEl.querySelectorAll('.path-step').forEach((btn, idx) => {
    btn.onclick = () => missions[idx].action();
  });
}

function renderPracticeTab() {
  document.querySelectorAll('#practiceFilterChips .filter-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.pcat === practiceCat);
  });

  const items = SCENARIO_LIBRARY.filter(item => practiceCat === 'all' || item.cat === practiceCat);
  const grid = document.getElementById('scenarioGrid');

  grid.innerHTML = items.map(item => {
    if (item.type === 'link') {
      return `
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener" class="scenario-card">
          <div>
            <span class="tag">${escapeHtml(item.badge)}</span>
            <h3 class="scenario-title">${escapeHtml(item.title)}</h3>
            <p class="scenario-sub">${escapeHtml(item.sub)}</p>
          </div>
          <span style="font-size:0.8rem; font-weight:700; color:var(--brand-primary);">前往外部觀看 ↗</span>
        </a>
      `;
    }
    return `
      <button type="button" class="scenario-card" data-scid="${item.id}">
        <div>
          <span class="tag ${item.cat === 'exam' ? 'tag-amber' : ''}">${escapeHtml(item.badge)}</span>
          <h3 class="scenario-title">${escapeHtml(item.title)}</h3>
          <p class="scenario-sub">${escapeHtml(item.sub)}</p>
        </div>
        <span style="font-size:0.8rem; font-weight:700; color:var(--brand-primary);">▶ 點擊開始練習</span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('button[data-scid]').forEach(btn => {
    btn.onclick = () => {
      const sc = SCENARIO_LIBRARY.find(x => x.id === btn.dataset.scid);
      if (!sc) return;
      if (sc.type === 'reader') {
        openReaderPlayer(sc.readerKey, 'read', true);
      } else if (sc.type === 'voice') {
        openVoicePlayer({
          stage: sc.stage,
          topic: sc.topic,
          persona: sc.persona,
          blind: sc.blind,
          timerSec: sc.timerSec,
          title: sc.title
        }, 'voice');
      }
    };
  });
}

function getAllCards() {
  return [...(state.customCards || []), ...BUILTIN_CARDS];
}

function renderReviewTab() {
  const all = getAllCards();
  const unmastered = all.filter(c => !state.masteredIds[c.id]).length;
  const mastered = all.length - unmastered;
  document.getElementById('deckStatsLabel').textContent = `待熟記 ${unmastered} 張 · 已掌握 ${mastered} 張`;

  document.querySelectorAll('#vocabFilterChips .filter-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.vcat === vocabCat);
  });

  const catNames = { toeic: '🎯 多益 900+', semi: '設備製程', rca: '異常排查', concall: '會議攻防', ai: '✨ AI 新增' };
  const filtered = all.filter(c => vocabCat === 'all' || c.cat === vocabCat);
  prefetchWordAudio(filtered.map(c => c.term));

  const listEl = document.getElementById('vocabCompactList');
  listEl.innerHTML = filtered.map(c => {
    const exp = !!expandedVocabIds[c.id];
    const isDone = !!state.masteredIds[c.id];
    return `
      <div class="vocab-row" data-vid="${c.id}">
        <div class="vocab-row-top">
          <div style="min-width:0;">
            <span class="tag ${c.cat === 'ai' ? 'tag-amber' : ''}" style="margin-bottom:4px;">${catNames[c.cat] || '實戰詞彙'}</span>
            <div class="vocab-term-line">
              <span class="vocab-term">${escapeHtml(c.term)}</span>
              ${c.ipa ? `<span class="vocab-ipa">${escapeHtml(c.ipa)}</span>` : ''}
            </div>
            <div class="vocab-zh">${escapeHtml(c.zh)}</div>
          </div>
          <div style="display:flex; gap:6px; flex-shrink:0;">
            <button type="button" class="icon-circle-btn speak-word-btn" data-term="${escapeHtml(c.term)}" title="單字發音（連按兩下慢速）" aria-label="單字發音">🔊</button>
            <button type="button" class="btn ${isDone ? 'btn-soft' : 'btn-secondary'} btn-sm toggle-master-btn" data-id="${c.id}">
              ${isDone ? '已熟 ✓' : '待練'}
            </button>
          </div>
        </div>
        ${exp ? `
          <div class="vocab-ex">
            <div>"${escapeHtml(c.ex)}"</div>
            <div class="vocab-ex-footer">
              <button type="button" class="btn btn-soft btn-sm speak-ex-btn" data-ex="${escapeHtml(c.ex)}" style="min-height:28px; padding:3px 10px; font-family:var(--font-sans);">🔊 聽整句例句</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  const upgEl = document.getElementById('upgradesSegmentPanel');
  if (!state.upgradeNotes || state.upgradeNotes.length === 0) {
    upgEl.innerHTML = `
      <div class="hero-card" style="text-align:center; box-shadow:none;">
        <p class="hero-desc">尚無口說升級紀錄。完成任一場 AI 口說練習並點選「✨ 結束並存 3 重點」，系統會自動把你的句子改寫為外商工程師道地講法存進這裡！</p>
      </div>
    `;
  } else {
    upgEl.innerHTML = state.upgradeNotes.map(n => `
      <div class="upgrade-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.74rem; color:var(--text-muted);">${escapeHtml(n.date || '')}</span>
          <button type="button" class="btn btn-soft btn-sm speak-upg-btn" data-text="${escapeHtml(n.upgraded)}" style="min-height:28px; padding:3px 9px;">🔊 聽道地講法</button>
        </div>
        <div style="font-size:0.83rem; color:var(--text-secondary);">❌ 原句：${escapeHtml(n.original)}</div>
        <div style="font-size:0.92rem; font-weight:700; color:var(--brand-primary);">✅ 升級：${escapeHtml(n.upgraded)}</div>
        <div style="font-size:0.78rem; color:var(--text-secondary);">💡 ${escapeHtml(n.reasonZh)}</div>
      </div>
    `).join('');
  }
}

/* ==========================================================================
   FULL-SCREEN PRACTICE PLAYER (#playerOverlay)
   ========================================================================== */

function openOverlayShell() {
  player.open = true;
  player.sessionStartHHMM = getNowHHMM();
  document.body.classList.add('player-open');
  document.getElementById('playerOverlay').classList.add('open');
}

function closePlayer() {
  stopSpeaking();
  clearPlayerTimers();
  if (isRecordingAudio && mediaRecorder) {
    try { mediaRecorder.stop(); } catch (_) {}
  }
  player.open = false;
  document.body.classList.remove('player-open');
  document.getElementById('playerOverlay').classList.remove('open');
}

function clearPlayerTimers() {
  if (player.clockId) {
    clearInterval(player.clockId);
    player.clockId = null;
  }
  if (recTimerId) {
    clearInterval(recTimerId);
    recTimerId = null;
  }
}

/* -------------------- Mode A: Santa TOEIC Step-by-Step Reader & Quiz -------------------- */

async function openReaderPlayer(readerKey, missionSlot = 'read', forceNew = false) {
  player.mode = 'reader';
  player.readerKey = readerKey;
  player.missionSlot = missionSlot;
  player.stepIdx = 0;
  player.quizAnswers = {};
  player.peekOpen = false;
  openOverlayShell();

  const todayKey = `${getTodayStr()}_${readerKey}`;

  // Use today's cached AI passage unless forceNew is requested
  if (!forceNew && state.cachedDailyPassage && state.cachedDailyPassage.dateKey === todayKey) {
    player.passage = state.cachedDailyPassage.data;
    player.loading = false;
    renderReaderStep();
    return;
  }

  // If user has API Key, auto-generate fresh daily non-repeating questions!
  if (getApiKey()) {
    await generateFreshPassageInPlayer(readerKey, todayKey);
  } else {
    // Instant zero-key fallback so new users never hit a wall
    player.passage = readerKey.startsWith('TOEIC') ? OFFLINE_PASSAGES.TOEIC_P5 : OFFLINE_PASSAGES.SEMI_BRIEF;
    player.loading = false;
    renderReaderStep();
  }
}

async function generateFreshPassageInPlayer(readerKey, todayKey) {
  player.loading = true;
  renderReaderStep();

  const schema = {
    type: 'OBJECT',
    properties: {
      title: { type: 'STRING' },
      body: { type: 'STRING' },
      takeawayZh: { type: 'STRING' },
      quizzes: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            q: { type: 'STRING' },
            options: { type: 'ARRAY', items: { type: 'STRING' } },
            answerIdx: { type: 'INTEGER' },
            expZh: { type: 'STRING' }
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
            ipa: { type: 'STRING', description: 'American IPA phonetic transcription in slashes plus part-of-speech, e.g. "/dɪˈspætʃ/ v./n."' },
            zh: { type: 'STRING' },
            ex: { type: 'STRING' }
          },
          required: ['term', 'ipa', 'zh', 'ex']
        }
      }
    },
    required: ['title', 'body', 'takeawayZh', 'quizzes', 'terms']
  };

  const avoidStr = (state.recentTopics || []).slice(0, 8).join('; ');
  const avoidClause = avoidStr ? ` Ensure fresh variety and avoid repeating these recent titles/angles: [${avoidStr}].` : '';

  let prompt = '';
  let badge = '✨ AI 今日專屬出題';

  if (readerKey === 'TOEIC_P5') {
    badge = '🎯 多益 900+ Part 5 秒殺特訓';
    prompt = `Generate a fresh New TOEIC 900+ Gold Certificate drill set in a tech/manufacturing workplace context (date seed: ${Date.now()}).${avoidClause} In "body", write a crisp 95-word internal notice or email. In "quizzes", create 3 challenging Part 5 incomplete-sentence questions (testing part-of-speech 5-second solving, conjunction vs preposition traps, or advanced business collocations) with 4 options labeled (A)-(D), exact 0-3 answerIdx, and Traditional Chinese speed-solving tips in expZh. Put key grammar summary in takeawayZh (starting with 💡) and 3 high-value TOEIC vocabulary/paraphrasing items (with American IPA in "ipa") in "terms".`;
  } else if (readerKey === 'TOEIC_P7') {
    badge = '🎯 多益 900+ Part 7 雙篇閱讀';
    prompt = `Generate a fresh New TOEIC Part 7 Double-Passage set (~185 words total in "body", e.g. Email 1 + Email 2 / Schedule) in a global electronics or equipment company.${avoidClause} In "quizzes", write 2 high-scoring questions requiring cross-referencing both passages and synonym paraphrasing, 4 options (A)-(D), exact 0-3 answerIdx, and Traditional Chinese explanations. Include takeawayZh (starting with 💡) and 3 key TOEIC terms (with American IPA in "ipa") in "terms".`;
  } else if (readerKey === 'VENDOR_TEST') {
    badge = '🧪 外商適性英檢（領思風格）';
    prompt = `Generate a corporate Cambridge Linguaskill / foreign vendor English reading & cloze passage (~165 words in "body") set in a semiconductor vendor workplace.${avoidClause} Include 2 nuanced multiple-choice questions (4 options A-D), Traditional Chinese takeawayZh, and 3 workplace terms (with American IPA in "ipa") in "terms".`;
  } else {
    badge = '🔬 半導體外商技術精讀';
    prompt = `Write a crisp 175-word semiconductor equipment brief on "${readerKey}" in authentic ASML / Applied Materials / Lam Research engineering style for a STEM engineer new to fabs.${avoidClause} Include 2 multiple-choice comprehension questions (4 options A-D), Traditional Chinese engineering takeawayZh (starting with 💡), and 3 essential fab terms (with American IPA in "ipa") in "terms".`;
  }

  try {
    const res = await callGemini({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      jsonSchema: schema
    });

    const data = {
      topicBadge: badge,
      title: res.title,
      body: res.body,
      takeawayZh: res.takeawayZh,
      quizzes: (res.quizzes || []).slice(0, 3),
      terms: (res.terms || []).slice(0, 3)
    };

    state.recentTopics = [res.title, ...(state.recentTopics || [])].slice(0, 15);
    state.cachedDailyPassage = { dateKey: todayKey, data };
    saveState();
    player.passage = data;
  } catch (err) {
    showToast(err.message);
    player.passage = readerKey.startsWith('TOEIC') ? OFFLINE_PASSAGES.TOEIC_P5 : OFFLINE_PASSAGES.SEMI_BRIEF;
  } finally {
    player.loading = false;
    renderReaderStep();
  }
}

function renderReaderStep() {
  const stageEl = document.getElementById('playerStage');
  const dockEl = document.getElementById('playerDockInner');
  const utilBtn = document.getElementById('playerUtilityBtn');

  if (player.loading) {
    document.getElementById('playerProgressFill').style.width = '15%';
    document.getElementById('playerStepLabel').textContent = 'AI 即時命題中...';
    utilBtn.style.display = 'none';
    stageEl.innerHTML = `
      <div class="passage-sheet" style="text-align:center; padding:42px 20px;">
        <div style="font-size:2rem; margin-bottom:10px;">✨</div>
        <h3 style="margin:0 0 6px; font-size:1.05rem;">正在為你生成今日不重複新題組...</h3>
        <p style="margin:0; font-size:0.84rem; color:var(--text-secondary);">自動避開近期考點，約需 2–4 秒</p>
      </div>
    `;
    dockEl.innerHTML = `<button type="button" class="btn btn-secondary btn-block" disabled>請稍候...</button>`;
    return;
  }

  const art = player.passage || OFFLINE_PASSAGES.TOEIC_P5;
  const quizzes = art.quizzes || [];
  const totalSteps = quizzes.length + 2; // 0: Passage, 1..Q: Quizzes, Q+1: Harvest
  const pct = Math.round(((player.stepIdx + 1) / totalSteps) * 100);

  document.getElementById('playerProgressFill').style.width = `${pct}%`;
  document.getElementById('playerStepLabel').textContent = `步驟 ${player.stepIdx + 1} / ${totalSteps}`;

  utilBtn.style.display = 'inline-flex';
  utilBtn.textContent = '🔊 朗讀全文';
  utilBtn.onclick = () => speakEnglish(`${art.title}. ${art.body}`);

  // STEP 0: Clean Passage Screen (Zero Spoilers!)
  if (player.stepIdx === 0) {
    stageEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <span class="tag">${escapeHtml(art.topicBadge)}</span>
        <button id="regenPassageBtn" type="button" class="shuffle-link">🔄 換一題新文章</button>
      </div>
      <div class="passage-sheet">
        <h2 style="margin:0 0 12px; font-size:1.08rem; line-height:1.4;">${escapeHtml(art.title)}</h2>
        <div class="passage-text">${escapeHtml(art.body)}</div>
      </div>
    `;
    document.getElementById('regenPassageBtn').onclick = () => {
      if (!getApiKey()) {
        openSettingsModal();
        showToast('連結免費 Gemini API Key 即可無限生成新題！');
        return;
      }
      openReaderPlayer(player.readerKey, player.missionSlot, true);
    };
    dockEl.innerHTML = `
      <button id="toQuizStepBtn" type="button" class="btn btn-primary btn-block">
        開始作答（共 ${quizzes.length} 題） →
      </button>
    `;
    document.getElementById('toQuizStepBtn').onclick = () => {
      stopSpeaking();
      player.stepIdx = 1;
      stageEl.scrollTop = 0;
      renderReaderStep();
    };
    return;
  }

  // STEPS 1..Q: 1 Question Per Screen (Santa TOEIC Flow)
  if (player.stepIdx >= 1 && player.stepIdx <= quizzes.length) {
    const qIdx = player.stepIdx - 1;
    const qz = quizzes[qIdx];
    const picked = player.quizAnswers[qIdx];
    const answered = typeof picked === 'number';

    stageEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="tag">第 ${qIdx + 1} / ${quizzes.length} 題</span>
        <button id="togglePeekBtn" type="button" class="btn btn-secondary btn-sm">
          ${player.peekOpen ? '▲ 收起原文' : '📄 查看原文'}
        </button>
      </div>
      ${player.peekOpen ? `<div class="peek-passage-box">${escapeHtml(art.body)}</div>` : ''}
      <div class="mc-question">${escapeHtml(qz.q)}</div>
      <div class="mc-options">
        ${(qz.options || []).map((opt, oIdx) => {
          let cls = 'mc-opt-btn';
          if (answered) {
            if (oIdx === qz.answerIdx) cls += ' correct';
            else if (oIdx === picked) cls += ' wrong';
          }
          return `<button type="button" class="${cls}" data-oidx="${oIdx}">${escapeHtml(opt)}</button>`;
        }).join('')}
      </div>
      ${answered ? `
        <div class="explain-drawer">
          <strong style="color:${picked === qz.answerIdx ? 'var(--status-ok)' : 'var(--status-danger)'};">
            ${picked === qz.answerIdx ? '✅ 答對了！' : '❌ 差一點點！'}
          </strong>
          <div style="margin-top:4px; color:var(--text-secondary);">${escapeHtml(qz.expZh || '')}</div>
        </div>
      ` : ''}
    `;

    document.getElementById('togglePeekBtn').onclick = () => {
      player.peekOpen = !player.peekOpen;
      renderReaderStep();
    };

    stageEl.querySelectorAll('.mc-opt-btn').forEach(btn => {
      btn.onclick = () => {
        player.quizAnswers[qIdx] = Number(btn.dataset.oidx);
        renderReaderStep();
      };
    });

    const isLastQ = player.stepIdx === quizzes.length;
    dockEl.innerHTML = `
      <button id="nextQuizBtn" type="button" class="btn btn-primary btn-block" ${!answered ? 'disabled' : ''}>
        ${!answered ? '請點選上方選項作答' : (isLastQ ? '查看奪金解析與必學單字 →' : '下一題 →')}
      </button>
    `;
    document.getElementById('nextQuizBtn').onclick = () => {
      player.peekOpen = false;
      player.stepIdx++;
      stageEl.scrollTop = 0;
      renderReaderStep();
    };
    return;
  }

  // FINAL STEP: Key Takeaway & 1-Tap Term Harvest + Auto-Streak
  stageEl.innerHTML = `
    <span class="tag tag-ok">🎉 作答完成 · 重點收穫</span>
    <div class="passage-sheet">
      <div style="font-size:0.9rem; line-height:1.65;">${escapeHtml(art.takeawayZh)}</div>
    </div>
    <div class="section-label">本篇必學詞彙（點 🔊 聽單字，連按兩下慢速音節）</div>
    <div style="display:flex; flex-direction:column; gap:8px;">
      ${(art.terms || []).map(t => `
        <div class="vocab-row" style="cursor:default;">
          <div class="vocab-row-top">
            <div>
              <div class="vocab-term-line">
                <span class="vocab-term">${escapeHtml(t.term)}</span>
                ${t.ipa ? `<span class="vocab-ipa">${escapeHtml(t.ipa)}</span>` : ''}
              </div>
              <div class="vocab-zh">${escapeHtml(t.zh)}</div>
            </div>
            <button type="button" class="icon-circle-btn harvest-word-btn" data-term="${escapeHtml(t.term)}" aria-label="單字發音">🔊</button>
          </div>
          <div class="vocab-ex">
            <div>"${escapeHtml(t.ex)}"</div>
            <div class="vocab-ex-footer">
              <button type="button" class="btn btn-soft btn-sm harvest-ex-btn" data-ex="${escapeHtml(t.ex)}" style="min-height:28px; padding:3px 10px; font-family:var(--font-sans);">🔊 聽整句例句</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  prefetchWordAudio((art.terms || []).map(t => t.term));

  stageEl.querySelectorAll('.harvest-word-btn').forEach(b => {
    b.onclick = () => speakWord(b.dataset.term);
  });
  stageEl.querySelectorAll('.harvest-ex-btn').forEach(b => {
    b.onclick = () => speakEnglish(b.dataset.ex);
  });

  dockEl.innerHTML = `
    <button id="finishReaderBtn" type="button" class="btn btn-primary btn-block">
      🎉 一鍵收藏字卡並完成今日打卡
    </button>
  `;
  document.getElementById('finishReaderBtn').onclick = () => {
    (art.terms || []).forEach((t, idx) => {
      const exists = getAllCards().some(c => c.term.toLowerCase() === t.term.toLowerCase());
      if (!exists) {
        state.customCards.unshift({
          id: 'ai_' + Date.now() + '_' + idx,
          cat: 'ai',
          term: t.term,
          ipa: t.ipa || '',
          zh: t.zh,
          ex: t.ex
        });
      }
    });
    completeMissionAndStreak(player.missionSlot || 'read');
    closePlayer();
  };
}

/* -------------------- Mode B: Speak-Style AI Voice Call Player -------------------- */

const VOICE_TURN_SCHEMA = {
  type: 'OBJECT',
  properties: {
    userTranscript: { type: 'STRING' },
    coachTip: { type: 'STRING' },
    managerReply: { type: 'STRING' }
  },
  required: ['userTranscript', 'coachTip', 'managerReply']
};

function buildVoiceSystemPrompt(cfg) {
  const directives = {
    toeic_warmup: `Scenario: TOEIC 900+ Listening & Speaking Revival on "${cfg.topic}". Speak a realistic 2-3 sentence workplace announcement/voicemail, then ask 1 implied-meaning question or ask the user to summarize the schedule/action change in 1-2 sentences.`,
    versant: `Scenario: Versant / Cambridge Linguaskill "Sentence Repeat" test on "${cfg.topic}". In "managerReply", output ONLY ONE natural 13-to-17-word workplace/engineering sentence for the user to repeat verbatim (no extra intro words). On subsequent turns, evaluate word-for-word accuracy in "coachTip" (Traditional Chinese) and output the next new sentence in "managerReply".`,
    hirevue: `Scenario: Foreign semiconductor vendor HireVue 90-Second Timed Video Interview on "${cfg.topic}". Ask 1 realistic HireVue behavioral or troubleshooting question. Evaluate STAR/PREP conciseness in "coachTip" (Traditional Chinese + 1 upgraded power sentence) and ask 1 follow-up in "managerReply".`,
    p1: `Scenario: 60-second structured semiconductor explanation on "${cfg.topic}". Push the user to explain using [Conclusion -> Mechanism -> Fab Impact] and ask 1 realistic what-if follow-up.`,
    p2: `Scenario: Urgent Tool Down escalation call on "${cfg.topic}". Train the user to report in 4 steps: [Symptom & Impact -> Containment & Ruled Out -> Hypothesis -> Next Step & ETA].`,
    p3: `Scenario: Tense cross-border con-call on "${cfg.topic}". Push the user (e.g., ask to skip chamber conditioning to save time) so they practice empathizing and pushing back firmly with SOP/yield risk.`,
    p4: `Scenario: Foreign equipment vendor (ASML/AMAT/Lam/KLA) job interview for FSE/CSE/PE focusing on "${cfg.topic}". Probe STAR individual actions, root-cause verification, and safety discipline.`,
    fb: `Scenario: Warm 5-minute overtime low-battery check-in. Ask the user to casually share 1 thing they worked on or learned today in 60 seconds, then encourage them warmly.`
  };

  return `You are acting as a ${cfg.persona}.\n${directives[cfg.stage] || directives.toeic_warmup}\n` +
    `RULES:\n- Keep "managerReply" concise and natural (1 to 3 sentences max) like a real voice call.\n` +
    `- Put 1 brief Traditional Chinese + upgraded English tip in "coachTip" when the user's phrasing can be improved (or "" on the opening turn).`;
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

async function openVoicePlayer(cfg, missionSlot = 'voice') {
  if (!getApiKey()) {
    openSettingsModal();
    showToast('請先連結免費 Gemini API Key 即可開啟語音通話！');
    return;
  }

  player.mode = 'voice';
  player.voiceCfg = cfg;
  player.missionSlot = missionSlot;
  player.chatHistory = [];
  player.showTextInput = false;
  player.elapsedSec = 0;
  player.countdownSec = cfg.timerSec || 0;
  state.blindListen = !!cfg.blind;
  openOverlayShell();

  clearPlayerTimers();
  player.clockId = setInterval(() => {
    player.elapsedSec++;
    if (player.countdownSec > 0) {
      player.countdownSec--;
    }
    updateVoiceHeaderClock();
  }, 1000);

  renderVoiceStage('⏳ 考官／主管正在撥入通話...');

  try {
    const res = await callGemini({
      systemInstruction: buildVoiceSystemPrompt(cfg),
      contents: [{ role: 'user', parts: [{ text: 'Start our call now with your opening prompt in character.' }] }],
      jsonSchema: VOICE_TURN_SCHEMA
    });
    player.chatHistory.push({ role: 'model', text: res.managerReply, coachTip: '', revealed: false });
    renderVoiceStage();
    speakEnglish(res.managerReply);
  } catch (err) {
    showToast(err.message);
    renderVoiceStage();
  }
}

function updateVoiceHeaderClock() {
  if (!player.open || player.mode !== 'voice') return;
  const lbl = document.getElementById('playerStepLabel');
  const fill = document.getElementById('playerProgressFill');
  if (player.voiceCfg?.timerSec > 0) {
    lbl.textContent = `🎥 HireVue 倒數 ${formatClock(player.countdownSec)}`;
    const pct = ((player.voiceCfg.timerSec - player.countdownSec) / player.voiceCfg.timerSec) * 100;
    fill.style.width = `${Math.min(100, Math.max(5, pct))}%`;
  } else {
    const userTurns = player.chatHistory.filter(m => m.role === 'user').length;
    lbl.textContent = `通話 ${formatClock(player.elapsedSec)} · 已對答 ${userTurns} 輪`;
    fill.style.width = `${Math.min(100, 20 + userTurns * 20)}%`;
  }
}

function renderVoiceStage(statusHint = '') {
  updateVoiceHeaderClock();
  const utilBtn = document.getElementById('playerUtilityBtn');
  utilBtn.style.display = 'inline-flex';
  utilBtn.classList.toggle('active', !!state.blindListen);
  utilBtn.textContent = state.blindListen ? '👂 盲測 ON' : '👂 盲測 OFF';
  utilBtn.onclick = () => {
    state.blindListen = !state.blindListen;
    saveState();
    renderVoiceStage();
  };

  const stageEl = document.getElementById('playerStage');
  const dockEl = document.getElementById('playerDockInner');

  if (player.chatHistory.length === 0) {
    stageEl.innerHTML = `
      <div class="call-persona-card">
        <div>
          <span class="tag">🎙️ 真人感語音對練</span>
          <div style="font-weight:800; margin-top:4px;">${escapeHtml(player.voiceCfg?.title || 'AI 語音實戰')}</div>
        </div>
      </div>
      <div class="passage-sheet" style="text-align:center; padding:36px 16px; color:var(--text-secondary);">
        ${escapeHtml(statusHint || '點擊下方麥克風開始對話')}
      </div>
    `;
  } else {
    stageEl.innerHTML = `
      <div class="call-persona-card">
        <div style="font-size:0.84rem; font-weight:700;">${escapeHtml(player.voiceCfg?.title || '')}</div>
      </div>
      ${player.chatHistory.map((m, idx) => {
        if (m.role === 'user') {
          return `<div class="call-bubble-user">${escapeHtml(m.text)}</div>`;
        }
        const masked = state.blindListen && !m.revealed;
        return `
          <div style="display:flex; flex-direction:column; gap:8px;">
            <div class="call-Bubble-ai">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span style="font-size:0.74rem; font-weight:700; color:var(--text-muted);">AI 考官／外商主管</span>
                <button type="button" class="btn btn-secondary btn-sm replay-ai-btn" data-idx="${idx}" style="min-height:28px; padding:3px 9px;">🔊 重聽</button>
              </div>
              ${masked
                ? `<div class="blind-blur-box reveal-ai-btn" data-idx="${idx}">👂 純聽力盲測中（點擊偷看英文字幕）</div>`
                : `<div>${escapeHtml(m.text)}</div>`
              }
            </div>
            ${m.coachTip ? `<div class="coach-feedback-box">💡 教練即時微調：${escapeHtml(m.coachTip)}</div>` : ''}
          </div>
        `;
      }).join('')}
    `;

    stageEl.querySelectorAll('.replay-ai-btn').forEach(b => {
      b.onclick = () => {
        const msg = player.chatHistory[Number(b.dataset.idx)];
        if (msg) speakEnglish(msg.text);
      };
    });
    stageEl.querySelectorAll('.reveal-ai-btn').forEach(b => {
      b.onclick = () => {
        const msg = player.chatHistory[Number(b.dataset.idx)];
        if (msg) {
          msg.revealed = true;
          renderVoiceStage();
        }
      };
    });
    stageEl.scrollTop = stageEl.scrollHeight;
  }

  dockEl.innerHTML = `
    ${player.showTextInput ? `
      <div style="display:flex; gap:8px; margin-bottom:4px;">
        <input id="voiceTextFallbackInput" type="text" class="input" placeholder="輸入英文或用鍵盤聽寫..." />
        <button id="voiceTextSendBtn" type="button" class="btn btn-primary" style="flex-shrink:0;">送出</button>
      </div>
    ` : ''}
    <button id="giantMicBtn" type="button" class="giant-mic-btn ${isRecordingAudio ? 'recording' : ''}">
      ${isRecordingAudio ? `⏹ 說完點此送出 (${formatClock(recSec)})` : '🎙️ 點一下開始說英文'}
    </button>
    <div class="dock-sub-links">
      <button id="toggleKeyboardBtn" type="button" class="shuffle-link">
        ${player.showTextInput ? '隱藏鍵盤' : '⌨️ 不方便開口？改用打字'}
      </button>
      <button id="finishCallBtn" type="button" class="shuffle-link" style="color:var(--accent-amber); font-weight:700;">
        ✨ 結束並存 3 句升級卡
      </button>
    </div>
  `;

  document.getElementById('giantMicBtn').onclick = toggleVoiceRecordingInPlayer;
  document.getElementById('toggleKeyboardBtn').onclick = () => {
    player.showTextInput = !player.showTextInput;
    renderVoiceStage();
  };
  document.getElementById('finishCallBtn').onclick = finishVoiceCallAndExtract;

  if (player.showTextInput) {
    const inp = document.getElementById('voiceTextFallbackInput');
    const sBtn = document.getElementById('voiceTextSendBtn');
    const submit = () => sendVoiceTextTurn(inp.value);
    sBtn.onclick = submit;
    inp.onkeydown = (e) => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        submit();
      }
    };
  }
}

async function sendVoiceTextTurn(text) {
  const clean = (text || '').trim();
  if (!clean) return;
  stopSpeaking();
  player.chatHistory.push({ role: 'user', text: clean });
  if (player.voiceCfg?.timerSec > 0) player.countdownSec = player.voiceCfg.timerSec;
  renderVoiceStage();

  const micBtn = document.getElementById('giantMicBtn');
  if (micBtn) {
    micBtn.disabled = true;
    micBtn.textContent = '⏳ 考官分析與回覆中...';
  }

  try {
    const contents = player.chatHistory.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));
    const res = await callGemini({
      systemInstruction: buildVoiceSystemPrompt(player.voiceCfg),
      contents,
      jsonSchema: VOICE_TURN_SCHEMA
    });
    player.chatHistory.push({ role: 'model', text: res.managerReply, coachTip: res.coachTip || '', revealed: false });
    renderVoiceStage();
    speakEnglish(res.managerReply);
  } catch (err) {
    showToast(err.message);
    renderVoiceStage();
  }
}

async function toggleVoiceRecordingInPlayer() {
  stopSpeaking();

  if (isRecordingAudio && mediaRecorder) {
    mediaRecorder.stop();
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    player.showTextInput = true;
    renderVoiceStage();
    showToast('此環境不支援錄音，已切換為鍵盤／聽寫輸入');
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mimeList = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
    const mime = mimeList.find(m => window.MediaRecorder?.isTypeSupported?.(m)) || '';
    mediaRecorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    audioChunks = [];

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) audioChunks.push(e.data);
    };

    mediaRecorder.onstop = async () => {
      isRecordingAudio = false;
      clearInterval(recTimerId);
      stream.getTracks().forEach(t => t.stop());

      const micBtn = document.getElementById('giantMicBtn');
      if (micBtn) {
        micBtn.classList.remove('recording');
        micBtn.disabled = true;
        micBtn.textContent = '⏳ 聽取你的發音與邏輯中...';
      }

      try {
        const cleanMime = (mediaRecorder.mimeType || 'audio/webm').split(';')[0];
        const blob = new Blob(audioChunks, { type: cleanMime });
        const b64 = await blobToBase64(blob);

        const contents = player.chatHistory.map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        }));
        contents.push({
          role: 'user',
          parts: [
            { text: 'Transcribe my spoken English audio into "userTranscript", give a concise Traditional Chinese + English phrasing improvement in "coachTip", and reply in character in "managerReply".' },
            { inlineData: { mimeType: cleanMime, data: b64 } }
          ]
        });

        const res = await callGemini({
          systemInstruction: buildVoiceSystemPrompt(player.voiceCfg),
          contents,
          jsonSchema: VOICE_TURN_SCHEMA
        });

        player.chatHistory.push({ role: 'user', text: (res.userTranscript || '').trim() || '(已傳送語音回答)' });
        player.chatHistory.push({ role: 'model', text: res.managerReply, coachTip: res.coachTip || '', revealed: false });
        if (player.voiceCfg?.timerSec > 0) player.countdownSec = player.voiceCfg.timerSec;
        renderVoiceStage();
        speakEnglish(res.managerReply);
      } catch (err) {
        showToast(err.message);
        renderVoiceStage();
      }
    };

    mediaRecorder.start();
    isRecordingAudio = true;
    recSec = 0;
    renderVoiceStage();
    recTimerId = setInterval(() => {
      recSec++;
      const btn = document.getElementById('giantMicBtn');
      if (btn && isRecordingAudio) {
        btn.textContent = `⏹ 說完點此送出 (${formatClock(recSec)})`;
      }
      if (player.voiceCfg?.timerSec > 0 && recSec >= player.voiceCfg.timerSec && isRecordingAudio) {
        mediaRecorder.stop();
      }
    }, 1000);
  } catch (err) {
    showToast('無法取得麥克風權限：' + err.message);
  }
}

async function finishVoiceCallAndExtract() {
  stopSpeaking();
  const userTurns = player.chatHistory.filter(m => m.role === 'user');
  if (userTurns.length === 0) {
    closePlayer();
    return;
  }

  const finishBtn = document.getElementById('finishCallBtn');
  if (finishBtn) {
    finishBtn.disabled = true;
    finishBtn.textContent = '⏳ 正在萃取 3 句升級與字卡...';
  }

  const schema = {
    type: 'OBJECT',
    properties: {
      upgrades: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: { original: { type: 'STRING' }, upgraded: { type: 'STRING' }, reasonZh: { type: 'STRING' } },
          required: ['original', 'upgraded', 'reasonZh']
        }
      },
      newCards: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            term: { type: 'STRING' },
            ipa: { type: 'STRING', description: 'American IPA phonetic transcription in slashes plus part-of-speech, e.g. "/dɪˈspætʃ/ v./n."' },
            zh: { type: 'STRING' },
            ex: { type: 'STRING' }
          },
          required: ['term', 'ipa', 'zh', 'ex']
        }
      }
    },
    required: ['upgrades', 'newCards']
  };

  const transcript = player.chatHistory.map(m => `${m.role === 'user' ? 'Learner' : 'Coach'}: ${m.text}`).join('\n');

  try {
    const res = await callGemini({
      contents: [{
        role: 'user',
        parts: [{
          text: `Review our voice session transcript:\n\n${transcript}\n\n1. Upgrade up to 3 sentences spoken by Learner into natural, high-impact TOEIC 900+ / foreign semiconductor engineer English (explain why in Traditional Chinese in reasonZh).\n2. Extract 3 key phrases/terms from this session into flashcards (with American IPA in "ipa").`
        }]
      }],
      jsonSchema: schema
    });

    const today = getTodayStr();
    (res.upgrades || []).forEach(u => {
      state.upgradeNotes.unshift({ date: today, original: u.original, upgraded: u.upgraded, reasonZh: u.reasonZh });
    });
    state.upgradeNotes = state.upgradeNotes.slice(0, 35);

    (res.newCards || []).forEach((c, i) => {
      const exists = getAllCards().some(x => x.term.toLowerCase() === c.term.toLowerCase());
      if (!exists) {
        state.customCards.unshift({ id: 'ai_' + Date.now() + '_' + i, cat: 'ai', term: c.term, ipa: c.ipa || '', zh: c.zh, ex: c.ex });
      }
    });

    completeMissionAndStreak(player.missionSlot || 'voice');
    closePlayer();
    switchTab('review');
    setReviewSegment('upgrades');
  } catch (err) {
    showToast(err.message);
    if (finishBtn) {
      finishBtn.disabled = false;
      finishBtn.textContent = '✨ 結束並存 3 句升級卡';
    }
  }
}

/* -------------------- Mode C: Quizlet-Style 10-Card Flip Deck -------------------- */

function openFlipDeckPlayer(missionSlot = 'cards') {
  player.mode = 'flip';
  player.missionSlot = missionSlot;
  player.flipped = false;
  player.deckIdx = 0;

  const isToeic = state.phase === '1' || state.phase === '2';
  const all = getAllCards();
  const preferred = all.filter(c => !state.masteredIds[c.id] && (isToeic ? (c.cat === 'toeic' || c.cat === 'ai') : c.cat !== 'toeic'));
  const restUnmastered = all.filter(c => !state.masteredIds[c.id] && !preferred.includes(c));
  const masteredPool = all.filter(c => !!state.masteredIds[c.id]);

  player.deck = [...preferred, ...restUnmastered, ...masteredPool].slice(0, 10);
  prefetchWordAudio(player.deck.map(c => c.term));
  openOverlayShell();
  renderFlipDeckStep();
}

function renderFlipDeckStep() {
  const utilBtn = document.getElementById('playerUtilityBtn');
  const stageEl = document.getElementById('playerStage');
  const dockEl = document.getElementById('playerDockInner');

  if (player.deckIdx >= player.deck.length) {
    completeMissionAndStreak(player.missionSlot || 'cards');
    closePlayer();
    return;
  }

  const card = player.deck[player.deckIdx];
  const pct = Math.round(((player.deckIdx + 1) / player.deck.length) * 100);
  document.getElementById('playerProgressFill').style.width = `${pct}%`;
  document.getElementById('playerStepLabel').textContent = `字卡 ${player.deckIdx + 1} / ${player.deck.length}`;

  utilBtn.style.display = 'inline-flex';
  utilBtn.textContent = '🐢 慢速單字';
  utilBtn.onclick = () => speakWord(card.term, true);

  const catNames = { toeic: '🎯 多益 900+ 同義替換', semi: '🔬 設備製程', rca: '🚨 異常排查', concall: '🌍 會議攻防', ai: '✨ AI 專屬新增' };

  stageEl.innerHTML = `
    <div id="activeFlipCard" class="flip-deck-card">
      <span class="tag">${catNames[card.cat] || '核心詞彙'}</span>
      ${!player.flipped ? `
        <div class="flip-term-big">${escapeHtml(card.term)}</div>
        ${card.ipa ? `<div class="vocab-ipa" style="font-size:0.95rem;">${escapeHtml(card.ipa)}</div>` : ''}
        <div style="display:flex; gap:8px; margin-top:6px;">
          <button id="flipSpeakWordBtn" type="button" class="btn btn-soft btn-sm">🔊 單字發音</button>
          <button id="flipSpeakSlowBtn" type="button" class="btn btn-secondary btn-sm">🐢 慢速音節</button>
        </div>
        <span style="font-size:0.8rem; color:var(--text-muted); margin-top:8px;">👆 點擊卡片空白處翻面看中文與例句</span>
      ` : `
        <div style="font-weight:800; font-size:1.05rem;">${escapeHtml(card.term)}</div>
        ${card.ipa ? `<div class="vocab-ipa">${escapeHtml(card.ipa)}</div>` : ''}
        <div style="font-size:1.02rem; font-weight:700; color:var(--brand-primary);">${escapeHtml(card.zh)}</div>
        <div class="vocab-ex" style="width:100%; text-align:left; font-size:0.86rem;">
          <div>"${escapeHtml(card.ex)}"</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
          <button id="flipBackWordBtn" type="button" class="btn btn-secondary btn-sm">🔊 唸單字</button>
          <button id="flipBackExBtn" type="button" class="btn btn-soft btn-sm">🔊 聽整句例句</button>
        </div>
      `}
    </div>
  `;

  document.getElementById('activeFlipCard').onclick = (e) => {
    if (e.target.closest('button')) return;
    player.flipped = !player.flipped;
    renderFlipDeckStep();
  };

  const wBtn = document.getElementById('flipSpeakWordBtn');
  if (wBtn) wBtn.onclick = (e) => { e.stopPropagation(); speakWord(card.term, false); };
  const sBtn = document.getElementById('flipSpeakSlowBtn');
  if (sBtn) sBtn.onclick = (e) => { e.stopPropagation(); speakWord(card.term, true); };
  const bwBtn = document.getElementById('flipBackWordBtn');
  if (bwBtn) bwBtn.onclick = (e) => { e.stopPropagation(); speakWord(card.term, false); };
  const beBtn = document.getElementById('flipBackExBtn');
  if (beBtn) beBtn.onclick = (e) => { e.stopPropagation(); speakEnglish(card.ex); };

  dockEl.innerHTML = `
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
      <button id="flipRetryBtn" type="button" class="btn btn-secondary">🤔 下次再練</button>
      <button id="flipGotItBtn" type="button" class="btn btn-primary">✅ 記住了</button>
    </div>
  `;

  document.getElementById('flipRetryBtn').onclick = () => {
    stopSpeaking();
    state.masteredIds[card.id] = false;
    saveState();
    player.flipped = false;
    player.deckIdx++;
    renderFlipDeckStep();
  };

  document.getElementById('flipGotItBtn').onclick = () => {
    stopSpeaking();
    state.masteredIds[card.id] = true;
    saveState();
    player.flipped = false;
    player.deckIdx++;
    renderFlipDeckStep();
  };
}

/* -------------------- Sheets: Stage Picker & Settings -------------------- */

function openStageSheet() {
  const box = document.getElementById('stageOptionsContainer');
  box.innerHTML = ['1', '2', '3', '4'].map(k => {
    const m = STAGES_META[k];
    const sel = state.phase === k;
    return `
      <button type="button" class="stage-option-btn ${sel ? 'selected' : ''}" data-stage="${k}">
        <strong style="font-size:0.9rem;">${sel ? '✓ ' : ''}${escapeHtml(m.title)}</strong>
        <span style="font-size:0.78rem; color:var(--text-secondary);">${escapeHtml(m.desc)}</span>
      </button>
    `;
  }).join('');

  box.querySelectorAll('.stage-option-btn').forEach(btn => {
    btn.onclick = () => {
      state.phase = btn.dataset.stage;
      saveState();
      document.getElementById('stageSheet').classList.remove('open');
      renderHeader();
      renderTodayTab();
      showToast(`已切換至 ${STAGES_META[state.phase].shortLabel}`);
    };
  });

  document.getElementById('stageSheet').classList.add('open');
}

function openStreakSheet() {
  const today = getTodayStr();
  const sInfo = getDisplayStreakInfo();
  const log = state.checkInLog || {};
  const todayLog = log[today];
  const logDatesDesc = Object.keys(log).sort((a, b) => b.localeCompare(a));
  const totalCheckInDays = logDatesDesc.length;
  const totalUnits = logDatesDesc.reduce((acc, k) => acc + (log[k]?.count || 1), 0);

  const bestDays = state.bestStreak || sInfo.activeStreak || 0;
  const bestRange = bestDays > 0 && state.bestStartDate && state.bestEndDate
    ? `${formatDateSlash(state.bestStartDate)} – ${formatDateSlash(state.bestEndDate)}`
    : '尚無紀錄';

  const activeRangeText = sInfo.activeStreak > 0
    ? `${formatDateSlash(sInfo.startDate)} – ${formatDateSlash(sInfo.endDate)}`
    : '完成任一單元即刻起算連續區間';

  let todayStatusHtml = '';
  if (todayLog) {
    const timeSpan = todayLog.firstTime === '已打卡'
      ? '今日已完成打卡'
      : `今日起迄時間：${escapeHtml(todayLog.firstTime)} – ${escapeHtml(todayLog.lastTime)}`;
    todayStatusHtml = `<div style="font-size:0.8rem; color:var(--status-ok); font-weight:700; margin-top:4px;">✓ ${timeSpan}（完成 ${todayLog.count || 1} 單元）</div>`;
  } else if (sInfo.activeStreak > 0) {
    todayStatusHtml = `<div style="font-size:0.78rem; color:var(--accent-amber); font-weight:700; margin-top:4px;">⏳ 今日尚未打卡 · 完成 1 單元即可推進至 ${formatDateSlash(today)}</div>`;
  }

  const calCells = [];
  for (let i = 13; i >= 0; i--) {
    const dStr = addDaysStr(today, -i);
    const mmdd = dStr.slice(5).replace('-', '/');
    const checked = !!log[dStr];
    calCells.push(`
      <div class="cal-cell ${checked ? 'checked' : ''}">
        <span>${escapeHtml(mmdd)}</span>
        <span>${checked ? '✓' : '·'}</span>
      </div>
    `);
  }

  const recentRowsHtml = logDatesDesc.length === 0
    ? `<div style="font-size:0.82rem; color:var(--text-muted); text-align:center; padding:12px 0;">尚無練習打卡明細，開始第一場練習吧！</div>`
    : logDatesDesc.slice(0, 10).map(dKey => {
      const item = log[dKey] || {};
      const timeLabel = (!item.firstTime || item.firstTime === '已打卡')
        ? '歷史打卡紀錄'
        : `${item.firstTime} – ${item.lastTime || item.firstTime}`;
      return `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:9px 12px; border-radius:var(--radius-sm); background:var(--bg-subtle); border:1px solid var(--border-subtle); gap:8px;">
          <div style="display:flex; flex-direction:column; gap:2px;">
            <span style="font-family:var(--font-mono); font-size:0.84rem; font-weight:700; color:var(--text-primary);">${escapeHtml(formatDateSlash(dKey))}</span>
            <span style="font-family:var(--font-mono); font-size:0.76rem; color:var(--brand-primary); font-weight:600;">🕒 起迄：${escapeHtml(timeLabel)}</span>
          </div>
          <span class="tag tag-ok" style="flex-shrink:0;">完成 ${item.count || 1} 單元</span>
        </div>
      `;
    }).join('');

  const body = document.getElementById('streakSheetBody');
  body.innerHTML = `
    <div style="padding:16px; border-radius:var(--radius-md); background:var(--bg-subtle); border:1.5px solid var(--brand-primary); display:flex; flex-direction:column; gap:4px;">
      <div style="display:flex; align-items:baseline; justify-content:space-between;">
        <span style="font-size:0.78rem; font-weight:700; color:var(--text-secondary);">目前連續天數</span>
        <span style="font-family:var(--font-mono); font-size:1.55rem; font-weight:800; color:var(--accent-amber);">🔥 ${sInfo.activeStreak} 天</span>
      </div>
      <div style="font-size:0.84rem; font-weight:700; color:var(--text-primary);">
        📅 連續起迄：${escapeHtml(activeRangeText)}
      </div>
      ${todayStatusHtml}
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
      <div style="padding:12px; border-radius:var(--radius-md); background:var(--bg-subtle); border:1px solid var(--border-subtle);">
        <div style="font-size:0.74rem; color:var(--text-secondary); font-weight:700;">🏆 歷史最長連續</div>
        <div style="font-family:var(--font-mono); font-size:1.15rem; font-weight:800; margin-top:3px;">${bestDays} 天</div>
        <div style="font-family:var(--font-mono); font-size:0.7rem; color:var(--text-muted); margin-top:2px;">${escapeHtml(bestRange)}</div>
      </div>
      <div style="padding:12px; border-radius:var(--radius-md); background:var(--bg-subtle); border:1px solid var(--border-subtle);">
        <div style="font-size:0.74rem; color:var(--text-secondary); font-weight:700;">📅 總累計打卡</div>
        <div style="font-family:var(--font-mono); font-size:1.15rem; font-weight:800; margin-top:3px;">${totalCheckInDays} 天</div>
        <div style="font-size:0.72rem; color:var(--text-muted); margin-top:2px;">累計完成 ${totalUnits} 單元</div>
      </div>
    </div>

    <div>
      <div class="field-label" style="margin-bottom:6px;">近 14 天打卡日曆</div>
      <div class="cal-grid">${calCells.join('')}</div>
    </div>

    <div>
      <div class="field-label" style="margin-bottom:6px;">近期每日練習起迄時間明細（最近 10 筆）</div>
      <div style="display:flex; flex-direction:column; gap:6px;">
        ${recentRowsHtml}
      </div>
    </div>
  `;

  document.getElementById('streakSheet').classList.add('open');
}

function syncCustomModelVisibility() {
  const sel = document.getElementById('geminiModelSelect');
  const inp = document.getElementById('customModelInput');
  if (sel && inp) inp.style.display = sel.value === '__custom__' ? 'block' : 'none';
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
  document.getElementById('themeSelect').value = state.theme || 'dark';
  document.getElementById('keyTestStatus').textContent = '';
  populateVoices();
  document.getElementById('settingsModal').classList.add('open');
}

async function saveAndTestApiKey() {
  const key = document.getElementById('apiKeyInput').value.trim();
  const statusEl = document.getElementById('keyTestStatus');
  state.model = document.getElementById('geminiModelSelect').value;
  state.customModel = document.getElementById('customModelInput').value.trim();
  state.speechRate = document.getElementById('speechRateSelect').value;
  state.theme = document.getElementById('themeSelect').value;
  state.voiceURI = document.getElementById('ttsVoiceSelect').value;
  applyTheme();
  saveState();

  if (!key) {
    statusEl.style.color = 'var(--status-danger)';
    statusEl.textContent = '請先貼上 API Key';
    return;
  }

  localStorage.setItem(API_KEY_STORAGE, key);
  renderHeader();
  statusEl.style.color = 'var(--text-secondary)';
  statusEl.textContent = `測試 ${getActiveModelId()} 連線中...`;

  try {
    await callGemini({ contents: [{ role: 'user', parts: [{ text: 'Reply OK.' }] }] });
    statusEl.style.color = 'var(--status-ok)';
    statusEl.textContent = '✓ 連線成功！';
    showToast('✨ Gemini AI 已連線就緒！');
    setTimeout(() => document.getElementById('settingsModal').classList.remove('open'), 700);
  } catch (err) {
    statusEl.style.color = 'var(--status-danger)';
    statusEl.textContent = err.message;
  }
}

async function syncModelsFromApi() {
  const key = (document.getElementById('apiKeyInput').value || getApiKey()).trim();
  const statusEl = document.getElementById('keyTestStatus');
  if (!key) {
    statusEl.style.color = 'var(--status-danger)';
    statusEl.textContent = '請先貼上 API Key 再同步';
    return;
  }
  const btn = document.getElementById('refreshModelsBtn');
  btn.disabled = true;
  btn.textContent = '同步中...';
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error?.message || `HTTP ${res.status}`);
    const models = (data.models || [])
      .filter(m => Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, ''))
      .filter(id => /^gemini-(3|4|5)/i.test(id) && !/(tts|image|embedding|veo)/i.test(id));
    if (models.length > 0) {
      const sel = document.getElementById('geminiModelSelect');
      const cur = getActiveModelId();
      sel.innerHTML = models.map(id => `<option value="${escapeHtml(id)}">${escapeHtml(id)}</option>`).join('') +
        '<option value="__custom__">手動輸入自訂模型代碼...</option>';
      sel.value = models.includes(cur) ? cur : models[0];
      state.model = sel.value;
      syncCustomModelVisibility();
      saveState();
      statusEl.style.color = 'var(--status-ok)';
      statusEl.textContent = `✓ 已同步 ${models.length} 個可用模型`;
    }
  } catch (err) {
    statusEl.style.color = 'var(--status-danger)';
    statusEl.textContent = err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = '🔄 同步最新模型';
  }
}

function setReviewSegment(seg) {
  const isVocab = seg === 'vocab';
  document.getElementById('segVocabBtn').classList.toggle('active', isVocab);
  document.getElementById('segUpgradesBtn').classList.toggle('active', !isVocab);
  document.getElementById('vocabSegmentPanel').style.display = isVocab ? 'flex' : 'none';
  document.getElementById('upgradesSegmentPanel').style.display = isVocab ? 'none' : 'flex';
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
    const r = new FileReader();
    r.onloadend = () => {
      const s = String(r.result || '');
      const i = s.indexOf(',');
      resolve(i >= 0 ? s.slice(i + 1) : s);
    };
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

function bindEvents() {
  // Bottom 3-Tab Nav
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.onclick = () => switchTab(btn.dataset.tab);
  });

  // Header Controls
  document.getElementById('openStageSheetBtn').onclick = openStageSheet;
  document.getElementById('closeStageSheetBtn').onclick = () => document.getElementById('stageSheet').classList.remove('open');
  document.getElementById('stageSheet').onclick = (e) => {
    if (e.target.id === 'stageSheet') e.currentTarget.classList.remove('open');
  };

  document.getElementById('openStreakSheetBtn').onclick = openStreakSheet;
  document.getElementById('closeStreakSheetBtn').onclick = () => document.getElementById('streakSheet').classList.remove('open');
  document.getElementById('streakSheet').onclick = (e) => {
    if (e.target.id === 'streakSheet') e.currentTarget.classList.remove('open');
  };

  document.getElementById('missingKeyPill').onclick = openSettingsModal;
  document.getElementById('openSettingsBtn').onclick = openSettingsModal;
  document.getElementById('closeSettingsBtn').onclick = () => document.getElementById('settingsModal').classList.remove('open');
  document.getElementById('settingsModal').onclick = (e) => {
    if (e.target.id === 'settingsModal') e.currentTarget.classList.remove('open');
  };

  // Today Controls
  document.getElementById('lowBatteryToggleBtn').onclick = () => {
    state.lowBattery = !state.lowBattery;
    saveState();
    renderTodayTab();
  };

  document.getElementById('heroShuffleBtn').onclick = () => {
    state.shuffleOffset = (state.shuffleOffset || 0) + 1;
    state.cachedDailyPassage = null;
    saveState();
    renderTodayTab();
    showToast('🎲 已切換今日主題！');
  };

  // Practice Filter Chips
  document.getElementById('practiceFilterChips').onclick = (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    practiceCat = chip.dataset.pcat;
    renderPracticeTab();
  };

  // Review Controls
  document.getElementById('startFlipDeckBtn').onclick = () => openFlipDeckPlayer('cards');
  document.getElementById('segVocabBtn').onclick = () => setReviewSegment('vocab');
  document.getElementById('segUpgradesBtn').onclick = () => setReviewSegment('upgrades');

  document.getElementById('vocabFilterChips').onclick = (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    vocabCat = chip.dataset.vcat;
    renderReviewTab();
  };

  document.getElementById('vocabCompactList').onclick = (e) => {
    const spkWord = e.target.closest('.speak-word-btn');
    if (spkWord) {
      e.stopPropagation();
      speakWord(spkWord.dataset.term);
      return;
    }
    const spkEx = e.target.closest('.speak-ex-btn');
    if (spkEx) {
      e.stopPropagation();
      speakEnglish(spkEx.dataset.ex);
      return;
    }
    const mst = e.target.closest('.toggle-master-btn');
    if (mst) {
      e.stopPropagation();
      const id = mst.dataset.id;
      state.masteredIds[id] = !state.masteredIds[id];
      saveState();
      renderReviewTab();
      renderTodayTab();
      return;
    }
    const row = e.target.closest('.vocab-row');
    if (row) {
      const id = row.dataset.vid;
      expandedVocabIds[id] = !expandedVocabIds[id];
      renderReviewTab();
    }
  };

  document.getElementById('upgradesSegmentPanel').onclick = (e) => {
    const spk = e.target.closest('.speak-upg-btn');
    if (spk) speakEnglish(spk.dataset.text);
  };

  // Player Close
  document.getElementById('closePlayerBtn').onclick = closePlayer;

  // Settings Controls
  document.getElementById('toggleKeyVisBtn').onclick = (e) => {
    const inp = document.getElementById('apiKeyInput');
    const isPwd = inp.type === 'password';
    inp.type = isPwd ? 'text' : 'password';
    e.currentTarget.textContent = isPwd ? '隱藏' : '顯示';
  };
  document.getElementById('saveAndTestKeyBtn').onclick = saveAndTestApiKey;
  document.getElementById('clearKeyBtn').onclick = () => {
    localStorage.removeItem(API_KEY_STORAGE);
    document.getElementById('apiKeyInput').value = '';
    document.getElementById('keyTestStatus').textContent = '已清除金鑰';
    renderHeader();
  };
  document.getElementById('refreshModelsBtn').onclick = syncModelsFromApi;
  document.getElementById('geminiModelSelect').onchange = (e) => {
    state.model = e.target.value;
    syncCustomModelVisibility();
    saveState();
  };
  document.getElementById('customModelInput').oninput = (e) => {
    state.customModel = e.target.value.trim();
    saveState();
  };
  document.getElementById('speechRateSelect').onchange = (e) => {
    state.speechRate = e.target.value;
    saveState();
  };
  document.getElementById('themeSelect').onchange = (e) => {
    state.theme = e.target.value;
    applyTheme();
    saveState();
  };
  document.getElementById('ttsVoiceSelect').onchange = (e) => {
    state.voiceURI = e.target.value;
    saveState();
  };
  const testTtsBtn = document.getElementById('testTtsVoiceBtn');
  if (testTtsBtn) {
    testTtsBtn.onclick = () => {
      const voice = getPreferredEnglishVoice();
      speakEnglish('Due to a delayed shipment of spare parts, we had to reschedule the inspection until Friday.');
      if (voice) {
        showToast(`🔊 試聽：${voice.name} (${voice.lang})`);
      }
    };
  }
}

function init() {
  applyTheme();
  renderHeader();
  bindEvents();
  renderTodayTab();
  renderPracticeTab();
  renderReviewTab();
  backfillMissingPhonetics();

  if ('speechSynthesis' in window) {
    populateVoices();
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);
