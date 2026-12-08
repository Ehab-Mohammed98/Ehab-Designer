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
    filters: ['الكل', 'تطوير الويب', 'الهويات البصرية', 'المطبوعات والفعاليات']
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
    filters: ['All', 'Web Development', 'Brand Identity', 'Print & Events']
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
});
