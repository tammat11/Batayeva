// Conditional Popover API polyfill (only when native support is absent)
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js");
}

/* ==========================================================================
   1. Bilingual Dictionary (RU / EN)
   ========================================================================== */

const translations = {
  ru: {
    skip: "Перейти к содержанию",
    "brand.meta": "МУИТ · Алматы",
    "nav.menu": "Меню",
    "nav.about": "О преподавателе",
    "nav.programs": "Программы",
    "nav.process": "Как это работает",
    "nav.faq": "Вопросы",
    "nav.contact": "Записаться",
    "hero.kicker": "IITU · Алматы — США",
    "hero.title": "Английский язык и <em>языковые программы в США</em>",
    "hero.lead":
      "Преподаватель МУИТ Сауле А. Батаева помогает студентам и старшеклассникам выучить живой американский английский, сдать TOEFL / IELTS и поехать на языковые программы в США.",
    "hero.ctaPrimary": "Оставить заявку",
    "hero.ctaSecondary": "Смотреть программы ↓",
    "facts.f1.dt": "Университет",
    "facts.f1.dd": "МУИТ (IITU), Алматы",
    "facts.f2.dt": "Формат",
    "facts.f2.dd": "Очно, онлайн и поездки в США",
    "facts.f3.dt": "Связь",
    "hero.caption": "Языковые школы, летние программы и академическая подготовка к США",
    "about.kicker": "О преподавателе",
    "about.title": "Сауле А. Батаева",
    "about.sub": "Преподаватель МУИТ (IITU), Алматы",
    "about.lead":
      "Занятия строятся вокруг реальной языковой среды США — без зубрёжки ради оценок. Главная задача: чтобы студент спокойно говорил, писал академические работы и чувствовал себя уверенно на американском кампусе.",
    "about.p1":
      "Работа в Международном университете информационных технологий (МУИТ) даёт точное понимание того, с какими сложностями сталкиваются казахстанские студенты: языковой барьер при живом общении, академическое письмо и страх перед экзаменами.",
    "about.p2":
      "Помимо подготовки в Алматы и онлайн, Сауле сопровождает поездки на языковые программы в США — от выбора подходящей школы и предварительной адаптации до подготовки к интервью.",
    "about.photoCaption": "Семинарский формат: живые дискуссии, разбор американских текстов и практика речи",
    "programs.kicker": "Направления",
    "programs.title": "Программы и подготовка",
    "programs.select": "Выбрать →",
    "programs.p1.title": "Языковые программы в США",
    "programs.p1.meta": "Летние и семестровые курсы · Погружение",
    "programs.p1.desc":
      "Подбор языковой школы в США, подготовка к поездке в Алматы, помощь с документами и тренировка интервью.",
    "programs.p2.title": "TOEFL, IELTS и Academic English",
    "programs.p2.meta": "Экзамены и академическое письмо",
    "programs.p2.desc":
      "Системная подготовка ко всем четырём секциям экзаменов для поступления в вузы США и программы обмена. Пробные тесты и разбор эссе по американским стандартам.",
    "programs.p3.title": "American English & Speaking Club",
    "programs.p3.meta": "Разговорная практика · Мини-группы",
    "programs.p3.desc":
      "Снятие языкового барьера, живое американское произношение, идиомы, дебаты и уверенные выступления.",
    "programs.p4.title": "Менторинг по учёбе и обмену в США",
    "programs.p4.meta": "Индивидуальное сопровождение",
    "programs.p4.desc":
      "Для студентов МУИТ и старшеклассников: выбор программ академической мобильности, редактура Statement of Purpose и CV, репетиция собеседований.",
    "process.kicker": "Этапы",
    "process.title": "Как выстраивается работа",
    "process.s1.title": "Короткая диагностика",
    "process.s1.desc": "Знакомимся, оцениваем текущий уровень языка и фиксируем конкретную цель и сроки.",
    "process.s2.title": "Выбор маршрута",
    "process.s2.desc": "Подбираем подходящую языковую программу в США или курс подготовки под ваш график учёбы.",
    "process.s3.title": "Регулярная практика",
    "process.s3.desc": "Занятия очно в Алматы или онлайн: речь, академическое письмо, эссе и пробные тесты.",
    "process.s4.title": "Поездка и результат",
    "process.s4.desc": "Подготовка к интервью, зачисление на программу в США и поддержка на этапе адаптации.",
    "faq.kicker": "Вопросы",
    "faq.title": "Частые вопросы",
    "faq.q1.q": "С каким уровнем английского можно прийти?",
    "faq.q1.a":
      "От Elementary (A2) до Advanced (C1). На вводной встрече определим ваш текущий уровень и подберём реалистичный план.",
    "faq.q2.q": "Удобно ли совмещать с парами в МУИТ или школой?",
    "faq.q2.a":
      "Да, время занятий подбирается под расписание учёбы. Поездки в США обычно планируются на летние или зимние каникулы, либо на семестр обмена.",
    "faq.q3.q": "Могут ли записаться студенты не из МУИТ?",
    "faq.q3.a":
      "Да, программы открыты для студентов любых вузов, старшеклассников и тех, кто готовится к учёбе или стажировке в США.",
    "faq.q4.q": "Что происходит после отправки заявки?",
    "faq.q4.a":
      "Заявка сразу открывается в WhatsApp с заполненным текстом — вам останется нажать «Отправить», после чего мы договоримся о времени консультации.",
    "contact.kicker": "Запись",
    "contact.title": "Обсудить обучение и программы в США",
    "contact.lead":
      "Заполните короткую анкету — кнопка ниже сформирует сообщение и переведёт вас прямо в WhatsApp Сауле А. Батаевой.",
    "contact.locLabel": "Локация",
    "contact.locValue": "Алматы (МУИТ / IITU) и онлайн",
    "contact.langLabel": "Языки",
    "contact.langValue": "Русский · English · Қазақша",
    "form.nameLabel": "Имя и фамилия",
    "form.nameError": "Введите ваше имя (минимум 2 символа).",
    "form.phoneLabel": "Телефон / WhatsApp",
    "form.phoneHint": "Например: +7 701 000 00 00",
    "form.phoneError": "Укажите номер телефона для связи.",
    "form.emailLabel": "Email (необязательно)",
    "form.emailHint": "Формат: name@example.com",
    "form.emailError": "Проверьте формат email (name@example.com).",
    "form.programLegend": "Направление",
    "form.prog1": "Языковые программы в США",
    "form.prog2": "TOEFL / IELTS / Academic English",
    "form.prog3": "American English & Speaking Club",
    "form.prog4": "Менторинг по учёбе и обмену в США",
    "form.msgLabel": "Уровень английского и цель (по желанию)",
    "form.submit": "Отправить заявку в WhatsApp",
    "footer.meta": "МУИТ (IITU) · Алматы · Программы в США",
  },
  en: {
    skip: "Skip to content",
    "brand.meta": "IITU · Almaty",
    "nav.menu": "Menu",
    "nav.about": "About",
    "nav.programs": "Programs",
    "nav.process": "How It Works",
    "nav.faq": "FAQ",
    "nav.contact": "Apply",
    "hero.kicker": "IITU · Almaty — USA",
    "hero.title": "American English & <em>U.S. language programs</em>",
    "hero.lead":
      "IITU lecturer Saule A. Batayeva prepares students and high schoolers for real-world American English, TOEFL / IELTS, and language immersion programs in the United States.",
    "hero.ctaPrimary": "Apply via WhatsApp",
    "hero.ctaSecondary": "View programs ↓",
    "facts.f1.dt": "University",
    "facts.f1.dd": "IITU, Almaty",
    "facts.f2.dt": "Format",
    "facts.f2.dd": "In-person, online & U.S. trips",
    "facts.f3.dt": "Direct",
    "hero.caption": "Language schools, summer campus courses, and U.S. academic preparation",
    "about.kicker": "Instructor",
    "about.title": "Saule A. Batayeva",
    "about.sub": "IITU lecturer, Almaty",
    "about.lead":
      "Lessons focus on real American academic and spoken English — not rote memorization. The goal is simple: speak clearly, write strong essays, and feel at home on a U.S. campus.",
    "about.p1":
      "Teaching at International Information Technology University (IITU) gives firsthand insight into what students actually struggle with: speaking hesitation, academic writing structure, and exam pressure.",
    "about.p2":
      "Alongside classes in Almaty and online, Saule guides students through U.S. language immersion programs — from choosing the right school and pre-departure prep to interview coaching.",
    "about.photoCaption": "Seminar format: open discussion, authentic American texts, and active speaking",
    "programs.kicker": "Programs",
    "programs.title": "Courses & U.S. Pathways",
    "programs.select": "Select →",
    "programs.p1.title": "Language Programs in the USA",
    "programs.p1.meta": "Summer & semester courses · Immersion",
    "programs.p1.desc":
      "Selecting an accredited U.S. language school, pre-departure prep in Almaty, document guidance, and interview practice.",
    "programs.p2.title": "TOEFL, IELTS & Academic English",
    "programs.p2.meta": "Exams & academic writing",
    "programs.p2.desc":
      "Structured prep across all four exam sections for U.S. admissions and exchange programs. Regular mock exams and U.S.-style essay feedback.",
    "programs.p3.title": "American English & Speaking Club",
    "programs.p3.meta": "Spoken fluency · Small cohorts",
    "programs.p3.desc":
      "Breaking the speaking barrier through natural American pronunciation, idioms, debates, and presentations.",
    "programs.p4.title": "U.S. Study & Exchange Mentoring",
    "programs.p4.meta": "1-on-1 advising",
    "programs.p4.desc":
      "For IITU students and high school applicants: choosing mobility programs, polishing Statements of Purpose and CVs, and mock interviews.",
    "process.kicker": "Process",
    "process.title": "How we work together",
    "process.s1.title": "Quick Assessment",
    "process.s1.desc": "We meet, check your current level, and define a clear goal and timeline.",
    "process.s2.title": "Program Match",
    "process.s2.desc": "We select the right U.S. language program or prep track around your study schedule.",
    "process.s3.title": "Steady Practice",
    "process.s3.desc": "In-person in Almaty or online: speaking, academic writing, essays, and mock tests.",
    "process.s4.title": "Departure & Support",
    "process.s4.desc": "Interview prep, enrollment in your U.S. program, and ongoing guidance.",
    "faq.kicker": "Questions",
    "faq.title": "Frequently Asked",
    "faq.q1.q": "What English level do I need to start?",
    "faq.q1.a":
      "Anywhere from Elementary (A2) to Advanced (C1). We assess your level on the first call and build a realistic plan.",
    "faq.q2.q": "Can I fit this around my IITU or school schedule?",
    "faq.q2.a":
      "Yes — sessions adapt to university or school hours. U.S. language trips are usually planned for summer/winter breaks or an exchange semester.",
    "faq.q3.q": "Can students outside IITU join?",
    "faq.q3.a":
      "Yes, programs are open to students from any university, high schoolers, and anyone preparing for study or internships in the USA.",
    "faq.q4.q": "What happens after I submit the form?",
    "faq.q4.a":
      "It opens WhatsApp with your application pre-filled — just press Send and we will schedule your consultation.",
    "contact.kicker": "Apply",
    "contact.title": "Discuss classes & U.S. programs",
    "contact.lead":
      "Fill out the short form — the button below builds your message and takes you straight to Saule A. Batayeva's WhatsApp.",
    "contact.locLabel": "Location",
    "contact.locValue": "Almaty (IITU) & online",
    "contact.langLabel": "Languages",
    "contact.langValue": "English · Русский · Қазақша",
    "form.nameLabel": "Full Name",
    "form.nameError": "Please enter your name (at least 2 characters).",
    "form.phoneLabel": "Phone / WhatsApp",
    "form.phoneHint": "e.g., +7 701 000 00 00",
    "form.phoneError": "Please enter a phone number.",
    "form.emailLabel": "Email (optional)",
    "form.emailHint": "Format: name@example.com",
    "form.emailError": "Enter a valid email (name@example.com).",
    "form.programLegend": "Program of interest",
    "form.prog1": "Language Programs in the USA",
    "form.prog2": "TOEFL / IELTS / Academic English",
    "form.prog3": "American English & Speaking Club",
    "form.prog4": "U.S. Study & Exchange Mentoring",
    "form.msgLabel": "Current level & goal (optional)",
    "form.submit": "Send Application via WhatsApp",
    "footer.meta": "IITU · Almaty · U.S. Language Programs",
  },
};

let currentLang = "ru";

const applyLanguage = (lang) => {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = translations[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;
    if (key === "hero.title") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(lang === "en"));
    toggle.setAttribute(
      "aria-label",
      lang === "ru" ? "Switch language to English" : "Переключить язык на русский"
    );
    toggle.querySelectorAll("[data-lang-label]").forEach((item) => {
      item.classList.toggle("is-active", item.getAttribute("data-lang-label") === lang);
    });
  }

  syncNavbarLayout(true);
};

document.getElementById("lang-toggle")?.addEventListener("click", () => {
  applyLanguage(currentLang === "ru" ? "en" : "ru");
});

/* ==========================================================================
   2. Responsive Navbar (Measure-based is-wide + Popover sync)
   ========================================================================== */

const header = document.querySelector(".site-header");
const headerInner = document.querySelector(".header-inner");
const siteMenu = document.getElementById("site-menu");
let lastHeaderWidth = 0;

function syncNavbarLayout(force = false) {
  if (!header || !headerInner || !siteMenu) return;

  const currentWidth = header.clientWidth;
  const currentlyWide = header.classList.contains("is-wide");

  if (!force && !currentlyWide && currentWidth <= lastHeaderWidth) {
    lastHeaderWidth = currentWidth;
    return;
  }
  lastHeaderWidth = currentWidth;

  const wasOpen = !currentlyWide && siteMenu.matches(":popover-open");

  header.classList.add("is-measuring");
  header.classList.add("is-wide");
  siteMenu.removeAttribute("popover");

  const fits = headerInner.scrollWidth <= headerInner.clientWidth + 1;

  if (!fits) {
    header.classList.remove("is-wide");
    siteMenu.setAttribute("popover", "auto");
    if (wasOpen && typeof siteMenu.showPopover === "function") {
      try {
        siteMenu.showPopover();
      } catch {
        // Ignore while polyfill initializes
      }
    }
  }

  requestAnimationFrame(() => {
    header.classList.remove("is-measuring");
  });
}

if (header && siteMenu && typeof ResizeObserver !== "undefined") {
  const ro = new ResizeObserver(() => syncNavbarLayout());
  ro.observe(header);
  ro.observe(siteMenu);
}

siteMenu?.addEventListener("click", (e) => {
  const link = e.target.closest("a[href^='#']");
  if (link && !header.classList.contains("is-wide") && typeof siteMenu.hidePopover === "function") {
    try {
      siteMenu.hidePopover();
    } catch {
      // No-op
    }
  }
});

// Highlight current section
const navLinks = [...document.querySelectorAll(".site-menu a[href^='#']")];
const observedSections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if (observedSections.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === id) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  observedSections.forEach((sec) => sectionObserver.observe(sec));
}

// Pre-select program when clicking from ledger
document.querySelectorAll("[data-select-program]").forEach((link) => {
  link.addEventListener("click", () => {
    const val = link.getAttribute("data-select-program");
    const radio = document.querySelector(`input[name="program"][value="${val}"]`);
    if (radio) radio.checked = true;
  });
});

/* ==========================================================================
   3. Accessible Form Validation & WhatsApp Redirect (+7 747 222 4538)
   ========================================================================== */

const WHATSAPP_NUMBER = "77472224538";
const form = document.getElementById("consultation-form");
const statusBox = document.getElementById("form-status");

const announcer = document.createElement("div");
announcer.setAttribute("aria-live", "polite");
announcer.classList.add("visually-hidden");
document.body.append(announcer);

let announceTimer;
let announcedField;

const spokenText = (node) => {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute("aria-label")}: `);
  });
  return copy.textContent.replace(/\s+/g, " ").trim();
};

const linkError = (el, shown) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
};

const announceError = (el) => {
  const error = document.getElementById(el.dataset.error);
  if (!error) return;
  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
  clearTimeout(announceTimer);
  announcer.textContent = "";
  announcedField = el;
  announceTimer = setTimeout(() => {
    announcer.textContent = label + spokenText(error);
  }, 500);
};

const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
const dirtyState = new WeakMap();
const flagged = new WeakSet();
const announced = new WeakSet();

const syncFieldAria = (el, announce = false) => {
  if (!el.matches?.("input, select, textarea")) return;

  let invalid = false;
  if (supportsUserInvalid) {
    invalid = el.matches(":user-invalid");
  } else {
    const st = dirtyState.get(el);
    invalid = Boolean(st?.hasBlurred && st?.hasInteracted && !el.validity.valid);
    el.classList.toggle("user-invalid-fallback", invalid);
    el.classList.toggle("user-valid-fallback", Boolean(st?.hasBlurred && st?.hasInteracted && el.validity.valid));
  }

  if (invalid) {
    if (announce && !announced.has(el)) {
      announceError(el);
      announced.add(el);
    }
    el.setAttribute("aria-invalid", "true");
    linkError(el, true);
    flagged.add(el);
  } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
    el.setAttribute("aria-invalid", "false");
    linkError(el, false);
    flagged.delete(el);
    announced.delete(el);
    if (announcedField === el) {
      clearTimeout(announceTimer);
      announcer.textContent = "";
    }
  }
};

if (form) {
  form.querySelectorAll("input, select, textarea").forEach((el) => {
    el.setAttribute("aria-invalid", "false");
  });

  form.addEventListener(
    "blur",
    (e) => {
      if (!supportsUserInvalid) {
        const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        st.hasBlurred = true;
        dirtyState.set(e.target, st);
      }
      syncFieldAria(e.target, true);
    },
    true
  );

  form.addEventListener("input", (e) => {
    if (!supportsUserInvalid) {
      const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
      st.hasInteracted = true;
      dirtyState.set(e.target, st);
    }
    if (e.target.hasAttribute("aria-invalid")) syncFieldAria(e.target);
  });

  form.addEventListener(
    "invalid",
    (e) => {
      if (!supportsUserInvalid) {
        dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
      }
      announced.add(e.target);
      syncFieldAria(e.target);
    },
    true
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) {
        if (!supportsUserInvalid) {
          form.querySelectorAll("input, select, textarea").forEach((el) => {
            if (!el.validity.valid) {
              dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
              syncFieldAria(el);
            }
          });
        }
        firstInvalid.focus();
      }
      return;
    }

    const programLabels = {
      ru: {
        "usa-immersion": "Языковые программы в США",
        exams: "TOEFL / IELTS / Academic English",
        speaking: "American English & Speaking Club",
        mentoring: "Менторинг по учёбе и обмену в США",
      },
      en: {
        "usa-immersion": "Language Programs in the USA",
        exams: "TOEFL / IELTS / Academic English",
        speaking: "American English & Speaking Club",
        mentoring: "U.S. Study & Exchange Mentoring",
      },
    };

    const data = new FormData(form);
    const name = String(data.get("full_name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const programVal = String(data.get("program") || "usa-immersion");
    const programTitle = programLabels[currentLang][programVal] || programVal;
    const msg = String(data.get("message") || "").trim();

    const lines =
      currentLang === "ru"
        ? [
            "Здравствуйте, Сауле! Заявка с сайта:",
            `Имя: ${name}`,
            `Телефон: ${phone}`,
            email ? `Email: ${email}` : null,
            `Направление: ${programTitle}`,
            msg ? `Уровень и цель: ${msg}` : null,
          ]
        : [
            "Hello Saule! New application from the website:",
            `Name: ${name}`,
            `Phone: ${phone}`,
            email ? `Email: ${email}` : null,
            `Program: ${programTitle}`,
            msg ? `Level & goal: ${msg}` : null,
          ];

    const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.filter(Boolean).join("\n")
    )}`;

    const opened = window.open(waHref, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = waHref;
    }

    if (statusBox) {
      statusBox.hidden = false;
      statusBox.innerHTML =
        currentLang === "ru"
          ? `Заявка готова, <strong>${escapeHtml(name)}</strong>. Открываем WhatsApp (+7 747 222 45 38) — если чат не открылся, <a href="${waHref}" target="_blank" rel="noopener noreferrer">перейдите по ссылке</a>.`
          : `Application ready, <strong>${escapeHtml(name)}</strong>. Opening WhatsApp (+7 747 222 45 38) — if it didn't open, <a href="${waHref}" target="_blank" rel="noopener noreferrer">click here</a>.`;
    }

    form.reset();
    setTimeout(() => {
      form.querySelectorAll("input, select, textarea").forEach((el) => {
        dirtyState.delete(el);
        syncFieldAria(el);
      });
    });
  });
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/* ==========================================================================
   4. Scroll Reveal Fallback
   ========================================================================== */

if (
  !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
  matchMedia("(prefers-reduced-motion: no-preference)").matches &&
  "IntersectionObserver" in window
) {
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  revealEls.forEach((el) => el.classList.add("reveal-fallback-hidden"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-fallback-hidden");
          entry.target.classList.add("reveal-fallback-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1 }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

syncNavbarLayout(true);

/* ---------- Motion: process route lights up, hero route follows pointer ---------- */
const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const processGrid = document.querySelector(".process-grid");
if (processGrid && "IntersectionObserver" in window) {
  if (motionOk) processGrid.classList.add("is-armed");
  const processObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          processGrid.classList.add("is-lit");
          observer.disconnect();
        }
      }
    },
    { threshold: 0.35 }
  );
  processObserver.observe(processGrid);
}

const heroSection = document.querySelector(".hero");
const heroRoute = document.querySelector(".hero-visual");
if (heroSection && heroRoute && motionOk) {
  let raf = 0;
  heroSection.addEventListener("pointermove", (event) => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const rect = heroSection.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroRoute.style.setProperty("--px", `${(x * 24).toFixed(1)}px`);
      heroRoute.style.setProperty("--py", `${(y * 16).toFixed(1)}px`);
    });
  });
}
