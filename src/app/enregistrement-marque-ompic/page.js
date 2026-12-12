"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Award,
  Check,
  ChevronDown,
  CircleCheck,
  CircleX,
  Clock,
  FileCheck,
  FileSignature,
  Lock,
  MessageCircle,
  PhoneCall,
  Search,
  SearchCheck,
  Send,
  Shield,
  ShieldCheck,
  Star,
  Tag,
  TriangleAlert,
  X,
} from "lucide-react";
import WhatsAppButton from "@/components/WhatsAppButton";

/* =========================================
   DATA
========================================= */

const WHATSAPP_NUMBER = "212671790556";
const PHONE_LABEL = "+212 671 79 05 56";
const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

const HERO_POINTS = [
  { icon: CircleCheck, text: "شهادة ملكية رسمية صالحة لـ 10 سنوات" },
  { icon: FileCheck, text: "تسعيرة شفافة شاملة لرسوم OMPIC" },
  { icon: SearchCheck, text: "فحص لفظي وبصري لتفادي رفض الملف" },
  { icon: Shield, text: "حماية وتصدٍّ للاعتراضات خلال النشر" },
];

const INDIVIDUAL_POINTS = [
  "نسبة رفض تتجاوز 30% بسبب أخطاء اختيار فئات نيس (Nice Classification).",
  "غياب البحث الصوتي والبصري عن العلامات المشابهة المسجلة مسبقاً.",
  "ضياع الرسوم الإدارية المدفوعة لـ OMPIC في حالة رفض الطلب أو الاعتراض عليه.",
  "التنقل المتكرر والوقوف في طوابير الإدارات لمتابعة المسطرة.",
];

const AGENCY_POINTS = [
  "تدقيق قانوني مسبق (لفظي، صوتي وبصري) يضمن قبول الملف لدى OMPIC.",
  "حصر دقيق لفئات المنتجات والخدمات لحماية نشاطك الحالي والمستقبلي.",
  "صياغة مذكرات الدفاع والرد على الاعتراضات مجاناً خلال فترة النشر (3 أشهر).",
  "إجراءات 100% عن بعد وتوصيل شهادة الملكية النهائية إلى باب مقاولتك.",
];

const PACKAGES = [
  {
    id: "starter",
    tag: "للمقاول الذاتي",
    en: "Starter",
    title: "باقة البداية",
    desc: "حجز وحماية الاسم التجاري للشركة فقط (علامة لفظية).",
    price: "1490",
    value: "باقة البداية (الاسم فقط) - 1490 درهم",
    cta: "اختر باقة البداية",
    features: [
      { t: "فحص أولي لمدى توفر الاسم" },
      { t: "حماية الاسم التجاري فقط" },
      { t: "إدراج في فئة واحدة (1 Classe)" },
      { t: "إيداع رسمي في 48 ساعة + وصل الإيداع" },
      { t: "تسجيل الشعار البصري (Logo)", off: true },
    ],
  },
  {
    id: "business",
    featured: true,
    tag: "حماية ثنائية متكاملة",
    en: "Business",
    title: "باقة الأعمال",
    desc: "تسجيل وحماية الاسم التجاري + الشعار البصري (Logo).",
    price: "2490",
    value: "باقة الأعمال (الاسم + الشعار) - 2490 درهم",
    cta: "ابدأ التسجيل بباقة الأعمال",
    features: [
      { t: "تحليل أسبقية لفظي وبصري معمق" },
      { t: "حماية الاسم التجاري + الشعار (Logo)" },
      { t: "إدراج في حتى 3 فئات مختلفة" },
      { t: "الرد على الاعتراضات مجاناً" },
      { t: "توصيل شهادة الملكية لعنوان مقاولتك" },
    ],
  },
  {
    id: "premium",
    tag: "معالجة مستعجلة",
    en: "Premium",
    title: "باقة التميز",
    desc: "إيداع مستعجل في 24 ساعة مع مراقبة نشطة ضد التقليد.",
    price: "3990",
    value: "باقة التميز (حماية شاملة مستعجلة) - 3990 درهم",
    cta: "اختر باقة التميز",
    features: [
      { t: "بحث شامل (لفظي، بصري وصوتي)" },
      { t: "حماية الاسم + الشعار + الرمز" },
      { t: "إدراج في حتى 3 فئات مختلفة" },
      { t: "أولوية الإيداع لدى OMPIC في 24 ساعة" },
      { t: "مراقبة نشطة للسجلات لمدة 12 شهراً" },
    ],
  },
];

const PACKAGE_OPTIONS = [
  { value: PACKAGES[1].value, label: "الاسم التجاري + الشعار (الأكثر طلباً - 2490 DH)" },
  { value: PACKAGES[0].value, label: "الاسم التجاري فقط (1490 DH)" },
  { value: PACKAGES[2].value, label: "باقة التميز المستعجلة + مراقبة (3990 DH)" },
  { value: "استشارة مجانية أولاً", label: "غير متأكد - أريد استشارة مجانية أولاً" },
];

const STEPS = [
  { icon: Search, title: "الفحص المجاني للأسبقية", text: "نتحقق من خلو سجلات OMPIC من أي علامة مطابقة أو مشابهة لاسمك لتفادي الرفض." },
  { icon: FileSignature, title: "التوكيل والوثائق", text: "ترسل لنا نسخة البطاقة الوطنية (أو السجل التجاري للشركات) وتوقع عقد التوكيل عن بعد." },
  { icon: Send, title: "الإيداع الرسمي (48 ساعة)", text: "نودع ملفك لدى OMPIC ونؤدي الرسوم نيابة عنك، وتتوصل بوصل الإيداع الرسمي فوراً." },
  { icon: Award, title: "شهادة الملكية (10 سنوات)", text: "نراقب الملف خلال فترة النشر ونرسل لك شهادة التسجيل الرسمية صالحة لعشر سنوات." },
];

const FAQS = [
  {
    q: "هل يجب أن أتوفر على شركة (SARL) لتسجيل علامة تجارية؟",
    a: "لا، يمكنك تسجيل علامتك التجارية بصفتك شخصاً ذاتياً (بالبطاقة الوطنية CIN فقط) أو كمقاول ذاتي، ويمكنك لاحقاً نقل ملكيتها لشركتك عند تأسيسها. وإذا كانت لديك شركة (SARL / SA) يتم التسجيل باسمها عبر السجل التجاري (Modèle J).",
  },
  {
    q: "ما الفرق بين حجز الاسم في السجل التجاري (Certificat Négatif) وتسجيل العلامة؟",
    a: "الشهادة السلبية (Certificat Négatif) تمنحك فقط الحق في التسمية القانونية للشركة بالسجل التجاري، لكنها لا تمنع المنافسين من استخدام نفس الاسم أو الشعار على المنتجات أو المتاجر الإلكترونية. تسجيل العلامة لدى OMPIC هو الوحيد الذي يمنحك الملكية الحصرية والحماية القضائية.",
  },
  {
    q: "هل الأسعار المعروضة تشمل فعلاً رسوم OMPIC أم هناك مصاريف إضافية؟",
    a: "نعم، جميع الباقات المعروضة (1490 درهم، 2490 درهم، 3990 درهم) هي أسعار نهائية وشاملة لأتعاب الوكالة بالإضافة إلى جميع الرسوم الإدارية والضريبية المستحقة للمكتب المغربي للملكية الصناعية والتجارية (OMPIC) مع فاتورة رسمية.",
  },
  {
    q: "متى تصبح علامتي التجارية محمية قانونياً؟",
    a: "تبدأ الحماية القانونية بالأسبقية منذ لحظة إيداع الملف واستلام وصل الإيداع (Récépissé de Dépôt) خلال 24 إلى 48 ساعة، وتستمر صلاحية شهادة التسجيل النهائية لمدة 10 سنوات قابلة للتجديد.",
  },
];

// RESPONSIVE: text-base sur mobile (16px) pour éviter le zoom automatique d'iOS au focus
const inputCls =
  "input-luxury !rounded-[var(--radius-md)] !py-3 !text-base sm:!text-sm font-medium bg-white";
const labelCls = "block font-heading text-[11px] font-semibold text-walnut/80 mb-1.5";

/* =========================================
   PAGE
========================================= */

export default function BrandRegistrationLanding() {
  const [form, setForm] = useState({
    brand: "",
    pkg: PACKAGE_OPTIONS[0].value,
    name: "",
    phone: "",
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const selectPackage = (value) => {
    setForm((f) => ({ ...f, pkg: value }));
    document.getElementById("check-brand")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("brandName")?.focus({ preventScroll: true }), 600);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message =
      `السلام عليكم فريق ServiceMarque، أود فحص وتسجيل علامتي التجارية:\n\n` +
      `🏷️ *اسم العلامة:* ${form.brand.trim()}\n` +
      `📦 *الباقة المختارة:* ${form.pkg}\n` +
      `👤 *الاسم الكامل:* ${form.name.trim()}\n` +
      `📱 *رقم الهاتف:* ${form.phone.trim()}`;

    // Suivi de conversion Google Ads (remplacer l'ID)
    if (typeof window.gtag === "function") {
      window.gtag("event", "conversion", { send_to: "AW-XXXXXXXXX/XXXXXXXXXXX" });
    }

    // Ouverture immédiate (évite le blocage des popups par les navigateurs)
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    setModalOpen(true);
  };

  return (
    // RESPONSIVE: overflow-x-clip évite tout scroll horizontal sans casser le header sticky
    <main dir="rtl" className="bg-ivory scroll-smooth overflow-x-clip selection:bg-forest selection:text-ivory">
      {/* 01. Barre de confiance */}
      <div className="bg-forest text-ivory border-b border-ivory/10 px-3 sm:px-4 py-2.5">
        <div className="container-luxury flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center text-[11px] sm:text-[13px]">
          <span className="flex items-center gap-1.5 font-heading font-medium text-copper">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            تمثيل قانوني وإيداع رسمي لدى OMPIC
          </span>
          <span className="font-arabic text-ivory/80">فحص مجاني لتوفر اسم علامتك التجارية قبل الدفع</span>
          <span className="hidden md:flex items-center gap-1.5 font-heading font-medium text-copper">
            <Clock className="h-4 w-4" />
            إيداع الملف في 24 إلى 48 ساعة
          </span>
        </div>
      </div>

      {/* 02. Header minimal (sans menu : page d'atterrissage Google Ads) */}
      <header className="sticky top-0 z-40 border-b border-border bg-ivory/90 backdrop-blur-md">
        <div className="container-luxury flex h-16 sm:h-20 items-center justify-between gap-2">
          {/* Logo */}
          <Link
            href="/enregistrement-marque-ompic"
            className="group relative flex h-10 w-28 min-[400px]:w-36 sm:w-50 shrink-0 items-center gap-3"
          >
            <div className="">
              <Image
                src="/images/ServiceMarqueLogo.png"
                fill
                priority
                sizes="(max-width: 400px) 112px, (max-width: 640px) 144px, 200px"
                className="object-contain object-right"
                alt="Service Marque Logo"
              />
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={waLink("السلام عليكم، أريد الاستفسار حول تسجيل علامة تجارية")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost hidden! sm:inline-flex! !py-2.5"
            >
              <PhoneCall className="h-4 w-4 text-copper" />
              <span dir="ltr">{PHONE_LABEL}</span>
            </a>
            <a
              href="#check-brand"
              className="btn btn-secondary !gap-1.5 !px-3 sm:!px-6 !py-2.5 !text-xs sm:!text-[13px] whitespace-nowrap"
            >
              <span>افحص علامتك مجاناً</span>
              <ArrowLeft className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* 03. Hero + formulaire de capture */}
      <section className="relative overflow-hidden bg-forest text-ivory pt-8 pb-14 sm:pt-16 sm:pb-24">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-copper/15 blur-3xl" />
        <div className="container-luxury relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-5 sm:space-y-6"
            >
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-copper/40 bg-copper/15 px-3 sm:px-4 py-1.5 font-heading text-[11px] leading-snug sm:text-xs text-copper">
                <span className="h-2 w-2 shrink-0 rounded-full bg-copper motion-safe:animate-ping" />
                متاح للمقاولات (SARL) والمقاولين الذاتيين والأفراد
              </span>

              <h1 className="heading-display text-[28px] min-[400px]:text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.4] sm:leading-[1.35] text-ivory">
                سجّل واحمِ علامتك التجارية رسمياً لدى OMPIC في 48 ساعة
              </h1>

              <p className="text-body max-w-2xl text-sm sm:text-base text-ivory/80">
                لا تترك اسم شركتك أو شعارك عرضة للسرقة أو التقليد. نتكفل نيابة عنك بالبحث القانوني عن
                الأسبقية، تحديد فئات نيس، وإيداع الملف رسمياً عن بعد دون الحاجة لتنقلك.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                {HERO_POINTS.map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 rounded-[var(--radius-md)] border border-ivory/10 bg-ivory/5 p-3"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-copper/20 text-copper">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-arabic text-[13px] sm:text-sm font-medium text-ivory/95">{text}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-ivory/10 pt-5">
                <div className="flex text-copper">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="font-heading text-sm font-bold">4.9/5</span>
                <span className="font-arabic text-xs text-ivory/60">(+450 مقاولة مغربية تم تسجيل علامتها)</span>
              </div>
            </motion.div>

            {/* Formulaire */}
            <motion.div
              id="check-brand"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 scroll-mt-24 sm:scroll-mt-28"
            >
              <div className="relative rounded-[var(--radius-xl)] bg-ivory p-5 pt-7 sm:p-8 text-foreground shadow-[var(--shadow-card)] border border-border">
                <span className="absolute -top-3.5 left-5 sm:left-6 rounded-full bg-copper px-4 py-1 font-heading text-[11px] font-bold text-white shadow-md">
                  خدمة فحص مجانية 100%
                </span>

                <h2 className="heading-display text-[22px] sm:text-[28px] text-forest leading-snug">
                  تحقق من توفر علامتك الآن
                </h2>
                <p className="font-arabic mt-2 mb-5 sm:mb-6 text-xs sm:text-[13px] leading-relaxed text-walnut/70">
                  أدخل اسم علامتك وسيتواصل معك مستشارنا بنتيجة الفحص في قواعد بيانات OMPIC خلال أقل من ساعة.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="brandName" className={labelCls}>اسم العلامة التجارية المقترح *</label>
                    <div className="relative">
                      <input
                        id="brandName"
                        type="text"
                        required
                        value={form.brand}
                        onChange={setField("brand")}
                        placeholder="مثال: Atlas Tech / أطلنتيك فود..."
                        className={`${inputCls} !pl-10`}
                      />
                      <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut/40" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="packageChoice" className={labelCls}>نوع الحماية المطلوبة *</label>
                    <select id="packageChoice" value={form.pkg} onChange={setField("pkg")} className={`${inputCls} truncate`}>
                      {PACKAGE_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-3">
                    <div>
                      <label htmlFor="clientName" className={labelCls}>الاسم الكامل *</label>
                      <input
                        id="clientName"
                        type="text"
                        required
                        value={form.name}
                        onChange={setField("name")}
                        placeholder="الاسم والنسب"
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="clientPhone" className={labelCls}>رقم الهاتف / واتساب *</label>
                      <input
                        id="clientPhone"
                        type="tel"
                        inputMode="tel"
                        required
                        dir="ltr"
                        value={form.phone}
                        onChange={setField("phone")}
                        placeholder="06 XX XX XX XX"
                        className={`${inputCls} text-right`}
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary w-full !px-4 !py-4 !text-[13px] sm:!text-sm">
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    <span>احصل على نتيجة الفحص عبر واتساب</span>
                  </button>

                  <p className="flex items-center justify-center gap-2 text-center font-arabic text-[11px] text-walnut/60">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-copper" />
                    سرية تامة لاسم مشروعك وفق القانون المغربي 09-08
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 04. Comparaison */}
      <section className="section-padding !py-12 sm:!py-20 bg-secondary/50 border-b border-border">
        <div className="container-luxury max-w-5xl">
          <div className="mx-auto mb-10 sm:mb-12 max-w-3xl text-center">
            <span className="section-label mb-3">لماذا تختار ServiceMarque؟</span>
            <h2 className="heading-display text-[26px] sm:text-4xl text-forest leading-[1.4] sm:leading-[1.35]">
              الفرق بين الإيداع الفردي والإيداع عبر خبرائنا
            </h2>
            <p className="text-body mt-3 text-sm sm:text-base text-walnut/80">
              السجل التجاري (Certificat Négatif) لا يحمي علامتك التجارية! الحماية القانونية تتم حصرياً عبر
              تسجيل العلامة لدى OMPIC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8 items-stretch">
            <div className="rounded-[var(--radius-xl)] border border-border bg-white/85 p-5 sm:p-10">
              <div className="mb-6 flex flex-col items-start gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-red-500/10 text-red-600">
                    <TriangleAlert className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-walnut/85">الإيداع الفردي بدون خبرة</h3>
                </div>
                <span className="shrink-0 rounded-full bg-red-500/10 px-3 py-1 font-heading text-[11px] font-medium text-red-700">
                  مخاطرة عالية
                </span>
              </div>
              <ul className="space-y-4">
                {INDIVIDUAL_POINTS.map((pt) => (
                  <li key={pt} className="flex items-start gap-3.5">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-600">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-arabic text-sm leading-relaxed text-walnut/80">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-[var(--radius-xl)] border-2 border-copper bg-forest p-5 sm:p-10 text-ivory shadow-[var(--shadow-card)]">
              <div className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-copper/20 blur-3xl" />
              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between gap-3 border-b border-ivory/15 pb-5">
                  <div>
                    <span className="mb-1 block font-heading text-[11px] text-copper">الخيار الآمن والمضمون</span>
                    <h3 className="font-display text-lg sm:text-2xl font-bold">الإنابة عبر ServiceMarque</h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-copper/40 bg-copper/20 text-copper">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                </div>
                <ul className="space-y-4">
                  {AGENCY_POINTS.map((pt) => (
                    <li key={pt} className="flex items-start gap-3.5">
                      <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-arabic text-sm leading-relaxed text-ivory/95">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. Tarifs */}
      <section id="pricing" className="section-padding !py-12 sm:!py-20">
        <div className="container-luxury">
          <div className="mx-auto mb-12 sm:mb-14 max-w-3xl text-center">
            <span className="section-label mb-3">تسعيرة شفافة بدون مفاجآت</span>
            <h2 className="heading-display text-[26px] sm:text-4xl text-forest leading-[1.4] sm:leading-[1.35]">
              باقات شاملة لأتعاب الوكالة ورسوم OMPIC
            </h2>
            <p className="text-body mt-3 text-sm sm:text-base text-walnut/80">
              جميع الأسعار نهائية وتشمل الواجبات الإدارية والضريبية للمكتب المغربي للملكية الصناعية والتجارية.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-8 items-stretch">
            {PACKAGES.map((p) => {
              const dark = p.featured;
              return (
                <div
                  key={p.id}
                  className={
                    dark
                      ? "relative flex flex-col justify-between rounded-[var(--radius-xl)] border-2 border-copper bg-forest p-6 sm:p-8 text-ivory shadow-[var(--shadow-card)] lg:-translate-y-3"
                      : "flex flex-col justify-between rounded-[var(--radius-xl)] border border-border bg-white p-6 sm:p-8 shadow-[var(--shadow-soft)]"
                  }
                >
                  {dark && (
                    <span className="absolute -top-3.5 right-6 rounded-full bg-copper px-4 py-1 font-heading text-[11px] font-bold text-white shadow">
                      الأكثر اختياراً من الشركات
                    </span>
                  )}

                  <div>
                    <div className="mb-4 mt-1 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 font-heading text-[11px] font-medium ${
                          dark ? "bg-ivory/10 text-copper" : "bg-secondary text-walnut"
                        }`}
                      >
                        {p.tag}
                      </span>
                      <span className={`font-heading text-[11px] ${dark ? "text-ivory/50" : "text-walnut/40"}`}>{p.en}</span>
                    </div>

                    <h3 className={`font-display text-2xl font-bold ${dark ? "text-ivory" : "text-forest"}`}>{p.title}</h3>
                    <p className={`font-arabic mt-1 text-xs ${dark ? "text-ivory/70" : "text-walnut/60"}`}>{p.desc}</p>

                    <div className={`my-6 border-b pb-6 ${dark ? "border-ivory/10" : "border-border"}`}>
                      <div className="flex items-baseline gap-1.5">
                        <span className={`font-heading text-4xl font-bold ${dark ? "text-copper" : "text-forest"}`}>{p.price}</span>
                        <span className={`font-arabic text-base font-semibold ${dark ? "text-ivory/80" : "text-walnut/70"}`}>درهم</span>
                      </div>
                      <span className={`font-arabic mt-1 block text-xs ${dark ? "text-ivory/70" : "text-accent-hover"}`}>
                        شامل الرسوم والضرائب وواجبات OMPIC
                      </span>
                    </div>

                    <ul className="mb-8 space-y-3">
                      {p.features.map((f) => (
                        <li
                          key={f.t}
                          className={`flex items-start gap-2.5 font-arabic text-sm leading-relaxed ${
                            f.off ? "text-walnut/35 line-through" : dark ? "text-ivory/90" : "text-walnut/85"
                          }`}
                        >
                          {f.off ? (
                            <X className="mt-1 h-4 w-4 shrink-0" />
                          ) : (
                            <Check className={`mt-1 h-4 w-4 shrink-0 ${dark ? "text-copper" : "text-forest"}`} />
                          )}
                          <span>{f.t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectPackage(p.value)}
                    className={`btn w-full !py-3.5 !text-sm ${dark ? "btn-secondary" : "btn-outline"}`}
                  >
                    {p.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. Étapes (séquence réelle) */}
      <section className="section-padding !py-12 sm:!py-20 bg-secondary/50 border-y border-border">
        <div className="container-luxury">
          <div className="mx-auto mb-10 sm:mb-12 max-w-2xl text-center">
            <span className="section-label mb-3">مسطرة سريعة 100% عن بعد</span>
            <h2 className="heading-display text-[26px] sm:text-4xl text-forest leading-[1.4] sm:leading-[1.35]">
              كيف نحمي علامتك في 4 خطوات بسيطة؟
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-[var(--radius-lg)] border border-border bg-white p-6 sm:p-7 shadow-[var(--shadow-soft)] transition-colors duration-300 hover:border-copper/60"
              >
                <span className="pointer-events-none absolute -bottom-5 -left-2 select-none font-display text-[96px] font-bold leading-none text-forest/[0.04] transition-colors duration-500 group-hover:text-copper/[0.1]">
                  0{i + 1}
                </span>
                <div className="relative z-10">
                  <span
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border ${
                      i === STEPS.length - 1
                        ? "border-copper bg-copper text-white"
                        : "border-border bg-ivory text-copper"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display mb-2 text-xl font-bold text-forest">{title}</h3>
                  <p className="font-arabic text-sm leading-relaxed text-walnut/80">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. FAQ */}
      <section className="section-padding !py-12 sm:!py-20">
        <div className="container-luxury max-w-3xl">
          <div className="mb-8 sm:mb-10 text-center">
            <h2 className="heading-display text-[26px] sm:text-4xl text-forest leading-[1.4] sm:leading-[1.35]">
              أسئلة شائعة حول تسجيل العلامات بالمغرب
            </h2>
            <p className="font-arabic mt-2 text-sm text-walnut/70">إجابات واضحة من مستشارينا القانونيين</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className="overflow-hidden rounded-[var(--radius-md)] border border-border bg-white">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-3 sm:gap-4 px-4 sm:px-5 py-4 text-right transition-colors hover:bg-ivory"
                  >
                    <span className="font-display text-base sm:text-lg font-bold leading-snug text-forest">{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-copper transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="text-body border-t border-border px-4 sm:px-5 py-4 text-[13px] sm:text-sm text-walnut/80">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08. CTA final */}
      <section className="pb-16 sm:pb-24">
        <div className="container-luxury">
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-ivory/10 bg-forest p-6 py-10 sm:p-10 md:p-16 text-center text-ivory shadow-[var(--shadow-card)]">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-copper/25 blur-3xl" />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="heading-display mb-4 text-2xl sm:text-4xl font-bold text-ivory leading-[1.45] sm:leading-[1.4]">
                لا تنتظر حتى يسبقك منافس لتسجيل اسمك!
              </h2>
              <p className="font-arabic mb-8 text-sm sm:text-base leading-relaxed text-ivory/80">
                تواصل مع مستشارينا الآن عبر واتساب أو اطلب الفحص المجاني لعلامتك التجارية في أقل من دقيقة.
              </p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href="#check-brand" className="btn btn-secondary group w-full sm:w-auto !px-6 sm:!px-8 !py-4 !text-sm">
                  <span>ابدأ الفحص المجاني الآن</span>
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                </a>
                <a
                  href={waLink("السلام عليكم، أريد تسجيل علامتي التجارية")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full sm:w-auto !px-6 sm:!px-8 !py-4 !text-sm border border-ivory/25 bg-ivory/10 text-ivory hover:bg-ivory/20"
                >
                  <MessageCircle className="h-4 w-4 text-copper" />
                  <span>تحدث مع مستشار عبر واتساب</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 09. Footer */}
      {/* RESPONSIVE: pb-24 sur mobile pour que le bouton WhatsApp flottant ne cache pas le texte */}
      <footer className="border-t border-ivory/10 bg-black pt-8 pb-24 sm:py-8 text-xs text-ivory/60">
        <div className="container-luxury flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-right">
            <p className="font-arabic font-semibold leading-relaxed text-ivory">
              © 2026 ServiceMarque المغرب — وكالة متخصصة في مواكبة حماية العلامات التجارية.
            </p>
            <p className="font-arabic mt-1">الرباط • الدار البيضاء، المغرب | الإثنين - الجمعة: 09:00 - 18:00</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-arabic">
            <a href="https://servicemarque.ma/privacy" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ivory">
              سياسة الخصوصية (قانون 09-08)
            </a>
            <span aria-hidden>•</span>
            <a href="https://servicemarque.ma/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ivory">
              الموقع الرئيسي
            </a>
          </div>
        </div>
      </footer>

      {/* Bouton WhatsApp flottant */}
      <WhatsAppButton />

      {/* Modale de confirmation */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-forest/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[var(--radius-xl)] bg-ivory p-6 sm:p-8 text-center shadow-[var(--shadow-card)]"
            >
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-copper">
                <CircleCheck className="h-7 w-7" />
              </span>
              <h3 className="heading-display text-xl sm:text-2xl text-forest">تم فتح محادثة واتساب مع المستشار</h3>
              <p className="text-body mt-2 text-sm text-walnut/80">
                تم تجهيز بيانات علامتك التجارية. اضغط على «إرسال» في واتساب للحصول على نتيجة الفحص فوراً.
              </p>
              <button type="button" onClick={() => setModalOpen(false)} className="btn btn-primary mt-6 w-full">
                حسناً
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}