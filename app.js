(function () {
  "use strict";

  const EVENT = {
    startIso: "2026-12-25T18:00:00-06:00",
    endIso: "2026-12-26T00:00:00-06:00",
    venue: "Lamirage",
    address: "3223 W Algonquin Rd, Rolling Meadows, IL 60008",
    map: "https://maps.google.com/?q=3223+W+Algonquin+Rd,+Rolling+Meadows,+IL+60008",
    hostWhatsApp: "12248447868",
    storageKey: "invite-rsvp-meerim-uluk-2026-12-25"
  };

  const I18N = {
    ru: {
      previewBanner: "Превью · Preview — дизайн ещё в работе, это не финальная версия",
      openBtn: "Открыть",
      gateKicker: "25 декабря 2026",
      kicker: "Приглашение на свадьбу",
      name1: "Мээрим", name2: "Улук",
      heroDate: "Пятница, 25 декабря 2026 · 18:00",
      heroPlace: "Lamirage · Rolling Meadows",
      scroll: "Листайте вниз",
      inviteTitle: "Мы женимся",
      inviteLead: "С радостью приглашаем вас разделить с нами этот вечер: свадьбу в стиле Великого Гэтсби, тёплый дасторкон и танец до поздней ночи.",
      cdTitle: "До торжества",
      days: "дней", hours: "часов", mins: "минут", secs: "секунд",
      detailsTitle: "Когда и где",
      whenLabel: "Дата и время",
      whenText: "Пятница, 25 декабря 2026 года<br>Начало в 18:00 (Чикаго, CT)",
      addCalendar: "Добавить в календарь",
      whereLabel: "Место",
      whereText: "Lamirage<br>3223 W Algonquin Rd<br>Rolling Meadows, IL 60008",
      openMap: "Открыть карту",
      programTitle: "Программа вечера",
      p1t: "Встреча гостей", p1d: "Начало торжества",
      p2t: "Выход молодых", p2d: "Поздравления и фото",
      p3t: "Ужин", p3d: "Праздничный дасторкон",
      p4t: "Танцы", p4d: "Вечер в стиле Гэтсби",
      dressTitle: "Дресс-код",
      dressText: "Ретро 1920-х, стиль Великого Гэтсби. Чёрное, золото, жемчуг, пайетки, смокинг. Перья и перчатки приветствуются.",
      rsvpTitle: "Подтвердите присутствие",
      rsvpLead: "Ответ сохранится на этом устройстве. Затем одним нажатием отправите его в WhatsApp.",
      nameLabel: "Ваше имя",
      namePh: "Имя и фамилия",
      statusLabel: "Сможете ли вы прийти?",
      statusYes: "Приду", statusMaybe: "Возможно", statusNo: "Не смогу",
      guestsLabel: "Число гостей, включая вас",
      dietLabel: "Питание",
      dietHalal: "Халяль", dietVeg: "Вегетарианское", dietKids: "Детское меню",
      notesLabel: "Аллергии или пожелание",
      notesPh: "Например, без орехов",
      submit: "Отправить ответ",
      thanksTitle: "Рахмат! Спасибо!",
      thanksText: "Ответ сохранён. Нажмите кнопку, чтобы отправить его в WhatsApp.",
      shareWa: "Отправить в WhatsApp",
      copyMsg: "Скопировать текст",
      copied: "Скопировано",
      hostSummary: "Для организатора (демо на этом телефоне)",
      hostEmpty: "Пока нет ответов. Заполните форму выше — они появятся здесь.",
      qrTitle: "QR-код приглашения",
      qrNote: "Пока это превью. После утверждения дизайна здесь будет ссылка для гостей.",
      footer: "Электронное приглашение",
      musicOn: "Выключить музыку",
      musicOff: "Включить музыку",
      statusWord: { yes: "приду", maybe: "возможно приду", no: "не смогу прийти" },
      dietWord: { halal: "халяль", veg: "вегетарианское", kids: "детское меню" },
      waMsg: function (r) {
        return "RSVP на свадьбу Мээрим и Улука, 25 декабря, Lamirage:\n" +
          r.name + " — " + this.statusWord[r.status] + "\n" +
          "Гостей: " + r.guests + "\n" +
          "Питание: " + (r.diet.length ? r.diet.map(function (d) { return I18N.ru.dietWord[d]; }).join(", ") : "не указано") +
          (r.notes ? "\nПожелание: " + r.notes : "");
      }
    },
    en: {
      previewBanner: "Preview — the design is still a draft, not the final version",
      openBtn: "Open",
      gateKicker: "December 25, 2026",
      kicker: "The wedding celebration",
      name1: "Meerim", name2: "Uluk",
      heroDate: "Friday, December 25, 2026 · 6:00 PM",
      heroPlace: "Lamirage · Rolling Meadows",
      scroll: "Scroll down",
      inviteTitle: "We are getting married",
      inviteLead: "We would be honoured if you joined us for a Great Gatsby evening: a warm dastorkon, and dancing late into the night.",
      cdTitle: "Until the celebration",
      days: "days", hours: "hours", mins: "minutes", secs: "seconds",
      detailsTitle: "When & where",
      whenLabel: "Date & time",
      whenText: "Friday, December 25, 2026<br>Beginning at 6:00 PM (Chicago, CT)",
      addCalendar: "Add to calendar",
      whereLabel: "Venue",
      whereText: "Lamirage<br>3223 W Algonquin Rd<br>Rolling Meadows, IL 60008",
      openMap: "Open map",
      programTitle: "Evening program",
      p1t: "Guest arrival", p1d: "The celebration begins",
      p2t: "Couple's entrance", p2d: "Blessings and photos",
      p3t: "Dinner", p3d: "A festive dastorkon",
      p4t: "Dancing", p4d: "A Gatsby evening",
      dressTitle: "Dress code",
      dressText: "1920s retro, Great Gatsby style. Black, gold, pearls, sequins, tuxedos. Feathers and gloves are welcome.",
      rsvpTitle: "Please RSVP",
      rsvpLead: "Your reply is saved on this device. Then send it to the hosts in one tap on WhatsApp.",
      nameLabel: "Your name",
      namePh: "Full name",
      statusLabel: "Will you attend?",
      statusYes: "Yes", statusMaybe: "Maybe", statusNo: "I can't",
      guestsLabel: "Number of guests, including you",
      dietLabel: "Dietary needs",
      dietHalal: "Halal", dietVeg: "Vegetarian", dietKids: "Kids' meal",
      notesLabel: "Allergies or a note",
      notesPh: "For example, no nuts",
      submit: "Send RSVP",
      thanksTitle: "Rakhmat! Thank you!",
      thanksText: "Your reply is saved. Tap the button to send it on WhatsApp.",
      shareWa: "Send via WhatsApp",
      copyMsg: "Copy message",
      copied: "Copied",
      hostSummary: "For the host (demo on this phone)",
      hostEmpty: "No replies yet. Submit the form above and they will appear here.",
      qrTitle: "Invitation QR code",
      qrNote: "This is a preview. After the design is approved, this will hold the guest link.",
      footer: "A digital invitation",
      musicOn: "Mute music",
      musicOff: "Play music",
      statusWord: { yes: "will attend", maybe: "may attend", no: "cannot attend" },
      dietWord: { halal: "halal", veg: "vegetarian", kids: "kids' meal" },
      waMsg: function (r) {
        return "RSVP for Meerim & Uluk's wedding, December 25, Lamirage:\n" +
          r.name + " — " + this.statusWord[r.status] + "\n" +
          "Guests: " + r.guests + "\n" +
          "Diet: " + (r.diet.length ? r.diet.map(function (d) { return I18N.en.dietWord[d]; }).join(", ") : "not specified") +
          (r.notes ? "\nNote: " + r.notes : "");
      }
    },
    kg: {
      previewBanner: "Алдын ала көрүү · Preview — дизайн дагы бүтө элек",
      openBtn: "Ачуу",
      gateKicker: "25-декабрь 2026",
      kicker: "Тойго чакыруу",
      name1: "Мээрим", name2: "Улук",
      heroDate: "Жума, 25-декабрь 2026 · 18:00",
      heroPlace: "Lamirage · Rolling Meadows",
      scroll: "Төмөн сүрүңүз",
      inviteTitle: "Биз үйлөнөбүз",
      inviteLead: "Сиздерди Гэтсби стилиндеги тойго, жылуу дасторконго жана түнкү бийге чакырабыз.",
      cdTitle: "Тойго чейин",
      days: "күн", hours: "саат", mins: "мүнөт", secs: "секунд",
      detailsTitle: "Качан жана кайда",
      whenLabel: "Күнү жана убактысы",
      whenText: "Жума, 25-декабрь 2026-жыл<br>Башталышы саат 18:00 (Чикаго, CT)",
      addCalendar: "Календарга кошуу",
      whereLabel: "Жери",
      whereText: "Lamirage<br>3223 W Algonquin Rd<br>Rolling Meadows, IL 60008",
      openMap: "Картадан көрүү",
      programTitle: "Кечки программа",
      p1t: "Конокторду тосуу", p1d: "Тойдун башталышы",
      p2t: "Жүбүйлөрдүн чыгышы", p2d: "Куттоолор жана сүрөт",
      p3t: "Кечки тамак", p3d: "Майрамдык дасторкон",
      p4t: "Бий", p4d: "Гэтсби үлгүсүндөгү кеч",
      dressTitle: "Кийим үлгүсү",
      dressText: "1920-жылдардын ретросу, Улуу Гэтсби стили. Кара, алтын, бермет, пайетка, смокинг. Канаттар жана кол каптар кош келиңиз.",
      rsvpTitle: "Катышууңузду ырастаңыз",
      rsvpLead: "Жооп ушул түзмөктө сакталат. Андан кийин аны бир баскыч менен WhatsApp аркылуу жөнөтөсүз.",
      nameLabel: "Аты-жөнүңүз",
      namePh: "Аты-жөнү",
      statusLabel: "Катышасызбы?",
      statusYes: "Барам", statusMaybe: "Балким", statusNo: "Бара албайм",
      guestsLabel: "Коноктордун саны, өзүңүздү кошуп",
      dietLabel: "Тамактануу",
      dietHalal: "Халал", dietVeg: "Вегетариандык", dietKids: "Балдар менюсу",
      notesLabel: "Аллергия же өтүнүч",
      notesPh: "Мисалы, жаңгаксыз",
      submit: "Жоопту жөнөтүү",
      thanksTitle: "Рахмат!",
      thanksText: "Жообуңуз сакталды. WhatsApp аркылуу жөнөтүү үчүн баскычты басыңыз.",
      shareWa: "WhatsApp аркылуу жөнөтүү",
      copyMsg: "Текстти көчүрүү",
      copied: "Көчүрүлдү",
      hostSummary: "Уюштуруучу үчүн (ушул телефондогу демо)",
      hostEmpty: "Азырынча жооп жок. Форманы толтурсаңыз, алар ушул жерде көрүнөт.",
      qrTitle: "Чакыруунун QR-коду",
      qrNote: "Бул алдын ала көрүү. Дизайн бекигенден кийин бул жерде коноктор үчүн шилтеме болот.",
      footer: "Электрондук чакыруу",
      musicOn: "Музыканы өчүрүү",
      musicOff: "Музыканы күйгүзүү",
      statusWord: { yes: "барат", maybe: "балким барат", no: "бара албайт" },
      dietWord: { halal: "халал", veg: "вегетариандык", kids: "балдар менюсу" },
      waMsg: function (r) {
        return "Мээрим менен Улуктун тойуна RSVP, 25-декабрь, Lamirage:\n" +
          r.name + " — " + this.statusWord[r.status] + "\n" +
          "Коноктор: " + r.guests + "\n" +
          "Тамактануу: " + (r.diet.length ? r.diet.map(function (d) { return I18N.kg.dietWord[d]; }).join(", ") : "көрсөтүлгөн эмес") +
          (r.notes ? "\nӨтүнүч: " + r.notes : "");
      }
    }
  };

  const $ = function (sel) { return document.querySelector(sel); };
  const $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  let lang = localStorage.getItem("invite-lang") || "ru";
  if (!I18N[lang]) lang = "ru";
  let lastReply = null;

  function t() { return I18N[lang]; }

  function applyLang() {
    document.documentElement.lang = lang === "kg" ? "ky" : lang;
    $$("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t()[key];
      if (typeof val === "string") el.innerHTML = val;
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t()[key]) el.setAttribute("placeholder", t()[key]);
    });
    $$(".lang-switch button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    const title = {
      ru: "Мээрим и Улук — приглашение на свадьбу",
      en: "Meerim & Uluk — wedding invitation",
      kg: "Мээрим жана Улук — тойго чакыруу"
    };
    document.title = title[lang];
    updateMusicLabel();
    if (lastReply) updateShareLinks(lastReply);
    localStorage.setItem("invite-lang", lang);
  }

  $$(".lang-switch button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      lang = btn.getAttribute("data-lang");
      applyLang();
    });
  });

  const end = new Date(EVENT.startIso).getTime();
  function tick() {
    const now = Date.now();
    let diff = Math.max(0, end - now);
    const days = Math.floor(diff / 86400000); diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
    const mins = Math.floor(diff / 60000); diff -= mins * 60000;
    const secs = Math.floor(diff / 1000);
    $("#cd-days").textContent = String(days);
    $("#cd-hours").textContent = String(hours).padStart(2, "0");
    $("#cd-mins").textContent = String(mins).padStart(2, "0");
    $("#cd-secs").textContent = String(secs).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);

  function toGCal(iso) {
    return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }
  function calendarUrl() {
    const text = encodeURIComponent("Meerim & Uluk Wedding");
    const details = encodeURIComponent("Wedding at Lamirage. Dress code: Great Gatsby / 1920s retro.");
    const loc = encodeURIComponent(EVENT.venue + ", " + EVENT.address);
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + text +
      "&dates=" + toGCal(EVENT.startIso) + "/" + toGCal(EVENT.endIso) +
      "&details=" + details + "&location=" + loc;
  }
  $("#cal-link").href = calendarUrl();
  $("#map-link").href = EVENT.map;

  const audio = $("#bg-music");
  const musicBtn = $("#music-btn");
  function updateMusicLabel() {
    const on = !audio.paused;
    musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    musicBtn.setAttribute("aria-label", on ? t().musicOn : t().musicOff);
  }
  musicBtn.addEventListener("click", function () {
    if (audio.paused) {
      audio.volume = 0.42;
      audio.play().catch(function () {});
    } else {
      audio.pause();
    }
    updateMusicLabel();
  });
  audio.addEventListener("play", updateMusicLabel);
  audio.addEventListener("pause", updateMusicLabel);

  function loadReplies() {
    try { return JSON.parse(localStorage.getItem(EVENT.storageKey) || "[]"); }
    catch (e) { return []; }
  }
  function saveReplies(list) {
    localStorage.setItem(EVENT.storageKey, JSON.stringify(list));
  }
  function statusLabelOf(s) {
    return { yes: t().statusYes, maybe: t().statusMaybe, no: t().statusNo }[s] || s;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function renderHost() {
    const list = loadReplies();
    const ul = $("#rsvp-list");
    const empty = $("#rsvp-empty");
    ul.innerHTML = "";
    if (!list.length) {
      empty.classList.remove("hidden");
      return;
    }
    empty.classList.add("hidden");
    list.slice().reverse().forEach(function (r) {
      const li = document.createElement("li");
      const diet = r.diet && r.diet.length
        ? r.diet.map(function (d) { return t().dietWord[d]; }).join(", ")
        : "—";
      li.innerHTML = "<strong>" + escapeHtml(r.name) + "</strong> · " +
        escapeHtml(statusLabelOf(r.status)) + " · " + escapeHtml(String(r.guests)) +
        "<br>" + escapeHtml(diet) +
        (r.notes ? "<br>" + escapeHtml(r.notes) : "");
      ul.appendChild(li);
    });
  }
  function updateShareLinks(r) {
    const msg = t().waMsg(r);
    const enc = encodeURIComponent(msg);
    $("#share-wa").href = "https://wa.me/" + EVENT.hostWhatsApp + "?text=" + enc;
    $("#copy-msg").onclick = function () {
      const done = function () {
        const btn = $("#copy-msg");
        const old = t().copyMsg;
        btn.textContent = t().copied;
        setTimeout(function () { btn.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(done).catch(function () { window.prompt("", msg); });
      } else {
        window.prompt("", msg);
      }
    };
  }

  const form = $("#rsvp-form");
  const guestsField = $("#guests-field");
  const dietField = $("#diet-field");
  form.addEventListener("change", function () {
    const status = (form.querySelector("input[name=status]:checked") || {}).value;
    const hide = status === "no";
    guestsField.classList.toggle("hidden", hide);
    dietField.classList.toggle("hidden", hide);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const status = fd.get("status");
    if (!name || !status) {
      form.reportValidity();
      return;
    }
    const reply = {
      name: name,
      status: status,
      guests: status === "no" ? 0 : Math.max(1, Math.min(12, parseInt(fd.get("guests") || "1", 10) || 1)),
      diet: status === "no" ? [] : fd.getAll("diet"),
      notes: String(fd.get("notes") || "").trim(),
      at: new Date().toISOString()
    };
    const list = loadReplies();
    list.push(reply);
    saveReplies(list);
    lastReply = reply;
    updateShareLinks(reply);
    renderHost();
    $("#rsvp-success").classList.add("visible");
    $("#rsvp-success").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  function drawQr() {
    const box = $("#qr-box");
    if (typeof qrcode !== "function") {
      box.textContent = "QR";
      return;
    }
    const qr = qrcode(0, "M");
    qr.addData(location.href);
    qr.make();
    box.innerHTML = qr.createSvgTag(1, 0);
    const svg = box.querySelector("svg");
    if (svg) {
      svg.removeAttribute("width");
      svg.removeAttribute("height");
      svg.setAttribute("viewBox", "0 0 " + qr.getModuleCount() + " " + qr.getModuleCount());
    }
  }

  applyLang();
  renderHost();
  drawQr();

  // --- Glitter particles ---
  (function glitter() {
    const c = document.getElementById("glitter");
    if (!c || !c.getContext) return;
    const ctx = c.getContext("2d");
    const dots = [];
    function resize() {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 80; i++) {
      dots.push({
        x: Math.random() * c.width,
        y: Math.random() * c.height,
        r: Math.random() * 1.7 + 0.3,
        v: Math.random() * 0.4 + 0.05,
        a: Math.random() * Math.PI * 2,
        da: Math.random() * 0.04 + 0.01
      });
    }
    function tick() {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const d of dots) {
        d.y += d.v;
        d.x += Math.sin(d.a) * 0.15;
        if (d.y > c.height) { d.y = -2; d.x = Math.random() * c.width; }
        d.a += d.da;
        ctx.globalAlpha = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(d.a * 3));
        ctx.fillStyle = "#e8c96a";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    tick();
  })();

  // --- Wrought-iron gates ---
  (function gates() {
    const btn = document.getElementById("open-gates");
    const screen = document.getElementById("gate-screen");
    if (!btn || !screen) return;
    function openGates() {
      if (document.body.classList.contains("gates-open")) return;
      document.body.classList.add("gates-open");
      const audio = document.getElementById("bg-music");
      if (audio && audio.paused) {
        audio.volume = 0.42;
        audio.play().catch(function () {});
      }
      setTimeout(function () {
        document.body.classList.add("gates-gone");
        screen.setAttribute("aria-hidden", "true");
      }, 2000);
    }
    btn.addEventListener("click", openGates);
    screen.addEventListener("click", function (e) {
      if (e.target.closest(".lang-switch, .icon-btn, .preview-banner, .topbar")) return;
      if (!document.body.classList.contains("gates-open")) openGates();
    });
  })();
})();
