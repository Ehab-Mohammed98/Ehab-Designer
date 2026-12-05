let lang = "ar";
let activeFilter = "all";

const PORTFOLIO_ITEMS = [
  {
    id: "pWeb",
    category: "web",
    file: "website-preview.png",
    icon: "🌐",
    gradClass: "grad-web",
    liveUrl: "https://ehab-mohammed98.github.io/Ryan/index.html",
    ar: {
      badge: "مواقع",
      thumbLabel: "بوابة تسجيل وموقع متجاوب",
      title: "موقع وبوابة تسجيل إلكترونية",
      desc: "واجهة ويب متجاوبة باللغة العربية مع تجربة استخدام واضحة وسريعة على جميع الشاشات.",
      cta: "دراسة الحالة ←",
      linkText: "زيارة الموقع ↗",
      meta: "مواقع إلكترونية",
      aim: "تقديم واجهة رقمية واضحة وسريعة تتيح للمستخدمين استعراض المعلومات وإتمام التسجيل بسهولة.",
      specs: "تصميم متجاوب (HTML5, CSS3, JavaScript) مع دعم الاتجاهين واختبار التصفح على مختلف الأجهزة.",
      result: "تجربة استخدام سلسة ووضوح عالٍ في عرض المحتوى."
    },
    en: {
      badge: "Websites",
      thumbLabel: "Responsive Website & Portal",
      title: "Website & Online Registration Portal",
      desc: "Responsive Arabic/English web interface with clear navigation and fast performance.",
      cta: "Case Study ←",
      linkText: "Live Site ↗",
      meta: "Websites",
      aim: "Deliver a fast, clear web interface enabling visitors to explore information and register smoothly.",
      specs: "Responsive HTML5, CSS3, and JavaScript with RTL/LTR support and cross-device testing.",
      result: "Smooth user flow and clear information hierarchy."
    }
  },
  {
    id: "pBrand",
    category: "brand",
    file: "brand-identity.png",
    icon: "🎨",
    gradClass: "grad-brand",
    liveUrl: "#contact",
    ar: {
      badge: "هوية بصرية",
      thumbLabel: "شعار ونظام هوية بصرية",
      title: "هوية بصرية وشعار علامة تجارية",
      desc: "تصميم شعار مرن مع لوحة ألوان وخطوط وقواعد تطبيق متماسكة للرقمي والمطبوع.",
      cta: "تفاصيل التصميم ←",
      linkText: "اطلب هوية",
      meta: "هوية بصرية",
      aim: "بناء شخصية بصرية مميزة تعكس هوية المشروع وتسهل تمييزه.",
      specs: "تحديد الشعار الأساسي والنسخ البديلة، الألوان، الخطوط، ونماذج التطبيق الرقمية والمطبوعة.",
      result: "حضور بصري متسق يعزز موثوقية العلامة."
    },
    en: {
      badge: "Branding",
      thumbLabel: "Logo & Visual Identity System",
      title: "Brand Identity & Logo Design",
      desc: "Flexible logo, color palette, typography, and application rules for digital and print.",
      cta: "Case Study ←",
      linkText: "Order Now",
      meta: "Brand Identity",
      aim: "Create a distinctive visual identity that reflects the brand's character.",
      specs: "Primary and secondary logo marks, color system, typography, and digital/print mockups.",
      result: "Consistent brand presence across touchpoints."
    }
  },
  {
    id: "pTrophy",
    category: "trophy",
    file: "trophy-design.png",
    icon: "🏆",
    gradClass: "grad-trophy",
    liveUrl: "#contact",
    ar: {
      badge: "دروع",
      thumbLabel: "درع تكريم أكريليك وخشب",
      title: "تصميم دروع تكريمية ورعاية",
      desc: "توزيع متوازن للنصوص والشعارات والرموز يراعي خامة التنفيذ ودقة الحفر أو الطباعة.",
      cta: "تفاصيل الدرع ←",
      linkText: "اطلب تصميماً",
      meta: "دروع تكريمية",
      aim: "إخراج درع تكريم أنيق يليق بالمناسبة والمكرَّمين أو الجهات الراعية.",
      specs: "مراعاة خامة الدرع (أكريليك، خشب، أو معدن)، توازن المساحات، ووضوح النصوص والشعارات.",
      result: "تصميم جاهز للتنفيذ بدقة عالية دون ازدحام بصري."
    },
    en: {
      badge: "Trophies",
      thumbLabel: "Acrylic & Wood Trophy Design",
      title: "Commemorative & Sponsor Trophies",
      desc: "Balanced typography, emblems, and layout tailored for laser engraving or print production.",
      cta: "Case Study ←",
      linkText: "Order Now",
      meta: "Trophies & Awards",
      aim: "Produce an elegant award design fitting the ceremony and recipients.",
      specs: "Tailored to acrylic, wood, or metal execution with balanced spacing and legible text.",
      result: "Production-ready layout with clean visual balance."
    }
  },
  {
    id: "pRollup",
    category: "rollup",
    file: "rollup-banner.png",
    icon: "📐",
    gradClass: "grad-rollup",
    liveUrl: "#contact",
    ar: {
      badge: "رول أب",
      thumbLabel: "تصميم Roll-Up للمعارض",
      title: "تصاميم رول أب (Roll-Up) للفعاليات",
      desc: "تخطيط رأسي جذاب يبرز العنوان والرسالة الأساسية مع هامش أمان مناسب للتنفيذ الطباعي.",
      cta: "تفاصيل الرول أب ←",
      linkText: "اطلب رول أب",
      meta: "رول أب (Roll-Up)",
      aim: "لفت انتباه زوار المعرض أو الفعالية وإيصال الفكرة الأساسية بسرعة من مسافة.",
      specs: "تدرج هرمي رأسي واضح، عناوين بارزة، بيانات تواصل أو QR، وهامش أمان سفلي لآلية السحب.",
      result: "مظهر بارز وسهل القراءة في المعارض والممرات."
    },
    en: {
      badge: "Roll-Up",
      thumbLabel: "Exhibition Roll-Up Banner",
      title: "Roll-Up Banners for Events & Booths",
      desc: "Vertical hierarchy highlighting core headlines and QR/contact info with safe base margins.",
      cta: "Case Study ←",
      linkText: "Order Now",
      meta: "Roll-Up Banners",
      aim: "Attract event visitors and communicate the core message at a glance from a distance.",
      specs: "Clear vertical hierarchy, bold headlines, contact/QR details, and safe bottom reel margin.",
      result: "High-visibility stand design suited for exhibitions and events."
    }
  }
];

const dict = {
  ar: {
    pageTitle: "استوديو إيهاب | مواقع، هوية بصرية، دروع، رول أب",
    brand: "إيهاب",
    navCta: "تواصل للعمل",
    avail: "متاح لمشاريع جديدة",
    heroTitle: "تصميم <span>مواقع، هوية بصرية، دروع، ورول أب</span> بمعايير احترافية.",
    heroDesc: "أحوّل الأفكار إلى واجهات ويب سريعة، وهويات بصرية متماسكة، ودروع تكريمية وتصاميم رول أب تبرز حضورك في الفعاليات.",
    stat1: "عمل مكتمل",
    stat2: "تخصصات",
    navWork: "01. معرض الأعمال",
    navServices: "02. مجالات العمل",
    navContact: "03. طلب مشروع",
    city: "جدة، المملكة العربية السعودية",
    kickerWork: "01 / المعرض",
    portTitle: "أعمال مختارة في المسارات الأربعة",
    fAll: "الكل",
    fWeb: "مواقع",
    fBrand: "هوية بصرية",
    fTrophy: "دروع",
    fRollup: "رول أب",
    kickerSrv: "02 / التخصصات",
    srvTitle: "ماذا أقدّم لك؟",
    s1Title: "تصميم وتطوير المواقع",
    s1Desc: "بناء مواقع شخصية وتجارية وصفحات هبوط سريعة ومتجاوبة تدعم اللغتين العربية والإنجليزية.",
    s2Title: "الهوية البصرية والشعارات",
    s2Desc: "تصميم شعارات وأنظمة ألوان وخطوط تمنح مشروعك حضوراً موحداً وموثوقاً.",
    s3Title: "تصميم الدروع التكريمية",
    s3Desc: "إعداد تصاميم دروع أنيقة تراعي الخامة (أكريليك، خشب، معدن) وتوازن النصوص والرموز.",
    s4Title: "تصاميم الرول أب (Roll-Up)",
    s4Desc: "تخطيط رأسي واضح للمعارض والمؤتمرات يبرز الرسالة الأساسية وبيانات التواصل عن بُعد.",
    kickerCnt: "03 / تواصل",
    cntTitle: "ابدأ مشروعك القادم",
    lblName: "الاسم",
    lblEmail: "البريد الإلكتروني",
    lblType: "نوع المشروع",
    optWeb: "موقع إلكتروني",
    optBrand: "هوية بصرية",
    optTrophy: "دروع تكريمية",
    optRollup: "رول أب (Roll-Up)",
    optBundle: "باقة متكاملة",
    lblMsg: "تفاصيل المشروع",
    btnSend: "إرسال الطلب",
    footer: "© 2026 جميع الحقوق محفوظة — إيهاب محمد",
    mAim: "الهدف من التصميم:",
    mSpecs: "الاعتبارات الفنية:",
    mResult: "النتيجة:",
    sentOk: "تم إرسال طلبك بنجاح! سأتواصل معك قريباً."
  },
  en: {
    pageTitle: "Ehab Studio | Websites, Branding, Trophies & Roll-Up",
    brand: "Ehab",
    navCta: "Hire Me",
    avail: "Available for new projects",
    heroTitle: "Crafting <span>websites, brand identity, trophies & roll-ups</span> to studio standards.",
    heroDesc: "Turning ideas into fast websites, cohesive visual identities, commemorative trophies, and exhibition roll-up stands.",
    stat1: "Completed Works",
    stat2: "Specialties",
    navWork: "01. Portfolio",
    navServices: "02. Expertise",
    navContact: "03. Start a Project",
    city: "Jeddah, Saudi Arabia",
    kickerWork: "01 / PORTFOLIO",
    portTitle: "Selected Works Across Four Tracks",
    fAll: "All",
    fWeb: "Websites",
    fBrand: "Branding",
    fTrophy: "Trophies",
    fRollup: "Roll-Up",
    kickerSrv: "02 / EXPERTISE",
    srvTitle: "What I Offer",
    s1Title: "Web Design & Development",
    s1Desc: "Building fast, responsive personal and business websites with full Arabic & English support.",
    s2Title: "Brand Identity & Logos",
    s2Desc: "Designing logos, color palettes, and typography systems for a unified brand presence.",
    s3Title: "Commemorative Trophy Design",
    s3Desc: "Tailored trophy layouts suited for acrylic, wood, or metal production with balanced typography.",
    s4Title: "Roll-Up Banner Design",
    s4Desc: "High-visibility vertical layouts for exhibitions and events with clear distance legibility.",
    kickerCnt: "03 / CONTACT",
    cntTitle: "Start Your Next Project",
    lblName: "Name",
    lblEmail: "Email Address",
    lblType: "Project Type",
    optWeb: "Website",
    optBrand: "Brand Identity",
    optTrophy: "Trophies & Awards",
    optRollup: "Roll-Up Banner",
    optBundle: "Full Package",
    lblMsg: "Project Details",
    btnSend: "Send Inquiry",
    footer: "© 2026 All Rights Reserved — Ehab Mohamed",
    mAim: "Design Objective:",
    mSpecs: "Technical Specs:",
    mResult: "Outcome:",
    sentOk: "Request sent successfully! I will reach out shortly."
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
    card.className = "work-card";

    const media = document.createElement("div");
    media.className = "work-media";
    media.addEventListener("click", () => openModal(item.id));

    const tag = document.createElement("span");
    tag.className = "work-tag";
    tag.textContent = info.badge;

    const img = document.createElement("img");
    img.alt = info.title;

    const fallback = document.createElement("div");
    fallback.className = `art-placeholder ${item.gradClass}`;
    fallback.style.display = "none";
    fallback.innerHTML = `<span class="emoji">${item.icon}</span><span>${info.thumbLabel}</span>`;

    media.append(tag, img, fallback);
    attachSmartImageLoader(img, item.file, () => {
      fallback.style.display = "flex";
    });

    const content = document.createElement("div");
    content.className = "work-content";
    content.innerHTML = `
      <div>
        <h3>${info.title}</h3>
        <p>${info.desc}</p>
      </div>
      <div class="work-actions">
        <button type="button" class="link-btn">${info.cta}</button>
        <a href="${item.liveUrl}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""} class="ext-anchor">${info.linkText}</a>
      </div>
    `;

    content.querySelector(".link-btn").addEventListener("click", () => openModal(item.id));
    card.append(media, content);
    grid.appendChild(card);
  });
}

// تبديل اللغة
const langBtn = document.getElementById("langToggle");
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

// تبديل المظهر (داكن افتراضياً / فاتح دافئ)
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  themeBtn.textContent = isDark ? "🌙" : "☀️";
});

// التصفية
document.querySelectorAll(".tab-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProjects();
  });
});

// النافذة المنبثقة
const modal = document.getElementById("workModal");
const mImg = document.getElementById("mImg");

function openModal(id) {
  const item = PORTFOLIO_ITEMS.find((entry) => entry.id === id);
  if (!item) return;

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
  modal.classList.remove("open");
}

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("formFeedback").textContent = dict[lang].sentOk;
  this.reset();
});

renderProjects();
