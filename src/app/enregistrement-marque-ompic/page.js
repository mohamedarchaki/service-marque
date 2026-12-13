"use client";

import { useState } from "react";
import Script from "next/script";
import { Cairo } from "next/font/google";
import {
  ArrowLeft,
  ArrowUpLeft,
  Award,
  Ban,
  Check,
  ChevronDown,
  CircleCheck,
  Clock,
  Coins,
  Eye,
  FileText,
  Flame,
  Gavel,
  Handshake,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Send,
  Shield,
  ShieldCheck,
  Star,
  Tag,
  TriangleAlert,
  User,
  UserCheck,
  UserX,
  X,
  Zap,
} from "lucide-react";
import { MARQUES_DATA } from "@/data/marques";

function WhatsAppIcon(props) {
  return (
    <svg
      viewBox="-1.66 0 740.824 740.824"
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M630.056 107.658C560.727 38.271 468.525.039 370.294 0 167.891 0 3.16 164.668 3.079 367.072c-.027 64.699 16.883 127.855 49.016 183.523L0 740.824l194.666-51.047c53.634 29.244 114.022 44.656 175.481 44.682h.151c202.382 0 367.128-164.689 367.21-367.094.039-98.088-38.121-190.32-107.452-259.707m-259.758 564.8h-.125c-54.766-.021-108.483-14.729-155.343-42.529l-11.146-6.613-115.516 30.293 30.834-112.592-7.258-11.543c-30.552-48.58-46.689-104.729-46.665-162.379C65.146 198.865 202.065 62 370.419 62c81.521.031 158.154 31.81 215.779 89.482s89.342 134.332 89.311 215.859c-.07 168.242-136.987 305.117-305.211 305.117m167.415-228.514c-9.176-4.591-54.286-26.782-62.697-29.843-8.41-3.061-14.526-4.591-20.644 4.592-6.116 9.182-23.7 29.843-29.054 35.964-5.351 6.122-10.703 6.888-19.879 2.296-9.175-4.591-38.739-14.276-73.786-45.526-27.275-24.32-45.691-54.36-51.043-63.542-5.352-9.183-.569-14.148 4.024-18.72 4.127-4.11 9.175-10.713 13.763-16.07 4.587-5.356 6.116-9.182 9.174-15.303 3.059-6.122 1.53-11.479-.764-16.07-2.294-4.591-20.643-49.739-28.29-68.104-7.447-17.886-15.012-15.466-20.644-15.746-5.346-.266-11.469-.323-17.585-.323-6.117 0-16.057 2.296-24.468 11.478-8.41 9.183-32.112 31.374-32.112 76.521s32.877 88.763 37.465 94.885c4.587 6.122 64.699 98.771 156.741 138.502 21.891 9.45 38.982 15.093 52.307 19.323 21.981 6.979 41.983 5.994 57.793 3.633 17.628-2.633 54.285-22.19 61.932-43.616 7.646-21.426 7.646-39.791 5.352-43.617-2.293-3.826-8.41-6.122-17.585-10.714"
      />
    </svg>
  );
}

/* =========================================
   FONT (même police que le HTML : Cairo)
========================================= */


const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

/* =========================================
   CONFIG + TRACKING (Google Tag Manager)
========================================= */

const GTM_ID = "GTM-MZH9JHJ9";
const WHATSAPP_NUMBER = "212671790556";
const PHONE_TEL = "+212671790556";
const PHONE_LABEL = "0671-790556";

const waUrl = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Envoie un évènement au dataLayer (à brancher sur des déclencheurs "Évènement personnalisé" dans GTM)
const track = (event, params = {}) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, page_path: window.location.pathname, ...params });
};

// Lien WhatsApp avec suivi de clic
function Wa({ text, place, className, children }) {
  return (
    <a
      href={waUrl(text)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { click_location: place })}
      className={className}
    >
      {children}
    </a>
  );
}

// Lien téléphone avec suivi de clic
function Tel({ place, className, children }) {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      onClick={() => track("phone_click", { click_location: place })}
      className={className}
    >
      {children}
    </a>
  );
}

/* =========================================
   DATA
========================================= */

const MSG = {
  register: "سلام، بغيت نسجل علامتي التجارية",
  check: "سلام، بغيت نفحص علامتي التجارية مجاناً",
  withUs: "سلام، بغيت نسجل علامتي التجارية مع سيرفيس مارك",
};

const HERO_BADGES = [
  { icon: CircleCheck, color: "text-[#34d399]", text: "بحث أولي عن التكرار" },
  { icon: Clock, color: "text-[#fbbf24]", text: "إيداع في 24-48 ساعة" },
  { icon: FileText, color: "text-[#60a5fa]", text: "شهادة حماية رسمية", extra: "col-span-2 sm:col-span-1" },
];

const STATS = [
  { v: "+100", c: "text-[#1e3a8a]", l: "علامة تجارية محمية بالمغرب" },
  { v: "98%", c: "text-[#059669]", l: "نسبة القبول لدى OMPIC" },
  { v: "24h", c: "text-[#d97706]", l: "سرعة إعداد الملف والإيداع" },
  { v: "100%", c: "text-[#2563eb]", l: "شفافية وتفويض قانوني" },
];

const TESTIMONIALS = [
  {
    l: "م",
    t: "خفت بزاف من تسجيل العلامة حيت ماكنتش عارف الإجراءات. مع سيرفيس مارك كلشي تم أونلاين والشهادة وصلاتني للدار. خدمة نظيفة وسريعة!",
    n: "محمد ب.",
    r: "صاحب متجر إلكتروني - الدار البيضاء",
  },
  {
    l: "س",
    t: "حاولت نسجل العلامة بوحدي وتُرفض ملفي بسبب التصنيف. معاهم عاودوا دارو الفحص والإيداع وتقبلت العلامة فأقل من أسبوع. اشكرهم على الاحترافية.",
    n: "سعاد ل.",
    r: "مديرة شركة ملابس - الرباط",
  },
  {
    l: "ي",
    t: "السعر كان واضح من البداية، بلا مصاريف خفية. حتى المراقبة ديال 12 شهر عطاتني الأمان باش نطور مشروعي بلا قلق من التقليد. ننصح بهم بقوة.",
    n: "ياسين ع.",
    r: "مطعم ومقهى - مراكش",
  },
];

const RISKS = [
  {
    icon: TriangleAlert,
    box: "border-[#fee2e2]",
    ic: "bg-[#fee2e2] text-[#dc2626]",
    t: "سرقة اسم تجاراتك",
    d: "أي شخص أو منافس يستطيع تسجيل اسمك التجاري لدى OMPIC قبلك ويمنعك قانونياً من استعماله بل ويطالبك بالتعويض!",
  },
  {
    icon: Ban,
    box: "border-[#fef3c7]",
    ic: "bg-[#fef3c7] text-[#d97706]",
    t: "رفض الطلب بسبب أخطاء التصنيف",
    d: "أكثر من 30% من الطلبات الفردية تُرفض من طرف OMPIC بسبب الأخطاء في تصنيف المنتجات والخدمات (تصنيف نيس Nice).",
  },
  {
    icon: Gavel,
    box: "border-[#dbeafe]",
    ic: "bg-[#dbeafe] text-[#2563eb]",
    t: "خسارة الهوية البصرية والحسابات",
    d: "بدون شهادة ملكية رسمية، قد تفقد صفحاتك على مواقع التواصل ومتاجر التطبيقات عند حدوث أي نزاع قانوني.",
  },
];

const STEPS = [
  { t: "البحث والأسبقية", d: "نقوم ببحث شامل في قاعدة بيانات OMPIC للتأكد من عدم وجود علامة مشابهة أو مطابقة لعلامتك." },
  { t: "إعداد الملف والتصنيف", d: "تحديد الفئات القانونية بدقة وصياغة وكالة الإنابة الخاصة بشركتك وفق الضوابط القانونية." },
  { t: "الإيداع الرسمي لدى OMPIC", d: "إيداع ملفك رسمياً وأداء جميع الرسوم القانونية واستلام وصل الإيداع المؤقت في 24-48 ساعة." },
  { t: "تسليم شهادة الحماية", d: "متابعة النشر بالجريدة الرسمية وتسليمك شهادة تسجيل العلامة التجارية الرسمية حتى باب عنوانك." },
];

const SERVICES = [
  { icon: Handshake, t: "تفويض قانوني كامل", d: "لا داعي لحضورك الشخصي أو إضاعة وقتك، ينوب عنك المستشارون القانونيون في جميع المراحل." },
  { icon: Coins, t: "أسعار شاملة وبدون مصاريف خفية", d: "السعر الذي نتفق عليه يشمل كافة الرسوم الرسمية للمكتب المغربي للملكية الصناعية والتجارية." },
  { icon: Eye, t: "المراقبة والحماية بعد التسجيل", d: "نتابع الجريدة الرسمية للعلامات التجارية لإشعارك ومواجهة أي محاولة تقليد أو تعرض مستقبلي." },
];

const PACKAGES = [
  {
    id: "starter",
    name: "باقة Starter",
    sub: "حماية الاسم التجاري الأساسية",
    price: "1490",
    msg: "بغيت باقة Starter",
    cta: "اختيار الباقة",
    features: [
      { t: "حماية الاسم التجاري (Commercial Name)" },
      { t: "فئة واحدة (1 Class)" },
      { t: "إيداع رسمي لدى OMPIC" },
      { t: "حماية اللوغو / الهوية البصرية", off: true },
    ],
  },
  {
    id: "business",
    featured: true,
    name: "باقة Business",
    sub: "الحماية المثالية للشركات الناشئة",
    price: "2490",
    msg: "بغيت باقة Business",
    cta: "ابدأ الآن",
    features: [
      { t: "حماية الاسم + اللوغو (Logo)", bold: true, icon: CircleCheck, ic: "text-[#1e3a8a]" },
      { t: "3 فئات (Up to 3 Classes)" },
      { t: "تحليل معمق للأسبقية (Prior Art)" },
      { t: "إعداد الملف وإيداعه خلال 48 ساعة" },
    ],
  },
  {
    id: "premium",
    name: "باقة Premium",
    sub: "حماية VIP ومراقبة كاملة",
    price: "3990",
    msg: "بغيت باقة Premium",
    cta: "اختيار الباقة",
    features: [
      { t: "حماية كاملة (اسم + لوغو)" },
      { t: "أولوية الإيداع (خلال 24 ساعة)", icon: Zap, ic: "text-[#f59e0b]" },
      { t: "3 فئات (3 Classes)" },
      { t: "مراقبة نشطة لمدة 12 شهر", bold: true, icon: Shield, ic: "text-[#1e3a8a]" },
    ],
  },
];

const DIY_POINTS = [
  "أكثر من 30% من الطلبات تُرفض بسبب أخطاء التصنيف",
  "خسارة رسوم OMPIC عند الرفض (لا تُسترجع)",
  "التنقل والانتظار في الصفوف الإدارية",
  "لا فحص مسبق للأسبقية = مفاجآت بعد الإيداع",
  "لا متابعة بعد التسجيل ولا دفاع عند النزاعات",
];

const PRO_POINTS = [
  "فحص أسبقية شامل قبل الإيداع (لفظي وبصري)",
  "تصنيف دقيق للفئات = نسبة قبول 98%",
  "إيداع خلال 24-48 ساعة بدون أن تغادر بيتك",
  "تسليم شهادة التسجيل حتى باب عنوانك",
  "مراقبة ودفاع قانوني في حالة أي نزاع",
];

const FAQS = [
  {
    q: "كم تستغرق مدة حماية العلامة التجارية بالمغرب؟",
    a: "تُعطى الحماية القانونية ابتداءً من يوم وساعة الإيداع الرسمي (الذي ننجزه في ظرف 24-48 ساعة). وتدوم مدة صلاحية تسجيل العلامة التجارية 10 سنوات قابلة للتجديد لمدد مماثلة.",
  },
  {
    q: "ما هي الوثائق المطلوبة للبدء في التسجيل؟",
    a: "بالنسبة للأشخاص الذاتيين: صورة بطاقة التعريف الوطنية ونموذج اللوغو (إن وجد). بالنسبة للشركات: السجل التجاري (RC) ونموذج التوقيع. نكفيك عناء الباقي عبر توقيع وكالة الإنابة.",
  },
  {
    q: "هل الخدمة متاحة في جميع مدن المغرب؟",
    a: "نعم! نشتغل رقمياً وبواسطة الإنابة الرسمية مع جميع الزبناء من الدار البيضاء، الرباط، طنجة، مراكش، أكادير، وفاس وكافة مدن المملكة.",
  },
  {
    q: "ماذا يحدث إذا تم رفض علامتي بسبب وجود علامة تشبهها؟",
    a: (
      <>
        لهذا السبب بالضبط نقوم بعملية <strong>الفحص المسبق والبحث عن الأسبقية</strong> قبل الإيداع لتفادي خسران
        الرسوم أو التعرض للرفض.
      </>
    ),
  },
];

const inputCls =
  "w-full pr-10 pl-3 py-3 rounded-lg border border-[#cbd5e1] focus:ring-2 focus:ring-[#1e3a8a] focus:border-[#1e3a8a] focus:outline-none text-base sm:text-sm transition bg-white";

const CSS = `
.gradient-hero{background:linear-gradient(135deg,#0F172A 0%,#1E3A8A 50%,#1E40AF 100%)}
.pulse-whatsapp{animation:pulse-whatsapp 2s infinite}
@keyframes pulse-whatsapp{
  0%{transform:scale(1);box-shadow:0 0 0 0 rgba(37,211,102,.7)}
  70%{transform:scale(1.05);box-shadow:0 0 0 15px rgba(37,211,102,0)}
  100%{transform:scale(1);box-shadow:0 0 0 0 rgba(37,211,102,0)}
}
@media (prefers-reduced-motion:reduce){.pulse-whatsapp{animation:none}}
`;

/* =========================================
   PAGE
========================================= */

export default function BrandRegistrationLanding() {
  const [form, setForm] = useState({ name: "", phone: "", brand: "", city: "" });
  // On duplique la liste pour créer une boucle infinie sans coupure
  const marqueeItems = [...MARQUES_DATA.items, ...MARQUES_DATA.items];

  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      `السلام عليكم، أريد تسجيل وتأمين علامتنا التجارية:\n` +
      `*الاسم/الشركة:* ${form.name.trim()}\n` +
      `*الهاتف:* ${form.phone.trim()}\n` +
      `*اسم العلامة:* ${form.brand.trim()}\n` +
      `*المدينة:* ${form.city.trim()}`;

    track("lead_form_submit", { form_id: "hero_lead_form", has_city: Boolean(form.city.trim()) });
    window.open(waUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Google Tag Manager : initialisation du dataLayer + chargement du conteneur */}
      <Script id="gtm-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
        `}
      </Script>
      <Script
        id="gtm-src"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />

      <div dir="rtl" lang="ar" className={`${cairo.className} min-h-screen bg-[#f8fafc] text-[#1e293b] antialiased`}>
        <style>{CSS}</style>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Top Announcement Bar */}
        <div className="bg-[#d97706] text-white! text-xs sm:text-sm py-2 px-4 text-center font-bold tracking-wide flex items-center justify-center gap-2">
          <Zap className="h-4 w-4 shrink-0 text-[#fde047]" />
          <span>عرض خاص للمقاولات والشركات: فحص أولي مجاني للعلامة التجارية قبل الإيداع!</span>
        </div>

        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#f1f5f9] shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
            <a href="#" className="flex items-center gap-3 min-w-0">
              <div className="bg-[#1e3a8a] text-white! p-2.5 rounded-xl shadow-md shrink-0">
                <Award className="h-6 w-6 text-[#fbbf24]" />
              </div>
              <div className="min-w-0">
                <span className="text-lg min-[400px]:text-2xl font-black text-[#1e3a8a] tracking-tight block leading-none" dir="ltr">
                  ServiceMarque<span className="text-[#d97706]">.ma</span>
                </span>
                <span className="hidden min-[400px]:block text-xs text-[#64748b] font-medium">
                  سيرفيس مارك لحماية الملكية الصناعية
                </span>
              </div>
            </a>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <Tel
                place="header"
                className="hidden md:flex items-center gap-2 text-[#334155] hover:text-[#1e3a8a] font-bold text-sm bg-[#f1f5f9] px-4 py-2.5 rounded-lg transition"
              >
                <Phone className="h-4 w-4 text-[#1e3a8a]" />
                <span>{PHONE_LABEL}</span>
              </Tel>
              <Wa
                text={MSG.register}
                place="header"
                className="bg-[#059669] hover:bg-[#047857] text-white! font-bold text-sm px-4 sm:px-5 py-2.5 rounded-xl shadow-lg hover:shadow-[#059669]/30 transition flex items-center gap-2"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span className="hidden sm:inline">تواصل عبر واتساب</span>
                <span className="sm:hidden">واتساب</span>
              </Wa>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="gradient-hero text-white! relative overflow-hidden py-10 sm:py-12 lg:py-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Content */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-right">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-[#fcd34d] text-xs sm:text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>إنابة قانونية رسمية لدى OMPIC بالمغرب</span>
                </div>

                <h1 className="text-[28px] min-[400px]:text-3xl sm:text-4xl lg:text-5xl font-black leading-snug sm:leading-snug">
                  احمِ اسم تجاراتك ولُوغو مَشروعِك بالمَغْرِب
                  <span className="block text-[#fbbf24] mt-2">بتفويض قانوني كامل من بيتك!</span>
                </h1>

                <p className="text-[#e2e8f0] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  خبراء <strong className="text-white! font-bold">ServiceMarque.ma</strong> ينوبون عنك في جميع إجراءات
                  تسجيل العلامة التجارية واللوغو لدى المكتب المغربي للملكية الصناعية والتجارية (OMPIC) بدون عناء
                  التنقل وبنسبة قبول تتجاوز 98%.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-right">
                  {HERO_BADGES.map(({ icon: Icon, color, text, extra = "" }) => (
                    <div
                      key={text}
                      className={`flex items-center gap-2 bg-[#0f172a]/40 p-3 rounded-lg border border-[#334155]/50 ${extra}`}
                    >
                      <Icon className={`h-5 w-5 shrink-0 ${color}`} />
                      <span className="text-xs sm:text-sm font-medium">{text}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 pt-4">
                  <Wa
                    text={MSG.check}
                    place="hero_main_cta"
                    className="group relative bg-[#10b981] hover:bg-[#059669] text-white! text-lg font-black px-6 sm:px-8 py-5 rounded-2xl shadow-2xl hover:shadow-[#10b981]/50 transition transform hover:scale-[1.02] flex items-center justify-center gap-3 w-full sm:w-auto sm:min-w-[380px]"
                  >
                    <WhatsAppIcon className="h-8 w-8 shrink-0" />
                    <span className="text-right leading-tight">
                      فحص علامتك مجاناً الآن
                      <span className="block text-xs font-bold text-[#d1fae5]">النتيجة في أقل من 24 ساعة</span>
                    </span>
                    <ArrowLeft className="h-4 w-4 opacity-0 group-hover:opacity-100 transition mr-auto" />
                  </Wa>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 text-xs text-[#cbd5e1]">
                    {["بلا التزام", "جواب فوري", "خبراء قانونيون"].map((t) => (
                      <span key={t} className="flex items-center gap-1">
                        <Check className="h-3.5 w-3.5 text-[#34d399]" /> {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lead form */}
              <div className="lg:col-span-5 scroll-mt-24" id="lead-form">
                <div className="bg-white rounded-2xl p-5 pt-7 sm:p-8 shadow-2xl text-[#0f172a] border border-[#f1f5f9] relative">
                  <div className="bg-[#f59e0b] text-white! text-xs font-extrabold uppercase px-3 py-1 rounded-full absolute -top-3 right-6 shadow">
                    عـرض خـاص
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#1e3a8a] mb-2 text-center">
                    احجز فحص علامتك المجاني الآن
                  </h2>
                  <p className="text-[#64748b] text-xs sm:text-sm text-center mb-6">
                    أدخل معلوماتك وسيتصل بك مستشارنا القانوني خلال دقائق
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold text-[#334155] mb-1">
                        الاسم الكامل / اسم الشركة <span className="text-[#ef4444]">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute right-3 top-3.5 h-4 w-4 text-[#94a3b8]" />
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={form.name}
                          onChange={setField("name")}
                          placeholder="مثال: يوسف العلمي / شركة النور"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="phoneNumber" className="block text-xs font-bold text-[#334155] mb-1">
                        رقم الهاتف (واتساب) <span className="text-[#ef4444]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute right-3 top-3.5 h-4 w-4 text-[#94a3b8]" />
                        <input
                          id="phoneNumber"
                          type="tel"
                          inputMode="tel"
                          required
                          dir="ltr"
                          value={form.phone}
                          onChange={setField("phone")}
                          placeholder="06XXXXXXXX"
                          className={`${inputCls} text-right`}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="brandName" className="block text-xs font-bold text-[#334155] mb-1">
                        اسم العلامة التجارية / اللوغو <span className="text-[#ef4444]">*</span>
                      </label>
                      <div className="relative">
                        <Tag className="absolute right-3 top-3.5 h-4 w-4 text-[#94a3b8]" />
                        <input
                          id="brandName"
                          type="text"
                          required
                          value={form.brand}
                          onChange={setField("brand")}
                          placeholder="مثال: MyBrand / المتجر الذهبي"
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-xs font-bold text-[#334155] mb-1">المدينة</label>
                      <div className="relative">
                        <MapPin className="absolute right-3 top-3.5 h-4 w-4 text-[#94a3b8]" />
                        <input
                          id="city"
                          type="text"
                          value={form.city}
                          onChange={setField("city")}
                          placeholder="الرباط، الدار البيضاء، طنجة..."
                          className={inputCls}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#1e3a8a] hover:bg-[#1e3a8a] text-white! font-black text-base py-4 rounded-xl shadow-lg hover:shadow-[#1e3a8a]/30 transition flex items-center justify-center gap-2 mt-2"
                    >
                      <span>إرسال الطلب واستلام الاستشارة</span>
                      <Send className="h-4 w-4" />
                    </button>

                    <p className="text-[11px] text-[#94a3b8] text-center flex items-center justify-center gap-1">
                      <Lock className="h-3 w-3 shrink-0 text-[#059669]" />
                      <span>بياناتك محمية بنسبة 100% وفق القوانين الجاري بها العمل</span>
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust numbers */}
        <section className="bg-white py-10 border-b border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
              {STATS.map((s) => (
                <div key={s.l} className="p-4 rounded-xl bg-[#f8fafc] border border-[#f1f5f9]">
                  <div className={`text-3xl sm:text-4xl font-black mb-1 ${s.c}`}>{s.v}</div>
                  <div className="text-xs sm:text-sm font-bold text-[#475569]">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client logos : défilement infini */}
        <section className="py-10 bg-[#f8fafc] border-b border-[#e2e8f0] overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-bold text-[#64748b] uppercase tracking-widest mb-8">
              علامات تجارية وثقت فينا لحماية اسمها
            </p>
          </div>

          <div className="relative w-full" dir="ltr">
            {/* Dégradés sur les bords */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#f8fafc] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#f8fafc] to-transparent" />

            <div className="flex w-max gap-6 py-2 animate-marquee-rtl motion-reduce:animate-none hover:[animation-play-state:paused]">
              {marqueeItems.map((item, idx) => (
                <a
                  key={`${item.id}-${idx}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="rtl"
                  onClick={() => track("brand_click", { brand_name: item.name })}
                  className="group relative w-[220px] sm:w-[260px] shrink-0 overflow-hidden rounded-3xl bg-white border border-[#e2e8f0] shadow-sm hover:border-[#d97706]/60 hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/3.6] w-full bg-[#f8fafc] flex items-center justify-center p-6 sm:p-8 overflow-hidden">
                    {item.logoUrl ? (
                      <img
                        src={item.logoUrl}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-3xl sm:text-4xl font-black tracking-widest text-[#1e3a8a]/80 group-hover:text-[#d97706] transition-colors" dir="ltr">
                        {item.logoType}
                      </span>
                    )}

                    <span className="absolute top-3.5 left-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 border border-[#e2e8f0] text-[#1e3a8a] shadow-sm transition-all duration-300 group-hover:bg-[#1e3a8a] group-hover:text-white! group-hover:border-[#1e3a8a]">
                      <ArrowUpLeft className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="border-t border-[#e2e8f0] bg-white px-5 py-4 text-center">
                    <h3 className="text-sm font-bold tracking-wide text-[#1e3a8a] group-hover:text-[#d97706] transition-colors">
                      {item.name}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-[#d97706] uppercase tracking-widest bg-[#fffbeb] px-3 py-1 rounded-full">
                شهادات زبنائنا
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1e3a8a] mt-3">أكثر من 500 مقاول حمى علامته معنا</h2>
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="flex text-[#fbbf24]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-bold text-[#475569]">تقييم ممتاز من زبنائنا</span>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.n} className="bg-[#f8fafc] rounded-2xl p-6 border border-[#f1f5f9] relative">
                  <Quote className="absolute top-4 left-4 h-8 w-8 text-[#1e3a8a]/10" />
                  <div className="flex text-[#fbbf24] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-[#334155] text-sm leading-relaxed mb-4">&quot;{t.t}&quot;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1e3a8a]/10 text-[#1e3a8a] rounded-full flex items-center justify-center font-black">
                      {t.l}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1e293b]">{t.n}</div>
                      <div className="text-xs text-[#64748b]">{t.r}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Risks */}
        <section className="py-16 bg-[#f8fafc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-black text-[#1e3a8a] mb-4">
                لماذا يُعتبر تسجيل العلامة التجارية أمراً عاجلاً ومصيراً لشركتك؟
              </h2>
              <p className="text-[#475569] text-sm sm:text-base">
                عدم حماية اسم مشروعك أو اللوغو الخاص بك يجعلك عرضة لمخاطر قانونية ومالية كبيرة قد تهدم جهود سنوات في لحظة.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {RISKS.map(({ icon: Icon, box, ic, t, d }) => (
                <div key={t} className={`bg-white p-6 rounded-2xl border ${box} shadow-sm hover:shadow-md transition`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${ic}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0f172a] mb-2">{t}</h3>
                  <p className="text-[#475569] text-sm leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold text-[#d97706] uppercase tracking-widest bg-[#fffbeb] px-3 py-1 rounded-full">
                سهولة وسرعة الإجراءات
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1e3a8a] mt-2">4 خطوات بسيطة لحماية علامتك التجارية</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {STEPS.map((s, i) => (
                <div key={s.t} className="relative bg-[#f8fafc] p-6 rounded-2xl border border-[#f1f5f9] text-center">
                  <div
                    className={`w-10 h-10 text-white! font-black text-lg rounded-full flex items-center justify-center mx-auto mb-4 ${
                      i === STEPS.length - 1 ? "bg-[#059669]" : "bg-[#1e3a8a]"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#0f172a] mb-2">{s.t}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 bg-[#0f172a] text-white!">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-black text-[#fbbf24] mb-4">ما الذي يميّز خدمة Service Marque؟</h2>
              <p className="text-[#cbd5e1] text-sm sm:text-base">
                نحن نوفر لك حلولاً كاملة وموثوقة تغنيك عن الاستشارات المكلفة والمتاعب الإدارية.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map(({ icon: Icon, t, d }) => (
                <div key={t} className="bg-[#1e293b]/80 p-6 rounded-2xl border border-[#334155]">
                  <Icon className="h-7 w-7 text-[#fbbf24] mb-4" />
                  <h3 className="text-lg font-bold text-white! mb-2">{t}</h3>
                  <p className="text-[#cbd5e1] text-xs sm:text-sm leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-[#1e3a8a] uppercase tracking-widest bg-[#eff6ff] px-3 py-1 rounded-full">
                باقات شفافة وبسيطة
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1e3a8a] mt-3">أسعار واضحة شاملة لرسوم OMPIC</h2>
              <p className="text-[#64748b] text-sm mt-2">لا توجد مصاريف خفية. السعر يشمل أتعابنا والرسوم الرسمية للمكتب المغربي.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {PACKAGES.map((p) => (
                <div
                  key={p.id}
                  className={
                    p.featured
                      ? "bg-white rounded-3xl p-8 border-2 border-[#1e3a8a] shadow-2xl flex flex-col relative overflow-hidden transform md:-translate-y-4 md:scale-105 z-10"
                      : "bg-white rounded-3xl p-8 border border-[#e2e8f0] shadow-sm hover:shadow-xl transition-all flex flex-col relative overflow-hidden group"
                  }
                >
                  {p.featured && (
                    <div className="absolute top-0 left-0 right-0 bg-[#1e3a8a] text-white! text-center text-[10px] font-black py-1 uppercase tracking-widest">
                      الأكثر طلباً
                    </div>
                  )}
                  <div className={`mb-6 ${p.featured ? "pt-4" : ""}`}>
                    <h3 className="text-xl font-bold text-[#0f172a]">{p.name}</h3>
                    <p className="text-[#64748b] text-xs mt-1">{p.sub}</p>
                  </div>
                  <div className="mb-8">
                    <span className="text-4xl font-black text-[#1e3a8a]">{p.price}</span>{" "}
                    <span className="text-[#64748b] font-bold">درهم</span>
                    <div className="text-[10px] text-[#059669] font-bold mt-1 bg-[#ecfdf5] inline-block px-2 py-0.5 rounded">
                      شاملة لرسوم OMPIC
                    </div>
                  </div>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {p.features.map((f) => {
                      const Icon = f.icon || Check;
                      return (
                        <li
                          key={f.t}
                          className={`flex items-start gap-3 text-sm ${
                            f.off
                              ? "text-[#cbd5e1] line-through"
                              : f.bold
                              ? "text-[#334155] font-bold"
                              : "text-[#475569]"
                          }`}
                        >
                          {!f.off && <Icon className={`mt-1 h-4 w-4 shrink-0 ${f.ic || "text-[#10b981]"}`} />}
                          <span>{f.t}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <Wa
                    text={p.msg}
                    place={`pricing_${p.id}`}
                    className={
                      p.featured
                        ? "w-full py-4 px-6 rounded-xl bg-[#1e3a8a] text-white! font-black text-center shadow-lg shadow-[#1e3a8a]/40 hover:bg-[#1e3a8a] transition"
                        : "w-full py-3 px-6 rounded-xl border-2 border-[#1e3a8a] text-[#1e3a8a] font-bold text-center hover:bg-[#1e3a8a] hover:text-white! transition"
                    }
                  >
                    {p.cta}
                  </Wa>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="py-16 bg-[#f8fafc]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-black text-[#1e3a8a] mb-3">التسجيل بنفسك أم مع خبراء سيرفيس مارك؟</h2>
              <p className="text-[#475569] text-sm sm:text-base">
                قارن بنفسك: أخطاء بسيطة قد تكلفك خسارة الرسوم وخسارة العلامة نفسها.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#fecaca] relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#fee2e2] text-[#dc2626] rounded-xl flex items-center justify-center shrink-0">
                    <UserX className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-[#1e293b]">التسجيل بنفسك (بنفسك)</h3>
                    <p className="text-xs text-[#dc2626] font-bold">مخاطرة عالية</p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {DIY_POINTS.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-[#475569]">
                      <X className="mt-1 h-4 w-4 shrink-0 text-[#ef4444]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 border-2 border-[#6ee7b7] shadow-xl relative">
                <div className="absolute -top-3 right-6 bg-[#059669] text-white! text-[10px] font-black px-3 py-1 rounded-full uppercase">
                  الاختيار الذكي
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#d1fae5] text-[#059669] rounded-xl flex items-center justify-center shrink-0">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-[#1e293b]">مع خبراء سيرفيس مارك</h3>
                    <p className="text-xs text-[#059669] font-bold">راحة البال 100%</p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {PRO_POINTS.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-sm text-[#334155] font-medium">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#10b981]" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="text-center mt-10">
              <Wa
                text={MSG.withUs}
                place="comparison_cta"
                className="inline-flex items-center justify-center gap-3 bg-[#10b981] hover:bg-[#059669] text-white! font-black text-base sm:text-lg px-6 sm:px-10 py-4 rounded-xl shadow-xl hover:shadow-[#10b981]/40 transition transform hover:scale-105 w-full sm:w-auto"
              >
                <WhatsAppIcon className="h-7 w-7 shrink-0" />
                <span>احمِ علامتك الآن - فحص مجاني</span>
              </Wa>
              <p className="text-xs text-[#64748b] mt-3">تظهر النتيجة في أقل من 24 ساعة</p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-black text-[#1e3a8a] mb-2">
                الأسئلة الأكثر تداولاً حول تسجيل العلامة التجارية
              </h2>
              <p className="text-[#64748b] text-sm">إجابات مباشرة عن كل ما تود معرفته قبل البدء في الإجراءات</p>
            </div>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <details
                  key={f.q}
                  onToggle={(e) => e.currentTarget.open && track("faq_open", { question: f.q })}
                  className="bg-[#f8fafc] p-5 rounded-xl border border-[#e2e8f0] group"
                >
                  <summary className="font-bold text-[#1e293b] cursor-pointer flex justify-between items-center gap-3 text-sm sm:text-base">
                    <span>{f.q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#94a3b8] group-open:rotate-180 transition" />
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-[#475569] leading-relaxed border-t border-[#e2e8f0] pt-3">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom conversion banner */}
        <section className="bg-gradient-to-r from-[#1e3a8a] to-[#1e3a8a] text-white! py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-4xl font-black mb-4">كل يوم تأخير = فرصة لمنافس يسجل اسمك قبلك!</h2>
            <p className="text-[#e2e8f0] text-base max-w-2xl mx-auto mb-4">
              فحص الأسبقية مجاني الآن لفترة محدودة. تُعطى الحماية القانونية من يوم وساعة الإيداع — كلما أسرعت، كنت أأمن.
            </p>
            <div className="inline-flex items-center gap-2 bg-[#f59e0b]/20 border border-[#fbbf24]/40 text-[#fcd34d] text-xs sm:text-sm font-bold px-4 py-2 rounded-full mb-8">
              <Flame className="h-4 w-4 shrink-0" />
              <span>عرض الشهر: استشارة قانونية + فحص أولي = 0 درهم</span>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 items-center">
              <Wa
                text={MSG.register}
                place="bottom_banner"
                className="bg-[#10b981] hover:bg-[#059669] text-white! font-black text-lg px-8 sm:px-10 py-5 rounded-2xl shadow-2xl hover:shadow-[#10b981]/50 transition transform hover:scale-105 flex items-center gap-3 w-full sm:w-auto sm:min-w-[340px] justify-center"
              >
                <WhatsAppIcon className="h-9 w-9 shrink-0" />
                <span className="text-right leading-tight">
                  تحدث مع مستشار قانوني الآن
                  <span className="block text-xs font-bold text-[#d1fae5]">متاح الآن - جواب في دقائق</span>
                </span>
              </Wa>
              <Tel
                place="bottom_banner"
                className="bg-white/10 hover:bg-white/20 text-white! border-2 border-white/30 font-bold text-lg px-8 py-5 rounded-2xl transition flex items-center justify-center gap-3 w-full sm:w-auto"
              >
                <Phone className="h-5 w-5 text-[#fbbf24]" />
                <span>{PHONE_LABEL}</span>
              </Tel>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-[#020617] text-[#94a3b8] py-8 pb-24 sm:pb-8 border-t border-[#1e293b] text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-right">
            <div>
              <p className="font-bold text-[#e2e8f0]">ServiceMarque.ma - سيرفيس مارك لحماية الملكية الصناعية بالمغرب</p>
              <p className="text-[11px] mt-1">الرباط - الدار البيضاء، المملكة المغربية | هاتف: {PHONE_TEL}</p>
            </div>
            <p>© 2026 جميع الحقوق محفوظة لـ ServiceMarque.ma</p>
          </div>
        </footer>

        {/* Floating WhatsApp */}
        <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2">
          <Wa
            text={MSG.register}
            place="floating_button"
            className="pulse-whatsapp bg-[#10b981] hover:bg-[#059669] text-white! rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-2 transition"
          >
            <WhatsAppIcon className="h-6 w-6" />
            <span className="hidden sm:block text-sm font-black">فحص مجاني</span>
          </Wa>
        </div>
      </div>
    </>
  );
}