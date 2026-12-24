// =============================================================
//  LivHK 全站設定（改名、換網域、加 AdSense 都只需改呢個檔案）
//  Single source of truth for brand, URL, author and AdSense.
// =============================================================

export const SITE = {
  // 品牌名稱：改呢度，全站標題、Logo 文字、版權、JSON-LD 都會跟住變
  name: 'LivHK',
  // 品牌副標題 / 口號
  tagline: '香港數碼・寬頻・家居維修・避坑指南',
  // 首頁及預設 meta description
  description:
    'LivHK 整理香港人最常搜嘅數碼家居資訊：家居寬頻比較、抽濕機選購、冷氣機清洗與慳電、中電港燈電費計算、居屋驗樓裝修避坑，以及家居防潮防霉漏水處理。每篇返查通訊局 OFCA、機電署 EMSD、消委會、中電、港燈、屋宇署及政府新聞公報，交叉核實後用香港人睇得明嘅方法講清楚。',
  // 正式網址（無尾斜線）。轉自訂網域時改呢度，並喺 public/ 加 CNAME
  url: 'https://livhk.github.io',
  locale: 'zh-HK',
  ogLocale: 'zh_HK',
  // 聯絡電郵（聯絡我們、私隱政策會顯示）。
  // ⚠️ 暫用此地址，正式啟用前請改為 LivHK 專用電郵；留空時聯絡頁只顯示 contactUrl（GitHub Issues）。
  contactEmail: 'vvotzs@gmail.com',
  contactUrl: 'https://github.com/livhk/livhk.github.io/issues',
  // 每頁文章數（首頁「最新」、分類、標籤、彙整分頁）
  postsPerPage: 9,
  // 預設分享圖（OG image）
  defaultOgImage: '/images/og-default.png',
  // 網站成立年份（版權用）
  foundedYear: 2026,
};

// =============================================================
//  品牌圖像（BRAND）：換品牌時換晒呢度嘅檔案路徑同 alt 就得，模板唔使改。
// =============================================================
export const BRAND = {
  logo: {
    alt: 'LivHK 香港數碼・寬頻・家居維修・避坑指南',
    desktop: { webp: '/brand/logo-header.webp', png: '/brand/logo-header.png', width: 205, height: 44 },  // ≥640px
    mobile: { webp: '/brand/logo-header-m.webp', png: '/brand/logo-header-m.png', width: 93, height: 32 }, // <640px（無口號版）
  },
  // 所有品牌檔案放 public/brand/（/favicon.ico 例外：瀏覽器會直接搵根目錄）
  icon: '/brand/icon-512.png',            // JSON-LD publisher / Organization logo、manifest 512
  icon192: '/brand/icon-192.png',         // manifest 192
  favicon32: '/brand/favicon-32.png',
  appleTouchIcon: '/brand/apple-touch-icon.png', // 180×180，實色底
  footerIcon: '/brand/icon-72.png', // 頁尾細 icon（36px 顯示）
  footerBlurb: '獨立編輯嘅香港數碼、寬頻、家電、慳電、裝修同家居維修資訊網站。每篇文章返查通訊局 OFCA、機電工程署、消費者委員會、中電、港燈、屋宇署同政府新聞公報等公開資料，並列明最後核對日期；內容只供一般參考，產品價格、電費同合約條款一律以有關機構最新公布為準。',
};

// 頁尾連結（分類一欄自動由 CATEGORIES 生成）
export const FOOTER = {
  about: { title: '關於本站', links: [ ['關於我們', '/about/'], ['聯絡我們', '/contact/'], ['電郵訂閱', '/subscribe/'], ['文章彙整', '/archive/'], ['RSS', '/rss.xml'] ] },
  legal: { title: '法律資訊', links: [ ['私隱政策', '/privacy/'], ['免責聲明', '/disclaimer/'], ['使用條款', '/terms/'] ] }, // 「Cookie 設定」自動加喺最尾
};

// =============================================================
//  首頁（HOME）：所有首頁文案同區塊都由呢度控制，模板係通用內容版面
//  （hero → 最新（頭條＋2）→ 精選指南 → 分類區塊 → 更多文章 → 按範疇瀏覽）。
// =============================================================
export const HOME = {
  hero: {
    eyebrow: '獨立編輯・香港數碼家居實用指南',
    title: ['寬頻、家電、電費、裝修，', '一次過查清楚。'], // 每個元素一行（桌面換行）
    sub: '家居寬頻月費與合約陷阱、抽濕機點揀、冷氣機清洗慳電、中電港燈電費點計、居屋驗樓裝修報價、家居防潮漏水——每篇都返查通訊局 OFCA、機電署、消委會、中電、港燈、屋宇署同政府新聞公報，交叉核實後先用香港人睇得明嘅方式講清楚。',
    note: '本站為獨立數碼家居資訊網站，並非電訊商、電力公司、裝修承辦商、測量師或註冊承建商；內容只供一般參考，所有月費、電費、規格、合約條款及法例要求以有關機構最新公布為準。',
    primary: { label: '瀏覽全部指南', href: '/archive/' },
    secondary: { label: '關於 LivHK', href: '/about/' },
  },
  latestTitle: '最新數碼家居指南',
  moreTitle: '更多寬頻・家電・裝修指南',
  moreCount: 6,
  // 精選指南（留空陣列 = 唔顯示呢個區塊）。slug = 文章檔名；icon = 24×24 SVG path（stroke 線條）。
  highlightsTitle: '首發重點指南',
  highlights: [],
  // 分類區塊：按 CATEGORIES 次序，喺「最新」以外仲有 ≥ categoryBlockMin 篇嘅分類先出（每個 3 篇）；[] = 自動，填 key 陣列 = 指定。
  categoryBlocks: [],
  categoryBlockMin: 3,
  categoryBlockMax: 3, // 最多幾多個分類區塊
  browseTitle: '按範疇瀏覽',
};

// 作者（誠實編輯身份；可自由修改；slug 會成為 /author/<slug>/ 網址）
export const AUTHORS = {
  'editor': {
    name: 'LivHK 編輯部',
    slug: 'editor',
    title: 'LivHK 編輯部',
    bio: 'LivHK 編輯部，專寫香港家居寬頻、數碼產品、家電選購、慳電能源、裝修驗收同家居維修題目。內容整理自通訊事務管理局辦公室（OFCA）、機電工程署（EMSD）、消費者委員會、環境及生態局、中電、港燈、屋宇署同政府新聞公報等公開資料，每篇文章都會標明資料核對日期；遇到未公布或者會變動嘅月費、電價、補貼同法例要求，會清楚寫明「以官方最新公布為準」。編輯部並非電訊商、電力公司、註冊電業承辦商、測量師或裝修承辦商，文章只供一般參考，不能代替專業意見或合約條款。',
  },
};
export const DEFAULT_AUTHOR = 'editor';

// 分類：key = 網址 slug（/category/<key>/），name = 顯示名稱
export const CATEGORIES = {
  broadband: {
    name: '寬頻數碼',
    description: '香港家居寬頻月費、合約陷阱、搬屋轉台、解約須知同 Wi-Fi 網絡設定，按通訊局同各大營運商最新公布整理。',
    icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/>',
  },
  appliance: {
    name: '家電選購',
    description: '抽濕機、冷氣機、洗衣機等家庭電器選購指南：能源標籤、壓縮式與熱石式分別、消委會測試重點同中伏位。',
    icon: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 7h.01M11 7h.01"/>',
  },
  energy: {
    name: '慳電能源',
    description: '中電、港燈電費計算、燃料調整費、累進級別、冷氣機清洗與家居慳電貼士，資料按官方電價表核對。',
    icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  },
  renovation: {
    name: '裝修驗收',
    description: '居屋新樓驗樓、空心磚、滲水漏電檢查、裝修報價單明細同《建築物條例》小型工程須知，按屋宇署同消委會資料整理。',
    icon: '<rect x="3" y="3" width="18" height="4" rx="1"/><path d="M7 7v4h10V7"/><path d="M12 11v10"/>',
  },
  homecare: {
    name: '家居維修',
    description: '家居防潮、發霉、漏水滲水處理同日常維修保養，教你分清幾時自己搞得掂、幾時要搵專業師傅。',
    icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  },
};

// =============================================================
//  Google AdSense
//  ⚠️ publisherId 留空 = 全站唔會載入任何廣告程式碼，所有廣告位都唔會輸出，
//     亦唔會產生 ads.txt。AdSense 批核後，填入 "ca-pub-XXXXXXXXXXXXXXXX"。
//  slots：喺 AdSense 建立「廣告單元」後，把各自嘅 data-ad-slot 數字填入；
//         留空嘅位置會用「自動尺寸」單元但無 slot ID（建議逐個填好）。
// =============================================================
// Google Analytics 4 + Consent Mode v2：ga4Id 留空 = 唔載入任何 GA4；填好後只喺 productionHost 上報。
export const ANALYTICS = {
  ga4Id: 'G-GJR0BVVQW5', // LivHK GA4 衡量 ID（property 571488572 / stream 16618336118）
  productionHost: 'livhk.github.io',
  // 呢啲地區預設 denied（EEA + 英國 + 瑞士），其他地區預設 granted
  deniedRegions: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
};

export const ADSENSE = {
  publisherId: '', // 例如 'ca-pub-1234567890123456'（現時刻意留空）
  slots: {
    inArticleTop: '', // 文章引言之後
    inArticleMid: '', // 文章中段（約一半 H2 位置）
    afterContent: '', // 文章完結後
    sidebar: '', // 桌面版側欄
  },
};

export const adsEnabled = () => /^ca-pub-\d{10,20}$/.test(ADSENSE.publisherId.trim());

// =============================================================
//  配色主題（THEME）
//  改 THEME 一個字就換晒全站顏色。所有顏色會變成 CSS 變數（--c-primary、--c-accent…），
//  衍生色（淺色底、文字用嘅深色 accent、accent 按鈕上嘅字色）由 src/lib/theme.mjs
//  按 WCAG AA（4.5:1）自動計算，唔使手動調。
//  LivHK 主題：工程紙說明書配色——石墨炭灰 + 工業藍綠 + 紙感淺底，與同系列其他站嘅配色明確區分。
//    bg      #F6F7F9 = 工程紙灰全站底色（Hero 亦改用淺底細線 Editorial 排版，唔再用實心深色塊）
//    primary #2B2D42 = 石墨炭灰（在 #F6F7F9 上 12.58:1）：標題、表格標題列、頁頭頂線、Logo
//    accent  #0D7377 = 工業藍綠（在 #F6F7F9 上 5.24:1）：細小非文字裝飾、連結 hover、二次按鈕
//    warn    #9B2226 = 暗磚紅（在 #F6F7F9 上 7.39:1）：避坑警示色，用於提示框、標籤及浮標 hover
//    cta     #0D7377 = 全站唯一實色白字按鈕（深工業藍綠），hover #0A5A5D、active #074446
// =============================================================
export const THEMES = {
  'livhk-engineering-paper': {
    label: '工程紙說明書・石墨炭灰・工業藍綠',
    primary: '#2B2D42', accent: '#0D7377', bg: '#F6F7F9', alt: '#ECEEF3',
    text: '#1E2030', muted: '#5A5F71',
    accentInk: '#0D7377', success: '#2E9E7B', successInk: '#0D7377',
    cta: '#0D7377', ctaHover: '#0A5A5D', ctaActive: '#074446',
    dealBg: '#E7F1F1', dealFg: '#0A5A5D', dealBorder: '#BFDBDB',
    tagBg: '#F7E3E4', tagFg: '#9B2226',
    warn: '#9B2226',
  },
};
// 現用主題。build 時可用環境變數 LIVHK_THEME 臨時覆蓋（只供預覽）。
export const THEME = 'livhk-engineering-paper';

// =============================================================
//  電郵訂閱（Newsletter）
//  provider 留空 = 全站唔顯示任何訂閱表格（首頁、文章尾、頁尾都唔出），
//  /subscribe/ 頁只顯示「電郵訂閱即將推出」+ RSS，並設 noindex；唔會有壞咗嘅表格。
//  開通方法（揀一個，填好對應欄位）：
//   • buttondown：provider: 'buttondown'，buttondown.username = 你嘅 Buttondown 用戶名
//   • mailerlite：provider: 'mailerlite'，mailerlite.action = MailerLite 嵌入表格 <form action="…"> 完整網址
//   • formspree：provider: 'formspree'，formspree.formId = Formspree 表格 ID
//  ⚠️ 唔好作一個用戶名／ID；未開帳戶就保持留空。
// =============================================================
export const NEWSLETTER = {
  provider: '', // '' | 'buttondown' | 'mailerlite' | 'formspree'
  buttondown: { username: '' },
  mailerlite: { action: '' },
  formspree: { formId: '' },
  heading: '每星期一個，香港數碼家居實用提醒',
  blurb: '寬頻新優惠、家電選購貼士、電費調整同裝修驗樓提醒有新更新，第一時間話你知。免費訂閱，隨時一撳取消。',
};

/** 根據 NEWSLETTER 設定，回傳表格設定；未設定好就回傳 null（即唔顯示表格） */
export function newsletterForm() {
  const n = NEWSLETTER;
  const p = (n.provider || '').trim();
  if (p === 'buttondown' && /^[A-Za-z0-9_-]+$/.test(n.buttondown.username.trim()))
    return { provider: p, action: `https://buttondown.com/api/emails/embed-subscribe/${n.buttondown.username.trim()}`, emailName: 'email', hidden: { embed: '1' }, mode: 'no-cors' };
  if (p === 'mailerlite' && /^https:\/\/[^\s"]+$/.test(n.mailerlite.action.trim()))
    return { provider: p, action: n.mailerlite.action.trim(), emailName: 'fields[email]', hidden: { 'ml-submit': '1', anticsrf: 'true' }, mode: 'no-cors' };
  if (p === 'formspree' && /^[A-Za-z0-9]+$/.test(n.formspree.formId.trim()))
    return { provider: p, action: `https://formspree.io/f/${n.formspree.formId.trim()}`, emailName: 'email', hidden: {}, mode: 'cors', honeypotName: '_gotcha' };
  return null;
}
