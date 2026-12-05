let lang = "ar";
let activeFilter = "all";

// عدّل أسماء ملفات الصور هنا لتطابق الملفات الموجودة في مستودع Ehab-Mohammed98/Ehab-Designer
const PORTFOLIO_ITEMS = [
  {
    id: "pWeb",
    category: "web",
    file: "website-preview.png",
    icon: "🌐",
    artClass: "bg-web",
    liveUrl: "https://ehab-mohammed98.github.io/Ryan/index.html",
    ar: {
      badge: "مواقع",
      thumbLabel: "بوابة تسجيل وموقع متجاوب",
      title: "موقع وبوابة تسجيل إلكترونية",
      desc: "واجهة ويب متجاوبة باللغة العربية مع تجربة استخدام واضحة وسريعة على جميع الشاشات.",
      cta: "دراسة الحالة ←",
      linkText: "زيارة الموقع ↗",
      hint: "تفاصيل المشروع",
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
      hint: "Project Details",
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
    artClass: "bg-brand",
    liveUrl: "#contact",
    ar: {
      badge: "هوية بصرية",
      thumbLabel: "شعار ونظام هوية بصرية",
      title: "هوية بصرية وشعار علامة تجارية",
      desc: "تصميم شعار مرن مع لوحة ألوان وخطوط وقواعد تطبيق متماسكة للرقمي والمطبوع.",
      cta: "تفاصيل التصميم ←",
      linkText: "اطلب هوية",
      hint: "تكبير التصميم 🔍",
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
      hint: "Zoom Design 🔍",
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
    artClass: "bg-trophy",
    liveUrl: "#contact",
    ar: {
      badge: "دروع",
      thumbLabel: "درع تكريم أكريليك وخشب",
      title: "تصميم دروع تكريمية ورعاية",
      desc: "توزيع متوازن للنصوص والشعارات والرموز يراعي خامة التنفيذ ودقة الحفر أو الطباعة.",
      cta: "تفاصيل الدرع ←",
      linkText: "اطلب تصميماً",
      hint: "تكبير التصميم 🔍",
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
      hint: "Zoom Design 🔍",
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
    artClass: "bg-rollup",
    liveUrl: "#contact",
    ar: {
      badge: "رول أب",
      thumbLabel: "تصميم Roll-Up للمعارض",
      title: "تصاميم رول أب (Roll-Up) للفعاليات",
      desc: "تخطيط رأسي جذاب يبرز العنوان والرسالة الأساسية مع هامش أمان مناسب للتنفيذ الطباعي.",
      cta: "تفاصيل الرول أب ←",
      linkText: "اطلب رول أب",
      hint: "تكبير التصميم 🔍",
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
      hint: "Zoom Design 🔍",
      meta: "Roll-Up Banners",
      aim: "Attract event visitors and communicate the core message at a glance from a distance.",
      specs: "Clear vertical hierarchy, bold headlines, contact/QR details, and safe bottom reel margin.",
      result: "High-visibility stand design suited for exhibitions and events."
    }
  }
];

const dict = {
  ar: {
    pageTitle: "معرض الأعمال | مواقع، هوية بصرية، دروع، رول أب",
    brand: "إيهاب",
    navWork: "الأعمال",
    navServices: "الخدمات",
    navContact: "تواصل معي",
    navCta: "اطلب الآن",
    pillWeb: "🌐 مواقع إلكترونية",
    pillBrand: "🎨 هوية بصرية",
    pillTrophy: "🏆 دروع تكريمية",
    pillRollup: "📐 رول أب (Roll-Up)",
    heroTitle: "تصميم <span>مواقع، هوية بصرية، دروع، ورول أب</span> بروح احترافية متكاملة.",
    heroDesc: "أقدّم حلولاً متكاملة تجمع بين برمجة المواقع السريعة وبناء الهويات البصرية وتصميم الدروع التكريمية والرول أب للمعارض والفعاليات.",
    btnExplore: "استعراض الأعمال",
    btnQuote: "طلب عرض سعر",
    statProjects: "عمل منجز",
    statTracks: "مسارات متخصصة",
    tr1: "• مواقع إلكترونية متجاوبة (RTL / LTR)",
    tr2: "• شعارات وأدلة هوية بصرية متماسكة",
    tr3: "• دروع تكريم تراعي الخامة والطباعة أو الحفر",
    tr4: "• تصاميم رول أب واضحة للمعارض والفعاليات",
    portTitle: "معرض الأعمال",
    portSub: "اختر التصنيف لاستعراض الأعمال، واضغط على أي بطاقة لفتح التفاصيل أو تكبير الصورة.",
    fAll: "الكل",
    fWeb: "مواقع",
    fBrand: "هوية بصرية",
    fTrophy: "دروع",
    fRollup: "رول أب",
    srvTitle: "الخدمات الأربعة",
    srvSub: "تكامل عملي يغطي المنصة الرقمية وهوية العلامة ومواد الفعاليات.",
    s1Title: "🌐 تصميم وتطوير المواقع",
    s1Desc: "بناء مواقع تعريفية وصفحات هبوط وبوابات تسجيل متجاوبة وسريعة بدعم كامل للغة العربية والإنجليزية.",
    s2Title: "🎨 الهوية البصرية والشعارات",
    s2Desc: "تصميم شعارات وهويات بصرية تمنح مشروعك مظهراً موحداً وموثوقاً عبر الشاشات والمطبوعات.",
    s3Title: "🏆 تصميم الدروع التكريمية",
    s3Desc: "إعداد تصاميم دروع أنيقة للتكريم والجهات الراعية والمناسبات مع مراعاة وضوح النصوص والخامات.",
    s4Title: "📐 تصاميم الرول أب (Roll-Up)",
    s4Desc: "تصميم ستاندات رول أب للمعارض والمؤتمرات والمكاتب بتسلسل بصري واضح يسهل قراءته عن بُعد.",
    cntTitle: "ابدأ طلبك الآن",
    cntDesc: "حدّد نوع العمل المطلوب سواء كان موقعاً إلكترونياً أو هوية بصرية أو دروعاً أو رول أب وسأرد عليك قريباً.",
    cntCity: "📍 جدة، المملكة العربية السعودية",
    lblName: "الاسم",
    lblEmail: "البريد الإلكتروني",
    lblType: "نوع الخدمة",
    optWeb: "موقع إلكتروني",
    optBrand: "هوية بصرية",
    optTrophy: "دروع تكريمية",
    optRollup: "رول أب (Roll-Up)",
    optBundle: "باقة متكاملة",
    lblMsg: "تفاصيل الطلب",
    btnSend: "إرسال الطلب",
    footer: "© 2026 جميع الحقوق محفوظة — إيهاب محمد",
    mAim: "الهدف من التصميم:",
    mSpecs: "الاعتبارات الفنية والتنفيذ:",
    mResult: "النتيجة:",
    sentOk: "تم إرسال طلبك بنجاح! سأتواصل معك قريباً."
  },
  en: {
    pageTitle: "Portfolio | Websites, Branding, Trophies & Roll-Up",
    brand: "Ehab",
    navWork: "Work",
    navServices: "Services",
    navContact: "Contact",
    navCta: "Order Now",
    pillWeb: "🌐 Websites",
    pillBrand: "🎨 Brand Identity",
    pillTrophy: "🏆 Trophies & Awards",
    pillRollup: "📐 Roll-Up Banners",
    heroTitle: "Crafting <span>websites, brand identity, trophies & roll-ups</span> with cohesive precision.",
    heroDesc: "Integrated solutions combining fast responsive websites, visual identities, commemorative trophies, and exhibition roll-up designs.",
    btnExplore: "Explore Work",
    btnQuote: "Request Quote",
    statProjects: "Completed Works",
    statTracks: "Core Tracks",
    tr1: "• Responsive websites (RTL / LTR)",
    tr2: "• Cohesive logos & brand systems",
    tr3: "• Trophies tailored to material & engraving/print",
    tr4: "• Clear exhibition roll-ups with safe margins",
    portTitle: "Portfolio",
    portSub: "Filter by track to browse works, and click any card for details or full image view.",
    fAll: "All",
    fWeb: "Websites",
    fBrand: "Branding",
    fTrophy: "Trophies",
    fRollup: "Roll-Up",
    srvTitle: "Four Core Services",
    srvSub: "Practical integration covering digital presence, brand identity, and event materials.",
    s1Title: "🌐 Web Design & Development",
    s1Desc: "Building responsive portfolios, landing pages, and registration portals with RTL and LTR support.",
    s2Title: "🎨 Brand Identity & Logos",
    s2Desc: "Designing logos and brand systems that give your business a unified presence across screens and print.",
    s3Title: "🏆 Trophy & Award Design",
    s3Desc: "Crafting refined trophies for honorees, sponsors, and ceremonies with clear hierarchy and material fit.",
    s4Title: "📐 Roll-Up Banner Design",
    s4Desc: "Designing roll-up stands for exhibitions, conferences, and offices with clear distance legibility.",
    cntTitle: "Start Your Request",
    cntDesc: "Select the service you need—website, brand identity, trophy, or roll-up—and I will reply shortly.",
    cntCity: "📍 Jeddah, Saudi Arabia",
    lblName: "Name",
    lblEmail: "Email",
    lblType: "Service Type",
    optWeb: "Website",
    optBrand: "Brand Identity",
    optTrophy: "Trophies & Awards",
    optRollup: "Roll-Up Banner",
    optBundle: "Full Package",
    lblMsg: "Request Details",
    btnSend: "Send Request",
    footer: "© 2026 All Rights Reserved — Ehab Mohamed",
    mAim: "Design Objective:",
    mSpecs: "Technical & Execution Specs:",
    mResult: "Outcome:",
    sentOk: "Request sent successfully! I will get back to you soon."
  }
};

// توليد مسارات مرشحة للصورة لدعم أكثر من مجلد أو امتداد تلقائياً
function buildImageCandidates(fileName) {
  if (!fileName) return [];
  const baseName = fileName.replace(/\.(png|jpg|jpeg|webp)$/i, "");
  const folders = ["images/", "img/", ""];
  const exts = [".png", ".jpg", ".jpeg", ".webp"];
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
    const info = item[lang];
    const isHidden = activeFilter !== "all" && item.category !== activeFilter;
    const isExternal = item.liveUrl.startsWith("http");

    const article = document.createElement("article");
    article.className = `project-card${isHidden ? " hidden" : ""}`;
    article.dataset.category = item.category;

    const mediaBox = document.createElement("div");
    mediaBox.className = "media-box";
    mediaBox.addEventListener("click", () => openModal(item.id));

    const badge = document.createElement("span");
    badge.className = "cat-badge";
    badge.textContent = info.badge;

    const img = document.createElement("img");
    img.alt = info.title;

    const fallback = document.createElement("div");
    fallback.className = `fallback-art ${item.artClass}`;
    fallback.style.display = "none";
    fallback.innerHTML = `<span class="art-icon">${item.icon}</span><span>${info.thumbLabel}</span>`;

    const zoomHint = document.createElement("span");
    zoomHint.className = "zoom-hint";
    zoomHint.textContent = info.hint;

    mediaBox.append(badge, img, fallback, zoomHint);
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
      <div class="project-footer">
        <button type="button" class="details-btn">${info.cta}</button>
        <a href="${item.liveUrl}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""} class="ext-link">${info.linkText}</a>
      </div>
    `;

    body.querySelector(".details-btn").addEventListener("click", () => openModal(item.id));
    article.append(mediaBox, body);
    grid.appendChild(article);
  });
}

// تبديل اللغة والاتجاه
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

// تبديل الوضع الليلي والنهاري
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  const html = document.documentElement;
  const isLight = html.getAttribute("data-theme") === "light";
  html.setAttribute("data-theme", isLight ? "dark" : "light");
  themeBtn.textContent = isLight ? "☀️" : "🌙";
});

// تصفية الأعمال
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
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

// نموذج التواصل
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  document.getElementById("formFeedback").textContent = dict[lang].sentOk;
  this.reset();
});

// التحميل الأولي للمشاريع
renderProjects();

// توليد مسارات مرشحة للصورة لدعم أكثر من مجلد أو امتداد تلقائياً
function buildImageCandidates(fileName) {
  if (!fileName) return [];
  // أضف الصيغة الجديدة إلى قائمة الاستبعاد مع الاحتفاظ بالصيغ القديمة
  const baseName = fileName.replace(/\.(png|jpg|jpeg|webp|svg|avif|jfif|bmp)$/i, "");
  const folders = ["images/", "img/", ""];
  // أضف الصيغة الجديدة إلى مصفوفة الامتدادات مع الاحتفاظ بالقديمة
  const exts = ["Alrayn School.png", ".jpg", ".jpeg", ".webp", ".svg", ".avif", ".jfif", ".bmp"];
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
