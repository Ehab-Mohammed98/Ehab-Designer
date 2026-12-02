 <script>
    // 1. تبديل الوضع الليلي والنهاري
    const themeBtn = document.getElementById('themeToggle');
    themeBtn.addEventListener('click', () => {
      const html = document.documentElement;
      const isLight = html.getAttribute('data-theme') === 'light';
      html.setAttribute('data-theme', isLight ? 'dark' : 'light');
      themeBtn.textContent = isLight ? '☀️' : '🌙';
    });

    // 2. تصفية المشاريع حسب الفئة
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        cards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });

    // 3. بيانات دراسة الحالة لكل مشروع (عدّلها بمشاريعك الحقيقية)
    const projectsData = {
      p1: {
        category: 'تطوير مواقع • 2026',
        title: 'بوابة القبول والتسجيل الرقمية',
        problem: 'صعوبة إكمال استمارة التسجيل عبر الهواتف الذكية وكثرة الأخطاء أثناء إدخال البيانات.',
        solution: 'إعادة بناء الواجهة بتصميم متجاوب يدعم اللغة العربية (RTL) مع تقسيم النموذج إلى خطوات واضحة وتحقق فوري.',
        result: 'تسريع عملية التسجيل وتقليل أخطاء الإدخال. الأدوات: HTML5, CSS3, JavaScript.'
      },
      p2: {
        category: 'هويات وتصميم • 2026',
        title: 'الهوية البصرية لمعرض تقني',
        problem: 'الحاجة لهوية بصرية حديثة تجمع بين الطابع التقني وسهولة التطبيق على اللافتات والمطبوعات.',
        solution: 'تصميم شعار هندسي مرن مع لوحة ألوان عالية التباين ونماذج تطبيقية جاهزة للطباعة والعرض الرقمي.',
        result: 'توحيد المظهر البصري لجميع منصات المعرض. الأدوات: برامج التصميم الجرافيكي والذكاء الاصطناعي.'
      },
      p3: {
        category: 'تطوير مواقع • 2025',
        title: 'واجهة تطبيق توصيل وتنقل',
        problem: 'تشتت المستخدم في شاشة طلب الرحلة وصعوبة تتبع حالة السائق.',
        solution: 'تصميم واجهة أمامية نظيفة تركز على الخريطة وبطاقة تفاصيل الرحلة السفلية بأقل عدد من النقرات.',
        result: 'تجربة مستخدم سلسة وسريعة الاستجابة على مختلف الشاشات.'
      },
      p4: {
        category: 'رسوم ومحتوى • 2026',
        title: 'سلسلة رسوم تعليمية للخوارزميات',
        problem: 'صعوبة استيعاب المفاهيم البرمجية المجردة من خلال الشرح النصي فقط.',
        solution: 'إنتاج رسوم توضيحية وشخصيات بصرية تشرح خطوات عمل الخوارزميات خطوة بخطوة.',
        result: 'زيادة وضوح المحتوى التعليمي وجاذبيته للمشاهدين.'
      }
    };

    const modal = document.getElementById('projectModal');
    function openModal(id) {
      const data = projectsData[id];
      document.getElementById('mCategory').textContent = data.category;
      document.getElementById('mTitle').textContent = data.title;
      document.getElementById('mProblem').textContent = data.problem;
      document.getElementById('mSolution').textContent = data.solution;
      document.getElementById('mResult').textContent = data.result;
      modal.classList.add('open');
    }

    function closeModal() {
      modal.classList.remove('open');
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    // 4. محاكاة إرسال نموذج التواصل
    document.getElementById('contactForm').addEventListener('submit', function(e) {
      e.preventDefault();
      document.getElementById('formFeedback').textContent = 'تم استلام رسالتك بنجاح! سأتواصل معك قريباً.';
      this.reset();
    });
  </script>
