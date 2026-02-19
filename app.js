// ========== Plan Data ==========
const PLANS = [
  // --- 国内 ---
  {
    id: 1,
    type: 'domestic',
    name: '東京観光',
    destination: '東京都',
    emoji: '🗼',
    minDays: 1,
    maxDays: 3,
    minBudgetPerPerson: 10000,
    description:
      '日本の首都・東京を満喫するプランです。浅草の下町情緒から最先端のエンタメ施設まで、様々な魅力が詰まっています。食文化も豊富で、ランチからディナーまで予算に合わせて楽しめます。',
    highlights: ['浅草寺・仲見世', '東京スカイツリー', '原宿・表参道', '渋谷スクランブル', '秋葉原', '上野動物園'],
    budgetBreakdown: [
      { item: '宿泊（ビジネスH）', cost: '7,000〜15,000円/泊' },
      { item: '食事', cost: '2,000〜6,000円/日' },
      { item: '交通（IC）', cost: '500〜2,000円/日' },
      { item: '観光・入場料', cost: '1,000〜5,000円' },
    ],
    tips: '東急・地下鉄の一日乗車券がお得。スカイツリーは事前予約で割引あり。',
  },
  {
    id: 2,
    type: 'domestic',
    name: '京都・奈良 歴史文化旅',
    destination: '京都府・奈良県',
    emoji: '⛩️',
    minDays: 2,
    maxDays: 5,
    minBudgetPerPerson: 25000,
    description:
      '千年の都・京都と古都・奈良を巡る歴史文化旅。紅葉・桜の季節はとくに美しく、世界遺産の寺社仏閣、伝統工芸、京料理と見どころが満載です。',
    highlights: ['金閣寺', '伏見稲荷大社', '嵐山・竹林', '東大寺・奈良公園', '祇園・花見小路', '哲学の道'],
    budgetBreakdown: [
      { item: '宿泊（旅館）', cost: '12,000〜30,000円/泊' },
      { item: '食事（京料理）', cost: '3,000〜10,000円/日' },
      { item: '交通（バス・電車）', cost: '600〜1,500円/日' },
      { item: '拝観料', cost: '1,000〜3,000円/日' },
    ],
    tips: '京都バス一日券が便利。嵐山は朝早めに行くと混雑を避けられます。',
  },
  {
    id: 3,
    type: 'domestic',
    name: '大阪グルメ旅',
    destination: '大阪府',
    emoji: '🍜',
    minDays: 2,
    maxDays: 4,
    minBudgetPerPerson: 20000,
    description:
      '「天下の台所」大阪で食い倒れを楽しむプラン。たこ焼き・お好み焼き・串カツに始まり、黒門市場の海鮮、道頓堀の夜景と飽きる暇がありません。',
    highlights: ['道頓堀・心斎橋', '黒門市場', '大阪城', 'ユニバーサル・スタジオ・ジャパン', '通天閣・新世界', '天神橋筋商店街'],
    budgetBreakdown: [
      { item: '宿泊（ビジネスH）', cost: '6,000〜14,000円/泊' },
      { item: '食事（グルメ）', cost: '3,000〜8,000円/日' },
      { item: '交通（地下鉄）', cost: '500〜1,000円/日' },
      { item: 'USJ・観光', cost: '9,800円〜' },
    ],
    tips: 'ICOCA一日乗車券がお得。食い倒れを楽しむなら予算に余裕を。',
  },
  {
    id: 4,
    type: 'domestic',
    name: '箱根・富士山 日帰り〜1泊',
    destination: '神奈川県・静岡県',
    emoji: '🗻',
    minDays: 1,
    maxDays: 2,
    minBudgetPerPerson: 12000,
    description:
      '富士山を望む絶景と温泉が楽しめる箱根エリア。ロープウェイ・芦ノ湖・大涌谷など見どころが豊富で、温泉宿でゆっくり過ごすのも最高です。',
    highlights: ['芦ノ湖・海賊船', '大涌谷', '箱根ロープウェイ', '箱根彫刻の森美術館', '富士山五合目', '温泉・日帰り湯'],
    budgetBreakdown: [
      { item: '宿泊（温泉旅館）', cost: '15,000〜40,000円/泊' },
      { item: '食事（懐石）', cost: '2,000〜8,000円/日' },
      { item: '箱根フリーパス', cost: '5,700円（2日間）' },
      { item: '入場料', cost: '1,000〜3,200円' },
    ],
    tips: '箱根フリーパスを使えば交通費がまとめてお得に。週末は宿の早期予約が必須。',
  },
  {
    id: 5,
    type: 'domestic',
    name: '北海道 自然・グルメ旅',
    destination: '北海道',
    emoji: '🦀',
    minDays: 3,
    maxDays: 7,
    minBudgetPerPerson: 50000,
    description:
      '広大な北海道で雄大な自然と絶品グルメを満喫するプラン。ジンギスカン・海鮮丼・スープカレー・夕張メロンなど食の宝庫。ラベンダー畑や知床も魅力です。',
    highlights: ['札幌・すすきの', '富良野・美瑛（ラベンダー）', '小樽運河', '知床・世界遺産', '函館夜景', '釧路湿原'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '15,000〜40,000円' },
      { item: '宿泊', cost: '8,000〜20,000円/泊' },
      { item: 'レンタカー', cost: '4,000〜9,000円/日' },
      { item: '食事（グルメ）', cost: '3,000〜8,000円/日' },
    ],
    tips: 'レンタカー必須の広大なエリア。JR北海道パスも便利。夏・冬で楽しみ方が大きく変わります。',
  },
  {
    id: 6,
    type: 'domestic',
    name: '沖縄 リゾート旅',
    destination: '沖縄県',
    emoji: '🌺',
    minDays: 3,
    maxDays: 7,
    minBudgetPerPerson: 60000,
    description:
      '沖縄の青い海・白い砂浜・南国グルメを堪能するリゾートプラン。シュノーケリングやマリンアクティビティ、琉球文化も体験できます。',
    highlights: ['美ら海水族館', '首里城', 'シュノーケリング・ダイビング', '国際通り', '読谷やちむんの里', '石垣島・竹富島'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '15,000〜45,000円' },
      { item: 'リゾートホテル', cost: '10,000〜30,000円/泊' },
      { item: 'レンタカー', cost: '3,000〜7,000円/日' },
      { item: 'マリンアクティビティ', cost: '4,000〜15,000円' },
    ],
    tips: '梅雨明けの7〜9月がベストシーズン。離島へのフェリーは事前予約を。',
  },
  {
    id: 7,
    type: 'domestic',
    name: '広島・宮島 歴史旅',
    destination: '広島県',
    emoji: '⛩️',
    minDays: 2,
    maxDays: 3,
    minBudgetPerPerson: 30000,
    description:
      '平和の願いを込めた広島と、朱色の大鳥居で有名な宮島（厳島神社）を巡るプラン。お好み焼き・穴子料理など広島グルメも見逃せません。',
    highlights: ['原爆ドーム・平和記念公園', '厳島神社（宮島）', '広島城', '縮景園', 'お好み焼きストリート', '大和ミュージアム（呉）'],
    budgetBreakdown: [
      { item: '宿泊', cost: '7,000〜18,000円/泊' },
      { item: '食事', cost: '2,000〜6,000円/日' },
      { item: '交通（新幹線等）', cost: '往復5,000〜30,000円' },
      { item: 'フェリー・拝観料', cost: '1,000〜3,000円' },
    ],
    tips: '満潮時の大鳥居の「水に浮かぶ」景色が絶景。潮位を調べて訪問計画を。',
  },
  {
    id: 8,
    type: 'domestic',
    name: '福岡・九州 食と温泉',
    destination: '福岡県・大分県',
    emoji: '♨️',
    minDays: 3,
    maxDays: 5,
    minBudgetPerPerson: 35000,
    description:
      '博多ラーメン・もつ鍋・屋台グルメの福岡と、日本一の温泉地・別府・由布院を組み合わせた贅沢プラン。九州の豊かな食文化と自然温泉を堪能できます。',
    highlights: ['博多屋台（中洲・長浜）', '太宰府天満宮', '別府温泉・地獄めぐり', '由布院の街歩き', '門司港レトロ', '柳川川下り'],
    budgetBreakdown: [
      { item: '宿泊（温泉旅館）', cost: '10,000〜30,000円/泊' },
      { item: '食事（博多グルメ）', cost: '3,000〜8,000円/日' },
      { item: '交通（特急）', cost: '3,000〜10,000円' },
      { item: '温泉・観光', cost: '1,000〜3,000円/日' },
    ],
    tips: 'JR九州レールパスでエリア内の移動が便利でお得。',
  },

  // --- 海外 ---
  {
    id: 9,
    type: 'international',
    name: 'ソウル K-POP & グルメ旅',
    destination: '韓国・ソウル',
    emoji: '🇰🇷',
    minDays: 3,
    maxDays: 6,
    minBudgetPerPerson: 60000,
    description:
      'K-POPの聖地・ソウルでショッピング・グルメ・文化を満喫するプラン。明洞・弘大・東大門など個性豊かなエリアを歩き、本場の韓国料理に舌鼓を打ちましょう。',
    highlights: ['明洞ショッピング', '景福宮', '弘大（ホンデ）', '東大門市場', 'HYBE Insight（BTSミュージアム）', '益善洞韓屋村'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '20,000〜50,000円' },
      { item: 'ホテル', cost: '6,000〜15,000円/泊' },
      { item: '食事', cost: '1,500〜5,000円/日' },
      { item: 'ショッピング', cost: '〜自由' },
    ],
    tips: 'T-moneyカードで地下鉄・バスが便利。明洞は夜の屋台も楽しい。',
  },
  {
    id: 10,
    type: 'international',
    name: '台北 グルメ & 文化旅',
    destination: '台湾・台北',
    emoji: '🇹🇼',
    minDays: 3,
    maxDays: 6,
    minBudgetPerPerson: 70000,
    description:
      '夜市文化・絶品グルメ・親日的な雰囲気で人気の台北。小籠包や胡椒餅、タピオカミルクティーなど食べ歩きが最高です。九份や台南への日帰り旅行もおすすめ。',
    highlights: ['士林夜市・寧夏夜市', '故宮博物院', '九份（キュウフン）', '台北101', '龍山寺', 'MRT一日乗り放題'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '25,000〜55,000円' },
      { item: 'ホテル', cost: '5,000〜15,000円/泊' },
      { item: '食事（安くて旨い）', cost: '1,000〜4,000円/日' },
      { item: '観光・交通', cost: '1,000〜3,000円/日' },
    ],
    tips: 'MRTパスが便利。物価が安く食費を抑えやすい旅先。',
  },
  {
    id: 11,
    type: 'international',
    name: 'バンコク 寺院&ナイトライフ',
    destination: 'タイ・バンコク',
    emoji: '🇹🇭',
    minDays: 4,
    maxDays: 8,
    minBudgetPerPerson: 100000,
    description:
      '黄金の仏教寺院と活気あふれるナイトライフ、絶品タイ料理のバンコク。マッサージやトゥクトゥク体験、巨大ショッピングモールも楽しめる魅力的な都市です。',
    highlights: ['ワット・プラケオ（エメラルド寺院）', 'ワット・アルン', 'カオサン通り', 'チャトゥチャックウィークエンドマーケット', '屋台グルメ', 'タイ古式マッサージ'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '35,000〜80,000円' },
      { item: 'ホテル（3〜4つ星）', cost: '5,000〜15,000円/泊' },
      { item: '食事（ローカル）', cost: '1,000〜4,000円/日' },
      { item: '観光・マッサージ', cost: '2,000〜6,000円/日' },
    ],
    tips: '移動はGrab（配車アプリ）が安全で便利。タクシーはメーター制を確認。',
  },
  {
    id: 12,
    type: 'international',
    name: 'バリ島 リゾート旅',
    destination: 'インドネシア・バリ',
    emoji: '🌴',
    minDays: 5,
    maxDays: 10,
    minBudgetPerPerson: 120000,
    description:
      '神々の島・バリ島でリゾートライフを満喫するプラン。棚田・ヒンドゥー寺院・プライベートビーチ・スパと、非日常の空間でリフレッシュできます。',
    highlights: ['ウブドの棚田（テガラランライステラス）', 'タナロット寺院', 'クタビーチ', 'バリスパ体験', 'スミニャックのサンセット', 'コーヒー農園体験'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '40,000〜90,000円' },
      { item: 'ヴィラ／リゾートH', cost: '8,000〜30,000円/泊' },
      { item: '食事', cost: '1,500〜5,000円/日' },
      { item: 'スパ・アクティビティ', cost: '3,000〜10,000円/回' },
    ],
    tips: 'プールヴィラがコスパ抜群。ウブドとクタで雰囲気が大きく異なります。',
  },
  {
    id: 13,
    type: 'international',
    name: 'ハワイ ビーチ＆アロハ旅',
    destination: 'アメリカ・ハワイ',
    emoji: '🌺',
    minDays: 5,
    maxDays: 10,
    minBudgetPerPerson: 200000,
    description:
      '永遠の憧れリゾート・ハワイ。ワイキキビーチでのサーフィン、ダイアモンドヘッドトレッキング、ルアウショー体験など、ハワイならではの思い出を作れます。',
    highlights: ['ワイキキビーチ', 'ダイアモンドヘッド', 'ハナウマ湾シュノーケリング', 'アラモアナショッピングセンター', 'ノースショア', 'ルアウショー'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '70,000〜150,000円' },
      { item: 'ホテル（ワイキキ）', cost: '20,000〜60,000円/泊' },
      { item: '食事', cost: '5,000〜15,000円/日' },
      { item: 'アクティビティ', cost: '5,000〜20,000円/回' },
    ],
    tips: 'ハワイプリペイドSIMが便利。オフシーズン（9〜11月）は比較的安価。',
  },
  {
    id: 14,
    type: 'international',
    name: 'シンガポール 都市国家周遊',
    destination: 'シンガポール',
    emoji: '🇸🇬',
    minDays: 3,
    maxDays: 6,
    minBudgetPerPerson: 120000,
    description:
      '清潔で安全、多民族文化が融合するシンガポール。マリーナベイサンズの夜景、チキンライス、バクテー、マーライオンなど見どころ盛りだくさんです。',
    highlights: ['マリーナベイサンズ（屋上プール）', 'ガーデンズ・バイ・ザ・ベイ', 'チャイナタウン', 'リトルインディア', 'ユニバーサル・スタジオ・シンガポール', 'ホーカーセンター'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '30,000〜70,000円' },
      { item: 'ホテル', cost: '15,000〜50,000円/泊' },
      { item: '食事（ホーカー〜レストラン）', cost: '2,000〜10,000円/日' },
      { item: '観光・MRT', cost: '3,000〜10,000円/日' },
    ],
    tips: 'ホーカーセンターでのローカルフードは安くて美味しい。MRTカードが便利。',
  },
  {
    id: 15,
    type: 'international',
    name: 'パリ 芸術＆グルメ旅',
    destination: 'フランス・パリ',
    emoji: '🇫🇷',
    minDays: 7,
    maxDays: 14,
    minBudgetPerPerson: 300000,
    description:
      '芸術と美食の都・パリ。エッフェル塔・ルーブル美術館・凱旋門など世界的名所を巡りながら、クロワッサンとカフェオレの朝食、本場フレンチを堪能できます。',
    highlights: ['エッフェル塔', 'ルーブル美術館', '凱旋門・シャンゼリゼ通り', 'モンマルトル・サクレクール寺院', 'ヴェルサイユ宮殿', 'ノートルダム大聖堂'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '80,000〜200,000円' },
      { item: 'ホテル', cost: '15,000〜50,000円/泊' },
      { item: '食事（ビストロ等）', cost: '5,000〜20,000円/日' },
      { item: '美術館・観光', cost: '3,000〜10,000円/日' },
    ],
    tips: 'パリミュージアムパスで美術館をお得に巡れる。メトロの回数券が便利。',
  },
  {
    id: 16,
    type: 'international',
    name: 'ベトナム 食と絶景旅',
    destination: 'ベトナム',
    emoji: '🇻🇳',
    minDays: 5,
    maxDays: 10,
    minBudgetPerPerson: 90000,
    description:
      'フォー・バインミー・生春巻きなどのベトナム料理と、ハロン湾・ホイアンの絶景が楽しめるプラン。物価が安く、コスパ良く旅を楽しめる人気の旅先です。',
    highlights: ['ハロン湾クルーズ', 'ホイアンの古都散策', 'ハノイ旧市街', 'ホーチミン市街', 'フエの王宮', 'ダナンビーチ'],
    budgetBreakdown: [
      { item: '航空券（往復）', cost: '30,000〜70,000円' },
      { item: 'ホテル', cost: '3,000〜12,000円/泊' },
      { item: '食事（激安）', cost: '500〜3,000円/日' },
      { item: 'ツアー・観光', cost: '3,000〜15,000円' },
    ],
    tips: '南北に長い国なので移動に国内線を活用。ハロン湾クルーズは1泊2日がおすすめ。',
  },
];

// ========== State ==========
let currentPlans = [];
let currentFilter = 'all';

// ========== DOM Elements ==========
const budgetInput = document.getElementById('budget');
const daysInput = document.getElementById('days');
const peopleInput = document.getElementById('people');
const perPersonValue = document.getElementById('per-person-value');
const searchBtn = document.getElementById('search-btn');
const resultsSection = document.getElementById('results-section');
const resultsTitle = document.getElementById('results-title');
const resultsGrid = document.getElementById('results-grid');
const noResults = document.getElementById('no-results');
const modalOverlay = document.getElementById('modal-overlay');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

// ========== Stepper Logic ==========
function makeStepper(inputId, minusBtnId, plusBtnId) {
  const input = document.getElementById(inputId);
  const minusBtn = document.getElementById(minusBtnId);
  const plusBtn = document.getElementById(plusBtnId);

  minusBtn.addEventListener('click', () => {
    const min = parseInt(input.min, 10);
    const val = parseInt(input.value, 10);
    if (val > min) {
      input.value = val - 1;
      updatePerPerson();
    }
  });

  plusBtn.addEventListener('click', () => {
    const max = parseInt(input.max, 10);
    const val = parseInt(input.value, 10);
    if (val < max) {
      input.value = val + 1;
      updatePerPerson();
    }
  });
}

makeStepper('days', 'days-minus', 'days-plus');
makeStepper('people', 'people-minus', 'people-plus');

// ========== Per-Person Preview ==========
function updatePerPerson() {
  const budget = parseInt(budgetInput.value, 10);
  const people = parseInt(peopleInput.value, 10);
  if (budget > 0 && people > 0) {
    const perPerson = Math.floor(budget / people);
    perPersonValue.textContent = `¥${perPerson.toLocaleString()}`;
  } else {
    perPersonValue.textContent = '−';
  }
}

budgetInput.addEventListener('input', updatePerPerson);
peopleInput.addEventListener('input', updatePerPerson);

// ========== Search Logic ==========
searchBtn.addEventListener('click', () => {
  const budget = parseInt(budgetInput.value, 10);
  const days = parseInt(daysInput.value, 10);
  const people = parseInt(peopleInput.value, 10);

  if (!budget || budget < 1) {
    budgetInput.focus();
    budgetInput.style.outline = '2px solid #f97316';
    setTimeout(() => { budgetInput.style.outline = ''; }, 1500);
    return;
  }

  const perPerson = Math.floor(budget / people);

  currentPlans = PLANS.filter(plan =>
    plan.minBudgetPerPerson <= perPerson &&
    days >= plan.minDays &&
    days <= plan.maxDays
  );

  currentFilter = 'all';
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelector('.tab[data-filter="all"]').classList.add('active');

  renderResults(currentPlans);
  resultsSection.hidden = false;
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ========== Filter Tabs ==========
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    currentFilter = tab.dataset.filter;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filtered = currentFilter === 'all'
      ? currentPlans
      : currentPlans.filter(p => p.type === currentFilter);

    renderGrid(filtered);
  });
});

// ========== Render ==========
function renderResults(plans) {
  const budget = parseInt(budgetInput.value, 10);
  const days = parseInt(daysInput.value, 10);
  const people = parseInt(peopleInput.value, 10);

  resultsTitle.textContent =
    `${people}人・${days}日間・¥${budget.toLocaleString()}の おすすめプラン`;

  renderGrid(plans);
}

function renderGrid(plans) {
  resultsGrid.innerHTML = '';

  if (plans.length === 0) {
    noResults.hidden = false;
    resultsGrid.hidden = true;
    return;
  }

  noResults.hidden = true;
  resultsGrid.hidden = false;

  plans.forEach(plan => {
    const card = createPlanCard(plan);
    resultsGrid.appendChild(card);
  });
}

function createPlanCard(plan) {
  const card = document.createElement('div');
  card.className = 'plan-card';
  card.innerHTML = `
    <div class="plan-card-thumb ${plan.type}">
      <span>${plan.emoji}</span>
      <span class="plan-type-badge ${plan.type}">
        ${plan.type === 'domestic' ? '国内' : '海外'}
      </span>
    </div>
    <div class="plan-card-body">
      <div>
        <p class="plan-name">${plan.name}</p>
        <p class="plan-dest">📍 ${plan.destination}</p>
      </div>
      <div class="plan-meta">
        <span class="plan-tag">📅 ${plan.minDays}〜${plan.maxDays}日</span>
        <span class="plan-tag">💰 ¥${plan.minBudgetPerPerson.toLocaleString()}〜/人</span>
      </div>
      <p class="plan-budget">1人あたり目安: <strong>¥${plan.minBudgetPerPerson.toLocaleString()}</strong> 〜</p>
    </div>
  `;
  card.addEventListener('click', () => openModal(plan));
  return card;
}

// ========== Modal ==========
function openModal(plan) {
  const breakdown = plan.budgetBreakdown
    .map(b => `<tr><td>${b.item}</td><td>${b.cost}</td></tr>`)
    .join('');

  const highlights = plan.highlights
    .map(h => `<span class="highlight-tag">${h}</span>`)
    .join('');

  modalBody.innerHTML = `
    <div class="modal-thumb ${plan.type}">${plan.emoji}</div>
    <div class="modal-content">
      <div class="modal-header">
        <span class="modal-type-badge ${plan.type}">
          ${plan.type === 'domestic' ? '国内旅行' : '海外旅行'}
        </span>
        <h3 class="modal-name">${plan.name}</h3>
        <p class="modal-dest">📍 ${plan.destination}</p>
      </div>

      <div class="modal-meta-row">
        <span class="modal-meta-item">
          <span class="modal-meta-icon">📅</span>
          ${plan.minDays}〜${plan.maxDays}日間
        </span>
        <span class="modal-meta-item">
          <span class="modal-meta-icon">💰</span>
          1人 ¥${plan.minBudgetPerPerson.toLocaleString()}〜
        </span>
      </div>

      <div class="modal-section">
        <p class="modal-section-title">概要</p>
        <p class="modal-desc">${plan.description}</p>
      </div>

      <div class="modal-section">
        <p class="modal-section-title">見どころ・アクティビティ</p>
        <div class="modal-highlights">${highlights}</div>
      </div>

      <div class="modal-section">
        <p class="modal-section-title">予算の目安（1人あたり）</p>
        <table class="budget-table">
          ${breakdown}
          <tr>
            <td>合計目安</td>
            <td>¥${plan.minBudgetPerPerson.toLocaleString()} 〜</td>
          </tr>
        </table>
      </div>

      ${plan.tips ? `
      <div class="modal-section">
        <p class="modal-section-title">旅のヒント</p>
        <p class="modal-desc">💡 ${plan.tips}</p>
      </div>
      ` : ''}
    </div>
  `;

  modalOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.hidden = true;
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
