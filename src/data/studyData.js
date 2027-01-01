/**
 * Beyond the Lock — Single Source of Truth Dataset
 * Grounded strictly in: Facebook Privacy Management and Perceived Privacy Violations
 * among Students at Khulna University, Bangladesh (November 2022, N = 146).
 */

export const STUDY_META = {
  title: { en: "Beyond the Lock", bn: "Beyond the Lock" },
  subtitle: {
    en: "A digital story about self-reported Facebook privacy practices and perceptions among 146 students at Khulna University, Bangladesh.",
    bn: "বাংলাদেশের খুলনা বিশ্ববিদ্যালয়ের ১৪৬ জন শিক্ষার্থীর self-reported Facebook প্রাইভেসি অনুশীলন এবং ধারণা নিয়ে একটি ডিজিটাল গল্প।",
  },
  author: "S.M. Mehedi Hassan Shawon",
  affiliation: {
    en: "Mass Communication and Journalism Discipline, Khulna University, Bangladesh",
    bn: "গণযোগাযোগ ও সাংবাদিকতা ডিসিপ্লিন, খুলনা বিশ্ববিদ্যালয়, বাংলাদেশ",
  },
  date: { en: "November 2022", bn: "নভেম্বর ২০২২" },
  sampleBadge: {
    en: "KHULNA UNIVERSITY · N = 146 · NOV 2022",
    bn: "খুলনা বিশ্ববিদ্যালয় · N = 146 · নভেম্বর ২০২২",
  },
  citationApa:
    "Shawon, S. M. M. H. (2022). Facebook privacy management and perceived privacy violations among students at Khulna University, Bangladesh [Undergraduate thesis]. Mass Communication and Journalism Discipline, Khulna University.",
};

export const CHAPTERS = [
  {
    id: "hero",
    num: "00",
    layer: { en: "Opening", bn: "শুরু" },
    title: { en: "The Lock Experiment", bn: "তালার পরীক্ষা" },
    readTime: { en: "1 min", bn: "১ মি." },
  },
  {
    id: "act1",
    num: "01",
    layer: { en: "Layer 1 · Profile", bn: "স্তর ১ · প্রোফাইল" },
    title: { en: "Settings vs. Policy", bn: "সেটিংস বনাম পলিসি" },
    readTime: { en: "1 min", bn: "১ মি." },
  },
  {
    id: "act2",
    num: "02",
    layer: { en: "Layer 1 · Profile", bn: "স্তর ১ · প্রোফাইল" },
    title: { en: "Same Campus, Different Boundaries", bn: "একই ক্যাম্পাস, ভিন্ন সীমানা" },
    readTime: { en: "2 min", bn: "২ মি." },
  },
  {
    id: "act3",
    num: "03",
    layer: { en: "Layer 2 · People", bn: "স্তর ২ · মানুষ ও নেটওয়ার্ক" },
    title: { en: "Beyond the Friends List", bn: "ফ্রেন্ডলিস্টের বাইরে ও ভেতরে" },
    readTime: { en: "1.5 min", bn: "১.৫ মি." },
  },
  {
    id: "act4",
    num: "04",
    layer: { en: "Layer 3 · Platform", bn: "স্তর ৩ · প্ল্যাটফর্ম ও ডেটা" },
    title: { en: "The Platform Behind the Profile", bn: "প্রোফাইলের আড়ালের প্ল্যাটফর্ম" },
    readTime: { en: "1 min", bn: "১ মি." },
  },
  {
    id: "act5",
    num: "05",
    layer: { en: "Human Stakes", bn: "ব্যক্তিগত প্রভাব" },
    title: { en: "When Violations Become Personal", bn: "যখন লঙ্ঘন ব্যক্তিগত হয়ে ওঠে" },
    readTime: { en: "1 min", bn: "১ মি." },
  },
  {
    id: "act6",
    num: "06",
    layer: { en: "Limits & Reflection", bn: "সীমাবদ্ধতা ও প্রতিফলন" },
    title: { en: "Prevention & What We Still Don't Know", bn: "প্রতিরোধ ও অজানা প্রশ্ন" },
    readTime: { en: "1.5 min", bn: "১.৫ মি." },
  },
];

export const EDITORIAL_LAYERS = [
  {
    id: "profile",
    num: "01",
    title: { en: "Profile & Visibility", bn: "প্রোফাইল ও ভিজিবিলিটি" },
    question: { en: "Who can see me?", bn: "কে আমার তথ্য দেখতে পারে?" },
    detail: {
      en: "Locked, public, or custom profiles, individual post audiences, and checking privacy controls.",
      bn: "Locked, Public বা Custom প্রোফাইল, পোস্ট অডিয়েন্স পছন্দ এবং প্রাইভেসি সেটিংস পরিবর্তন।",
    },
    tables: "Tables 1–5",
  },
  {
    id: "people",
    num: "02",
    title: { en: "People & Networks", bn: "মানুষ ও নেটওয়ার্ক" },
    question: { en: "What can others do with my information?", bn: "অন্যরা আমার তথ্য দিয়ে কী করতে পারে?" },
    detail: {
      en: "Unknown friend requests, trust, mutual-friend overlap, unconsented sharing, hacking, and unwanted contact.",
      bn: "অচেনা ফ্রেন্ড অ্যাকসেপ্ট, সহজে বিশ্বাস, মিউচুয়াল ফ্রেন্ড, অনুমতি ছাড়া শেয়ার, হ্যাকিং ও হুমকি।",
    },
    tables: "Tables 7–9",
  },
  {
    id: "platform",
    num: "03",
    title: { en: "Platform & Data", bn: "প্ল্যাটফর্ম ও ডেটা" },
    question: { en: "What happens beyond what I can see?", bn: "আমার দৃষ্টির আড়ালে কী ঘটে?" },
    detail: {
      en: "Perceptions of Meta's cross-product ecosystem, data analysis/sale claims, policy reading, and control complexity.",
      bn: "Meta ইকোসিস্টেম, ডেটা বিশ্লেষণ ও বিক্রি নিয়ে ধারণা, পলিসি পড়া এবং সেটিংসের জটিলতা।",
    },
    tables: "Tables 6–7",
  },
];

export const TABLE_1_PROFILE = [
  { id: "locked", label: { en: "Locked", bn: "Locked (তালাবদ্ধ)" }, count: 58, percent: 39.7, color: "#0E5A5A" },
  { id: "public", label: { en: "Public", bn: "Public (উন্মুক্ত)" }, count: 58, percent: 39.7, color: "#B45309" },
  { id: "custom", label: { en: "Custom", bn: "Custom (কাস্টম)" }, count: 30, percent: 20.5, color: "#4A525C" },
];

export const TABLE_2_GENDER = {
  female: {
    n: 66,
    pctOfSample: 45.2,
    locked: { count: 45, pct: 68.2 },
    public: { count: 8, pct: 12.1 },
    custom: { count: 13, pct: 19.7 },
  },
  male: {
    n: 80,
    pctOfSample: 54.8,
    locked: { count: 13, pct: 16.3 },
    public: { count: 50, pct: 62.5 },
    custom: { count: 17, pct: 21.3 },
  },
  chiSquare: "Pearson's χ²(2, N = 146) = 47.70, p < .001, Cramér's V = .572",
};

export const TABLE_3_AUDIENCE_BY_STATUS = [
  {
    id: "locked",
    label: { en: "Locked profile", bn: "Locked প্রোফাইল" },
    publicCount: 0,
    publicPct: 0.0,
    noPublicCount: 58,
    noPublicPct: 100.0,
    total: 58,
    note: {
      en: "Built-in restriction (Meta, 2022): Profile Lock disables public timeline posts.",
      bn: "বিল্ট-ইন সীমাবদ্ধতা (Meta, 2022): Profile Lock স্বয়ংক্রিয়ভাবে পাবলিক পোস্ট বন্ধ করে।",
    },
  },
  {
    id: "public",
    label: { en: "Public profile", bn: "Public প্রোফাইল" },
    publicCount: 42,
    publicPct: 72.4,
    noPublicCount: 16,
    noPublicPct: 27.6,
    total: 58,
    note: {
      en: "16 of 58 public-profile students (27.6%) still restricted individual posts from public view.",
      bn: "Public প্রোফাইল থাকা ৫৮ জনের মধ্যে ১৬ জন (২৭.৬%) তবুও পোস্ট পাবলিক রাখেননি।",
    },
  },
  {
    id: "custom",
    label: { en: "Custom profile", bn: "Custom প্রোফাইল" },
    publicCount: 6,
    publicPct: 20.0,
    noPublicCount: 24,
    noPublicPct: 80.0,
    total: 30,
    note: {
      en: "80.0% (24 of 30) kept post audiences off public even without activating Profile Lock.",
      bn: "Custom প্রোফাইলের ৮০.০% (৩০ জনের ২৪ জন) লক না করেও পোস্ট পাবলিক থেকে সরিয়ে রেখেছেন।",
    },
  },
];

export const TABLE_4_GENDER_AUDIENCE = {
  all: {
    n: 146,
    label: { en: "All participants (N = 146)", bn: "সকল শিক্ষার্থী (N = 146)" },
    female: { pub: 6, noPub: 60, total: 66, pct: 9.1 },
    male: { pub: 42, noPub: 38, total: 80, pct: 52.5 },
    chiSquare: "Pearson's χ²(1, N = 146) = 30.88, p < .001, φ = .460",
    orLabel: "Crude OR (male vs. female)",
    orValue: 11.05,
    ci: [4.29, 28.49],
    note: {
      en: "Includes 58 locked profiles whose public posting is disabled by Facebook's built-in lock feature.",
      bn: "এতে ৫৮টি Locked প্রোফাইল অন্তর্ভুক্ত, যেখানে ফেসবুকের ফিচারগত কারণেই পাবলিক পোস্ট বন্ধ।",
    },
  },
  unlocked: {
    n: 88,
    label: { en: "Only unlocked profiles (n = 88)", bn: "শুধু Unlocked প্রোফাইল (n = 88)" },
    female: { pub: 6, noPub: 15, total: 21, pct: 28.6 },
    male: { pub: 42, noPub: 25, total: 67, pct: 62.7 },
    chiSquare: "Pearson's χ²(1, n = 88) = 7.51, p = .006, φ = .292",
    orLabel: "OR (male vs. female)",
    orValue: 4.2,
    ci: [1.44, 12.23],
    note: {
      en: "Public (58) + Custom (30) = 88 unlocked profiles. Female subgroup is small (n = 21), creating a wider 95% CI. Association persists, but the survey did not determine causes.",
      bn: "Public (৫৮) + Custom (৩০) = ৮৮টি unlocked প্রোফাইল। মেয়ে উপদল ছোট (n = 21) হওয়ায় ৯৫% CI প্রশস্ত। পার্থক্যটি থাকলেও এর কারণ এই জরিপ নির্ধারণ করেনি।",
    },
  },
};

export const TABLE_5_6_CONTROLS = {
  checkedSettings: { count: 132, noCount: 14, pct: 90.4 },
  complicatedAndChanging: { count: 80, noCount: 66, pct: 54.8 },
  metaDataExchange: { count: 129, noCount: 17, pct: 88.4 },
  readPolicy: { count: 37, noCount: 109, pct: 25.3 },
};

export const CPM_CONCEPTS = [
  {
    id: "linkage",
    zone: "outer",
    term: "Boundary Linkage",
    plainTitle: { en: "Who is connected to a boundary", bn: "প্রাইভেসি সীমানার সঙ্গে কারা যুক্ত" },
    stat: "38.4% (56/146)",
    statLabel: {
      en: "Identified allowing unknown people as friends as a vulnerability",
      bn: "অচেনা মানুষকে বন্ধু হিসেবে যুক্ত করাকে ঝুঁকি বলেছেন",
    },
    explanation: {
      en: "This item is relevant to network entry, but it is not a direct measure of CPM boundary-linkage rules. The survey did not ask how respondents negotiated privacy rules with people who could access their information.",
      bn: "এই প্রশ্নটি নেটওয়ার্কে কাকে যুক্ত করা হচ্ছে—সে বিষয়ে প্রাসঙ্গিক; তবে এটি CPM-এর boundary-linkage rules-এর সরাসরি পরিমাপ নয়। যাঁরা তথ্য দেখতে পারেন, তাঁদের সঙ্গে উত্তরদাতারা কীভাবে প্রাইভেসি নিয়ম ঠিক করেন, জরিপে তা জিজ্ঞাসা করা হয়নি।",
    },
  },
  {
    id: "permeability",
    zone: "middle",
    term: "Boundary Permeability",
    plainTitle: { en: "How much information may flow outward", bn: "তথ্য কতটা বাইরে যেতে পারে" },
    stat: "29.5% / 28.1% / 24.7%",
    statLabel: {
      en: "Unlocked profile · Public posts · Oversharing",
      bn: "লক না থাকা · পাবলিক পোস্ট · অতিরিক্ত শেয়ার",
    },
    explanation: {
      en: "These responses describe specific exposure-related vulnerabilities. They are discussed alongside CPM's idea of boundary permeability, but the survey did not measure permeability as a single scale or validated construct.",
      bn: "এই উত্তরগুলো তথ্য উন্মুক্ত হওয়ার সঙ্গে সম্পর্কিত কয়েকটি নির্দিষ্ট ঝুঁকি তুলে ধরে। এগুলো CPM-এর boundary permeability ধারণার পাশে ব্যাখ্যা করা হয়েছে; তবে জরিপে permeability-কে একক স্কেল বা validated construct হিসেবে মাপা হয়নি।",
    },
  },
  {
    id: "coownership",
    zone: "inner",
    term: "Related Network Concerns",
    plainTitle: { en: "Trust and network overlap", bn: "বিশ্বাস ও নেটওয়ার্কের ওভারল্যাপ" },
    stat: "30.8% / 23.3% / 17.1%",
    statLabel: {
      en: "Trusting easily · Mutual-friend visibility/list",
      bn: "সহজে বিশ্বাস · মিউচুয়াল ফ্রেন্ডের দৃশ্যমানতা/তালিকা",
    },
    explanation: {
      en: "These items point to trust and overlapping-network concerns, but they do not measure CPM co-ownership. In CPM, co-ownership concerns people who receive private information and the rules governing their responsibility for it. This survey did not directly examine those shared rules.",
      bn: "এই বিষয়গুলো বিশ্বাস ও overlapping network নিয়ে উদ্বেগ দেখায়, কিন্তু CPM-এর co-ownership সরাসরি মাপে না। CPM-এ co-ownership বলতে ব্যক্তিগত তথ্য পাওয়া অন্যদের এবং সেই তথ্য নিয়ে তাঁদের দায়িত্বের নিয়ম বোঝায়। এই জরিপে সেই যৌথ নিয়ম সরাসরি পরীক্ষা করা হয়নি।",
    },
  },
  {
    id: "turbulence",
    zone: "breach",
    term: "Boundary Turbulence",
    plainTitle: { en: "When expected privacy rules are disrupted", bn: "প্রত্যাশিত প্রাইভেসি নিয়ম ব্যাহত হলে" },
    stat: "38.4% / 37.0% / 32.9%",
    statLabel: {
      en: "Perceived violation types: non-consensual sharing · hacking · unwanted messages/threats",
      bn: "Perceived লঙ্ঘনের ধরন: অনুমতি ছাড়া শেয়ার · হ্যাকিং · অনাকাঙ্ক্ষিত মেসেজ/হুমকি",
    },
    explanation: {
      en: "These perceived violation types are discussed alongside CPM's idea of boundary turbulence—when expected privacy rules are disrupted. The percentages reflect respondents' perceptions, not independently verified incidents or proof of platform practices.",
      bn: "এই perceived violation-গুলো CPM-এর boundary turbulence ধারণার সঙ্গে ব্যাখ্যা করা হয়েছে—যখন প্রত্যাশিত প্রাইভেসি নিয়ম ব্যাহত হয়। শতাংশগুলো উত্তরদাতাদের ধারণা বোঝায়; স্বাধীনভাবে যাচাইকৃত ঘটনা বা প্ল্যাটফর্মের কার্যক্রমের প্রমাণ নয়।",
    },
  },
];

export const TABLE_7_VIOLATIONS = [
  {
    id: "data",
    layer: "platform",
    compound: true,
    label: { en: "Facebook analyzes data and sells information", bn: "Facebook ডেটা বিশ্লেষণ করে এবং তথ্য বিক্রি করে" },
    count: 100,
    pct: 68.5,
  },
  {
    id: "photo",
    layer: "people",
    compound: false,
    label: { en: "Photo or video shared without consent", bn: "অনুমতি ছাড়া ছবি বা ভিডিও শেয়ার" },
    count: 56,
    pct: 38.4,
  },
  {
    id: "hacked",
    layer: "people",
    compound: false,
    label: { en: "Profile got hacked", bn: "প্রোফাইল হ্যাক হওয়া" },
    count: 54,
    pct: 37.0,
  },
  {
    id: "msg",
    layer: "people",
    compound: true,
    label: { en: "Unwanted message, threat, or blackmail", bn: "অনাকাঙ্ক্ষিত মেসেজ, হুমকি বা ব্ল্যাকমেইল" },
    count: 48,
    pct: 32.9,
  },
];

export const TABLE_8_VULNERABILITIES = [
  { id: "unknown", zone: "outer", label: { en: "Allowing unknown people to be friends", bn: "অচেনা মানুষকে ফ্রেন্ড বানানো" }, count: 56, pct: 38.4 },
  { id: "trust", zone: "inner", label: { en: "Trusting people on Facebook easily", bn: "ফেসবুকে মানুষকে সহজে বিশ্বাস করা" }, count: 45, pct: 30.8 },
  { id: "unlocked", zone: "middle", label: { en: "Profile not locked", bn: "প্রোফাইল লক না থাকা" }, count: 43, pct: 29.5 },
  { id: "public", zone: "middle", label: { en: "Post is public", bn: "পোস্ট পাবলিক থাকা" }, count: 41, pct: 28.1 },
  { id: "overshare", zone: "middle", label: { en: "Sharing too much video, picture, or information", bn: "অতিরিক্ত ভিডিও, ছবি বা তথ্য শেয়ার" }, count: 36, pct: 24.7 },
  { id: "mutual_view", zone: "inner", label: { en: "Allowing mutual friends to view profile", bn: "মিউচুয়াল ফ্রেন্ডদের প্রোফাইল দেখতে দেওয়া" }, count: 34, pct: 23.3 },
  { id: "mutual_list", zone: "inner", label: { en: "Allowing mutual friends in friend list", bn: "ফ্রেন্ডলিস্টে মিউচুয়াল ফ্রেন্ড থাকা" }, count: 25, pct: 17.1 },
];

export const TABLE_9_EFFECTS = [
  { id: "trust", label: { en: "Trust issues", bn: "বিশ্বাসে ফাটল (Trust issues)" }, count: 93, pct: 63.7, sensitive: false },
  { id: "prestige", label: { en: "Loss of prestige", bn: "সম্মানহানি (Loss of prestige)" }, count: 74, pct: 50.7, sensitive: false },
  { id: "wealth", label: { en: "Loss of wealth", bn: "আর্থিক ক্ষতি (Loss of wealth)" }, count: 18, pct: 12.3, sensitive: false },
  { id: "depression", label: { en: "Depression", bn: "হতাশা (Depression)" }, count: 68, pct: 46.6, sensitive: true },
  { id: "selfharm", label: { en: "Self-harm", bn: "আত্মহানি (Self-harm)" }, count: 51, pct: 34.9, sensitive: true },
  { id: "thought", label: { en: "Suicidal thought", bn: "আত্মহত্যার চিন্তা (Suicidal thought)" }, count: 25, pct: 17.1, sensitive: true },
  { id: "suicide", label: { en: "Suicide", bn: "আত্মহত্যা (Suicide)" }, count: 12, pct: 8.2, sensitive: true },
];

export const TABLE_10_PREVENTION = [
  { id: "pw", label: { en: "Avoid sharing password with anyone", bn: "কারো সাথে পাসওয়ার্ড শেয়ার না করা" }, count: 88, pct: 60.3 },
  { id: "post", label: { en: "Manage private information before posting", bn: "পোস্ট করার আগে ব্যক্তিগত তথ্য নিয়ন্ত্রণ করা" }, count: 83, pct: 56.8 },
  { id: "terms", label: { en: "Sound knowledge of Facebook privacy terms", bn: "Facebook প্রাইভেসি টার্মস সম্পর্কে ভালো ধারণা রাখা" }, count: 78, pct: 53.4 },
  { id: "device", label: { en: "Avoid giving electronic device to others", bn: "নিজের ডিভাইস অন্যকে ব্যবহার করতে না দেওয়া" }, count: 69, pct: 47.3 },
  { id: "malware", label: { en: "Protect device from malware or virus", bn: "ডিভাইসকে ম্যালওয়্যার বা ভাইরাস থেকে সুরক্ষিত রাখা" }, count: 61, pct: 41.8 },
  { id: "acc", label: { en: "Avoid giving Facebook account to others", bn: "নিজের Facebook অ্যাকাউন্ট অন্যকে না দেওয়া" }, count: 60, pct: 41.1 },
  { id: "apps", label: { en: "Avoid app access to location, storage, camera, recorder", bn: "লোকেশন, স্টোরেজ, ক্যামেরা ও রেকর্ডারে অ্যাপ অ্যাক্সেস সীমিত করা" }, count: 57, pct: 39.0 },
  { id: "change", label: { en: "Change password frequently", bn: "নিয়মিত পাসওয়ার্ড পরিবর্তন করা" }, count: 56, pct: 38.4 },
];

export const EVIDENCE_BOUNDARIES = {
  tellsUs: [
    {
      en: "Self-reported privacy settings, policy reading, and perceptions from 146 Khulna University students (November 2022).",
      bn: "নভেম্বর ২০২২-এ জরিপকৃত খুলনা বিশ্ববিদ্যালয়ের ১৪৬ জন শিক্ষার্থীর self-reported প্রাইভেসি সেটিংস, পলিসি পড়া ও ধারণা।",
    },
    {
      en: "Pronounced gender associations in profile status and post-audience choices within this sample—including among the 88 unlocked profiles.",
      bn: "এই নমুনায় প্রোফাইল স্ট্যাটাস ও পোস্ট অডিয়েন্স পছন্দে লিঙ্গভেদে উল্লেখযোগ্য পার্থক্য—৮৮টি unlocked প্রোফাইলের মধ্যেও।",
    },
    {
      en: "That respondents reported privacy concerns spanning profile controls, other users' behavior, and perceptions of platform data practices.",
      bn: "শিক্ষার্থীদের উদ্বেগ শুধু সেটিংসে নয়—অন্য মানুষের আচরণ ও প্ল্যাটফর্মের ডেটা ব্যবহারের ধারণা পর্যন্ত বিস্তৃত।",
    },
  ],
  cannotTellUs: [
    {
      en: "Why students chose specific settings, or whether gender differences reflect privacy awareness versus social pressures.",
      bn: "শিক্ষার্থীরা কেন নির্দিষ্ট সেটিংস বেছে নিয়েছে, বা লিঙ্গভিত্তিক পার্থক্যের পেছনের সুনির্দিষ্ট কারণ কী।",
    },
    {
      en: "Whether specific privacy violations actually occurred, or whether Facebook engaged in the perceived data practices.",
      bn: "নির্দিষ্ট কোনো privacy violation সত্যিই ঘটেছিল কি না, বা Facebook বাস্তবে ওই ডেটা প্র্যাকটিসগুলো করে কি না।",
    },
    {
      en: "How the same individual answered across different tables (aggregate counts cannot be traced to single respondents).",
      bn: "একই শিক্ষার্থী বিভিন্ন টেবিলে কী উত্তর দিয়েছে (aggregate ডেটা থেকে একক ব্যক্তিকে ট্রেস করা যায় না)।",
    },
    {
      en: "Whether these findings generalize to all university students in Bangladesh, or whether gender differences exist across RQ2–RQ4 (untested).",
      bn: "এই ফলাফল বাংলাদেশের সব বিশ্ববিদ্যালয়ের শিক্ষার্থীর প্রতিনিধিত্ব করে কি না, বা RQ2–RQ4-এ লিঙ্গভেদে পার্থক্য ছিল কি না (তা পরীক্ষা করা হয়নি)।",
    },
  ],
  futureQuestions: [
    {
      en: "How do students negotiate privacy boundaries with friends, family, and acquaintances in everyday life?",
      bn: "শিক্ষার্থীরা দৈনন্দিন জীবনে বন্ধু, পরিবার ও পরিচিতদের সাথে কীভাবে নিজেদের প্রাইভেসি সীমানা ঠিক করে?",
    },
    {
      en: "How do they respond when someone shares a photo or personal information without consent?",
      bn: "অন্য কেউ অনুমতি ছাড়া ছবি বা ব্যক্তিগত তথ্য শেয়ার করলে তারা কীভাবে প্রতিক্রিয়া জানায়?",
    },
    {
      en: "Where do their perceptions of Facebook's data practices come from?",
      bn: "Facebook-এর ডেটা প্র্যাকটিস সম্পর্কে তাদের ধারণাগুলো কোথা থেকে তৈরি হয়?",
    },
  ],
};

export const RECEIPTS = {
  T1: {
    code: "T1",
    title: { en: "Table 1 — Profile Status", bn: "টেবিল ১ — প্রোফাইল স্ট্যাটাস" },
    sample: { en: "N = 146 valid responses (148 received, 2 excluded for inconsistent demographics). Nov 2022.", bn: "N = 146 বৈধ উত্তর (১৪৮ প্রাপ্ত, অসামঞ্জস্যপূর্ণ জনমিতির কারণে ২টি বাদ)। নভেম্বর ২০২২।" },
    type: { en: "Single response (mutually exclusive)", bn: "একক উত্তর (mutually exclusive)" },
    values: [
      "Locked: 58 / 146 (39.7%)",
      "Public: 58 / 146 (39.7%)",
      "Custom: 30 / 146 (20.5%)",
    ],
    limits: [
      { en: "Rounded percentages sum to 99.9%.", bn: "রাউন্ডিংয়ের কারণে যোগফল ৯৯.৯%।" },
      { en: "Purposive non-probability sample at Khulna University; not nationally representative.", bn: "খুলনা বিশ্ববিদ্যালয়ের purposive স্যাম্পল; জাতীয়ভাবে প্রতিনিধিত্বশীল নয়।" },
    ],
  },
  T2: {
    code: "T2",
    title: { en: "Table 2 — Profile Status by Gender", bn: "টেবিল ২ — লিঙ্গভেদে প্রোফাইল স্ট্যাটাস" },
    sample: { en: "Female n = 66 (45.2%), Male n = 80 (54.8%), Total N = 146.", bn: "Female n = 66 (৪৫.২%), Male n = 80 (৫৪.৮%), মোট N = 146।" },
    type: { en: "Cross-tabulation · Uncorrected Pearson's χ² (α = .05)", bn: "ক্রস-ট্যাব · Uncorrected Pearson's χ² (α = .05)" },
    values: [
      "Locked: Female 45/66 (68.2%) vs. Male 13/80 (16.3%)",
      "Public: Female 8/66 (12.1%) vs. Male 50/80 (62.5%)",
      "Custom: Female 13/66 (19.7%) vs. Male 17/80 (21.3%)",
      "χ²(2, N = 146) = 47.70, p < .001, Cramér's V = .572",
    ],
    limits: [
      { en: "Male column sums to 100.1% due to rounding.", bn: "রাউন্ডিংয়ের কারণে Male কলামের যোগফল ১০০.১%।" },
      { en: "Exploratory association only; does not establish motives or awareness.", bn: "কেবল exploratory সম্পর্ক; উদ্দেশ্য বা সচেতনতার কারণ প্রমাণ করে না।" },
    ],
  },
  T3: {
    code: "T3",
    title: { en: "Table 3 — Public Post Audience by Profile Status", bn: "টেবিল ৩ — প্রোফাইল স্ট্যাটাস অনুযায়ী পাবলিক পোস্ট" },
    sample: { en: "N = 146 (row percentages).", bn: "N = 146 (সারি-ভিত্তিক শতাংশ)।" },
    type: { en: "Cross-tabulation", bn: "ক্রস-ট্যাব" },
    values: [
      "Locked (n = 58): Public 0 (0.0%), No public 58 (100.0%)",
      "Public (n = 58): Public 42 (72.4%), No public 16 (27.6%)",
      "Custom (n = 30): Public 6 (20.0%), No public 24 (80.0%)",
      "Total (N = 146): Public 48 (32.9%), No public 98 (67.1%)",
    ],
    limits: [
      { en: "Profile Lock (Meta, 2022) automatically disables public timeline posts; 0.0% is built-in, not an independent post choice.", bn: "Profile Lock (Meta, 2022) স্বয়ংক্রিয়ভাবে পাবলিক পোস্ট বন্ধ রাখে; ০.০% ফিচারের বিল্ট-ইন সীমা।" },
    ],
  },
  T4: {
    code: "T4",
    title: { en: "Table 4 — Public Post Audience by Gender", bn: "টেবিল ৪ — লিঙ্গভেদে পাবলিক পোস্ট অডিয়েন্স" },
    sample: { en: "All N = 146 (F 66, M 80) & Unlocked subgroup n = 88 (F 21, M 67).", bn: "সবাই N = 146 (F ৬৬, M ৮০) এবং Unlocked উপদল n = 88 (F ২১, M ৬৭)।" },
    type: { en: "Cross-tabulation · χ², φ, Odds Ratio (95% CI)", bn: "ক্রস-ট্যাব · χ², φ, Odds Ratio (95% CI)" },
    values: [
      "All (N = 146): Female 6/66 (9.1%) vs. Male 42/80 (52.5%) · χ² = 30.88, p < .001, φ = .460, crude OR = 11.05 [4.29, 28.49]",
      "Unlocked (n = 88): Female 6/21 (28.6%) vs. Male 42/67 (62.7%) · χ² = 7.51, p = .006, φ = .292, OR = 4.20 [1.44, 12.23]",
    ],
    limits: [
      { en: "Small female unlocked subgroup (n = 21) yields a wide 95% confidence interval [1.44, 12.23].", bn: "Female unlocked সংখ্যা কম (n = 21) হওয়ায় ৯৫% CI [1.44, 12.23] প্রশস্ত।" },
      { en: "Unlocked non-public complements (15/21 F, 25/67 M) are derived arithmetically from Tables 2–4.", bn: "Unlocked non-public সংখ্যাগুলো (১৫/২১, ২৫/৬৭) টেবিল ২–৪ থেকে সরাসরি হিসাবকৃত।" },
    ],
  },
  T5: {
    code: "T5",
    title: { en: "Table 5 — Checked or Modified Privacy Settings", bn: "টেবিল ৫ — প্রাইভেসি সেটিংস দেখা বা পরিবর্তন" },
    sample: { en: "N = 146 valid responses.", bn: "N = 146 বৈধ উত্তর।" },
    type: { en: "Single response (Yes/No)", bn: "একক উত্তর (হ্যাঁ/না)" },
    values: ["Yes: 132 / 146 (90.4%)", "No: 14 / 146 (9.6%)"],
    limits: [
      { en: "Self-reported action; does not capture frequency or technical proficiency.", bn: "Self-reported তথ্য; কতবার বা কতটা দক্ষতার সাথে করা হয়েছে তা মাপা হয়নি।" },
    ],
  },
  T6: {
    code: "T6",
    title: { en: "Table 6 — Privacy-Related Perceptions", bn: "টেবিল ৬ — প্রাইভেসি-সংক্রান্ত ধারণা" },
    sample: { en: "N = 146 per item.", bn: "প্রতিটি প্রশ্নে N = 146।" },
    type: { en: "Three single-response Yes/No items", bn: "৩টি একক হ্যাঁ/না প্রশ্ন" },
    values: [
      "Settings complicated AND change too often (compound): Yes 80 (54.8%), No 66 (45.2%)",
      "Facebook is a Meta product AND exchanges data across Meta products (compound): Yes 129 (88.4%), No 17 (11.6%)",
      "Read Meta privacy policy: Yes 37 (25.3%), No 109 (74.7%)",
    ],
    limits: [
      { en: "Two items combine two claims with AND; individual claims cannot be separated.", bn: "দুটি প্রশ্ন যৌগিক (AND)—ভেতরের অংশগুলো আলাদাভাবে মাপা যায় না।" },
    ],
  },
  T7: {
    code: "T7",
    title: { en: "Table 7 — Perceived Privacy-Violation Types", bn: "টেবিল ৭ — Perceived প্রাইভেসি লঙ্ঘনের ধরন" },
    sample: { en: "N = 146 respondents.", bn: "N = 146।" },
    type: { en: "Multiple response (does NOT sum to 100%)", bn: "একাধিক উত্তর (যোগফল ১০০% নয়)" },
    values: [
      "Facebook analyzes data and sells information (compound): 100 (68.5%)",
      "Photo or video shared without consent: 56 (38.4%)",
      "Profile got hacked: 54 (37.0%)",
      "Unwanted message, threat, or blackmail (compound): 48 (32.9%)",
    ],
    limits: [
      { en: "Reflects perceived violation types—NOT confirmed personal victimization or proof of Facebook's practices.", bn: "এগুলো ধারণা (perception)—যাচাইকৃত ঘটনা বা Facebook-এর বাস্তব কার্যক্রমের প্রমাণ নয়।" },
      { en: "Two items are compound and cannot be disaggregated.", bn: "দুটি আইটেম যৌগিক; আলাদা করা সম্ভব নয়।" },
    ],
  },
  T8: {
    code: "T8",
    title: { en: "Table 8 — Perceived Reasons for Vulnerability", bn: "টেবিল ৮ — ঝুঁকির সম্ভাব্য কারণ" },
    sample: { en: "N = 146 respondents.", bn: "N = 146।" },
    type: { en: "Multiple response (does NOT sum to 100%)", bn: "একাধিক উত্তর (যোগফল ১০০% নয়)" },
    values: [
      "Allowing unknown people to be friends: 56 (38.4%)",
      "Trusting people on Facebook easily: 45 (30.8%)",
      "Profile not locked: 43 (29.5%)",
      "Post is public: 41 (28.1%)",
      "Sharing too much video, picture, or info: 36 (24.7%)",
      "Allowing mutual friends to view profile: 34 (23.3%)",
      "Allowing mutual friends in friend list: 25 (17.1%)",
    ],
    limits: [
      { en: "Gender differences were not tested for RQ3.", bn: "RQ3-এ লিঙ্গভিত্তিক পার্থক্য পরীক্ষা করা হয়নি।" },
    ],
  },
  T9: {
    code: "T9",
    title: { en: "Table 9 — Reported Effects (Self or Acquaintance)", bn: "টেবিল ৯ — রিপোর্টকৃত প্রভাব (নিজে বা পরিচিতজন)" },
    sample: { en: "N = 146 respondents. Full table including Suicide (12 = 8.2%).", bn: "N = 146। Suicide (১২ = ৮.২%) সহ পূর্ণ টেবিল।" },
    type: { en: "Multiple response (does NOT sum to 100%)", bn: "একাধিক উত্তর (যোগফল ১০০% নয়)" },
    values: [
      "Trust issues: 93 (63.7%)",
      "Loss of prestige: 74 (50.7%)",
      "Depression: 68 (46.6%)",
      "Self-harm: 51 (34.9%)",
      "Suicidal thought: 25 (17.1%)",
      "Loss of wealth: 18 (12.3%)",
      "Suicide: 12 (8.2%)",
    ],
    limits: [
      { en: "Asked about 'you or your acquaintance' without separating personal experience from others.", bn: "“আপনি বা আপনার পরিচিত কেউ” জিজ্ঞেস করায় নিজের ও অন্যের অভিজ্ঞতা আলাদা নয়।" },
      { en: "Unverified self-reports; NOT prevalence rates, clinical diagnoses, or causal outcomes.", bn: "যাচাইবিহীন self-report; prevalence rate, ক্লিনিক্যাল ডায়াগনোসিস বা কার্যকারণ প্রমাণ নয়।" },
    ],
  },
  T10: {
    code: "T10",
    title: { en: "Table 10 — Believed Preventive Measures", bn: "টেবিল ১০ — প্রতিরোধমূলক পদক্ষেপ সম্পর্কে বিশ্বাস" },
    sample: { en: "N = 146 respondents.", bn: "N = 146।" },
    type: { en: "Multiple response (does NOT sum to 100%)", bn: "একাধিক উত্তর (যোগফল ১০০% নয়)" },
    values: [
      "Avoid sharing password: 88 (60.3%)",
      "Manage private info before posting: 83 (56.8%)",
      "Sound knowledge of privacy terms: 78 (53.4%)",
      "Avoid giving device to others: 69 (47.3%)",
      "Protect device from malware/virus: 61 (41.8%)",
      "Avoid giving Facebook account to others: 60 (41.1%)",
      "Avoid app access (location, storage, camera, recorder): 57 (39.0%)",
      "Change password frequently: 56 (38.4%)",
    ],
    limits: [
      { en: "Measures what respondents believed helps—not actual adherence or tested efficacy.", bn: "শিক্ষার্থীরা যা কার্যকর মনে করেছে তা দেখায়—বাস্তব অনুসরণ বা প্রমাণিত কার্যকারিতা নয়।" },
    ],
  },
};

export const REFERENCES = [
  "Aldhafferi, N. G. S., Watson, C., & Sajeev, A. S. M. (2013). Personal information privacy settings of online social networks and their suitability for mobile internet devices. International Journal of Security, Privacy and Trust Management, 2(2), 1–17. https://doi.org/10.5121/ijsptm.2013.2201",
  "Aljohani, M., Nisbet, A., & Blincoe, K. (2016). A survey of social media users' privacy settings & information disclosure. In M. Johnstone (Ed.), Proceedings of the 14th Australian Information Security Management Conference (pp. 67–75). Edith Cowan University. https://doi.org/10.4225/75/58a693deee893",
  "Baruh, L., Secinti, E., & Cemalcilar, Z. (2017). Online privacy concerns and privacy management: A meta-analytical review. Journal of Communication, 67(1), 26–53. https://doi.org/10.1111/jcom.12276",
  "Child, J. T., & Petronio, S. (2017). Communication privacy management theory. In M. Allen (Ed.), The SAGE encyclopedia of communication research methods (pp. 205–208). SAGE Publications. https://doi.org/10.4135/9781483381411.n79",
  "Debatin, B., Lovejoy, J. P., Horn, A.-K., & Hughes, B. N. (2009). Facebook and online privacy: Attitudes, behaviors, and unintended consequences. Journal of Computer-Mediated Communication, 15(1), 83–108. https://doi.org/10.1111/j.1083-6101.2009.01494.x",
  "Houghton, D. J., & Joinson, A. N. (2010). Privacy, social network sites, and social relations. Journal of Technology in Human Services, 28(1–2), 74–94. https://doi.org/10.1080/15228831003770775",
  "Marwick, A. E., & boyd, d. (2014). Networked privacy: How teenagers negotiate context in social media. New Media & Society, 16(7), 1051–1067. https://doi.org/10.1177/1461444814543995",
  "Meta. (2022). How do locked profiles work on Facebook? Facebook Help Center. https://www.facebook.com/help/196419427651178",
  "Nova, F. F., Rifat, M. R., Saha, P., Ahmed, S. I., & Guha, S. (2019). Online sexual harassment over anonymous social media in Bangladesh. In Proceedings of the Tenth International Conference on Information and Communication Technologies and Development (ICTD '19) (Article 1, pp. 1–12). ACM. https://doi.org/10.1145/3287098.3287107",
  "Page, X., Berrios, S., Wilkinson, D., & Wisniewski, P. J. (2022). Social media and privacy. In B. P. Knijnenburg, X. Page, P. Wisniewski, H. R. Lipford, N. Proferes, & J. Romano (Eds.), Modern socio-technical perspectives on privacy (pp. 113–147). Springer. https://doi.org/10.1007/978-3-030-82786-1_7",
  "Petronio, S., & Child, J. T. (2020). Conceptualization and operationalization: Utility of communication privacy management theory. Current Opinion in Psychology, 31, 76–82. https://doi.org/10.1016/j.copsyc.2019.08.009",
  "Senthil Kumar, N., Saravanakumar, K., & Deepa, K. (2016). On privacy and security in social media—a comprehensive study. Procedia Computer Science, 78, 114–119. https://doi.org/10.1016/j.procs.2016.02.019",
  "Singh, M. (2020, May 21). Facebook rolls out feature to help women in India easily lock their accounts. TechCrunch. https://techcrunch.com/2020/05/21/facebooks-new-safety-feature-for-women-in-india-easily-lock-the-account-from-strangers/",
  "Tufekci, Z. (2008). Can you see me now? Audience and disclosure regulation in online social network sites. Bulletin of Science, Technology & Society, 28(1), 20–36. https://doi.org/10.1177/0270467607311484",
];
