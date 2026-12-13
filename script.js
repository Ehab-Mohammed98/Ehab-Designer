// 1. قائمة الجوال وتأثير الهيدر عند التمرير
const header = document.querySelector('.header');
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

// 2. تحديث الرابط النشط وتقليص الهيدر أثناء التمرير
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 130;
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

// 4. نافذة منبثقة لعرض صورة وتفاصيل المشروع
const modalBackdrop = document.createElement('div');
modalBackdrop.className = 'project-modal-backdrop';
modalBackdrop.innerHTML = `
  <div class="project-modal" role="dialog" aria-modal="true">
    <button class="modal-close" aria-label="إغلاق">✕</button>
    <img class="modal-img" src="" alt="">
    <div class="modal-body">
      <span class="modal-tag"></span>
      <h3 class="modal-title"></h3>
      <p class="modal-desc"></p>
      <div class="project-tools modal-tools"></div>
    </div>
  </div>
`;
document.body.appendChild(modalBackdrop);

const closeModal = () => modalBackdrop.classList.remove('open');
modalBackdrop.querySelector('.modal-close').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

document.querySelectorAll('.link-details').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const card = btn.closest('.project-card');
    const imgEl = card.querySelector('.project-image img');
    const modalImg = modalBackdrop.querySelector('.modal-img');
    
    modalImg.src = imgEl.src;
    modalImg.alt = imgEl.alt;
    modalBackdrop.querySelector('.modal-tag').textContent = card.querySelector('.project-tag').textContent;
    modalBackdrop.querySelector('.modal-title').textContent = card.querySelector('.project-title').textContent;
    modalBackdrop.querySelector('.modal-desc').textContent = card.querySelector('.project-summary').textContent;
    modalBackdrop.querySelector('.modal-tools').innerHTML = card.querySelector('.project-tools').innerHTML;
    modalBackdrop.classList.add('open');
  });
});

// 5. نسخ البريد الإلكتروني ونموذج التواصل
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');

copyEmailBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(emailText.textContent.trim());
  const originalText = copyEmailBtn.textContent;
  copyEmailBtn.textContent = currentLang === 'ar' ? 'تم النسخ ✓' : 'Copied ✓';
  setTimeout(() => {
    copyEmailBtn.textContent = originalText;
  }, 2000);
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value;
  const type = document.getElementById('projectType').value;
  const message = document.getElementById('senderMessage').value;

  const subject = encodeURIComponent(`طلب مشروع (${type}) - من ${name}`);
  const body = encodeURIComponent(message);
  window.location.href = `mailto:eabuleyaman@gmail.com?subject=${subject}&body=${body}`;

  formStatus.textContent = currentLang === 'ar'
    ? 'جاري فتح تطبيق البريد لإرسال رسالتك...'
    : 'Opening your email client to send the message...';
  contactForm.reset();
});

// 6. حركة ظهور ناعمة أثناء التمرير
const revealElements = document.querySelectorAll('.project-card, .service-card, .step-item, .visual-card, .about-content, .skills-box, .contact-card, .contact-form');
revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => observer.observe(el));

// 7. تبديل اللغة (عربي / إنجليزي)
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
    ],
    aboutSub: 'من أنا؟',
    aboutTitle: 'أجمع بين الدقة التقنية والإبداع البصري',
    aboutText: 'أنا إيهاب أبواليمن، متخصص في تقنية المعلومات وتصميم وتطوير الويب والهويات البصرية. أؤمن بأن نجاح أي مشروع يبدأ من الانطباع الأول، لذلك أحرص على تقديم حلول متكاملة تجمع بين جمالية التصميم، وضوح الرسالة، وسلاسة الأداء.',
    skillsHeading: 'المهارات والأدوات',
    contactSub: 'لنبدأ العمل معاً',
    contactTitle: 'تواصل معي',
    contactDesc: 'هل لديك فكرة مشروع أو استفسار؟ يسعدني تواصلك لمناقشة التفاصيل.',
    copyBtn: 'نسخ البريد',
    submitBtn: 'إرسال الرسالة',
    copyright: '© 2026 إيهاب أبواليمن. جميع الحقوق محفوظة.'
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
    ],
    aboutSub: 'About Me',
    aboutTitle: 'Combining Technical Precision with Visual Creativity',
    aboutText: 'I am Ehab Abuleyaman, an IT specialist focused on web design, front-end development, and visual branding. I believe every successful project starts with a strong first impression, delivering clean, responsive, and memorable results.',
    skillsHeading: 'Skills & Tools',
    contactSub: "Let's Work Together",
    contactTitle: 'Contact Me',
    contactDesc: 'Have a project idea or inquiry? Feel free to reach out and discuss the details.',
    copyBtn: 'Copy Email',
    submitBtn: 'Send Message',
    copyright: '© 2026 Ehab Abuleyaman. All Rights Reserved.'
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

  document.querySelector('.about .section-subtitle').textContent = t.aboutSub;
  document.querySelector('.about .section-title').textContent = t.aboutTitle;
  document.querySelector('.about-text').textContent = t.aboutText;
  document.querySelector('.skills-heading').textContent = t.skillsHeading;

  document.querySelector('.contact .section-subtitle').textContent = t.contactSub;
  document.querySelector('.contact .section-title').textContent = t.contactTitle;
  document.querySelector('.contact .section-desc').textContent = t.contactDesc;
  copyEmailBtn.textContent = t.copyBtn;
  document.querySelector('.submit-btn').textContent = t.submitBtn;
  document.querySelector('.copyright').textContent = t.copyright;
});
// فتح نافذة التفاصيل عند النقر على صورة المشروع أيضاً
document.querySelectorAll('.project-image img').forEach(img => {
  img.addEventListener('click', () => {
    const detailsBtn = img.closest('.project-card')?.querySelector('.link-details');
    if (detailsBtn) detailsBtn.click();
  });
});
