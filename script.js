কোডটি সহজে কপির জন্য নিচে আলাদা করে দেওয়া হলো। এটি চেপে ধরে সিলেক্ট করে কপি করে নিন, তারপর গিটহাবে পেস্ট করে দিন:
var e = document.createElement('script');
e.src = 'https://cdn.jsdelivr.net/npm/eruda';
document.head.appendChild(e);
e.onload = function() { eruda.init(); };
এরপর—

// =====================================================================
// 1. FIREBASE & MULTI-STEP ADMIN SECURITY CONFIG
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAsAs4-hFXT776wA5M9f7NtstfQqKIxjFU",
  authDomain: "abrar-madrasha.firebaseapp.com",
  projectId: "abrar-madrasha",
  storageBucket: "abrar-madrasha.firebasestorage.app",
  messagingSenderId: "97967215986",
  appId: "1:97967215986:web:5bc2d86d53b81706b9f9eb",
  measurementId: "G-9EDGQY3Q2Q
};
  appId: "YOUR_APP_ID"
};

const ADMIN_STEP1_PIN = "ABRAR2026";
const ADMIN_STEP2_MASTER_KEY = "MADARASHA-786";
const ADMIN_SECRET_HASH = "#abrar-admin-2026";
const ADMIN_MAX_FAILED_ATTEMPTS = 3;
const ADMIN_LOCKOUT_SECONDS = 180;

let abrarDb = null;
try {
  if (window.firebase && FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY") {
    if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
    abrarDb = firebase.database();
  }
} catch (err) {}

// =====================================================================
// 2. APPROVED USER IDs (STUDENT, TEACHER & 30 AUTHORITY IDs)
// =====================================================================
const INITIAL_100_STUDENT_IDS = [
  "A1B2C", "D3E4F", "G5H6J", "K7L8M", "N9P2Q", "R3S4T", "U5V6W", "X7Y8Z", "M2N4P", "Q6R8S",
  "T1U3V", "W5X7Y", "Z9A2B", "C4D6E", "F8G1H", "J3K5L", "M7N9P", "Q2R4T", "U6V8W", "X1Y3Z",
  "A5C7E", "G9J2L", "N4P6R", "T8V1X", "Z3B5D", "F7H9K", "M2P4S", "U6X8Z", "B1E3H", "K5N7Q",
  "T9W2Y", "C4F6J", "L8N1P", "R3T5V", "X7Z9A", "D2G4J", "M6P8R", "U1W3Y", "B5E7H", "K9N2Q",
  "S4V6X", "Z8C1F", "H3K5N", "P7R9T", "W2Y4A", "D6F8H", "J1L3N", "P5R7T", "V9X2Z", "B4D6F",
  "H8J1L", "N3P5R", "T7V9X", "Z2B4D", "F6H8J", "L1N3P", "R5T7V", "X9Z2A", "C4E6G", "J8L1N",
  "P3R5T", "V7X9Z", "A2D4F", "H6J8L", "N1P3R", "T5V7X", "Z9B2D", "F4H6J", "L8N1P", "R3T5V",
  "X7Z9B", "D2F4H", "J6L8N", "P1R3T", "V5X7Z", "A9C2E", "G4J6L", "N8P1R", "T3V5X", "Z7B9D",
  "F2H4J", "L6N8P", "R1T3V", "X5Z7A", "C9E2G", "J4L6N", "P8R1T", "V3X5Z", "A7C9E", "G2J4L",
  "N6P8R", "T1V3X", "Z5B7D", "F9H2J", "L4N6P", "R8T1V", "X3Z5A", "C7E9G", "J2L4N", "P6R8T"
];

const ADDITIONAL_500_STUDENT_IDS = [];
const FIVE_CHAR_ALPHANUMERIC = /^[A-Z0-9]{5}$/;

const INITIAL_20_TEACHER_IDS = [
  "TCH01", "TCH02", "TCH03", "TCH04", "TCH05",
  "TCH06", "TCH07", "TCH08", "TCH09", "TCH10",
  "TCH11", "TCH12", "TCH13", "TCH14", "TCH15",
  "TCH16", "TCH17", "TCH18", "TCH19", "TCH20"
];

const INITIAL_30_AUTHORITY_IDS = [
  "AUTH-101", "AUTH-102", "AUTH-103", "AUTH-104", "AUTH-105",
  "AUTH-106", "AUTH-107", "AUTH-108", "AUTH-109", "AUTH-110",
  "AUTH-111", "AUTH-112", "AUTH-113", "AUTH-114", "AUTH-115",
  "AUTH-116", "AUTH-117", "AUTH-118", "AUTH-119", "AUTH-120",
  "AUTH-121", "AUTH-122", "AUTH-123", "AUTH-124", "AUTH-125",
  "AUTH-126", "AUTH-127", "AUTH-128", "AUTH-129", "AUTH-130"
];

// =====================================================================
// 3. DEFAULT DATA
// =====================================================================
const DEFAULT_SITE_INFO = {
  siteName: "Abrar Madarasha (আবরার মাদ্রাসা)",
  brandSub: "Islamic & Modern Education Digital Portal",
  heroTitle: "নৈতিক চরিত্র, বিশুদ্ধ তিলাওয়াত ও Modern Knowledge-এ আলোকিত প্রজন্ম",
  heroDesc: "প্রতিটি Student ও Teacher-এর জন্য আলাদা Portal, ব্যক্তিগত Notice, Syllabus, Class Routine, Progress এবং Club ব্যবস্থাপনা।",
  tickerText: "Abrar Madarasha (আবরার মাদ্রাসা)-এ নূরানী, নাজেরা, হিফজ ও কিতাব বিভাগে Admission ও Digital Portal কার্যক্রম চলছে।",
  teacherPhotoPrompt: "আপনি এখন ছবিটি দিন (হোমপেজের শিক্ষক প্যানেলে দেখানোর জন্য)",
  phone: "+880 1XXX-XXXXXX",
  address: "ঢাকা, বাংলাদেশ",
  email: "info@abrarmadarasha.edu.bd",
  copyrightText: "© Abrar Madarasha (আবরার মাদ্রাসা) — সর্বস্বত্ব সংরক্ষিত।",
  logoImage: "",
  heroImage: "",
  heroBgImage: "",
  primaryColor: "#0a192f",
  accentColor: "#0284c7",
  bgColor: "#f8fafc",
  fontFamily: "'Hind Siliguri', 'Plus Jakarta Sans', 'Inter', sans-serif",
  headlineFont: "'Plus Jakarta Sans', 'Hind Siliguri', sans-serif",
  studentLoginFont: "'Hind Siliguri', 'Inter', sans-serif",
  studentLoginBg: "#ffffff",
  studentDashFont: "'Hind Siliguri', 'Plus Jakarta Sans', sans-serif",
  studentDashBg: "#f0f9ff",
  teacherPortalFont: "'Hind Siliguri', 'Inter', sans-serif",
  teacherPortalBg: "#f8fafc"
};

const DEFAULT_AUTHORITY_DATA = {
  notice: "মাসিক হিসাব, উপস্থিতি ও বিভাগীয় কার্যক্রম নিয়মিত পর্যবেক্ষণ করুন।",
  totalStudents: "১০০ জন",
  totalExpense: "০ টাকা",
  classCounts: [
    { className: "নূরানী বিভাগ", count: "৩০ জন" },
    { className: "নাজেরা বিভাগ", count: "২৫ জন" },
    { className: "হিফজ বিভাগ", count: "২৫ জন" },
    { className: "কিতাব ও সাধারণ বিভাগ", count: "২০ জন" }
  ],
  customItems: []
};

const DEFAULT_EDITABLE_TEXTS = {
  tickerBadge: "Notice / নোটিশ",
  navHome: "🏠 Home / হোম",
  navStats: "📊 Statistics / পরিসংখ্যান",
  navTeachers: "👨‍🏫 Teachers / শিক্ষকমণ্ডলী",
  navLocation: "📍 Location / ঠিকানা",
  portalBtnText: "Portal / পোর্টাল ▾",
  menuStudent: "🎓 Student Login / স্টুডেন্ট",
  menuTeacher: "👨‍🏫 Teachers Login / শিক্ষক",
  menuAuthority: "🏛️ Authority Portal / অথরিটি পোর্টাল",
  menuSyllabus: "📘 Syllabus & Routine / সিলেবাস",
  menuContact: "📞 Contact / যোগাযোগ",
  heroBtnStudent: "Student Portal / স্টুডেন্ট",
  heroBtnTeacher: "Teachers Portal / শিক্ষক",
  metricStLabel: "Student IDs",
  metricTchLabel: "Teacher IDs",
  metricLiveVal: "Live",
  metricLiveLabel: "Notice Update",
  thDept: "Department / বিভাগ",
  thCount: "Students / শিক্ষার্থী",
  thTime: "Class Time / সময়",
  thStatus: "Status / অবস্থা",
  backHomeBtn: "← Home / হোমপেজে ফিরুন",
  tabStudent: "Student Login",
  tabTeacher: "Teachers Login",
  tabAuthority: "Authority Portal",
  tabSyllabus: "Syllabus & Routine",
  tabContact: "Contact",
  studentLoginTitle: "Student Login Portal / স্টুডেন্ট লগইন",
  studentLoginSub: "আপনাকে দেওয়া ৫ অক্ষরের ইউনিক User ID, Class/Section, নাম, রোল এবং ইমেইল দিয়ে লগইন করুন।",
  lblStudentId: "Unique User ID (৫ অক্ষর: A-Z, 0-9) *",
  lblStudentClass: "Class & Section / ক্লাস ও সেকশন *",
  lblStudentName: "Full Name / শিক্ষার্থীর পূর্ণ নাম *",
  lblStudentRoll: "Roll Number / রোল নম্বর *",
  lblStudentEmail: "Email Address / ইমেইল ঠিকানা *",
  btnStudentSubmit: "Login / লগইন করুন",
  teacherLoginTitle: "Teachers Login Portal / শিক্ষক লগইন",
  teacherLoginSub: "আপনাকে দেওয়া নির্ধারিত ইউনিক ইউজারনেম, নাম এবং বিষয় দিয়ে লগইন করুন।",
  lblTeacherId: "Unique Teacher ID / ইউনিক ইউজারনেম *",
  lblTeacherName: "Teacher Full Name / শিক্ষকের পূর্ণ নাম *",
  lblTeacherSubject: "Subject / বিষয় ও বিভাগ *",
  btnTeacherSubmit: "Login / লগইন করুন",
  authorityLoginTitle: "Authority Login / অথরিটি লগইন",
  authorityLoginSub: "ড্যাশবোর্ড দেখতে আপনার নির্ধারিত ইউনিক ইউজারনেম (AUTH-101 – AUTH-130) এবং পূর্ণ নাম দিন।",
  lblAuthorityId: "Unique Authority Username / ইউনিক ইউজারনেম *",
  lblAuthorityName: "Full Name / আপনার পূর্ণ নাম *",
  btnAuthoritySubmit: "Login / লগইন করুন",
  syllabusPageTitle: "Department Syllabus & Class Schedule / সিলেবাস ও সময়সূচি",
  syllabusPageSub: "আবরার মাদ্রাসার সকল বিভাগের পাঠ্যক্রম ও নির্ধারিত সময়",
  contactSubText: "Admission, Portal ID বা যেকোনো প্রয়োজনে অফিসের সাথে যোগাযোগ করুন।",
  footerLocHeading: "Location / ঠিকানা",
  footerContactHeading: "Contact & Email / যোগাযোগ"
};

const FULL_BANGLA_TEXTS = {
  tickerBadge: "নোটিশ",
  navHome: "হোম",
  navStats: "পরিসংখ্যান",
  navTeachers: "শিক্ষকমণ্ডলী",
  navLocation: "ঠিকানা",
  portalBtnText: "পোর্টাল অপশন ▾",
  menuStudent: "🎓 স্টুডেন্ট লগইন",
  menuTeacher: "👨‍🏫 শিক্ষক লগইন",
  menuAuthority: "🏛️ অথরিটি পোর্টাল",
  menuSyllabus: "📘 সিলেবাস ও রুটিন",
  menuContact: "📞 যোগাযোগ ও ঠিকানা",
  heroBtnStudent: "স্টুডেন্ট পোর্টাল",
  heroBtnTeacher: "শিক্ষক পোর্টাল",
  metricStLabel: "শিক্ষার্থী আইডি",
  metricTchLabel: "শিক্ষক আইডি",
  metricLiveVal: "লাইভ",
  metricLiveLabel: "নোটিশ আপডেট",
  thDept: "বিভাগ / শ্রেণি",
  thCount: "শিক্ষার্থী সংখ্যা",
  thTime: "ক্লাসের সময়",
  thStatus: "অবস্থা",
  backHomeBtn: "← হোমপেজে ফিরুন",
  tabStudent: "স্টুডেন্ট লগইন",
  tabTeacher: "শিক্ষক লগইন",
  tabAuthority: "অথরিটি পোর্টাল",
  tabSyllabus: "সিলেবাস ও রুটিন",
  tabContact: "যোগাযোগ",
  studentLoginTitle: "স্টুডেন্ট লগইন পোর্টাল",
  studentLoginSub: "আপনাকে দেওয়া ৫ অক্ষরের ইউনিক আইডি, ক্লাস ও সেকশন, পূর্ণ নাম, রোল নম্বর এবং ইমেইল দিয়ে লগইন করুন।",
  lblStudentId: "ইউনিক স্টুডেন্ট আইডি (৫ অক্ষর: ইংরেজি অক্ষর ও সংখ্যা) *",
  lblStudentClass: "ক্লাস ও সেকশন *",
  lblStudentName: "শিক্ষার্থীর পূর্ণ নাম *",
  lblStudentRoll: "রোল নম্বর *",
  lblStudentEmail: "ইমেইল ঠিকানা *",
  btnStudentSubmit: "লগইন করুন",
  teacherLoginTitle: "শিক্ষক লগইন পোর্টাল",
  teacherLoginSub: "আপনাকে দেওয়া নির্ধারিত ইউনিক শিক্ষক আইডি, পূর্ণ নাম এবং বিষয় দিয়ে লগইন করুন।",
  lblTeacherId: "ইউনিক শিক্ষক আইডি *",
  lblTeacherName: "শিক্ষকের পূর্ণ নাম *",
  lblTeacherSubject: "বিষয় ও বিভাগ *",
  btnTeacherSubmit: "লগইন করুন",
  authorityLoginTitle: "অথরিটি লগইন পোর্টাল",
  authorityLoginSub: "ড্যাশবোর্ড দেখতে আপনার নির্ধারিত ইউনিক ইউজারনেম ও পূর্ণ নাম দিন।",
  lblAuthorityId: "ইউনিক অথরিটি ইউজারনেম *",
  lblAuthorityName: "আপনার পূর্ণ নাম *",
  btnAuthoritySubmit: "লগইন করুন",
  syllabusPageTitle: "বিভাগভিত্তিক সিলেবাস ও ক্লাসের সময়সূচি",
  syllabusPageSub: "আবরার মাদ্রাসার সকল বিভাগের পাঠ্যক্রম ও নির্ধারিত সময়",
  contactSubText: "ভর্তি, পোর্টাল আইডি বা যেকোনো প্রয়োজনে অফিসের সাথে যোগাযোগ করুন।",
  footerLocHeading: "মাদ্রাসার ঠিকানা",
  footerContactHeading: "যোগাযোগ ও ইমেইল"
};

const DEFAULT_STUDENT_RECORD = {
  notice: "নিয়মিত ক্লাস, পড়া ও জামাতে নামাজ বজায় রাখুন।",
  syllabus: ["কুরআন ও তাজবীদ পাঠ", "আরবি ও দ্বীনিয়াত", "সাধারণ বিষয় (বাংলা, ইংরেজি, গণিত)"],
  routine: [
    { time: "সকাল ৮:৩০ – ১০:০০", activity: "প্রথম পর্বের পাঠ ও সবক" },
    { time: "সকাল ১০:০০ – ১২:০০", activity: "দ্বিতীয় পর্বের ক্লাস ও অনুশীলন" }
  ],
  syllabusProgress: 75,
  attendanceProgress: 92,
  clubs: ["শিক্ষার্থী পাঠচক্র"],
  achievements: ["নিয়মিত শিক্ষার্থী"]
};

const INDIVIDUAL_STUDENT_RECORDS = {
  "K7L8M": {
    notice: "K7L8M স্টুডেন্টের নোটিশ: আগামীকাল নির্ধারিত সবক ও রিভিশন জমা দিতে হবে।",
    syllabus: ["তাজবীদসহ সূরা মূলক ও নির্ধারিত অংশ", "আরবি ব্যাকরণ ও মাসনুন আমল", "ইংরেজি ও গণিত পাঠ্যবই"],
    routine: [
      { time: "সকাল ৮:৩০ – ৯:৩০", activity: "কুরআন ও তাজবীদ" },
      { time: "সকাল ৯:৩০ – ১০:৩০", activity: "আরবি ও দ্বীনিয়াত" },
      { time: "সকাল ১০:৩০ – ১১:৩০", activity: "সাধারণ বিষয়" }
    ],
    syllabusProgress: 85,
    attendanceProgress: 96,
    clubs: ["বিতর্ক ও বক্তৃতা ক্লাব", "কিরাত সংঘ"],
    achievements: ["মাসিক মূল্যায়নে প্রথম সারিতে স্থান", "কিরাত প্রতিযোগিতায় সনদ অর্জন"]
  }
};

const DEFAULT_TEACHER_PROFILES = {
  "TCH01": { name: "উস্তাদ আব্দুল্লাহ", subject: "হিফজ ও তাজবীদ বিভাগ", notice: "সকাল ৮:১৫-এর মধ্যে হাজিরা ও দৈনিক পাঠ পরিকল্পনা প্রস্তুত রাখুন।", photo: "" },
  "TCH02": { name: "মাওলানা ইব্রাহিম", subject: "কিতাব ও হাদিস বিভাগ", notice: "কিতাব বিভাগের সাপ্তাহিক মূল্যায়ন তালিকা অফিসে জমা দিন।", photo: "" },
  "TCH03": { name: "ক্বারি মাহমুদ", subject: "নাজেরা ও কিরাত বিভাগ", notice: "নাজেরা বিভাগের তাজবীদ অনুশীলন ক্লাস যথাসময়ে শুরু করুন।", photo: "" },
  "TCH04": { name: "জনাব সাইফুল ইসলাম", subject: "গণিত ও বিজ্ঞান বিভাগ", notice: "সাপ্তাহিক পরীক্ষা খাতা মূল্যায়ন সম্পন্ন করুন।", photo: "" },
  "TCH05": { name: "জনাব তারেক হাসান", subject: "বাংলা ও ইংরেজি বিভাগ", notice: "সাধারণ বিভাগের পাঠ্যবই অনুশীলন সম্পন্ন করুন।", photo: "" }
};

const CLASS_SCHEDULE_AND_SYLLABUS = [
  { className: "Noorani / নূরানী বিভাগ", time: "সকাল ৮:৩০ – সকাল ৯:৩০", syllabus: "কায়দা, আমপারা, মাসনুন দোয়া ও প্রাথমিক বাংলা-গণিত" },
  { className: "Najera / নাজেরা বিভাগ", time: "সকাল ৯:৩০ – সকাল ১০:৩০", syllabus: "তাজবীদসহ কুরআন মাজীদ নাজেরা ও মাখরাজ অনুশীলন" },
  { className: "Hifzul Quran / হিফজ বিভাগ", time: "সকাল ১০:৩০ – সকাল ১১:৪৫", syllabus: "নির্ধারিত দৈনিক সবক, সাত সবক ও পুরোনো পড়া রিভিশন" },
  { className: "Kitab & General / কিতাব বিভাগ", time: "সকাল ১১:৪৫ – দুপুর ১২:৪৫", syllabus: "নাহু-সরফ, ফিকহ, হাদিস ও নির্ধারিত বোর্ড পাঠ্যবই" }
];

const memoryStore = {};
function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch (err) {}
  return key in memoryStore ? memoryStore[key] : fallback;
}
function writeStore(key, value) {
  memoryStore[key] = value;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {}
}

// =====================================================================
// 4. APPROVED ID LISTS
// =====================================================================
function getApprovedStudentIds() {
  const extra = readStore('abrar_extra_student_ids', []);
  const renamedMap = readStore('abrar_renamed_student_ids', {});
  const base = [...INITIAL_100_STUDENT_IDS, ...ADDITIONAL_500_STUDENT_IDS, ...extra];
  return Array.from(new Set(base.map((id) => renamedMap[id] || id)));
}

function getApprovedTeacherIds() {
  const extra = readStore('abrar_extra_teacher_ids', []);
  const renamedMap = readStore('abrar_renamed_teacher_ids', {});
  const base = [...INITIAL_20_TEACHER_IDS, ...extra];
  return Array.from(new Set(base.map((id) => renamedMap[id] || id)));
}

function getApprovedAuthorityIds() {
  const extra = readStore('abrar_extra_authority_ids', []);
  return Array.from(new Set([...INITIAL_30_AUTHORITY_IDS, ...extra]));
}

// =====================================================================
// 5. FULL BANGLA CONVERTER MODE & EDITABLE TEXT ENGINE
// =====================================================================
let isFullBanglaMode = false;

function toggleFullBanglaMode() {
  isFullBanglaMode = !isFullBanglaMode;
  writeStore('abrar_full_bangla_mode', isFullBanglaMode);
  applyAllTextsAndLanguage();
}

function applyAllTextsAndLanguage() {
  const customTexts = readStore('abrar_custom_texts', {});
  const activeDict = isFullBanglaMode
    ? { ...DEFAULT_EDITABLE_TEXTS, ...FULL_BANGLA_TEXTS }
    : { ...DEFAULT_EDITABLE_TEXTS, ...customTexts };

  document.querySelectorAll('[data-editable-key]').forEach((el) => {
    const key = el.getAttribute('data-editable-key');
    if (activeDict[key]) el.textContent = activeDict[key];
  });

  const topToggleBtn = document.getElementById('fullBanglaToggleBtn');
  const dropToggleBtn = document.getElementById('dropdownBanglaBtn');
  if (topToggleBtn) {
    topToggleBtn.textContent = isFullBanglaMode ? '🌐 বাংলা + English মোড' : '🌐 সম্পূর্ণ বাংলায় দেখুন';
    topToggleBtn.classList.toggle('active-bn', isFullBanglaMode);
  }
  if (dropToggleBtn) {
    dropToggleBtn.textContent = isFullBanglaMode ? '🌐 বাংলা + English মোডে ফিরুন' : '🌐 সম্পূর্ণ বাংলা মোড চালু করুন';
  }

  const info = getActiveSiteInfo();
  if (isFullBanglaMode) {
    setTextIfExists('brandNameHeading', 'আবরার মাদ্রাসা');
    setTextIfExists('brandSubHeading', 'দ্বীনি ও আধুনিক শিক্ষার সমন্বিত ডিজিটাল পোর্টাল');
    setTextIfExists('heroTitleText', 'নৈতিক চরিত্র, বিশুদ্ধ তিলাওয়াত ও আধুনিক জ্ঞানে আলোকিত প্রজন্ম');
    setTextIfExists('heroDescText', 'প্রতিটি শিক্ষার্থী ও শিক্ষকের জন্য আলাদা পোর্টাল, ব্যক্তিগত নোটিশ, সিলেবাস, ক্লাস রুটিন, অগ্রগতি এবং ক্লাব ব্যবস্থাপনা।');
    setTextIfExists('heroCardHeading', 'শিক্ষা ও শৃঙ্খলা');
    setTextIfExists('heroCardSub', 'নূরানী • নাজেরা • হিফজ • কিতাব • সাধারণ বিভাগ');
    setTextIfExists('statsSectionHeading', 'বিভাগভিত্তিক শিক্ষার্থী পরিসংখ্যান');
    setTextIfExists('teachersSectionHeading', 'সম্মানিত শিক্ষকমণ্ডলী');
    setTextIfExists('footerBrandTitle', 'আবরার মাদ্রাসা');
  } else {
    applySiteInfoToUI(info);
  }
}

function setTextIfExists(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined && val !== null) el.textContent = val;
}

// =====================================================================
// 6. SITE INFO, LOGO, HERO BG, AUTO GALLERY & SCROLLING TEACHERS
// =====================================================================
function getActiveSiteInfo() {
  return { ...DEFAULT_SITE_INFO, ...readStore('abrar_site_info', {}) };
}

function applySiteInfoToUI(info) {
  const data = { ...DEFAULT_SITE_INFO, ...(info || {}) };
  const root = document.documentElement.style;

  root.setProperty('--navy', data.primaryColor || '#0a192f');
  root.setProperty('--sky-dark', data.accentColor || '#0284c7');
  root.setProperty('--bg', data.bgColor || '#f8fafc');
  root.setProperty('--font-main', data.fontFamily || DEFAULT_SITE_INFO.fontFamily);

  root.setProperty('--font-headline', data.headlineFont || DEFAULT_SITE_INFO.headlineFont);
  root.setProperty('--font-student-login', data.studentLoginFont || DEFAULT_SITE_INFO.studentLoginFont);
  root.setProperty('--bg-student-login', data.studentLoginBg || DEFAULT_SITE_INFO.studentLoginBg);
  root.setProperty('--font-student-dash', data.studentDashFont || DEFAULT_SITE_INFO.studentDashFont);
  root.setProperty('--bg-student-dash', data.studentDashBg || DEFAULT_SITE_INFO.studentDashBg);
  root.setProperty('--font-teacher-portal', data.teacherPortalFont || DEFAULT_SITE_INFO.teacherPortalFont);
  root.setProperty('--bg-teacher-portal', data.teacherPortalBg || DEFAULT_SITE_INFO.teacherPortalBg);

  setTextIfExists('siteTitleTag', `${data.siteName} — Digital Portal`);
  setTextIfExists('brandNameHeading', data.siteName);
  setTextIfExists('brandSubHeading', data.brandSub);
  setTextIfExists('heroTitleText', data.heroTitle);
  setTextIfExists('heroDescText', data.heroDesc);
  setTextIfExists('topTickerText', data.tickerText);

  setTextIfExists('contactHeadingText', `${data.siteName} — Contact & Location`);
  setTextIfExists('contactAddressText', data.address);
  setTextIfExists('contactPhoneText', data.phone);
  setTextIfExists('contactEmailText', data.email);

  setTextIfExists('footerBrandTitle', data.siteName);
  setTextIfExists('footerAddressVal', data.address);
  setTextIfExists('footerPhoneVal', `Phone: ${data.phone}`);
  setTextIfExists('footerEmailVal', `Email: ${data.email}`);
  setTextIfExists('footerCopyText', data.copyrightText);

  // Single Logo Slot (Replaced AM)
  const logoImg = document.getElementById('brandLogoImg');
  const logoPlaceholder = document.getElementById('brandLogoPlaceholder');
  if (logoImg && logoPlaceholder) {
    if (data.logoImage) {
      logoImg.src = data.logoImage;
      logoImg.classList.remove('hidden');
      logoPlaceholder.classList.add('hidden');
    } else {
      logoImg.classList.add('hidden');
      logoPlaceholder.classList.remove('hidden');
    }
  }

  // Hero Card Image
  const heroImg = document.getElementById('heroShowcaseImg');
  if (heroImg) {
    if (data.heroImage) {
      heroImg.src = data.heroImage;
      heroImg.classList.remove('hidden');
    } else {
      heroImg.classList.add('hidden');
    }
  }

  // Hero Section Background Image (Keep Default Navy Gradient When Empty)
  const heroSection = document.getElementById('homeSection');
  if (heroSection) {
    if (data.heroBgImage) {
      heroSection.style.backgroundImage = `url("${data.heroBgImage}")`;
      heroSection.classList.add('has-hero-bg');
    } else {
      heroSection.style.backgroundImage = '';
      heroSection.classList.remove('has-hero-bg');
    }
  }
}

function renderAutoGalleryStrip() {
  const section = document.getElementById('galleryStripSection');
  const track = document.getElementById('autoGalleryTrack');
  const preview = document.getElementById('adminAutoGalleryPreview');
  const images = readStore('abrar_auto_gallery_images', []);

  if (preview) {
    preview.innerHTML = images.map((src) => `<img src="${src}" alt="Gallery Preview" />`).join('');
  }

  if (!section || !track) return;
  if (!images.length) {
    section.classList.add('hidden');
    track.innerHTML = '';
    return;
  }

  const loopList = [...images, ...images];
  track.innerHTML = loopList.map((src) => `
    <div class="gallery-strip-item">
      <img src="${src}" alt="Abrar Madarasha Gallery" />
    </div>
  `).join('');
  section.classList.remove('hidden');
}

function renderGeneralSyllabusTable() {
  const tbody = document.getElementById('generalSyllabusTableBody');
  if (!tbody) return;
  tbody.innerHTML = CLASS_SCHEDULE_AND_SYLLABUS.map(
    (row) => `
      <tr>
        <td><strong>${row.className}</strong></td>
        <td>${row.time}</td>
        <td>${row.syllabus}</td>
      </tr>
    `
  ).join('');
}

function renderScrollingTeachersPanel() {
  const track = document.getElementById('teachersTrack');
  if (!track) return;

  const customTeachers = readStore('abrar_custom_teachers', {});
  const mergedMap = { ...DEFAULT_TEACHER_PROFILES };

  Object.keys(customTeachers).forEach((tid) => {
    mergedMap[tid] = {
      ...(mergedMap[tid] || { name: 'সম্মানিত শিক্ষক', subject: 'আবরার মাদ্রাসা', notice: '', photo: '' }),
      ...customTeachers[tid]
    };
  });

  const teacherList = Object.values(mergedMap).filter((t) => t && t.name);
  const loopList = [...teacherList, ...teacherList];

  track.innerHTML = loopList.map((t) => {
    const initial = t.name ? t.name.charAt(0) : 'উ';
    const mediaHTML = t.photo ? `<img src="${t.photo}" alt="${t.name}" />` : initial;

    return `
      <div class="teacher-card">
        <div class="teacher-photo-box">${mediaHTML}</div>
        <h4>${t.name}</h4>
        <p>${t.subject || 'শিক্ষক, আবরার মাদ্রাসা'}</p>
      </div>
    `;
  }).join('');
}

// =====================================================================
// 7. MODULAR CUSTOM PORTALS & SECTIONS
// =====================================================================
function buildModularSectionBodyHTML(s) {
  let html = '';

  if (s.image) {
    html += `<img src="${s.image}" alt="${s.title}" style="max-width:100%;max-height:280px;border-radius:12px;margin-bottom:14px;object-fit:cover;display:block;" />`;
  }

  if (s.body && s.body.trim()) {
    html += `<p style="white-space:pre-line;margin-bottom:14px;">${s.body.trim()}</p>`;
  }

  if (s.stats && s.stats.trim()) {
    const statItems = s.stats.split('|').map((item) => item.trim()).filter(Boolean);
    if (statItems.length) {
      html += `<div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:16px;">`;
      statItems.forEach((st) => {
        const parts = st.split(':');
        const label = (parts[0] || '').trim();
        const val = (parts.slice(1).join(':') || '').trim();
        html += `
          <div class="stat-pill-box">
            <strong>${val || label}</strong>
            <span>${val ? label : ''}</span>
          </div>
        `;
      });
      html += `</div>`;
    }
  }

  if (s.tableRows && s.tableRows.trim()) {
    const lines = s.tableRows.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length) {
      const headerCols = lines[0].split('|').map((c) => c.trim());
      const bodyLines = lines.slice(1);
      html += `
        <div class="table-responsive mb-14">
          <table class="data-table">
            <thead>
              <tr>${headerCols.map((h) => `<th>${h}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${bodyLines.map((line) => {
                const cols = line.split('|').map((c) => c.trim());
                return `<tr>${cols.map((c) => `<td>${c}</td>`).join('')}</tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  if (s.bottomImage) {
    html += `<img src="${s.bottomImage}" alt="${s.title}" style="max-width:100%;max-height:280px;border-radius:12px;margin-top:12px;object-fit:cover;display:block;" />`;
  }

  return html;
}

function renderDynamicCustomSections() {
  const homeContainer = document.getElementById('dynamicHomeSectionsContainer');
  const portalPanels = document.getElementById('dynamicPortalPanelsContainer');
  const tabsWrap = document.getElementById('portalTabsContainer');
  const sections = readStore('abrar_custom_sections', []);

  if (homeContainer) {
    const homeSecs = sections.filter((s) => s.location === 'home');
    homeContainer.innerHTML = homeSecs.map((s) => {
      const customStyle = `${s.bgColor ? `background:${s.bgColor};` : ''}${s.fontFamily ? `font-family:${s.fontFamily};` : ''}`;
      return `
        <section class="section-pad" style="${customStyle}">
          <div class="container">
            <div class="section-head"><h3 class="headline-styled">${s.title}</h3></div>
            <div class="card">${buildModularSectionBodyHTML(s)}</div>
          </div>
        </section>
      `;
    }).join('');
  }

  if (portalPanels && tabsWrap) {
    document.querySelectorAll('.dynamic-portal-tab').forEach((el) => el.remove());
    portalPanels.innerHTML = '';

    const portalSecs = sections.filter((s) => s.location === 'portal');
    portalSecs.forEach((s) => {
      const tabId = `customSec_${s.id}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `tab-${tabId}`;
      btn.className = 'portal-tab dynamic-portal-tab';
      btn.textContent = s.title;
      btn.onclick = () => switchPortalTab(tabId);
      tabsWrap.appendChild(btn);

      const customStyle = `${s.bgColor ? `background:${s.bgColor};padding:14px;border-radius:16px;` : ''}${s.fontFamily ? `font-family:${s.fontFamily};` : ''}`;
      const panel = document.createElement('div');
      panel.id = `portalSection-${tabId}`;
      panel.className = 'portal-panel hidden';
      panel.setAttribute('style', customStyle);
      panel.innerHTML = `
        <div class="card">
          <h3 class="headline-styled mb-12">${s.title}</h3>
          ${buildModularSectionBodyHTML(s)}
        </div>
      `;
      portalPanels.appendChild(panel);
    });
  }
}

// =====================================================================
// 8. NAVIGATION & ADMIN PORTAL ACCESS
// =====================================================================
function revealHiddenAdminTab(shouldOpen = true) {
  const adminTab = document.getElementById('tab-admin');
  if (adminTab) adminTab.classList.remove('hidden');
  if (shouldOpen) {
    openPortalPage('admin');
  }
}

function checkStealthAdminTrigger() {
  if (window.location.hash === ADMIN_SECRET_HASH) {
    revealHiddenAdminTab(true);
  }
}

function togglePortalDropdown() {
  const box = document.getElementById('portalOptionsBox');
  if (box) box.classList.toggle('hidden');
}

document.addEventListener('click', (e) => {
  const wrap = document.querySelector('.portal-dropdown-wrap');
  const box = document.getElementById('portalOptionsBox');
  if (wrap && box && !wrap.contains(e.target)) {
    box.classList.add('hidden');
  }
});

function openPortalPage(tabName = 'login') {
  const box = document.getElementById('portalOptionsBox');
  if (box) box.classList.add('hidden');

  document.getElementById('homepageView').classList.add('hidden');
  document.getElementById('portalPageView').classList.remove('hidden');

  switchPortalTab(tabName);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function returnToHome() {
  document.getElementById('portalPageView').classList.add('hidden');
  document.getElementById('homepageView').classList.remove('hidden');
}

function switchPortalTab(tabName) {
  document.querySelectorAll('.portal-panel').forEach((sec) => sec.classList.add('hidden'));
  document.querySelectorAll('.portal-tab').forEach((btn) => btn.classList.remove('active'));

  const targetSec = document.getElementById(`portalSection-${tabName}`);
  const targetBtn = document.getElementById(`tab-${tabName}`);
  if (targetSec) targetSec.classList.remove('hidden');
  if (targetBtn) targetBtn.classList.add('active');

  if (tabName === 'login') {
    const savedStudent = readStore('abrar_student_session', null);
    if (savedStudent) loadAndShowStudentDashboard(savedStudent);
  } else if (tabName === 'teacher') {
    const savedTeacher = readStore('abrar_teacher_session', null);
    if (savedTeacher) loadAndShowTeacherDashboard(savedTeacher);
  } else if (tabName === 'authority') {
    const savedAuth = readStore('abrar_authority_session', null);
    if (savedAuth) loadAndShowAuthorityDashboard(savedAuth);
  } else if (tabName === 'admin') {
    updateLockoutUI();
  }
}

// =====================================================================
// 9. STUDENT LOGIN & PERSONAL DASHBOARD
// =====================================================================
function setBanner(id, message, isSuccess = false) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden');
  el.style.background = isSuccess ? '#dcfce7' : '#fee2e2';
  el.style.color = isSuccess ? '#166534' : '#991b1b';
}

function resolveStudentRecord(userId, callback) {
  const cleanId = userId.toUpperCase();
  const localMap = readStore('abrar_custom_students', {});
  const merged = {
    ...DEFAULT_STUDENT_RECORD,
    ...(INDIVIDUAL_STUDENT_RECORDS[cleanId] || {}),
    ...(localMap[cleanId] || {})
  };

  if (!abrarDb) {
    callback(merged);
    return;
  }

  abrarDb.ref(`abrarMadarasha/students/${cleanId}`).once('value')
    .then((snap) => callback({ ...merged, ...(snap.val() || {}) }))
    .catch(() => callback(merged));
}

function handleStudentLogin(e) {
  e.preventDefault();
  const userId = document.getElementById('loginUserId').value.trim().toUpperCase();
  const classSection = document.getElementById('loginClassSection').value.trim();
  const name = document.getElementById('loginName').value.trim();
  const roll = document.getElementById('loginRoll').value.trim();
  const email = document.getElementById('loginEmail').value.trim();

  if (!FIVE_CHAR_ALPHANUMERIC.test(userId)) {
    setBanner('loginStatusMsg', 'User ID অবশ্যই ৫ অক্ষরের হতে হবে এবং শুধু ইংরেজি অক্ষর ও সংখ্যা (A-Z, 0-9) থাকতে হবে।', false);
    return;
  }

  if (!getApprovedStudentIds().includes(userId)) {
    setBanner('loginStatusMsg', `"${userId}" অনুমোদিত User ID নয়। নির্ধারিত ইউনিক User ID দিন।`, false);
    return;
  }

  const sessionData = { userId, classSection, name, roll, email };
  writeStore('abrar_student_session', sessionData);
  recordLoginActivity('student', userId, name, `${classSection} • রোল: ${roll}`);
  loadAndShowStudentDashboard(sessionData);
}

function loadAndShowStudentDashboard(student) {
  resolveStudentRecord(student.userId, (record) => {
    const loginBox = document.getElementById('loginBox');
    const dashEl = document.getElementById('studentFullDashboardPage');
    if (loginBox) loginBox.classList.add('hidden');
    if (!dashEl) return;

    const initial = student.name ? student.name.charAt(0).toUpperCase() : 'S';
    const syllabusListHTML = (record.syllabus || []).map((item) => `<li>${item}</li>`).join('');
    const routineRowsHTML = (record.routine || [])
      .map((r) => `<tr><td><strong>${r.time}</strong></td><td>${r.activity}</td></tr>`)
      .join('');
    const clubsHTML = (record.clubs || []).map((c) => `<span class="club-chip">${c}</span>`).join('');
    const achievementsHTML = (record.achievements || []).map((a) => `<li>${a}</li>`).join('');

    const sProg = Number(record.syllabusProgress ?? 75);
    const aProg = Number(record.attendanceProgress ?? 92);

    dashEl.innerHTML = `
      <div class="card mb-20" style="border-left: 5px solid #38bdf8;">
        <div class="flex-between">
          <div style="display:flex; align-items:center; gap:14px;">
            <div class="teacher-photo-box" style="margin:0; width:64px; height:64px; font-size:1.5rem;">${initial}</div>
            <div>
              <h3 class="headline-styled" style="color:var(--navy);">${student.name}</h3>
              <p style="font-size:0.9rem; color:var(--sky-dark); font-weight:600;">
                User ID: ${student.userId} • ক্লাস ও সেকশন: ${student.classSection}
              </p>
              <p style="font-size:0.86rem; color:var(--muted);">
                রোল: ${student.roll} • ইমেইল: ${student.email}
              </p>
            </div>
          </div>
          <button type="button" class="btn-outline" onclick="logoutStudent()">লগআউট করুন</button>
        </div>
      </div>

      <div class="card mb-20" style="background:#ffffff; border-color:#7dd3fc;">
        <h4 class="dash-card-title headline-styled">📢 আপনার ব্যক্তিগত নোটিশ ও নির্দেশনা</h4>
        <p style="font-weight:600;">${record.notice || DEFAULT_STUDENT_RECORD.notice}</p>
      </div>

      <div class="dash-grid mb-20">
        <div class="card">
          <h4 class="dash-card-title headline-styled">📘 সিলেবাস কার্ড</h4>
          <ul style="padding-left:18px; line-height:1.85;">${syllabusListHTML}</ul>
        </div>

        <div class="card">
          <h4 class="dash-card-title headline-styled">📊 প্রগ্রেস / অগ্রগতি</h4>
          <div class="mb-12">
            <div class="flex-between" style="font-size:0.88rem; font-weight:600;">
              <span>সিলেবাস সম্পন্ন</span><span>${sProg}%</span>
            </div>
            <div style="background:#e2e8f0; height:9px; border-radius:10px; overflow:hidden; margin-top:4px;">
              <div style="width:${sProg}%; height:100%; background:var(--sky-dark);"></div>
            </div>
          </div>
          <div>
            <div class="flex-between" style="font-size:0.88rem; font-weight:600;">
              <span>উপস্থিতি ও নিয়মিত আমল</span><span>${aProg}%</span>
            </div>
            <div style="background:#e2e8f0; height:9px; border-radius:10px; overflow:hidden; margin-top:4px;">
              <div style="width:${aProg}%; height:100%; background:#16a34a;"></div>
            </div>
          </div>
        </div>

        <div class="card">
          <h4 class="dash-card-title headline-styled">🏛️ যুক্ত থাকা ক্লাবসমূহ</h4>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">${clubsHTML}</div>
        </div>

        <div class="card">
          <h4 class="dash-card-title headline-styled">🏆 অর্জনসমূহ</h4>
          <ul style="padding-left:18px; line-height:1.85;">${achievementsHTML}</ul>
        </div>
      </div>

      <div class="card">
        <h4 class="dash-card-title headline-styled">🕒 আপনার দৈনিক রুটিন</h4>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>সময়</th>
                <th>ক্লাস / কার্যক্রম</th>
              </tr>
            </thead>
            <tbody>${routineRowsHTML}</tbody>
          </table>
        </div>
      </div>
    `;

    dashEl.classList.remove('hidden');
  });
}

function logoutStudent() {
  writeStore('abrar_student_session', null);
  document.getElementById('studentFullDashboardPage').classList.add('hidden');
  document.getElementById('loginBox').classList.remove('hidden');
  document.getElementById('studentLoginForm').reset();
}

// =====================================================================
// 10. TEACHER LOGIN, PHOTO APPROVAL REQUEST & DASHBOARD
// =====================================================================
function resolveTeacherRecord(username, callback) {
  const cleanId = username.toUpperCase();
  const localMap = readStore('abrar_custom_teachers', {});
  const baseDefault = DEFAULT_TEACHER_PROFILES[cleanId] || {
    name: '',
    subject: '',
    notice: `${cleanId} শিক্ষকের জন্য নির্ধারিত নির্দেশনা অনুযায়ী নিয়মিত ক্লাস পরিচালনা করুন।`,
    photo: ''
  };
  const merged = { ...baseDefault, ...(localMap[cleanId] || {}) };

  if (!abrarDb) {
    callback(merged);
    return;
  }

  abrarDb.ref(`abrarMadarasha/teachers/${cleanId}`).once('value')
    .then((snap) => callback({ ...merged, ...(snap.val() || {}) }))
    .catch(() => callback(merged));
}

function handleTeacherLogin(e) {
  e.preventDefault();
  const username = document.getElementById('teacherUsernameInput').value.trim().toUpperCase();
  const name = document.getElementById('teacherNameInput').value.trim();
  const subject = document.getElementById('teacherSubjectInput').value.trim();

  if (!getApprovedTeacherIds().includes(username)) {
    setBanner('teacherStatusMsg', `"${username}" অনুমোদিত শিক্ষক ইউজারনেম নয়। নির্ধারিত ইউনিক ID দিন।`, false);
    return;
  }

  const sessionData = { username, name, subject };
  writeStore('abrar_teacher_session', sessionData);

  const map = readStore('abrar_custom_teachers', {});
  map[username] = { ...(map[username] || {}), name, subject };
  writeStore('abrar_custom_teachers', map);
  renderScrollingTeachersPanel();

  recordLoginActivity('teacher', username, name, `বিষয়: ${subject}`);
  loadAndShowTeacherDashboard(sessionData);
}

function loadAndShowTeacherDashboard(teacher) {
  resolveTeacherRecord(teacher.username, (record) => {
    const loginCard = document.getElementById('teacherLoginCard');
    const dashView = document.getElementById('teacherDashboardView');
    if (loginCard) loginCard.classList.add('hidden');
    if (!dashView) return;

    const siteInfo = getActiveSiteInfo();
    const photoPromptText = siteInfo.teacherPhotoPrompt || DEFAULT_SITE_INFO.teacherPhotoPrompt;

    const scheduleRows = CLASS_SCHEDULE_AND_SYLLABUS.map(
      (row) => `
        <tr>
          <td><strong>${row.className}</strong></td>
          <td>${row.time}</td>
          <td>${row.syllabus}</td>
        </tr>
      `
    ).join('');

    dashView.innerHTML = `
      <div class="card mb-20" style="border-left: 5px solid var(--navy);">
        <div class="flex-between">
          <div>
            <h3 class="headline-styled" style="color:var(--navy);">স্বাগতম, ${teacher.name}</h3>
            <p style="font-size:0.92rem; color:var(--sky-dark); font-weight:600;">
              বিষয়/বিভাগ: ${teacher.subject}
            </p>
          </div>
          <button type="button" class="btn-outline" onclick="logoutTeacher()">লগআউট করুন</button>
        </div>
      </div>

      <div class="card mb-20" style="border-color:#7dd3fc;">
        <h4 class="dash-card-title headline-styled" id="teacherPhotoPromptHeading">📷 ${photoPromptText}</h4>
        <div class="teacher-photo-upload-box">
          <label for="teacherSelfPhotoInput" class="bold-label">গ্যালারি বা ফাইল থেকে ছবি নির্বাচন করুন (অ্যাডমিন অ্যাপ্রুভ করলে হোমপেজে যাবে):</label>
          <input type="file" id="teacherSelfPhotoInput" accept="image/*" class="file-picker-input mb-12" />

          <label for="teacherSelfPhotoUrlInput" class="bold-label">Choose File না খুললে ছবির লিংক (URL) দিন:</label>
          <input type="text" id="teacherSelfPhotoUrlInput" placeholder="https://example.com/photo.jpg" class="text-input mb-12" />

          <button type="button" id="teacherUploadPhotoBtn" class="btn-primary full-width">
            ছবি অ্যাপ্রুভালের জন্য পাঠান
          </button>
        </div>
        <p id="teacherPhotoUploadStatus" class="status-banner hidden"></p>
      </div>

      <div class="card mb-20" style="background:#f0f9ff; border-color:#7dd3fc;">
        <h4 class="dash-card-title headline-styled">📢 আপনার ব্যক্তিগত নোটিশ ও নির্দেশনা</h4>
        <p style="font-weight:600;">${record.notice}</p>
      </div>

      <div class="card">
        <h4 class="dash-card-title headline-styled">📚 ক্লাসভিত্তিক সিলেবাস ও কোন ক্লাস কয়টার সময়</h4>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>ক্লাস / বিভাগ</th>
                <th>ক্লাসের সময়</th>
                <th>সিলেবাস</th>
              </tr>
            </thead>
            <tbody>${scheduleRows}</tbody>
          </table>
        </div>
      </div>
    `;

    const uploadBtn = document.getElementById('teacherUploadPhotoBtn');
    if (uploadBtn) {
      uploadBtn.onclick = () => submitTeacherPhotoForApproval(teacher.username, teacher.name, teacher.subject);
    }

    dashView.classList.remove('hidden');
  });
}

function queueTeacherPhotoForApproval(username, name, subject, photoData) {
  const pending = readStore('abrar_pending_teacher_photos', []);
  const filtered = pending.filter((p) => p.username !== username);
  const item = {
    username,
    name,
    subject,
    photo: photoData,
    submittedAt: new Date().toLocaleString('bn-BD')
  };
  filtered.unshift(item);
  writeStore('abrar_pending_teacher_photos', filtered);

  if (abrarDb) {
    abrarDb.ref(`abrarMadarasha/pendingTeacherPhotos/${username}`).set(item);
  }

  renderPendingTeacherPhotos();
  setBanner('teacherPhotoUploadStatus', 'আপনার ছবি অ্যাডমিন অ্যাপ্রুভালের জন্য পাঠানো হয়েছে। অ্যাপ্রুভ হলে হোমপেজে দেখাবে!', true);
}

function submitTeacherPhotoForApproval(username, name, subject) {
  const fileInput = document.getElementById('teacherSelfPhotoInput');
  const urlInput = document.getElementById('teacherSelfPhotoUrlInput');
  const directUrl = urlInput ? urlInput.value.trim() : '';

  if (fileInput && fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = (ev) => queueTeacherPhotoForApproval(username, name, subject, ev.target.result);
    reader.readAsDataURL(fileInput.files[0]);
    return;
  }

  if (directUrl) {
    queueTeacherPhotoForApproval(username, name, subject, directUrl);
    return;
  }

  setBanner('teacherPhotoUploadStatus', 'অনুগ্রহ করে আগে একটি ছবি নির্বাচন করুন অথবা ছবির লিংক দিন।', false);
}

function approveTeacherPhoto(username) {
  const pending = readStore('abrar_pending_teacher_photos', []);
  const target = pending.find((p) => p.username === username);
  if (!target) return;

  const map = readStore('abrar_custom_teachers', {});
  map[username] = {
    ...(DEFAULT_TEACHER_PROFILES[username] || {}),
    ...(map[username] || {}),
    name: target.name,
    subject: target.subject,
    photo: target.photo
  };
  writeStore('abrar_custom_teachers', map);

  const remaining = pending.filter((p) => p.username !== username);
  writeStore('abrar_pending_teacher_photos', remaining);

  if (abrarDb) {
    abrarDb.ref(`abrarMadarasha/teachers/${username}`).update({
      name: target.name,
      subject: target.subject,
      photo: target.photo
    });
    abrarDb.ref(`abrarMadarasha/pendingTeacherPhotos/${username}`).remove();
  }

  renderScrollingTeachersPanel();
  renderPendingTeacherPhotos();
}

function rejectTeacherPhoto(username) {
  const pending = readStore('abrar_pending_teacher_photos', []);
  const remaining = pending.filter((p) => p.username !== username);
  writeStore('abrar_pending_teacher_photos', remaining);
  if (abrarDb) {
    abrarDb.ref(`abrarMadarasha/pendingTeacherPhotos/${username}`).remove();
  }
  renderPendingTeacherPhotos();
}

function renderPendingTeacherPhotos() {
  const container = document.getElementById('adminPendingTeacherPhotosList');
  if (!container) return;

  const pending = readStore('abrar_pending_teacher_photos', []);
  if (!pending.length) {
    container.innerHTML = '<p class="sub-text no-margin">এখনও কোনো নতুন ছবি অ্যাপ্রুভালের জন্য অপেক্ষমাণ নেই।</p>';
    return;
  }

  container.innerHTML = pending.map((p) => `
    <div class="pending-approval-item">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="${p.photo}" alt="${p.name}" />
        <div>
          <strong>${p.name}</strong> <span style="font-size:0.82rem;color:var(--muted);">(${p.username})</span>
          <p style="font-size:0.84rem;color:var(--sky-dark);">${p.subject}</p>
          <p style="font-size:0.78rem;color:var(--muted);">${p.submittedAt}</p>
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn-primary" onclick="approveTeacherPhoto('${p.username}')">Approve</button>
        <button type="button" class="btn-outline" onclick="rejectTeacherPhoto('${p.username}')">বাতিল</button>
      </div>
    </div>
  `).join('');
}

function logoutTeacher() {
  writeStore('abrar_teacher_session', null);
  document.getElementById('teacherDashboardView').classList.add('hidden');
  document.getElementById('teacherLoginCard').classList.remove('hidden');
  document.getElementById('teacherLoginForm').reset();
}

// =====================================================================
// 11. AUTHORITY PORTAL (30 UNIQUE IDs + DASHBOARD)
// =====================================================================
function getAuthorityData() {
  return { ...DEFAULT_AUTHORITY_DATA, ...readStore('abrar_authority_data', {}) };
}

function handleAuthorityLogin(e) {
  e.preventDefault();
  const username = document.getElementById('authorityUsernameInput').value.trim().toUpperCase();
  const name = document.getElementById('authorityNameInput').value.trim();

  if (!getApprovedAuthorityIds().includes(username)) {
    setBanner('authorityStatusMsg', `"${username}" অনুমোদিত অথরিটি ইউজারনেম নয়। AUTH-101 থেকে AUTH-130-এর মধ্যে দিন।`, false);
    return;
  }

  const sessionData = { username, name };
  writeStore('abrar_authority_session', sessionData);
  recordLoginActivity('authority', username, name, 'অথরিটি পোর্টাল');
  loadAndShowAuthorityDashboard(sessionData);
}

function loadAndShowAuthorityDashboard(sessionData) {
  const loginCard = document.getElementById('authorityLoginCard');
  const dashView = document.getElementById('authorityDashboardView');
  if (loginCard) loginCard.classList.add('hidden');
  if (!dashView) return;

  const data = getAuthorityData();
  const classRows = (data.classCounts || []).map(
    (c) => `<tr><td><strong>${c.className}</strong></td><td>${c.count}</td></tr>`
  ).join('');
  const customCards = (data.customItems || []).map(
    (item) => `<div class="stat-pill-box"><strong>${item.value}</strong><span>${item.label}</span></div>`
  ).join('');

  dashView.innerHTML = `
    <div class="card mb-20" style="border-left: 5px solid var(--sky-dark);">
      <div class="flex-between">
        <div>
          <h3 class="headline-styled" style="color:var(--navy);">অথরিটি ড্যাশবোর্ড — ${sessionData.name}</h3>
          <p style="font-size:0.9rem;color:var(--sky-dark);font-weight:600;">Username: ${sessionData.username}</p>
        </div>
        <button type="button" class="btn-outline" onclick="logoutAuthority()">লগআউট করুন</button>
      </div>
    </div>

    <div class="card mb-20" style="background:#ffffff;border-color:#7dd3fc;">
      <h4 class="dash-card-title headline-styled">📢 Notice / নোটিশ</h4>
      <p style="font-weight:600;">${data.notice}</p>
    </div>

    <div class="dash-grid mb-20">
      <div class="card">
        <h4 class="dash-card-title headline-styled">👥 Student Number / মোট শিক্ষার্থী</h4>
        <p style="font-size:1.4rem;font-weight:700;color:var(--navy);">${data.totalStudents}</p>
      </div>
      <div class="card">
        <h4 class="dash-card-title headline-styled">💰 এই পর্যন্ত মোট খরচ</h4>
        <p style="font-size:1.4rem;font-weight:700;color:var(--sky-dark);">${data.totalExpense}</p>
      </div>
    </div>

    <div class="card mb-20">
      <h4 class="dash-card-title headline-styled">🏫 কোন ক্লাসে কতজন শিক্ষার্থী</h4>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>ক্লাস / বিভাগ</th>
              <th>শিক্ষার্থী সংখ্যা</th>
            </tr>
          </thead>
          <tbody>${classRows}</tbody>
        </table>
      </div>
    </div>

    ${customCards ? `
      <div class="card">
        <h4 class="dash-card-title headline-styled">➕ অতিরিক্ত তথ্য ও হিসাব</h4>
        <div style="display:flex;flex-wrap:wrap;gap:12px;">${customCards}</div>
      </div>
    ` : ''}
  `;

  dashView.classList.remove('hidden');
}

function logoutAuthority() {
  writeStore('abrar_authority_session', null);
  document.getElementById('authorityDashboardView').classList.add('hidden');
  document.getElementById('authorityLoginCard').classList.remove('hidden');
  document.getElementById('authorityLoginForm').reset();
}

function handleAdminSaveAuthorityData(e) {
  e.preventDefault();
  const notice = document.getElementById('editAuthNoticeInput').value.trim();
  const totalStudents = document.getElementById('editAuthTotalStudentsInput').value.trim();
  const totalExpense = document.getElementById('editAuthTotalExpenseInput').value.trim();

  const classCounts = document.getElementById('editAuthClassCountsInput').value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split('|');
      return {
        className: (parts[0] || '').trim(),
        count: (parts.slice(1).join('|') || '').trim()
      };
    })
    .filter((c) => c.className);

  const customItems = document.getElementById('editAuthCustomItemsInput').value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split(':');
      return {
        label: (parts[0] || '').trim(),
        value: (parts.slice(1).join(':') || '').trim()
      };
    })
    .filter((i) => i.label || i.value);

  const updated = {
    notice: notice || DEFAULT_AUTHORITY_DATA.notice,
    totalStudents: totalStudents || DEFAULT_AUTHORITY_DATA.totalStudents,
    totalExpense: totalExpense || DEFAULT_AUTHORITY_DATA.totalExpense,
    classCounts: classCounts.length ? classCounts : DEFAULT_AUTHORITY_DATA.classCounts,
    customItems
  };

  writeStore('abrar_authority_data', updated);
  if (abrarDb) abrarDb.ref('abrarMadarasha/authorityData').set(updated);

  const session = readStore('abrar_authority_session', null);
  if (session) loadAndShowAuthorityDashboard(session);

  setBanner('adminAuthSaveMsg', 'অথরিটি ড্যাশবোর্ডের তথ্য সফলভাবে আপডেট হয়েছে!', true);
}

// =====================================================================
// 12. LOGIN ACTIVITY TRACKER
// =====================================================================
function recordLoginActivity(role, id, name, detail) {
  const logs = readStore('abrar_login_logs', []);
  const roleLabel = role === 'teacher' ? 'শিক্ষক' : role === 'authority' ? 'অথরিটি' : 'স্টুডেন্ট';
  const entry = {
    role: roleLabel,
    id,
    name,
    detail,
    time: new Date().toLocaleString('bn-BD')
  };
  logs.unshift(entry);
  writeStore('abrar_login_logs', logs.slice(0, 250));

  if (abrarDb) {
    abrarDb.ref('abrarMadarasha/loginLogs').push(entry);
  }
  renderAdminLoginLogs();
}

function renderAdminLoginLogs() {
  const tbody = document.getElementById('adminLoginLogsBody');
  if (!tbody) return;

  const logs = readStore('abrar_login_logs', []);
  if (!logs.length) {
    tbody.innerHTML = '<tr><td colspan="5">এখনও কোনো লগইন রেকর্ড পাওয়া যায়নি।</td></tr>';
    return;
  }

  tbody.innerHTML = logs.map((item) => `
    <tr>
      <td><strong>${item.role}</strong></td>
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.detail}</td>
      <td>${item.time}</td>
    </tr>
  `).join('');
}

// =====================================================================
// 13. 2-STEP SECURE ADMIN GATE + A-Z LIVE EDITOR
// =====================================================================
let pastedLogoDataUrl = "";
let pastedHeroDataUrl = "";
let pastedHeroBgDataUrl = "";
let currentAdminTarget = { role: 'student', id: '' };

function getLockoutUntil() {
  return Number(readStore('abrar_admin_lock_until', 0));
}

function isAdminLockedOut() {
  return Date.now() < getLockoutUntil();
}

function updateLockoutUI() {
  const btn = document.getElementById('adminUnlockBtn');
  if (!btn) return;
  if (isAdminLockedOut()) {
    const remainingSec = Math.ceil((getLockoutUntil() - Date.now()) / 1000);
    btn.disabled = true;
    setBanner('adminGateMsg', `অনেকবার ভুল চেষ্টা করায় অ্যাডমিন লগইন ${remainingSec} সেকেন্ড লক রয়েছে।`, false);
  } else {
    btn.disabled = false;
  }
}

function handleAdminGate(e) {
  e.preventDefault();

  if (isAdminLockedOut()) {
    updateLockoutUI();
    return;
  }

  const pin = document.getElementById('adminPinInput').value.trim();
  const masterKey = document.getElementById('adminMasterKeyInput').value.trim();

  if (pin === ADMIN_STEP1_PIN && masterKey === ADMIN_STEP2_MASTER_KEY) {
    writeStore('abrar_admin_failed_attempts', 0);
    writeStore('abrar_admin_lock_until', 0);
    document.getElementById('adminGateCard').classList.add('hidden');
    document.getElementById('adminEditorWorkspace').classList.remove('hidden');
    populateAllAdminInputs();
  } else {
    const attempts = Number(readStore('abrar_admin_failed_attempts', 0)) + 1;
    writeStore('abrar_admin_failed_attempts', attempts);

    if (attempts >= ADMIN_MAX_FAILED_ATTEMPTS) {
      const lockUntil = Date.now() + ADMIN_LOCKOUT_SECONDS * 1000;
      writeStore('abrar_admin_lock_until', lockUntil);
      writeStore('abrar_admin_failed_attempts', 0);
      updateLockoutUI();
    } else {
      const left = ADMIN_MAX_FAILED_ATTEMPTS - attempts;
      setBanner('adminGateMsg', `ভুল কোড! আর ${left} বার ভুল করলে ${ADMIN_LOCKOUT_SECONDS} সেকেন্ড লক হবে।`, false);
    }
  }
}

function lockAdminPanel() {
  document.getElementById('adminEditorWorkspace').classList.add('hidden');
  document.getElementById('adminEditFormCard').classList.add('hidden');
  document.getElementById('adminGateCard').classList.remove('hidden');
  document.getElementById('adminGateForm').reset();
}

function populateAllAdminInputs() {
  const info = getActiveSiteInfo();
  document.getElementById('editSiteNameInput').value = info.siteName;
  document.getElementById('editBrandSubInput').value = info.brandSub;
  document.getElementById('editHeroTitleInput').value = info.heroTitle;
  document.getElementById('editHeroDescInput').value = info.heroDesc;
  document.getElementById('editTickerInput').value = info.tickerText;
  document.getElementById('editTeacherPhotoPromptInput').value = info.teacherPhotoPrompt;
  document.getElementById('editAddressInput').value = info.address;
  document.getElementById('editPhoneInput').value = info.phone;
  document.getElementById('editEmailInput').value = info.email;
  document.getElementById('editCopyrightInput').value = info.copyrightText;

  document.getElementById('editPrimaryColorInput').value = info.primaryColor || '#0a192f';
  document.getElementById('editAccentColorInput').value = info.accentColor || '#0284c7';
  document.getElementById('editBgColorInput').value = info.bgColor || '#f8fafc';
  document.getElementById('editFontFamilyInput').value = info.fontFamily || DEFAULT_SITE_INFO.fontFamily;

  document.getElementById('editHeadlineFontInput').value = info.headlineFont || DEFAULT_SITE_INFO.headlineFont;
  document.getElementById('editStudentLoginFontInput').value = info.studentLoginFont || DEFAULT_SITE_INFO.studentLoginFont;
  document.getElementById('editStudentLoginBgInput').value = info.studentLoginBg || DEFAULT_SITE_INFO.studentLoginBg;
  document.getElementById('editStudentDashFontInput').value = info.studentDashFont || DEFAULT_SITE_INFO.studentDashFont;
  document.getElementById('editStudentDashBgInput').value = info.studentDashBg || DEFAULT_SITE_INFO.studentDashBg;
  document.getElementById('editTeacherPortalFontInput').value = info.teacherPortalFont || DEFAULT_SITE_INFO.teacherPortalFont;
  document.getElementById('editTeacherPortalBgInput').value = info.teacherPortalBg || DEFAULT_SITE_INFO.teacherPortalBg;

  document.getElementById('adminLogoUrlInput').value = (info.logoImage && !info.logoImage.startsWith('data:')) ? info.logoImage : '';
  document.getElementById('editHeroUrlInput').value = (info.heroImage && !info.heroImage.startsWith('data:')) ? info.heroImage : '';
  document.getElementById('adminHeroBgUrlInput').value = (info.heroBgImage && !info.heroBgImage.startsWith('data:')) ? info.heroBgImage : '';

  const authData = getAuthorityData();
  document.getElementById('editAuthNoticeInput').value = authData.notice || '';
  document.getElementById('editAuthTotalStudentsInput').value = authData.totalStudents || '';
  document.getElementById('editAuthTotalExpenseInput').value = authData.totalExpense || '';
  document.getElementById('editAuthClassCountsInput').value = (authData.classCounts || [])
    .map((c) => `${c.className} | ${c.count}`)
    .join('\n');
  document.getElementById('editAuthCustomItemsInput').value = (authData.customItems || [])
    .map((i) => `${i.label} : ${i.value}`)
    .join('\n');

  loadSelectedEditableText();
  renderAutoGalleryStrip();
  renderPendingTeacherPhotos();
  renderAdminManagedSectionsList();
  renderAdminLoginLogs();
}

function setupPasteZone(zoneId, onImagePasted) {
  const zone = document.getElementById(zoneId);
  if (!zone || zone.dataset.pasteBound) return;
  zone.dataset.pasteBound = 'true';

  zone.addEventListener('paste', (e) => {
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        const reader = new FileReader();
        reader.onload = (ev) => {
          onImagePasted(ev.target.result);
          zone.innerHTML = '✅ ছবি পেস্ট হয়েছে! এখন <strong>সেভ করুন</strong> বাটনে চাপুন।';
        };
        reader.readAsDataURL(file);
        break;
      }
    }
  });
}

function readFileAsDataURL(file) {
  return new Promise((resolve) => {
    if (!file) { resolve(""); return; }
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.readAsDataURL(file);
  });
}

async function saveAdminImages() {
  const current = getActiveSiteInfo();
  const logoFile = document.getElementById('adminLogoFileInput')?.files?.[0];
  const heroFile = document.getElementById('editHeroFileInput')?.files?.[0];
  const heroBgFile = document.getElementById('adminHeroBgFileInput')?.files?.[0];

  const logoUrl = document.getElementById('adminLogoUrlInput')?.value.trim();
  const heroUrl = document.getElementById('editHeroUrlInput')?.value.trim();
  const heroBgUrl = document.getElementById('adminHeroBgUrlInput')?.value.trim();

  const fileLogoData = await readFileAsDataURL(logoFile);
  const fileHeroData = await readFileAsDataURL(heroFile);
  const fileHeroBgData = await readFileAsDataURL(heroBgFile);

  const finalLogo = fileLogoData || pastedLogoDataUrl || logoUrl || current.logoImage || '';
  const finalHero = fileHeroData || pastedHeroDataUrl || heroUrl || current.heroImage || '';
  const finalHeroBg = fileHeroBgData || pastedHeroBgDataUrl || heroBgUrl || current.heroBgImage || '';

  const updated = { ...current, logoImage: finalLogo, heroImage: finalHero, heroBgImage: finalHeroBg };
  writeStore('abrar_site_info', updated);
  applySiteInfoToUI(updated);
  if (abrarDb) abrarDb.ref('abrarMadarasha/siteInfo').set(updated);

  pastedLogoDataUrl = "";
  pastedHeroDataUrl = "";
  pastedHeroBgDataUrl = "";
  setBanner('adminImgSaveMsg', 'লোগো, ছবি ও হিরো ব্যাকগ্রাউন্ড সফলভাবে সেভ হয়েছে!', true);
}

function clearHeroBgImage() {
  const current = getActiveSiteInfo();
  const updated = { ...current, heroBgImage: "" };
  writeStore('abrar_site_info', updated);
  applySiteInfoToUI(updated);
  if (abrarDb) abrarDb.ref('abrarMadarasha/siteInfo').set(updated);
  pastedHeroBgDataUrl = "";
  const urlInput = document.getElementById('adminHeroBgUrlInput');
  if (urlInput) urlInput.value = "";
  setBanner('adminImgSaveMsg', 'ডিফল্ট গাঢ় নীল ব্যাকগ্রাউন্ডে ফিরিয়ে আনা হয়েছে।', true);
}

async function saveAdminAutoGalleryImages() {
  const input = document.getElementById('adminAutoGalleryFilesInput');
  const files = input && input.files ? Array.from(input.files).slice(0, 10) : [];
  if (!files.length) {
    setBanner('adminAutoGalleryMsg', 'অনুগ্রহ করে গ্যালারি থেকে অন্তত ১টি ছবি (সর্বোচ্চ ১০টি) সিলেক্ট করুন।', false);
    return;
  }

  const loaded = await Promise.all(files.map((f) => readFileAsDataURL(f)));
  const cleanImages = loaded.filter(Boolean).slice(0, 10);
  writeStore('abrar_auto_gallery_images', cleanImages);
  if (abrarDb) abrarDb.ref('abrarMadarasha/autoGallery').set(cleanImages);

  renderAutoGalleryStrip();
  input.value = '';
  setBanner('adminAutoGalleryMsg', `${cleanImages.length}টি ছবি গ্যালারি স্ট্রিপে যুক্ত হয়েছে (২ সেমি × ৩ সেমি, বাম থেকে ডানে)।`, true);
}

function clearAdminAutoGalleryImages() {
  writeStore('abrar_auto_gallery_images', []);
  if (abrarDb) abrarDb.ref('abrarMadarasha/autoGallery').set([]);
  renderAutoGalleryStrip();
  setBanner('adminAutoGalleryMsg', 'সব গ্যালারি ছবি মুছে ফেলা হয়েছে।', true);
}

function handleAdminSaveTheme(e) {
  e.preventDefault();
  const current = getActiveSiteInfo();
  const updated = {
    ...current,
    primaryColor: document.getElementById('editPrimaryColorInput').value,
    accentColor: document.getElementById('editAccentColorInput').value,
    bgColor: document.getElementById('editBgColorInput').value,
    fontFamily: document.getElementById('editFontFamilyInput').value,
    headlineFont: document.getElementById('editHeadlineFontInput').value,
    studentLoginFont: document.getElementById('editStudentLoginFontInput').value,
    studentLoginBg: document.getElementById('editStudentLoginBgInput').value,
    studentDashFont: document.getElementById('editStudentDashFontInput').value,
    studentDashBg: document.getElementById('editStudentDashBgInput').value,
    teacherPortalFont: document.getElementById('editTeacherPortalFontInput').value,
    teacherPortalBg: document.getElementById('editTeacherPortalBgInput').value
  };
  writeStore('abrar_site_info', updated);
  applySiteInfoToUI(updated);
  if (abrarDb) abrarDb.ref('abrarMadarasha/siteInfo').set(updated);
  setBanner('adminThemeSaveMsg', 'সব আলাদা ফন্ট, কালার ও ব্যাকগ্রাউন্ড সফলভাবে সেভ হয়েছে!', true);
}

function handleAdminSaveSiteInfo(e) {
  e.preventDefault();
  const current = getActiveSiteInfo();
  const updated = {
    ...current,
    siteName: document.getElementById('editSiteNameInput').value.trim(),
    brandSub: document.getElementById('editBrandSubInput').value.trim(),
    heroTitle: document.getElementById('editHeroTitleInput').value.trim(),
    heroDesc: document.getElementById('editHeroDescInput').value.trim(),
    tickerText: document.getElementById('editTickerInput').value.trim(),
    teacherPhotoPrompt: document.getElementById('editTeacherPhotoPromptInput').value.trim(),
    address: document.getElementById('editAddressInput').value.trim(),
    phone: document.getElementById('editPhoneInput').value.trim(),
    email: document.getElementById('editEmailInput').value.trim(),
    copyrightText: document.getElementById('editCopyrightInput').value.trim()
  };

  writeStore('abrar_site_info', updated);
  applySiteInfoToUI(updated);
  if (abrarDb) abrarDb.ref('abrarMadarasha/siteInfo').set(updated);
  setBanner('adminSiteSaveMsg', 'ওয়েবসাইটের সব লেখা, লোকেশন, ইমেইল ও কপিরাইট সেভ হয়েছে!', true);
}

function loadSelectedEditableText() {
  const key = document.getElementById('editableKeySelect')?.value;
  if (!key) return;
  const custom = readStore('abrar_custom_texts', {});
  document.getElementById('editableKeyNewValue').value = custom[key] || DEFAULT_EDITABLE_TEXTS[key] || '';
}

function saveSingleEditableText() {
  const key = document.getElementById('editableKeySelect').value;
  const val = document.getElementById('editableKeyNewValue').value.trim();
  if (!key || !val) return;

  const custom = readStore('abrar_custom_texts', {});
  custom[key] = val;
  writeStore('abrar_custom_texts', custom);
  applyAllTextsAndLanguage();
  if (abrarDb) abrarDb.ref('abrarMadarasha/customTexts').set(custom);
  setBanner('adminWordSaveMsg', 'নির্বাচিত লেখাটি সফলভাবে বদলানো হয়েছে!', true);
}

function searchTargetRecord() {
  const role = document.getElementById('adminSearchRole').value;
  const rawId = document.getElementById('adminSearchIdInput').value.trim().toUpperCase();

  if (!rawId) {
    setBanner('adminSearchStatus', 'অনুগ্রহ করে একটি ID লিখুন।', false);
    return;
  }

  if (role === 'student' && !getApprovedStudentIds().includes(rawId)) {
    setBanner('adminSearchStatus', `"${rawId}" অনুমোদিত স্টুডেন্ট ID তালিকায় নেই।`, false);
    return;
  }

  if (role === 'teacher' && !getApprovedTeacherIds().includes(rawId)) {
    setBanner('adminSearchStatus', `"${rawId}" অনুমোদিত শিক্ষক ID তালিকায় নেই।`, false);
    return;
  }

  currentAdminTarget = { role, id: rawId };
  setBanner('adminSearchStatus', `"${rawId}" পাওয়া গেছে। নিচে তথ্য বা ID এডিট করুন।`, true);

  const editCard = document.getElementById('adminEditFormCard');
  const studentExtra = document.getElementById('adminStudentExtraFields');
  const teacherExtra = document.getElementById('adminTeacherExtraFields');

  editCard.classList.remove('hidden');
  document.getElementById('editingTargetTitle').textContent = `এডিট করছেন: ${rawId} (${role === 'student' ? 'স্টুডেন্ট' : 'শিক্ষক'})`;
  document.getElementById('editNewTargetIdInput').value = rawId;

  if (role === 'student') {
    studentExtra.classList.remove('hidden');
    teacherExtra.classList.add('hidden');
    resolveStudentRecord(rawId, (rec) => {
      document.getElementById('editNoticeInput').value = rec.notice || '';
      document.getElementById('editSyllabusInput').value = (rec.syllabus || []).join(', ');
      document.getElementById('editRoutineInput').value = (rec.routine || [])
        .map((r) => `${r.time} - ${r.activity}`)
        .join(' | ');
      document.getElementById('editSyllabusProgInput').value = rec.syllabusProgress ?? 75;
      document.getElementById('editAttendProgInput').value = rec.attendanceProgress ?? 92;
      document.getElementById('editClubsInput').value = (rec.clubs || []).join(', ');
      document.getElementById('editAchievementsInput').value = (rec.achievements || []).join(', ');
    });
  } else {
    studentExtra.classList.add('hidden');
    teacherExtra.classList.remove('hidden');
    resolveTeacherRecord(rawId, (rec) => {
      document.getElementById('editNoticeInput').value = rec.notice || '';
      document.getElementById('editTeacherDisplayName').value = rec.name || '';
      document.getElementById('editTeacherDisplaySubject').value = rec.subject || '';
    });
  }
}

function handleAdminSaveRecord(e) {
  e.preventDefault();
  const { role, id } = currentAdminTarget;
  if (!id) return;

  const newId = document.getElementById('editNewTargetIdInput').value.trim().toUpperCase();
  const noticeVal = document.getElementById('editNoticeInput').value.trim();

  if (role === 'student') {
    if (!FIVE_CHAR_ALPHANUMERIC.test(newId)) {
      setBanner('adminSaveMsg', 'স্টুডেন্ট ID অবশ্যই ৫ অক্ষরের (A-Z, 0-9) হতে হবে।', false);
      return;
    }
    if (newId !== id) {
      const renamed = readStore('abrar_renamed_student_ids', {});
      renamed[id] = newId;
      writeStore('abrar_renamed_student_ids', renamed);
    }

    const syllabusArr = document.getElementById('editSyllabusInput').value.split(',').map((s) => s.trim()).filter(Boolean);
    const routineArr = document.getElementById('editRoutineInput').value.split('|').map((chunk) => {
      const parts = chunk.split('-');
      return { time: (parts[0] || 'নির্ধারিত সময়').trim(), activity: (parts.slice(1).join('-') || 'ক্লাস').trim() };
    }).filter((r) => r.activity);

    const updatedStudent = {
      notice: noticeVal,
      syllabus: syllabusArr.length ? syllabusArr : DEFAULT_STUDENT_RECORD.syllabus,
      routine: routineArr.length ? routineArr : DEFAULT_STUDENT_RECORD.routine,
      syllabusProgress: Number(document.getElementById('editSyllabusProgInput').value || 75),
      attendanceProgress: Number(document.getElementById('editAttendProgInput').value || 92),
      clubs: document.getElementById('editClubsInput').value.split(',').map((c) => c.trim()).filter(Boolean),
      achievements: document.getElementById('editAchievementsInput').value.split(',').map((a) => a.trim()).filter(Boolean)
    };

    const map = readStore('abrar_custom_students', {});
    map[newId] = updatedStudent;
    writeStore('abrar_custom_students', map);
    if (abrarDb) abrarDb.ref(`abrarMadarasha/students/${newId}`).set(updatedStudent);

    currentAdminTarget.id = newId;
    setBanner('adminSaveMsg', `স্টুডেন্ট "${newId}"-এর তথ্য সফলভাবে সেভ হয়েছে!`, true);
  } else {
    if (newId !== id) {
      const renamed = readStore('abrar_renamed_teacher_ids', {});
      renamed[id] = newId;
      writeStore('abrar_renamed_teacher_ids', renamed);
    }

    const map = readStore('abrar_custom_teachers', {});
    const existing = { ...(DEFAULT_TEACHER_PROFILES[id] || {}), ...(map[id] || {}) };
    const updatedTeacher = {
      ...existing,
      notice: noticeVal,
      name: document.getElementById('editTeacherDisplayName').value.trim() || existing.name || 'সম্মানিত শিক্ষক',
      subject: document.getElementById('editTeacherDisplaySubject').value.trim() || existing.subject || 'আবরার মাদ্রাসা'
    };

    map[newId] = updatedTeacher;
    writeStore('abrar_custom_teachers', map);
    if (abrarDb) abrarDb.ref(`abrarMadarasha/teachers/${newId}`).set(updatedTeacher);

    renderScrollingTeachersPanel();
    currentAdminTarget.id = newId;
    setBanner('adminSaveMsg', `শিক্ষক "${newId}"-এর তথ্য সফলভাবে সেভ হয়েছে!`, true);
  }
}

function addNewApprovedId() {
  const role = document.getElementById('newIdRoleSelect').value;
  const newId = document.getElementById('newCustomIdInput').value.trim().toUpperCase();
  if (!newId) return;

  if (role === 'student') {
    if (!FIVE_CHAR_ALPHANUMERIC.test(newId)) {
      setBanner('adminAddIdMsg', 'নতুন স্টুডেন্ট ID অবশ্যই ৫ অক্ষরের (A-Z, 0-9) হতে হবে।', false);
      return;
    }
    const extra = readStore('abrar_extra_student_ids', []);
    if (!extra.includes(newId)) extra.push(newId);
    writeStore('abrar_extra_student_ids', extra);
    setBanner('adminAddIdMsg', `নতুন স্টুডেন্ট ID "${newId}" যুক্ত হয়েছে!`, true);
  } else if (role === 'authority') {
    const extra = readStore('abrar_extra_authority_ids', []);
    if (!extra.includes(newId)) extra.push(newId);
    writeStore('abrar_extra_authority_ids', extra);
    setBanner('adminAddIdMsg', `নতুন অথরিটি ID "${newId}" যুক্ত হয়েছে!`, true);
  } else {
    const extra = readStore('abrar_extra_teacher_ids', []);
    if (!extra.includes(newId)) extra.push(newId);
    writeStore('abrar_extra_teacher_ids', extra);
    setBanner('adminAddIdMsg', `নতুন শিক্ষক ID "${newId}" যুক্ত হয়েছে!`, true);
  }
  document.getElementById('newCustomIdInput').value = '';
}

async function handleAdminAddSection(e) {
  e.preventDefault();
  const location = document.getElementById('newSecLocation').value;
  const title = document.getElementById('newSecTitle').value.trim();
  const bgColor = document.getElementById('newSecBgColor').value;
  const fontFamily = document.getElementById('newSecFont').value;
  const body = document.getElementById('newSecBody').value.trim();
  const tableRows = document.getElementById('newSecTableRows').value.trim();
  const stats = document.getElementById('newSecStats').value.trim();

  const imgFile = document.getElementById('newSecImgFile')?.files?.[0];
  const bottomImgFile = document.getElementById('newSecBottomImgFile')?.files?.[0];

  const imgData = await readFileAsDataURL(imgFile);
  const bottomImgData = await readFileAsDataURL(bottomImgFile);

  const sections = readStore('abrar_custom_sections', []);
  sections.push({
    id: Date.now().toString(),
    location,
    title,
    bgColor,
    fontFamily,
    body,
    tableRows,
    stats,
    image: imgData,
    bottomImage: bottomImgData
  });

  writeStore('abrar_custom_sections', sections);
  if (abrarDb) abrarDb.ref('abrarMadarasha/customSections').set(sections);

  renderDynamicCustomSections();
  renderAdminManagedSectionsList();
  document.getElementById('adminAddSectionForm').reset();
  setBanner('adminSecAddMsg', `"${title}" পোর্টাল/সেকশনটি সফলভাবে লাইভ যুক্ত হয়েছে!`, true);
}

function deleteCustomSection(secId) {
  const sections = readStore('abrar_custom_sections', []).filter((s) => s.id !== secId);
  writeStore('abrar_custom_sections', sections);
  if (abrarDb) abrarDb.ref('abrarMadarasha/customSections').set(sections);
  renderDynamicCustomSections();
  renderAdminManagedSectionsList();
}

function renderAdminManagedSectionsList() {
  const box = document.getElementById('adminManagedSectionsList');
  if (!box) return;
  const sections = readStore('abrar_custom_sections', []);
  if (!sections.length) {
    box.innerHTML = '';
    return;
  }

  box.innerHTML = sections.map((s) => `
    <div class="info-box flex-between mb-12">
      <div>
        <strong>${s.title}</strong> <span style="font-size:0.82rem;color:var(--muted);">(${s.location === 'home' ? 'হোমপেজ' : 'পোর্টাল ট্যাব'})</span>
      </div>
      <button type="button" class="btn-outline" onclick="deleteCustomSection('${s.id}')">মুছে ফেলুন</button>
    </div>
  `).join('');
}

// =====================================================================
// 14. INITIALIZATION & LIVE FIREBASE LISTENERS
// =====================================================================
document.addEventListener('DOMContentLoaded', () => {
  isFullBanglaMode = Boolean(readStore('abrar_full_bangla_mode', false));
  applySiteInfoToUI(getActiveSiteInfo());
  applyAllTextsAndLanguage();
  renderAutoGalleryStrip();
  renderGeneralSyllabusTable();
  renderScrollingTeachersPanel();
  renderDynamicCustomSections();
  renderPendingTeacherPhotos();
  checkStealthAdminTrigger();
  updateLockoutUI();

  window.addEventListener('hashchange', checkStealthAdminTrigger);

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      revealHiddenAdminTab(true);
    }
  });

  if (abrarDb) {
    abrarDb.ref('abrarMadarasha/siteInfo').on('value', (snap) => {
      if (snap.val()) {
        writeStore('abrar_site_info', snap.val());
        applySiteInfoToUI(snap.val());
      }
    });
    abrarDb.ref('abrarMadarasha/autoGallery').on('value', (snap) => {
      if (Array.isArray(snap.val())) {
        writeStore('abrar_auto_gallery_images', snap.val());
        renderAutoGalleryStrip();
      }
    });
    abrarDb.ref('abrarMadarasha/pendingTeacherPhotos').on('value', (snap) => {
      const val = snap.val();
      const list = val ? Object.values(val) : [];
      writeStore('abrar_pending_teacher_photos', list);
      renderPendingTeacherPhotos();
    });
    abrarDb.ref('abrarMadarasha/authorityData').on('value', (snap) => {
      if (snap.val()) {
        writeStore('abrar_authority_data', snap.val());
        const session = readStore('abrar_authority_session', null);
        if (session) loadAndShowAuthorityDashboard(session);
      }
    });
    abrarDb.ref('abrarMadarasha/customSections').on('value', (snap) => {
      if (snap.val()) {
        writeStore('abrar_custom_sections', snap.val());
        renderDynamicCustomSections();
      }
    });
    abrarDb.ref('abrarMadarasha/teachers').on('value', (snap) => {
      if (snap.val()) {
        writeStore('abrar_custom_teachers', snap.val());
        renderScrollingTeachersPanel();
      }
    });
  }

  const bindOnce = (id, eventName, fn) => {
    const el = document.getElementById(id);
    if (el && !el.dataset.bound) {
      el.addEventListener(eventName, fn);
      el.dataset.bound = 'true';
    }
  };

  bindOnce('studentLoginForm', 'submit', handleStudentLogin);
  bindOnce('teacherLoginForm', 'submit', handleTeacherLogin);
  bindOnce('authorityLoginForm', 'submit', handleAuthorityLogin);
  bindOnce('adminGateForm', 'submit', handleAdminGate);
  bindOnce('adminAuthorityDataForm', 'submit', handleAdminSaveAuthorityData);
  bindOnce('adminThemeForm', 'submit', handleAdminSaveTheme);
  bindOnce('adminSiteInfoForm', 'submit', handleAdminSaveSiteInfo);
  bindOnce('adminSaveRecordForm', 'submit', handleAdminSaveRecord);
  bindOnce('adminAddSectionForm', 'submit', handleAdminAddSection);

  setupPasteZone('adminLogoPasteZone', (dataUrl) => { pastedLogoDataUrl = dataUrl; });
  setupPasteZone('adminHeroPasteZone', (dataUrl) => { pastedHeroDataUrl = dataUrl; });
  setupPasteZone('adminHeroBgPasteZone', (dataUrl) => { pastedHeroBgDataUrl = dataUrl; });

  const glow = document.getElementById('skyGlow');
  if (glow) {
    window.addEventListener('pointermove', (ev) => {
      glow.style.left = `${ev.clientX}px`;
      glow.style.top = `${ev.clientY}px`;
      glow.style.opacity = '1';
    });
    window.addEventListener('pointerleave', () => {
      glow.style.opacity = '0';
    });
  }
});
