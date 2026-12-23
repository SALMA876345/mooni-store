/* =========================================================
   MOONI — Page interactions: scroll reveal, FAQ accordion,
   newsletter/contact form mock-submit.
   ========================================================= */

(function () {
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !items.length) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => io.observe(el));
  }

  function initFaqAccordion() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      if (!question || !answer) return;

      question.addEventListener("click", () => {
        const isOpen = item.getAttribute("data-open") === "true";

        item.closest(".faq-list").querySelectorAll(".faq-item").forEach((other) => {
          if (other !== item) {
            other.setAttribute("data-open", "false");
            other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
            other.querySelector(".faq-answer").style.maxHeight = null;
          }
        });

        item.setAttribute("data-open", String(!isOpen));
        question.setAttribute("aria-expanded", String(!isOpen));
        answer.style.maxHeight = !isOpen ? answer.scrollHeight + "px" : null;
      });
    });
  }

  function initMockForms() {
    document.querySelectorAll("[data-mock-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const note = form.querySelector("[data-form-success]");
        form.querySelectorAll("input, textarea, select").forEach((f) => (f.disabled = true));
        const btn = form.querySelector("button[type='submit']");
        if (btn) btn.disabled = true;
        if (note) {
          note.hidden = false;
          note.focus && note.focus();
        }
      });
    });
  }

  function init() {
    initReveal();
    initFaqAccordion();
    initMockForms();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  document.addEventListener("mooni:langchange", () => {
    document.querySelectorAll(".faq-answer").forEach((a) => {
      const item = a.closest(".faq-item");
      if (item && item.getAttribute("data-open") === "true") {
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });
})();
