// 1. فتح وإغلاق قائمة الجوال
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.textContent = '☰';
  });
});

// 2. التمرير السلس وتحديث الرابط النشط في الهيدر
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// 3. فلترة المشاريع حسب التصنيف
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    projectCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      if (filterValue === 'all' || filterValue === cardCategory) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });
  });
});

// 4. تبديل اللغة (عربي / إنجليزي)
const langToggle = document.getElementById('langToggle');
let currentLang = 'ar';

const translations = {
  ar: {
    dir: 'rtl',
    btnText: 'EN',
    logoName: 'ايهاب ابواليمن',
    nav: ['الرئيسية', 'المشاريع', 'الخدمات', 'عني', 'تواصل معي'],
    cta: 'اطلب مشروعك',
    heroBadge: 'متاح للمشاريع الجديدة والتعاون',
    heroTitle: 'أصنع <span class="highlight">تجارب رقمية</span> وهويات بصرية تروي قصتك',
    heroDesc: 'متخصص في تصميم وتطوير مواقع الويب الحديثة، بناء الهويات البصرية المتكاملة، وتصميم المطبوعات والفعاليات بجودة احترافية تعكس قيمة مشروعك.',
    btnPrimary: 'استعرض المشاريع',
    btnSecondary: 'تواصل معي',
    stats: ['مشروع منجز', 'سنوات خبرة', 'التزام بالجودة'],
    projectsSub: 'أعمالي المختارة',
    projectsTitle: 'أبرز المشاريع المنفذة',
    projectsDesc: 'نماذج متنوعة تجمع بين برمجة الواجهات، تصميم الهويات البصرية، والمطبوعات التجارية.',
    filters: ['الكل', 'تطوير الويب', 'الهويات البصرية', 'المطبوعات والفعاليات'],
    servicesSub: 'ماذا أقدم؟',
    servicesTitle: 'الخدمات والحلول المتكاملة',
    servicesDesc: 'أساعد الأفراد والشركات على بناء حضور رقمي وبصري قوي من الفكرة وحتى الإطلاق.',
    serviceTitles: [
      'تصميم وتطوير مواقع الويب',
      'تصميم الهويات البصرية',
      'المطبوعات والدروع التذكارية',
      'اختبار الجودة وتجربة المستخدم'
    ],
    serviceDescs: [
      'بناء مواقع تعريفية، صفحات هبوط، ومنصات تفاعلية سريعة ومتجاوبة مع جميع الشاشات بأحدث التقنيات.',
      'ابتكار الشعارات، اختيار الألوان والخطوط، وإعداد دليل الهوية البصرية الكامل لترسيخ علامتك التجارية.',
      'تصميم وتجهيز المطبوعات الرسمية، بنرات المعارض (Roll-up)، والدروع التكريمية بدقة جاهزة للطباعة.',
      'فحص المواقع والتطبيقات للتأكد من خلوها من الأخطاء البرمجية وسلاسة التصفح وفق معايير الجودة.'
    ],
    workflowHeading: 'منهجية العمل في 4 خطوات',
    stepTitles: ['الفهم والتخطيط', 'التصميم والهيكلة', 'التنفيذ والتطوير', 'الاختبار والتسليم'],
    stepDescs: [
      'دراسة أهداف المشروع وتحديد المتطلبات بدقة.',
      'رسم التصور البصري وتجربة المستخدم المناسبة.',
      'تحويل التصاميم إلى واقع رقمي أو مطبوع بجودة عالية.',
      'مراجعة شاملة لضمان الجودة وتسليم كافة الملفات.'
    ]
  },
  en: {
    dir: 'ltr',
    btnText: 'عربي',
    logoName: 'Ehab Abuleyaman',
    nav: ['Home', 'Projects', 'Services', 'About', 'Contact'],
    cta: 'Start a Project',
    heroBadge: 'Available for New Projects & Collaborations',
    heroTitle: 'Crafting <span class="highlight">Digital Experiences</span> & Visual Identities',
    heroDesc: 'Specialized in modern web design & development, complete brand identities, and exhibition & print materials crafted with precision.',
    btnPrimary: 'View Projects',
    btnSecondary: 'Contact Me',
    stats: ['Completed Projects', 'Years Experience', 'Quality Commitment'],
    projectsSub: 'Selected Works',
    projectsTitle: 'Featured Projects',
    projectsDesc: 'A curated showcase combining front-end development, brand identity design, and commercial print media.',
    filters: ['All', 'Web Development', 'Brand Identity', 'Print & Events'],
    servicesSub: 'What I Offer',
    servicesTitle: 'Comprehensive Services & Solutions',
    servicesDesc: 'Helping individuals and businesses build a strong digital and visual presence from concept to launch.',
    serviceTitles: [
      'Web Design & Development',
      'Brand Identity Design',
      'Print Media & Commemorative Shields',
      'QA Testing & User Experience'
    ],
    serviceDescs: [
      'Building responsive websites, landing pages, and interactive web platforms using modern technologies.',
      'Creating memorable logos, color palettes, typography, and complete brand guidelines.',
      'Designing print-ready corporate stationery, exhibition roll-ups, and commemorative shields.',
      'Testing websites and web apps to ensure bug-free performance and smooth usability.'
    ],
    workflowHeading: '4-Step Work Process',
    stepTitles: ['Discovery & Planning', 'Design & Architecture', 'Execution & Development', 'Testing & Delivery'],
    stepDescs: [
      'Analyzing project goals and defining exact requirements.',
      'Crafting the visual concept and intuitive user flow.',
      'Turning designs into high-quality web or print outputs.',
      'Thorough quality assurance review and final handover.'
    ]
  }
};

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  const t = translations[currentLang];

  document.documentElement.lang = currentLang;
  document.documentElement.dir = t.dir;
  langToggle.textContent = t.btnText;

  document.querySelector('.logo span:last-child').textContent = t.logoName;
  navItems.forEach((item, index) => {
    if (t.nav[index]) item.textContent = t.nav[index];
  });
  document.querySelector('.cta-btn').textContent = t.cta;

  document.querySelector('.hero-badge').textContent = t.heroBadge;
  document.querySelector('.hero-title').innerHTML = t.heroTitle;
  document.querySelector('.hero-description').textContent = t.heroDesc;
  document.querySelector('.btn-primary').textContent = t.btnPrimary;
  document.querySelector('.btn-secondary').textContent = t.btnSecondary;

  document.querySelectorAll('.stat-label').forEach((el, index) => {
    if (t.stats[index]) el.textContent = t.stats[index];
  });

  document.querySelector('.projects .section-subtitle').textContent = t.projectsSub;
  document.querySelector('.projects .section-title').textContent = t.projectsTitle;
  document.querySelector('.projects .section-desc').textContent = t.projectsDesc;

  filterButtons.forEach((btn, index) => {
    if (t.filters[index]) btn.textContent = t.filters[index];
  });

  document.querySelector('.services .section-subtitle').textContent = t.servicesSub;
  document.querySelector('.services .section-title').textContent = t.servicesTitle;
  document.querySelector('.services .section-desc').textContent = t.servicesDesc;

  document.querySelectorAll('.service-title').forEach((el, index) => {
    if (t.serviceTitles[index]) el.textContent = t.serviceTitles[index];
  });
  document.querySelectorAll('.service-desc').forEach((el, index) => {
    if (t.serviceDescs[index]) el.textContent = t.serviceDescs[index];
  });

  document.querySelector('.workflow-heading').textContent = t.workflowHeading;
  document.querySelectorAll('.step-title').forEach((el, index) => {
    if (t.stepTitles[index]) el.textContent = t.stepTitles[index];
  });
  document.querySelectorAll('.step-desc').forEach((el, index) => {
    if (t.stepDescs[index]) el.textContent = t.stepDescs[index];
  });
});
