let lang = "ar";
let activeFilter = "all";

const PORTFOLIO_ITEMS = [
  {
    id: "pWeb",
    category: "web",
    file: "website-preview.png",
    icon: "🌐",
    toneClass: "tone-web",
    liveUrl: "https://ehab-mohammed98.github.io/Ryan/index.html",
    ar: {
      badge: "مواقع",
      fallbackText: "موقع وبوابة تسجيل إلكترونية",
      title: "موقع وبوابة تسجيل إلكترونية",
      desc: "واجهة ويب متجاوبة باللغة العربية تدعم التصفح السلس على الهواتف والحواسيب.",
      cta: "عرض التفاصيل ←",
      linkText: "زيارة الموقع ↗",
      meta: "مواقع إلكترونية",
      aim: "تقديم واجهة رقمية واضحة وسريعة تتيح استعراض المعلومات والتسجيل بسهولة.",
      specs: "تطوير متجاوب باستخدام HTML5 و CSS3 و JavaScript مع دعم RTL/LTR.",
      result: "تجربة استخدام واضحة وسريعة عبر مختلف الأجهزة."
    },
    en: {
      badge: "Websites",
      fallbackText: "Responsive Website & Portal",
      title: "Website & Online Registration Portal",
      desc: "Responsive web interface built for clear navigation across mobile and desktop.",
      cta: "View Details ←",
      linkText: "Live Site ↗",
      meta: "Websites",
      aim: "Deliver a clean, responsive web interface for exploring info and registering smoothly.",
      specs: "Built with HTML5, CSS3, and JavaScript with RTL/LTR support and responsive layout.",
      result: "Smooth user flow and clear content hierarchy across screens."
    }
  },
  {
    id: "pBrand",
    category: "brand",
    file: "brand-identity.png",
    icon: "🎨",
    toneClass: "tone-brand",
    liveUrl: "#contact",
    ar: {
      badge: "هوية بصرية",
      fallbackText: "هوية بصرية وشعار علامة تجارية",
      title: "هوية بصرية وشعار علامة تجارية",
      desc: "نظام بصري متكامل يشمل الشعار والألوان والخطوط وتطبيقات الهوية.",
      cta: "عرض التفاصيل ←",
      linkText: "اطلب هوية",
      meta: "هوية بصرية",
      aim: "بناء شخصية بصرية مميزة تسهل تمييز المشروع وتعزز حضوره.",
      specs: "صياغة الشعار الأساسي والنسخ الفرعية مع لوحة ألوان وخطوط ونماذج تطبيق.",
      result: "حضور بصري متسق عبر المنصات الرقمية والمطبوعات."
    },
    en: {
      badge: "Branding",
      fallbackText: "Brand Identity & Logo System",
      title: "Brand Identity & Logo Design",
      desc: "Cohesive visual system covering logo marks, palette, typography, and mockups.",
      cta: "View Details ←",
      linkText: "Order Identity",
      meta: "Brand Identity",
      aim: "Create a distinctive visual identity that strengthens recognition and trust.",
      specs: "Primary and secondary marks, color palette, typography, and real-world mockups.",
      result: "Consistent brand presentation across digital and print touchpoints."
    }
  },
  {
    id: "pTrophy",
    category: "trophy",
    file: "trophy-design.png",
    icon: "🏆",
    toneClass: "tone-trophy",
    liveUrl: "#contact",
    ar: {
      badge: "دروع",
      fallbackText: "تصميم دروع تكريمية ورعاية",
      title: "تصميم دروع تكريمية ورعاية",
      desc: "تصاميم دروع أنيقة تراعي الخامة وتوازن النصوص والشعارات للتكريم والفعاليات.",
      cta: "عرض التفاصيل ←",
      linkText: "اطلب درعاً",
      meta: "دروع تكريمية",
      aim: "إخراج درع تكريم أنيق ومتوازن يليق بالمناسبة والمكرَّمين.",
      specs: "مراعاة خامة الدرع، وضوح الألقاب والشعارات، وتناسق المساحات.",
      result: "تصميم واضح وجاهز للتنفيذ دون ازدحام بصري."
    },
    en: {
      badge: "Trophies",
      fallbackText: "Commemorative & Sponsor Trophies",
      title: "Commemorative & Sponsor Trophies",
      desc: "Balanced trophy layouts tailored to material fit, emblems, and ceremonial clarity.",
      cta: "View Details ←",
      linkText: "Order Trophy",
      meta: "Trophies & Awards",
      aim: "Craft an elegant award design fitting the ceremony and recipients.",
      specs: "Material fit, crisp emblem/title hierarchy, and balanced layout spacing.",
      result: "Clean, production-ready trophy artwork."
    }
  },
  {
    id: "pRollup",
    category: "rollup",
    file: "rollup-banner.png",
    icon: "📐",
    toneClass: "tone-rollup",
    liveUrl: "#contact",
    ar: {
      badge: "رول أب",
      fallbackText: "تصاميم رول أب (Roll-Up) للفعاليات",
      title: "تصاميم رول أب (Roll-Up) للفعاليات",
      desc: "تخطيط رأسي واضح للمعارض والمؤتمرات يبرز العنوان وبيانات التواصل عن بُعد.",
      cta: "عرض التفاصيل ←",
      linkText: "اطلب رول أب",
      meta: "رول أب (Roll-Up)",
      aim: "جذب زوار المعارض وإيصال الرسالة الأساسية بسرعة ووضوح.",
      specs: "تسلسل رأسي مدروس، عناوين بارزة، بيانات تواصل أو QR، وهامش أمان سفلي.",
      result: "ستاند رول أب مقروء بوضوح في الفعاليات والممرات."
    },
    en: {
      badge: "Roll-Up",
      fallbackText: "Exhibition Roll-Up Banner",
      title: "Roll-Up Banners for Events & Booths",
      desc: "Vertical exhibition banner highlighting headlines and contact details at a glance.",
      cta: "View Details ←",
      linkText: "Order Roll-Up",
      meta: "Roll-Up Banners",
      aim: "Capture visitor attention and communicate the core message from a distance.",
      specs: "Clear vertical hierarchy, bold headlines, contact/QR info, and safe bottom margin.",
      result: "High-visibility roll-up stand suited for events and booths."
    }
  }
];

const dict = {
  ar: {
    pageTitle: "إيهاب محمد | بورتفوليو مطور ومصمم واجهات",
    brand: "إيهاب",
    navAbout: "نبذة",
    navSkills: "المهارات",
    navProjects: "المشاريع",
    navContact: "تواصل",
    navCta: "تواصل معي",
    heroBadge: "تصميم واجهات • تطوير ويب • هوية بصرية",
    heroTitle: "أبني <span>مواقع وتجارب رقمية</span> تجمع بين الوضوح والأداء والهوية البصرية.",
    heroDesc: "مصمم ومطور واجهات أعمل على تحويل الأفكار والمشاريع إلى مواقع سريعة ومتجاوبة وهويات بصرية وتصاميم عملية واضحة.",
    btnWork: "استعراض المشاريع",
    btnHire: "ابدأ مشروعاً",
    mProjects: "مشروع وعمل",
    mLang: "دعم اللغتين",
    mResp: "تصميم متجاوب",
    cardTag: "نظرة سريعة على المسارات",
    st1: "تطوير الواجهات (HTML5 / CSS3 / JS)",
    st1d: "واجهات سريعة، منظمة، ومتجاوبة مع الجوال والكمبيوتر",
    st2: "تصميم الهويات والشعارات",
    st2d: "ألوان وخطوط وهوية متناسقة للشاشات والمطبوعات",
    st3: "الدروع والرول أب للفعاليات",
    st3d: "إخراج واضح يراعي الخامة والمقاس وسهولة القراءة",
    kAbout: "عنّي",
    aboutTitle: "أجمع بين الحس التصميمي والدقة البرمجية",
    aboutDesc: "أهتم بتفاصيل الواجهة وتجربة المستخدم والاتساق البصري؛ بحيث لا يكون الموقع مجرد صفحات ثابتة، بل تجربة واضحة وسهلة الوصول تعرض أعمالك وخدماتك بثقة.",
    kSkills: "القدرات والخدمات",
    skillsTitle: "ماذا أقدّم في كل مشروع؟",
    sk1Title: "تطوير مواقع الويب",
    sk1Desc: "بناء مواقع تعريفية وصفحات هبوط وبوابات تفاعلية متجاوبة مع دعم الاتجاهين العربي والإنجليزي.",
    sk2Title: "تصميم UI / UX والهوية",
    sk2Desc: "تنظيم التسلسل البصري، اختيار لوحات الألوان والخطوط، وبناء هويات بصرية متماسكة.",
    sk3Title: "دروع تكريمية ورول أب",
    sk3Desc: "تصميم دروع للفعاليات والتكريم وستاندات رول أب للمعارض بمقاسات ووضوح بصري مدروس.",
    kProjects: "معرض الأعمال",
    projectsTitle: "مشاريع مختارة",
    projectsSub: "اختر التصنيف لاستعراض الأعمال، واضغط على أي بطاقة لفتح التفاصيل ومعاينة الصورة.",
    fAll: "الكل",
    fWeb: "مواقع",
    fBrand: "هوية بصرية",
    fTrophy: "دروع",
    fRollup: "رول أب",
    kContact: "تواصل",
    contactTitle: "لنتحدث عن مشروعك القادم",
    contactDesc: "أرسل تفاصيل فكرتك أو الموقع أو التصميم المطلوب وسأرد عليك في أقرب وقت.",
    locText: "جدة، المملكة العربية السعودية",
    socialLabel: "حسابات التواصل ومعارض الأعمال:",
    emailChip: "البريد المباشر",
    lblName: "الاسم",
    lblEmail: "البريد الإلكتروني",
    lblType: "نوع المشروع",
    optWeb: "موقع إلكتروني",
    optBrand: "هوية بصرية",
    optTrophy: "دروع تكريمية",
    optRollup: "رول أب (Roll-Up)",
    optAll: "تصميم وتطوير متكامل",
    lblMsg: "الرسالة",
    btnSend: "إرسال الرسالة",
    footer: "© 2026 جميع الحقوق محفوظة — إيهاب محمد",
    mAim: "الهدف من المشروع:",
    mSpecs: "التنفيذ والمواصفات:",
    mResult: "النتيجة:",
    sentOk: "تم إرسال رسالتك بنجاح! سأتواصل معك قريباً."
  },
  en: {
    pageTitle: "Ehab Mohamed | Developer & UI/UX Portfolio",
    brand: "Ehab",
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navContact: "Contact",
    navCta: "Get in Touch",
    heroBadge: "UI/UX Design • Web Development • Brand Identity",
    heroTitle: "Crafting <span>websites & digital experiences</span> with clarity, speed, and visual identity.",
    heroDesc: "Designer and developer turning ideas into responsive websites, visual identities, trophies, and clear exhibition roll-up stands.",
    btnWork: "View Projects",
    btnHire: "Start a Project",
    mProjects: "Completed Works",
    mLang: "Bilingual UI",
    mResp: "Fully Responsive",
    cardTag: "Core Tracks Overview",
    st1: "Frontend Development (HTML5 / CSS3 / JS)",
    st1d: "Clean, fast interfaces responsive across mobile and desktop",
    st2: "Brand Identity & Logo Systems",
    st2d: "Cohesive colors, type, and visual identity for digital & print",
    st3: "Trophies & Roll-Up Banners",
    st3d: "Clear layouts tailored to material, dimensions, and legibility",
    kAbout: "About",
    aboutTitle: "Blending Design Craft With Clean Code",
    aboutDesc: "Focused on interface clarity, user experience, and visual consistency so every project presents your work clearly and reliably.",
    kSkills: "Skills & Services",
    skillsTitle: "What I Deliver",
    sk1Title: "Web Development",
    sk1Desc: "Building responsive portfolios, landing pages, and portals with full Arabic and English support.",
    sk2Title: "UI / UX & Brand Identity",
    sk2Desc: "Structuring visual hierarchy, color systems, typography, and cohesive brand identities.",
    sk3Title: "Trophies & Roll-Up Stands",
    sk3Desc: "Designing ceremonial trophies and exhibition roll-up banners with clear proportions and readability.",
    kProjects: "Portfolio",
    projectsTitle: "Selected Projects",
    projectsSub: "Filter by category to browse works, and click any card for details and full preview.",
    fAll: "All",
    fWeb: "Websites",
    fBrand: "Branding",
    fTrophy: "Trophies",
    fRollup: "Roll-Up",
    kContact: "Contact",
    contactTitle: "Let's Talk About Your Project",
    contactDesc: "Share your idea, website scope, or design request and I will reply promptly.",
    locText: "Jeddah, Saudi Arabia",
    socialLabel: "Social & Portfolio Links:",
    emailChip: "Direct Email",
    lblName: "Name",
    lblEmail: "Email Address",
    lblType: "Project Type",
    optWeb: "Website",
    optBrand: "Brand Identity",
    optTrophy: "Trophies & Awards",
    optRollup: "Roll-Up Banner",
    optAll: "Design & Development",
    lblMsg: "Message",
    btnSend: "Send Message",
    footer: "© 2026 All Rights Reserved — Ehab Mohamed",
    mAim: "Project Objective:",
    mSpecs: "Implementation & Specs:",
    mResult: "Outcome:",
    sentOk: "Message sent successfully! I will get back to you soon."
  }
};

function buildImageCandidates(fileName) {
  if (!fileName) return [];
  const baseName = fileName.replace(/\.(png|jpg|jpeg|webp|svg|avif)$/i, "");
  const folders = ["images/", "img/", ""];
  const exts = [".png", ".jpg", ".jpeg", ".webp", ".svg", ".avif"];
  const candidates = [];
  folders.forEach((folder) => {
    candidates.push(`${folder}${fileName}`);
    exts.forEach((ext) => {
      const full = `${folder}${baseName}${ext}`;
      if (!candidates.includes(full)) candidates.push(full);
    });
  });
  return candidates;
}

function attachSmartImageLoader(imgEl, fileName, onAllFailed) {
  const candidates = buildImageCandidates(fileName);
  let idx = 0;
  if (!candidates.length) {
    if (onAllFailed) onAllFailed();
    return;
  }
  imgEl.style.display = "block";
  imgEl.onerror = () => {
    idx += 1;
    if (idx < candidates.length) {
      imgEl.src = candidates[idx];
    } else {
      imgEl.style.display = "none";
      if (onAllFailed) onAllFailed();
    }
  };
  imgEl.src = candidates[0];
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  PORTFOLIO_ITEMS.forEach((item) => {
    if (activeFilter !== "all" && item.category !== activeFilter) return;
    const info = item[lang];
    const isExternal = item.liveUrl.startsWith("http");

    const card = document.createElement("article");
    card.className = "project-card";

    const thumb = document.createElement("div");
    thumb.className = "project-thumb";
    thumb.addEventListener("click", () => openModal(item.id));

    const tag = document.createElement("span");
    tag.className = "cat-tag";
    tag.textContent = info.badge;

    const img = document.createElement("img");
    img.alt = info.title;

    const fallback = document.createElement("div");
    fallback.className = `thumb-fallback ${item.toneClass}`;
    fallback.style.display = "none";
    fallback.innerHTML = `<span style="font-size:2rem;">${item.icon}</span><span>${info.fallbackText}</span>`;

    thumb.append(tag, img, fallback);
    attachSmartImageLoader(img, item.file, () => {
      fallback.style.display = "flex";
    });

    const body = document.createElement("div");
    body.className = "project-body";
    body.innerHTML = `
      <div>
        <h3>${info.title}</h3>
        <p>${info.desc}</p>
      </div>
      <div class="project-foot">
        <button type="button" class="detail-btn">${info.cta}</button>
        <a href="${item.liveUrl}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""} class="ext-link">${info.linkText}</a>
      </div>
    `;

    body.querySelector(".detail-btn").addEventListener("click", () => openModal(item.id));
    card.append(thumb, body);
    grid.appendChild(card);
  });
}

const langBtn = document.getElementById("langToggle");
if (langBtn) {
  langBtn.addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar";
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    langBtn.textContent = lang === "ar" ? "EN" : "عربي";
    document.title = dict[lang].pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[lang][key]) el.innerHTML = dict[lang][key];
    });

    document.querySelectorAll("[data-ph-ar]").forEach((el) => {
      el.placeholder = el.getAttribute(`data-ph-${lang}`);
    });

    renderProjects();
  });
}

const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const html = document.documentElement;
    const isLight = html.getAttribute("data-theme") === "light";
    html.setAttribute("data-theme", isLight ? "dark" : "light");
    themeBtn.textContent = isLight ? "☀️" : "🌙";
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

const modal = document.getElementById("workModal");
const mImg = document.getElementById("mImg");

function openModal(id) {
  const item = PORTFOLIO_ITEMS.find((entry) => entry.id === id);
  if (!item || !modal) return;
  const info = item[lang];
  mImg.alt = info.title;
  attachSmartImageLoader(mImg, item.file, () => {
    mImg.style.display = "none";
  });
  document.getElementById("mMeta").textContent = info.meta;
  document.getElementById("mTitle").textContent = info.title;
  document.getElementById("mAimText").textContent = info.aim;
  document.getElementById("mSpecsText").textContent = info.specs;
  document.getElementById("mResultText").textContent = info.result;
  modal.classList.add("open");
}

function closeModal() {
  if (modal) modal.classList.remove("open");
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("formFeedback").textContent = dict[lang].sentOk;
    this.reset();
  });
}

renderProjects();
