/**
* Template Name: Style (Refurbished for Smooth Transitions & Component Polish)
*/

(function() {
  "use strict";

  const scrollProgress = document.getElementById("scroll-progress");

  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = pct + "%";
  }

  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader) return;
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 80 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', () => {
    toggleScrolled();
    updateScrollProgress();
  }, { passive: true });
  window.addEventListener('load', () => {
    toggleScrolled();
    updateScrollProgress();
  });

  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    if (mobileNavToggleBtn) {
      mobileNavToggleBtn.classList.toggle('bi-list');
      mobileNavToggleBtn.classList.toggle('bi-x');
    }
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });
  });

  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  let scrollTopBtn = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTopBtn) {
      window.scrollY > 140 ? scrollTopBtn.classList.add('active') : scrollTopBtn.classList.remove('active');
    }
  }
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop, { passive: true });

  function aosInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 550,
        easing: 'ease-out-quart',
        offset: 50,
        once: true,
        mirror: false
      });
    }
  }
  window.addEventListener('load', aosInit);

  if (typeof PureCounter !== 'undefined') {
    new PureCounter();
  }

  const selectTyped = document.querySelector('.typed');
  if (selectTyped && typeof Typed !== 'undefined') {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 70,
      backSpeed: 38,
      backDelay: 1800
    });
  }

  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    if (typeof Waypoint !== 'undefined') {
      new Waypoint({
        element: item,
        offset: '80%',
        handler: function() {
          let progress = item.querySelectorAll('.progress .progress-bar');
          progress.forEach(el => {
            el.style.width = el.getAttribute('aria-valuenow') + '%';
          });
        }
      });
    }
  });

  if (typeof GLightbox !== 'undefined') {
    GLightbox({ selector: '.glightbox' });
  }

  // Accurate CSS-driven Portfolio Filter Transitions (avoids AOS inline style conflicts)
  const filterBtns = document.querySelectorAll('.portfolio-filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio .education-item[data-category]');
  const groupLabels = document.querySelectorAll('.portfolio .portfolio-group-label');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.getAttribute('data-filter');

      groupLabels.forEach((lbl) => {
        const grp = lbl.getAttribute('data-group');
        const showLabel = filter === 'all' || filter === grp;
        lbl.classList.toggle('is-filtered-out', !showLabel);
        if (showLabel) {
          lbl.classList.remove('is-revealing');
          void lbl.offsetWidth;
          lbl.classList.add('is-revealing');
        }
      });

      let stagger = 0;
      portfolioItems.forEach((item) => {
        const match = filter === 'all' || item.getAttribute('data-category') === filter;
        const card = item.querySelector('.education-content');
        if (match) {
          item.classList.remove('is-filtered-out');
          item.classList.add('aos-animate');
          if (card) {
            card.classList.remove('is-revealing');
            card.style.animationDelay = `${stagger * 55}ms`;
            void card.offsetWidth;
            card.classList.add('is-revealing');
          }
          stagger += 1;
        } else {
          item.classList.add('is-filtered-out');
        }
      });
    });
  });

  // One-click Email Copy
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="bi bi-check2-circle"></i> Email Copied!';
        copyBtn.classList.add('is-copied');
        setTimeout(() => {
          copyBtn.innerHTML = orig;
          copyBtn.classList.remove('is-copied');
        }, 1800);
      } catch (_) {
        window.location.href = 'mailto:' + email;
      }
    });
  }

  window.addEventListener('load', function() {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop || 0),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    });
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy, { passive: true });

})();
