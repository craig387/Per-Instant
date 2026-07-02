/* VYTRAA — interactions
   ─────────────────────────────────────────────────────────
   CHECKOUT LINKS — paste your real product URLs here.
   Every button with a data-sku attribute is wired to this map.
   Until a URL is set, buttons scroll to the product section.
   ───────────────────────────────────────────────────────── */
const CHECKOUT_URLS = {
  ignite:   "", // e.g. "https://your-store.myshopify.com/cart/1234567890:1"
  sustain:  "",
  rebuild:  "",
  shutdown: "",
  bundle:   "",
};

document.addEventListener("DOMContentLoaded", () => {
  /* Wire checkout buttons */
  document.querySelectorAll("[data-sku]").forEach((btn) => {
    const url = CHECKOUT_URLS[btn.dataset.sku];
    if (url) {
      btn.setAttribute("href", url);
    } else if (btn.getAttribute("href") === "#") {
      btn.setAttribute("href", "#stack");
    }
  });

  /* Mobile menu */
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Scroll reveals */
  const revealEls = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* Count-up stats */
  const counters = document.querySelectorAll("[data-count]");
  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    if (reduceMotion) {
      el.textContent = target.toLocaleString("en-US");
      return;
    }
    const dur = 1400;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window && !reduceMotion) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            cio.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => cio.observe(el));
  } else {
    counters.forEach(runCounter);
  }

  /* Mobile sticky CTA — appears after the hero, hides near footer */
  const mobileCta = document.getElementById("mobileCta");
  const hero = document.querySelector(".hero");
  const footer = document.querySelector(".footer");
  if (mobileCta && hero && footer && "IntersectionObserver" in window) {
    let pastHero = false;
    let atFooter = false;
    const update = () => mobileCta.classList.toggle("show", pastHero && !atFooter);
    new IntersectionObserver(
      ([e]) => { pastHero = !e.isIntersecting; update(); },
      { threshold: 0 }
    ).observe(hero);
    new IntersectionObserver(
      ([e]) => { atFooter = e.isIntersecting; update(); },
      { threshold: 0.05 }
    ).observe(footer);
  }

  /* Newsletter — front-end validation; point the fetch at your
     email provider (Klaviyo / MailerLite / etc.) when ready */
  const form = document.getElementById("newsletterForm");
  const msg = document.getElementById("brMsg");
  if (form && msg) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = form.email.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!valid) {
        msg.textContent = "// CHECK THE EMAIL AND PUNCH IN AGAIN";
        form.email.focus();
        return;
      }
      msg.textContent = "// CLOCKED IN. FIRST DISPATCH LANDS THIS WEEK.";
      form.reset();
    });
  }
});
