/* ═══════════════════════════════════════════════════════════
   LE CARNOT – WIMEREUX · JavaScript
   ═══════════════════════════════════════════════════════════ */

"use strict";

/* ─── PAGE LOADER ────────────────────────────────────────── */
(function initLoader() {
  const loader = document.createElement("div");
  loader.className = "page-loader";
  document.body.prepend(loader);
  window.addEventListener("load", () => {
    setTimeout(() => loader.remove(), 1600);
  });
})();

/* ─── CUSTOM CURSOR ──────────────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursorFollower");
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + "px";
    cursor.style.top  = mouseY + "px";
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + "px";
    follower.style.top  = followerY + "px";
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effect
  document.querySelectorAll("a, button, .galerie__item, .hotel__room, .menu__item, .testimonial__card").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.classList.add("cursor--hover");
      follower.classList.add("cursor__follower--hover");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("cursor--hover");
      follower.classList.remove("cursor__follower--hover");
    });
  });
})();

/* ─── NAVIGATION ─────────────────────────────────────────── */
(function initNav() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (!nav) return;

  // Scroll → sticky style
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 60);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Burger toggle
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const open = burger.classList.toggle("open");
      mobileMenu.classList.toggle("open", open);
    });
    // Close on link click
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        burger.classList.remove("open");
        mobileMenu.classList.remove("open");
      });
    });
  }

  // Active link on scroll
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__links a");
  function highlightNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach((section) => {
      if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
        navLinks.forEach((l) => l.classList.remove("active"));
        const link = document.querySelector(`.nav__links a[href="#${section.id}"]`);
        if (link) link.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", highlightNav, { passive: true });
})();

/* ─── HERO PARALLAX ──────────────────────────────────────── */
(function initParallax() {
  const heroParallax = document.getElementById("heroParallax");
  if (!heroParallax) return;

  let ticking = false;
  function updateParallax() {
    const scrollY = window.scrollY;
    heroParallax.style.transform = `translateY(${scrollY * 0.45}px)`;
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
})();

/* ─── SCROLL REVEAL ──────────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  els.forEach((el) => observer.observe(el));
})();

/* ─── COUNTER ANIMATION ──────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const isDecimal = target % 1 !== 0;
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const val = easeOut(progress) * target;
      el.textContent = isDecimal ? val.toFixed(1) : Math.round(val);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = isDecimal ? target.toFixed(1) : target;
    }
    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
})();

/* ─── MENU TABS ──────────────────────────────────────────── */
(function initMenuTabs() {
  const tabs = document.querySelectorAll(".menu__tab");
  const panels = document.querySelectorAll(".menu__panel");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const target = document.getElementById(`tab-${tab.dataset.tab}`);
      if (target) target.classList.add("active");

      // Re-trigger reveal on newly visible items
      target.querySelectorAll(".reveal-up").forEach((el) => {
        el.classList.remove("visible");
        setTimeout(() => el.classList.add("visible"), 50);
      });
    });
  });
})();

/* ─── TESTIMONIALS CAROUSEL ──────────────────────────────── */
(function initTestimonials() {
  const track = document.getElementById("testimonialTrack");
  const dots  = document.querySelectorAll(".dot");
  if (!track || !dots.length) return;

  const cards = track.querySelectorAll(".testimonial__card");
  // On big screens show all, hide dots
  const isGrid = () => window.innerWidth >= 900;

  function showAll() {
    cards.forEach((c) => c.classList.add("active"));
    dots.forEach((d, i) => d.classList.toggle("active", i === 0));
  }

  // Mobile carousel
  let current = 0;
  function showCard(index) {
    cards.forEach((c) => c.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));
    cards[index].classList.add("active");
    if (dots[index]) dots[index].classList.add("active");
  }

  function init() {
    if (isGrid()) {
      showAll();
    } else {
      showCard(current);
    }
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      if (!isGrid()) { current = i; showCard(i); }
    });
  });

  // Auto-advance on mobile
  setInterval(() => {
    if (!isGrid()) {
      current = (current + 1) % cards.length;
      showCard(current);
    }
  }, 5000);

  window.addEventListener("resize", init);
  init();
})();

/* ─── CONTACT FORM ───────────────────────────────────────── */
(function initForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    btn.disabled = true;
    btn.textContent = "Envoi en cours…";

    // Simulate send
    setTimeout(() => {
      const wrapper = form.parentElement;
      const title = wrapper.querySelector("h3");
      if (title) title.style.display = "none";
      form.innerHTML = `
        <div class="form--success">
          <div class="success-icon">✓</div>
          <h4>Message envoyé !</h4>
          <p>Merci pour votre demande. Notre équipe vous répondra dans les plus brefs délais.</p>
        </div>`;
    }, 1200);
  });

  // Floating label effect via CSS done via focus/blur classes
  form.querySelectorAll("input, textarea, select").forEach((input) => {
    input.addEventListener("focus", () => input.parentElement.classList.add("focused"));
    input.addEventListener("blur",  () => input.parentElement.classList.remove("focused"));
  });
})();

/* ─── SMOOTH SCROLL ──────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();

/* ─── GALERIE LIGHTBOX ───────────────────────────────────── */
(function initLightbox() {
  const items = document.querySelectorAll(".galerie__item");
  if (!items.length) return;

  // Create lightbox DOM
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `
    <div class="lightbox__backdrop"></div>
    <div class="lightbox__content">
      <img class="lightbox__img" src="" alt="" />
      <p class="lightbox__caption"></p>
      <button class="lightbox__close" aria-label="Fermer">✕</button>
      <button class="lightbox__prev" aria-label="Précédent">‹</button>
      <button class="lightbox__next" aria-label="Suivant">›</button>
    </div>`;
  document.body.appendChild(lb);

  // Style lightbox
  const style = document.createElement("style");
  style.textContent = `
    .lightbox{position:fixed;inset:0;z-index:5000;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s;}
    .lightbox.open{opacity:1;pointer-events:all;}
    .lightbox__backdrop{position:absolute;inset:0;background:rgba(10,16,30,.92);cursor:pointer;}
    .lightbox__content{position:relative;max-width:90vw;max-height:90vh;display:flex;flex-direction:column;align-items:center;gap:12px;}
    .lightbox__img{max-width:90vw;max-height:80vh;object-fit:contain;border-radius:4px;transform:scale(.95);transition:transform .4s cubic-bezier(.16,1,.3,1);display:block;}
    .lightbox.open .lightbox__img{transform:scale(1);}
    .lightbox__caption{color:rgba(245,240,232,.7);font-family:'Playfair Display',serif;font-style:italic;font-size:1rem;}
    .lightbox__close{position:absolute;top:-40px;right:0;background:none;border:none;color:rgba(245,240,232,.7);font-size:1.5rem;cursor:pointer;transition:color .2s;padding:8px;}
    .lightbox__close:hover{color:#c9a96e;}
    .lightbox__prev,.lightbox__next{position:absolute;top:50%;transform:translateY(-50%);background:rgba(245,240,232,.1);border:1px solid rgba(245,240,232,.2);border-radius:50%;width:48px;height:48px;color:var(--cream,#f5f0e8);font-size:1.5rem;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .3s;}
    .lightbox__prev:hover,.lightbox__next:hover{background:rgba(201,169,110,.3);}
    .lightbox__prev{left:-70px;}
    .lightbox__next{right:-70px;}
    @media(max-width:768px){.lightbox__prev{left:8px;}.lightbox__next{right:8px;}.lightbox__prev,.lightbox__next{top:auto;bottom:-60px;transform:none;}}
  `;
  document.head.appendChild(style);

  const lbImg      = lb.querySelector(".lightbox__img");
  const lbCaption  = lb.querySelector(".lightbox__caption");
  const lbClose    = lb.querySelector(".lightbox__close");
  const lbPrev     = lb.querySelector(".lightbox__prev");
  const lbNext     = lb.querySelector(".lightbox__next");
  const lbBackdrop = lb.querySelector(".lightbox__backdrop");

  let current = 0;
  const images = [];

  items.forEach((item, i) => {
    const bg  = item.style.backgroundImage.slice(5, -2);
    const cap = item.querySelector(".galerie__item-overlay span")?.textContent || "";
    images.push({ src: bg, caption: cap });

    item.style.cursor = "pointer";
    item.addEventListener("click", () => open(i));
  });

  function open(index) {
    current = index;
    lbImg.src     = images[current].src;
    lbCaption.textContent = images[current].caption;
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }
  function prev() { current = (current - 1 + images.length) % images.length; open(current); }
  function next() { current = (current + 1) % images.length; open(current); }

  lbClose.addEventListener("click", close);
  lbBackdrop.addEventListener("click", close);
  lbPrev.addEventListener("click", prev);
  lbNext.addEventListener("click", next);
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft")  prev();
    if (e.key === "ArrowRight") next();
  });
})();

/* ─── HEADER TITLE STAGGER ON LOAD ──────────────────────── */
(function initHeroEntrance() {
  const revealEls = document.querySelectorAll(".hero .reveal-up");
  // Already visible when page loads (hero is above fold)
  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add("visible"));
  }, 200);
})();
