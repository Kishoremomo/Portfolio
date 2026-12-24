/* Krishnakumar M — Portfolio scripts */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const themeToggle = $("#theme-toggle");
  const storedTheme = localStorage.getItem("portfolio-theme");
  if (storedTheme === "light" || storedTheme === "dark") {
    root.setAttribute("data-theme", storedTheme);
  }
  const syncThemeMeta = () => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", root.getAttribute("data-theme") === "light" ? "#f6f8fc" : "#070b14");
  };
  syncThemeMeta();
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      syncThemeMeta();
    });
  }

  /* ---------- Navbar, mobile menu, active link, back-to-top ---------- */
  const navbar = $("#navbar");
  const navToggle = $("#nav-toggle");
  const navMenu = $("#nav-menu");
  const navLinks = $$(".nav-link");
  const toTop = $("#to-top");
  const sections = $$("main section[id]");

  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.classList.toggle("active", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("click", (e) => {
    if (!navMenu.classList.contains("open")) return;
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 30);
    toTop.classList.toggle("show", y > 520);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));

  // Active nav link
  if ("IntersectionObserver" in window && sections.length) {
    const map = new Map(navLinks.map((l) => [l.getAttribute("href").slice(1), l]));
    const visible = new Map();
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => visible.set(en.target.id, en.isIntersecting ? en.intersectionRatio : 0));
        let best = "";
        let bestRatio = 0;
        visible.forEach((ratio, id) => {
          if (ratio > bestRatio) { bestRatio = ratio; best = id; }
        });
        if (!best) return;
        navLinks.forEach((l) => l.classList.remove("active"));
        const active = map.get(best);
        if (active) active.classList.add("active");
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5, 1] }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    revealEls.forEach((el, i) => {
      // small stagger for siblings inside grids
      const parent = el.parentElement;
      const siblings = parent ? Array.from(parent.children).filter((c) => c.classList.contains("reveal")) : [];
      const index = siblings.indexOf(el);
      if (index > 0 && siblings.length > 1) el.style.transitionDelay = Math.min(index * 70, 280) + "ms";
    });
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            obs.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Typing role text ---------- */
  const typedEl = $("#typed-role");
  const roles = ["Full-Stack Web Developer", "React Developer", "Python Developer", "Freelance Web Developer"];
  if (typedEl) {
    if (prefersReducedMotion) {
      typedEl.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;
      const tick = () => {
        const word = roles[roleIndex];
        if (!deleting) {
          charIndex++;
          typedEl.textContent = word.slice(0, charIndex);
          if (charIndex === word.length) {
            deleting = true;
            setTimeout(tick, 1700);
            return;
          }
          setTimeout(tick, 70 + Math.random() * 45);
        } else {
          charIndex--;
          typedEl.textContent = word.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(tick, 350);
            return;
          }
          setTimeout(tick, 32);
        }
      };
      typedEl.textContent = "";
      setTimeout(tick, 500);
    }
  }

  /* ---------- Stat counters ---------- */
  const counters = $$("[data-count]");
  const runCounter = (el) => {
    const target = Number(el.getAttribute("data-count")) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      const cObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              runCounter(en.target);
              obs.unobserve(en.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => cObs.observe(el));
    }
  }

  /* ---------- Contact form (opens email app with a ready message) ---------- */
  const form = $("#contact-form");
  if (form) {
    const errorEl = $("#form-error");
    const hintEl = $("#form-hint");
    const defaultHint = hintEl ? hintEl.textContent : "";

    const setError = (message, field) => {
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.hidden = !message;
      }
      $$(".invalid", form).forEach((el) => el.classList.remove("invalid"));
      if (field) {
        field.classList.add("invalid");
        field.focus();
      }
    };

    $$("input, textarea", form).forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("invalid");
        if (errorEl) errorEl.hidden = true;
        if (hintEl) { hintEl.textContent = defaultHint; hintEl.classList.remove("success"); }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const name = (data.name || "").trim();
      const email = (data.email || "").trim();
      const subject = (data.subject || "").trim();
      const message = (data.message || "").trim();

      if (name.length < 2) return setError("Please enter your name.", form.elements.name);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setError("Please enter a valid email address.", form.elements.email);
      if (subject.length < 3) return setError("Please enter a subject.", form.elements.subject);
      if (message.length < 10) return setError("Please write a message of at least 10 characters.", form.elements.message);

      setError("");
      const body = `Hi Krishnakumar,\n\n${message}\n\n— ${name}\nEmail: ${email}`;
      const mailto = `mailto:m.krishnakumar1656@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;

      if (hintEl) {
        hintEl.textContent = "Opening your email app… If nothing happens, email m.krishnakumar1656@gmail.com directly.";
        hintEl.classList.add("success");
      }
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
