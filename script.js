const translations = {
  ar: {
    brandName: "إيهاب للتصميم",
    brandSub: "الهوية البصرية وتطوير الويب",
    navServices: "الخدمات",
    navPortfolio: "معرض الأعمال",
    navOrder: "اطلب تصميماً",
    ctaOrder: "ابدأ مشروعك",
    heroBadge: "تصميم احترافي • هويات بصرية • واجهات ويب",
    heroTitle: "نصمّم هويتك البصرية ودروعك ومنصاتك بدقة وفخامة",
    heroDesc:
      "نحوّل أفكارك ومناسباتك الرسمية إلى تصاميم متكاملة تشمل الدروع التذكارية، لافتات الرول أب، البوسترات الاحترافية، وتطوير مواقع الويب الحديثة.",
    heroBtnPortfolio: "استعرض الأعمال",
    heroBtnCustom: "طلب مخصص ومعاينة",
    statProjects: "مشروعاً وتصميماً منفذاً",
    statBilingual: "دعم كامل للعربية والإنجليزية",
    statQuality: "جاهزية للطباعة الفاخرة والويب",
    servicesTitle: "خدماتنا",
    servicesSubtitle: "حلول بصرية ورقمية مصممة بعناية لتبرز حضورك",
    srvShieldsTitle: "الدروع التذكارية والرول أب",
    srvShieldsDesc:
      "تصميم دروع التكريم والتقاعد ولوحات الرول أب للمناسبات والفعاليات الرسمية بأسلوب متناسق وفخم.",
    srvIdentityTitle: "الهوية البصرية والبوسترات",
    srvIdentityDesc:
      "بناء هويات بصرية متكاملة، بوسترات الإصدارات الخاصة، وأغلفة السجلات والتقارير بألوان متناغمة.",
    srvWebTitle: "تطوير مواقع الويب",
    srvWebDesc:
      "تصميم وبناء صفحات ويب عصرية متجاوبة تدعم الاتجاهين RTL وLTR وتجربة مستخدم سلسة.",
    portfolioTitle: "معرض الأعمال",
    portfolioSubtitle: "اختر تصنيفاً لاستعراض النماذج والمواصفات",
    filterAll: "الكل",
    filterShields: "الدروع والرول أب",
    filterPosters: "البوسترات والأغلفة",
    filterWeb: "تطوير الويب",
    detailsBtn: "عرض المواصفات",
    orderTitle: "نموذج طلب تصميم مع معاينة حية",
    orderSubtitle: "أدخل بيانات مشروعك لمشاهدة المعاينة الفورية وتجهيز ملخص الطلب",
    lblName: "الاسم / الجهة",
    lblType: "نوع التصميم",
    optShieldRollup: "درع تذكاري + رول أب",
    optPosterCover: "بوستر إصدار / غلاف سجل",
    optWebUi: "واجهة موقع إلكتروني",
    lblHeadline: "العنوان الرئيسي أو نص التكريم",
    lblDetails: "تفاصيل إضافية",
    btnCopy: "نسخ ملخص الطلب",
    btnEmail: "إرسال عبر البريد",
    copiedMsg: "تم نسخ ملخص الطلب إلى الحافظة.",
    previewBadge: "معاينة حية",
    previewClientPrefix: "الجهة: ",
    footerCopy: "© 2026 إيهاب للتصميم والهوية البصرية — جميع الحقوق محفوظة"
  },
  en: {
    brandName: "Ehab Design",
    brandSub: "Visual Identity & Web Dev",
    navServices: "Services",
    navPortfolio: "Portfolio",
    navOrder: "Order Design",
    ctaOrder: "Start Project",
    heroBadge: "Pro Design • Visual Identities • Web UI",
    heroTitle: "Crafting Visual Identities, Awards & Platforms with Precision",
    heroDesc:
      "We turn your ideas and official occasions into cohesive designs covering commemorative shields, roll-up banners, posters, and modern web interfaces.",
    heroBtnPortfolio: "Explore Work",
    heroBtnCustom: "Custom Order & Preview",
    statProjects: "Completed Design & Web Works",
    statBilingual: "Full Arabic & English Support",
    statQuality: "Print-Ready & Web-Optimized",
    servicesTitle: "Our Services",
    servicesSubtitle: "Visual and digital solutions crafted to elevate your presence",
    srvShieldsTitle: "Shields & Roll-Up Banners",
    srvShieldsDesc:
      "Cohesive tribute shields, retirement awards, and roll-up banners tailored for formal events and ceremonies.",
    srvIdentityTitle: "Visual Identity & Posters",
    srvIdentityDesc:
      "Brand identities, special edition posters, and record covers designed with refined color harmony.",
    srvWebTitle: "Web Development",
    srvWebDesc:
      "Responsive modern web interfaces supporting both RTL and LTR layouts with smooth interactions.",
    portfolioTitle: "Portfolio",
    portfolioSubtitle: "Filter works to inspect details and specifications",
    filterAll: "All",
    filterShields: "Shields & Roll-Up",
    filterPosters: "Posters & Covers",
    filterWeb: "Web Dev",
    detailsBtn: "View Specs",
    orderTitle: "Custom Design Order & Live Preview",
    orderSubtitle: "Enter project details to inspect live preview and copy your brief",
    lblName: "Name / Organization",
    lblType: "Design Type",
    optShieldRollup: "Commemorative Shield + Roll-Up",
    optPosterCover: "Edition Poster / Record Cover",
    optWebUi: "Website Interface",
    lblHeadline: "Main Headline / Tribute Title",
    lblDetails: "Additional Details",
    btnCopy: "Copy Order Summary",
    btnEmail: "Send via Email",
    copiedMsg: "Order summary copied to clipboard.",
    previewBadge: "Live Preview",
    previewClientPrefix: "Client: ",
    footerCopy: "© 2026 Ehab Design — All rights reserved"
  }
};

// ضع صورك داخل مجلد images/ بصيغ .jpg أو .png أو .webp
const projects = [
  {
    id: "shield-salmi",
    category: "shields",
    image: "images/shield-rollup-salmi.jpg",
    tagAr: "الدروع والرول أب",
    tagEn: "Shields & Roll-Up",
    titleAr: "درع ورول أب لمسة وفاء وتقدير — ١٤٤٨هـ",
    titleEn: "Lamsat Wafa Tribute Shield & Roll-Up — 1448H",
    descAr:
      "تصميم متكامل يجمع بين الدرع التذكاري الذهبي ولوحة الرول أب لتكريم الرقيب أول سعيدان السلمي بمناسبة التقاعد.",
    descEn:
      "Coordinated gold tribute shield and roll-up banner celebrating Sergeant First Class Saidan Al-Sulami's retirement.",
    specsAr: [
      "تنسيق موحد بين الدرع ولوحة الرول أب",
      "خطوط عربية واضحة وتباين عالٍ للقراءة",
      "جاهز للطباعة عالية الدقة (.jpg / .png / .webp)"
    ],
    specsEn: [
      "Unified visual language across shield and roll-up",
      "Clear Arabic typography with high legibility",
      "High-resolution print-ready layout (.jpg / .png / .webp)"
    ]
  },
  {
    id: "purple-gold-poster",
    category: "posters",
    image: "images/purple-gold-poster.png",
    tagAr: "البوسترات والأغلفة",
    tagEn: "Posters & Covers",
    titleAr: "بوستر إصدار الجنيه العربي السعودي من الذهب البنفسجي",
    titleEn: "Purple Gold Saudi Pound Edition Poster",
    descAr:
      "تصميم بوستر تعريفي فاخر بدرجات البنفسجي والخزامي يبرز تفاصيل الإصدار والخط العربي والهوية البصرية.",
    descEn:
      "Editorial poster in deep purple and lavender tones highlighting edition details, calligraphy, and visual hierarchy.",
    specsAr: [
      "لوحة لونية بنفسجية متدرجة وأنيقة",
      "تنظيم هرمي واضح للعناوين والبيانات",
      "مناسب للعرض الرقمي والطباعة (.png / .jpg / .webp)"
    ],
    specsEn: [
      "Refined purple and lavender gradient palette",
      "Clear typographic hierarchy for key facts",
      "Suitable for both digital display and print (.png / .jpg / .webp)"
    ]
  },
  {
    id: "floral-record-cover",
    category: "posters",
    image: "images/floral-record-cover.webp",
    tagAr: "البوسترات والأغلفة",
    tagEn: "Posters & Covers",
    titleAr: "غلاف سجل خدمات وبرامج التوجيه الطلابي",
    titleEn: "Student Guidance Services Record Cover",
    descAr:
      "غلاف أمامي وخلفي مع كعب وسطي وزخارف ناعمة بأسلوب الألوان المائية ومساحات بيضاء مريحة للعين.",
    descEn:
      "Front, spine, and back cover layout featuring soft watercolor florals and generous white space.",
    specsAr: [
      "تصميم متكامل (واجهة + كعب + خلفية)",
      "إمكانية التخصيص كقالب فارغ أو مطبوع",
      "توازن بصري هادئ ومناسب للمؤسسات التعليمية (.webp / .jpg / .png)"
    ],
    specsEn: [
      "Full wrap layout (front, spine, back)",
      "Reusable blank template or print-ready cover",
      "Calm visual balance suited for education (.webp / .jpg / .png)"
    ]
  },
  {
    id: "bilingual-portfolio-ui",
    category: "web",
    image: "images/bilingual-portfolio-ui.jpg",
    tagAr: "تطوير الويب",
    tagEn: "Web Dev",
    titleAr: "واجهة موقع شخصي ومعرض أعمال ثنائي اللغة",
    titleEn: "Bilingual Portfolio & Showcase Web UI",
    descAr:
      "واجهة ويب متجاوبة تدعم التحويل الفوري بين العربية (RTL) والإنجليزية (LTR) مع تصفية للأعمال ونموذج طلب مباشر.",
    descEn:
      "Responsive web UI with instant Arabic (RTL) and English (LTR) switching, filterable portfolio, and order builder.",
    specsAr: [
      "HTML5 + CSS3 + JavaScript معياري",
      "تبديل فوري لاتجاه الصفحة والنصوص",
      "متجاوب مع الجوال والأجهزة اللوحية وسطح المكتب"
    ],
    specsEn: [
      "Modular HTML5, CSS3, and JavaScript",
      "Instant RTL/LTR direction and copy toggle",
      "Responsive across mobile, tablet, and desktop"
    ]
  }
];

let currentLang = "ar";
let currentFilter = "all";

const langToggle = document.getElementById("langToggle");
const portfolioGrid = document.getElementById("portfolioGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalBtn = document.getElementById("closeModalBtn");

function applyLanguage(lang) {
  currentLang = lang;
  const isArabic = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.dir = isArabic ? "rtl" : "ltr";
  langToggle.textContent = isArabic ? "English" : "العربية";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  renderPortfolio();
  updateLivePreview();
}

function renderPortfolio() {
  const filtered =
    currentFilter === "all"
      ? projects
      : projects.filter((item) => item.category === currentFilter);

  portfolioGrid.innerHTML = filtered
    .map((item) => {
      const title = currentLang === "ar" ? item.titleAr : item.titleEn;
      const desc = currentLang === "ar" ? item.descAr : item.descEn;
      const tag = currentLang === "ar" ? item.tagAr : item.tagEn;
      const btnText = translations[currentLang].detailsBtn;

      const imgHtml = item.image
        ? `<img src="${item.image}" alt="${title}" class="project-thumb" loading="lazy" onerror="this.style.display='none'" />`
        : "";

      return `
        <article class="project-card">
          <div>
            ${imgHtml}
            <span class="project-tag">${tag}</span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
          <button type="button" class="details-btn" data-id="${item.id}">${btnText}</button>
        </article>
      `;
    })
    .join("");
}

function openModal(projectId) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;

  const isArabic = currentLang === "ar";
  const title = isArabic ? project.titleAr : project.titleEn;
  const modalImg = document.getElementById("modalImage");

  if (project.image) {
    modalImg.src = project.image;
    modalImg.alt = title;
    modalImg.style.display = "block";
    modalImg.onerror = () => {
      modalImg.style.display = "none";
    };
  } else {
    modalImg.style.display = "none";
  }

  document.getElementById("modalCategory").textContent = isArabic ? project.tagAr : project.tagEn;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalDesc").textContent = isArabic ? project.descAr : project.descEn;

  const specs = isArabic ? project.specsAr : project.specsEn;
  document.getElementById("modalSpecs").innerHTML = specs.map((s) => `<li>${s}</li>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function updateLivePreview() {
  const clientName = document.getElementById("clientName").value.trim() || "—";
  const typeSelect = document.getElementById("projectType");
  const typeLabel = typeSelect.options[typeSelect.selectedIndex].textContent;
  const headline = document.getElementById("headlineText").value.trim() || "—";
  const details = document.getElementById("detailsText").value.trim() || "—";

  document.getElementById("previewType").textContent = typeLabel;
  document.getElementById("previewHeadline").textContent = headline;
  document.getElementById("previewDetails").textContent = details;
  document.getElementById("previewClient").textContent =
    `${translations[currentLang].previewClientPrefix}${clientName}`;

  const subject = encodeURIComponent(`Design Request: ${headline}`);
  const body = encodeURIComponent(
    `Client: ${clientName}\nType: ${typeLabel}\nHeadline: ${headline}\nDetails: ${details}`
  );
  document.getElementById("mailtoLink").href =
    `mailto:eabuleyaman@gmail.com?subject=${subject}&body=${body}`;
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderPortfolio();
  });
});

portfolioGrid.addEventListener("click", (e) => {
  const button = e.target.closest(".details-btn");
  if (button) {
    openModal(button.getAttribute("data-id"));
  }
});

closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

["clientName", "projectType", "headlineText", "detailsText"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateLivePreview);
});

document.getElementById("copySummaryBtn").addEventListener("click", async () => {
  const clientName = document.getElementById("clientName").value.trim() || "—";
  const typeSelect = document.getElementById("projectType");
  const typeLabel = typeSelect.options[typeSelect.selectedIndex].textContent;
  const headline = document.getElementById("headlineText").value.trim() || "—";
  const details = document.getElementById("detailsText").value.trim() || "—";

  const summary = `${typeLabel}\n${headline}\n${details}\n(${clientName})`;
  try {
    await navigator.clipboard.writeText(summary);
    document.getElementById("copyFeedback").textContent = translations[currentLang].copiedMsg;
  } catch {
    document.getElementById("copyFeedback").textContent = summary;
  }
});

applyLanguage("ar");
