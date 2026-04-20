// === Навигация при скролле ===
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // === Мобильное меню ===
    function toggleMenu() {
      document.getElementById('navLinks').classList.toggle('open');
    }
    function closeMenu() {
      document.getElementById('navLinks').classList.remove('open');
    }

    // === Лайтбокс ===
    function openLightbox(el) {
      const img = el.querySelector('img');
      document.getElementById('lightboxImg').src = img.src;
      document.getElementById('lightbox').classList.add('active');
    }
    function closeLightbox() {
      document.getElementById('lightbox').classList.remove('active');
    }

    // === Анимация появления при скролле ===
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // === Анимация счётчиков ===
    function animateCounter(id, target, suffix = '') {
      const el = document.getElementById(id);
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current.toLocaleString() + suffix;
      }, 25);
    }

    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounter('stat1', 850, '+');
        animateCounter('stat2', 3200, '+');
        animateCounter('stat3', 24);
        animateCounter('stat4', 5);
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });

    statsObserver.observe(document.querySelector('.stats'));