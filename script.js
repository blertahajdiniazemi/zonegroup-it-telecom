/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE IT & TELECOM — page builder
   ---------------------------------------------------------------------
   Builds every section from the data in content.js: service cards, the
   signal path, focus blocks, sectors, reasons, process steps, the quote
   form and the detail panel.

   You should not need to edit this file. To change the phone number or
   any wording on the site, edit content.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var CFG = window.ZONE_IT || {};
  var T = CFG.TEXT || {};
  var F = CFG.FORM || {};
  var SERVICES = CFG.SERVICES || [];
  var GROUPS = CFG.GROUPS || [];

  var activeGroup = "all";
  var lastFocused = null;

  /* -------------------------------------------------------------------
     Icons. Line art at 24px, stroked in currentColor so the card and the
     detail panel can recolour them without a second copy.
     ------------------------------------------------------------------- */
  var ICONS = {
    network:
      '<rect x="9.5" y="2.6" width="5" height="4.4" rx="1"/>' +
      '<rect x="2.5" y="17" width="5" height="4.4" rx="1"/>' +
      '<rect x="9.5" y="17" width="5" height="4.4" rx="1"/>' +
      '<rect x="16.5" y="17" width="5" height="4.4" rx="1"/>' +
      '<path d="M12 7v4M5 17v-2.5h14V17M12 14.5V17"/>',
    wifi:
      '<path d="M2.6 8.6a15 15 0 0 1 18.8 0"/>' +
      '<path d="M5.8 12.3a10 10 0 0 1 12.4 0"/>' +
      '<path d="M9 15.9a5 5 0 0 1 6 0"/>' +
      '<circle cx="12" cy="19.4" r="1.1" fill="currentColor" stroke="none"/>',
    fiber:
      '<path d="M3 18c5 0 6-12 11-12"/>' +
      '<path d="M3 21c6.5 0 7.5-14 14-14"/>' +
      '<rect x="16" y="3.4" width="5.4" height="7.2" rx="1.2"/>' +
      '<path d="M18.7 10.6v2.2"/>',
    cabling:
      '<rect x="2.4" y="6.4" width="19.2" height="6.2" rx="1.4"/>' +
      '<path d="M6 9.5h1.4M9.6 9.5H11M13.2 9.5h1.4M16.8 9.5h1.4"/>' +
      '<path d="M7 12.6v3.2a2 2 0 0 0 2 2h6a2 2 0 0 1 2 2v1.6"/>',
    server:
      '<rect x="2.8" y="3.4" width="18.4" height="7" rx="1.4"/>' +
      '<rect x="2.8" y="13.6" width="18.4" height="7" rx="1.4"/>' +
      '<path d="M6.2 6.9h.01M6.2 17.1h.01" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M10 6.9h7.6M10 17.1h7.6"/>',
    rack:
      '<rect x="4.2" y="2.6" width="15.6" height="18.8" rx="1.6"/>' +
      '<path d="M7.2 6.4h9.6M7.2 10h9.6M7.2 13.6h9.6M7.2 17.2h5.4"/>' +
      '<path d="M15.4 17.2h1.4" stroke-width="2.4" stroke-linecap="round"/>',
    telecom:
      '<path d="M12 3.2v10.4"/>' +
      '<path d="M8.6 6.6a5 5 0 0 1 6.8 0"/>' +
      '<path d="M6.2 3.9a9 9 0 0 1 11.6 0"/>' +
      '<path d="M9.4 20.8 12 13.6l2.6 7.2"/>' +
      '<path d="M10.3 18.4h3.4"/>',
    devices:
      '<rect x="2.4" y="8" width="19.2" height="8" rx="1.6"/>' +
      '<path d="M6 12h1.6M9.6 12h1.6M13.2 12h1.6"/>' +
      '<path d="M18.4 12h.01" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M8 8V5.6M16 8V5.6M12 16v2.6"/>',
    test:
      '<circle cx="10.4" cy="10.4" r="6.4"/>' +
      '<path d="M15.2 15.2 21 21"/>' +
      '<path d="M6.8 10.8h1.8l1.4-2.6 1.6 4.6 1.2-2h1.4"/>',
    support:
      '<path d="M4 13.4v-1.6a8 8 0 0 1 16 0v1.6"/>' +
      '<rect x="2.4" y="13" width="4" height="6" rx="1.4"/>' +
      '<rect x="17.6" y="13" width="4" height="6" rx="1.4"/>' +
      '<path d="M19.6 19v.8a2.6 2.6 0 0 1-2.6 2.6h-3"/>'
  };

  function icon(name) {
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.network) +
      "</svg>"
    );
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(id) { return document.getElementById(id); }

  function setText(id, value) {
    var node = el(id);
    if (node) node.textContent = value;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function groupLabel(id) {
    for (var i = 0; i < GROUPS.length; i++) {
      if (GROUPS[i].id === id) return GROUPS[i].label;
    }
    return "";
  }

  /* ===================================================================
     Contact details, written into every phone and mail link at once
     =================================================================== */
  function fillContact() {
    var tels = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < tels.length; i++) {
      tels[i].setAttribute("href", "tel:" + (CFG.CALL_PHONE || ""));
    }
    var mails = document.querySelectorAll('a[href="mailto:EMAIL_ADDRESS"]');
    for (var j = 0; j < mails.length; j++) {
      mails[j].setAttribute("href", "mailto:" + (CFG.EMAIL || ""));
    }

    setText("topbarPhone", CFG.DISPLAY_PHONE || "");
    setText("quotePhone", CFG.DISPLAY_PHONE || "");
    setText("footerPhone", CFG.DISPLAY_PHONE || "");
    setText("quoteEmail", CFG.EMAIL || "");
    setText("footerEmail", CFG.EMAIL || "");
    setText("quoteHours", CFG.HOURS || "");
    setText("footerAddress", CFG.ADDRESS || "");
    setText("footerLegal", CFG.LEGAL || "");

    var facts = CFG.FACTS || {};
    setText("fact-zone", facts.zone || "—");
    setText("fact-scope", facts.scope || "—");
    setText("fact-response", facts.response || "—");
  }

  /* ===================================================================
     Service cards
     =================================================================== */
  function ports() {
    var out = "";
    for (var i = 0; i < 8; i++) out += '<i style="--p:' + i + '"></i>';
    return out;
  }

  function buildCard(item, index, position) {
    var card = document.createElement("article");
    card.className = "card rise";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", (T.cardAria || "Shiko detajet për") + " " + item.title);
    card.setAttribute("data-delay", String(position % 3));

    card.innerHTML =
      '<div class="card__top">' +
        '<span class="card__icon">' + icon(item.icon) + "</span>" +
        '<span class="card__ports" aria-hidden="true">' + ports() + "</span>" +
      "</div>" +
      '<div class="card__body">' +
        '<h3 class="card__title">' + esc(item.title) + "</h3>" +
        '<p class="card__tagline">' + esc(item.tagline || "") + "</p>" +
        '<p class="card__summary">' + esc(item.summary || "") + "</p>" +
        '<div class="card__foot">' +
          '<span class="card__group">' + esc(groupLabel(item.group)) + "</span>" +
          '<span class="card__open">' + esc(T.cardOpen || "Detajet") +
            '<i aria-hidden="true"></i></span>' +
        "</div>" +
      "</div>";

    card.addEventListener("click", function () {
      lastFocused = card;
      openDetail(index);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        lastFocused = card;
        openDetail(index);
      }
    });

    return card;
  }

  function renderCards(animate) {
    var grid = el("serviceGrid");
    if (!grid) return;
    grid.innerHTML = "";

    var visible = [];
    for (var i = 0; i < SERVICES.length; i++) {
      if (activeGroup === "all" || SERVICES[i].group === activeGroup) visible.push(i);
    }

    if (!visible.length) {
      grid.innerHTML =
        '<p class="cards__empty">' + esc(T.empty || "") + " " +
        esc(CFG.DISPLAY_PHONE || "") + " " + esc(T.emptyEnd || "") + "</p>";
      return;
    }

    for (var j = 0; j < visible.length; j++) {
      var card = buildCard(SERVICES[visible[j]], visible[j], j);
      grid.appendChild(card);
      // On a filter change the new set comes straight up; on first load
      // the scroll observer handles it.
      if (animate) {
        (function (node, order) {
          setTimeout(function () { node.classList.add("is-live"); }, 40 + order * 55);
        })(card, j);
      }
    }

    if (!animate && window.ZoneSignal) window.ZoneSignal.observe();
  }

  function buildFilters() {
    var bar = el("serviceFilters");
    if (!bar) return;

    var all = [{ id: "all", label: T.filterAll || "Të gjitha" }].concat(GROUPS);

    for (var i = 0; i < all.length; i++) {
      var btn = document.createElement("button");
      btn.className = "chip" + (i === 0 ? " is-active" : "");
      btn.type = "button";
      btn.setAttribute("data-group", all[i].id);
      btn.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      btn.innerHTML = "<span>" + esc(all[i].label) + "</span>";
      bar.appendChild(btn);
    }

    bar.addEventListener("click", function (event) {
      var btn = event.target.closest(".chip");
      if (!btn || btn.classList.contains("is-active")) return;

      var chips = bar.querySelectorAll(".chip");
      for (var k = 0; k < chips.length; k++) {
        chips[k].classList.remove("is-active");
        chips[k].setAttribute("aria-pressed", "false");
      }
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      activeGroup = btn.getAttribute("data-group");

      // Drop the old set, then bring the new one up.
      var grid = el("serviceGrid");
      var cards = grid.querySelectorAll(".card");
      for (var c = 0; c < cards.length; c++) cards[c].classList.remove("is-live");

      setTimeout(function () { renderCards(true); }, cards.length ? 200 : 0);
    });
  }

  /* ===================================================================
     The signal path
     =================================================================== */
  function buildPath() {
    var list = el("pathList");
    if (!list) return;
    var stages = CFG.PATH || [];

    for (var i = 0; i < stages.length; i++) {
      var li = document.createElement("li");
      li.className = "path__item rise";
      li.setAttribute("data-delay", String(Math.min(5, i)));
      li.innerHTML =
        '<span class="path__node" aria-hidden="true"></span>' +
        '<span class="path__index">' + esc(T.pathLabel || "Pika") + " " + pad(i + 1) + "</span>" +
        '<h3 class="path__title">' + esc(stages[i].title) + "</h3>" +
        '<p class="path__note">' + esc(stages[i].note) + "</p>";
      list.appendChild(li);
    }
  }

  /* ===================================================================
     Focus blocks
     =================================================================== */
  function buildFocus() {
    var wrap = el("focusBlocks");
    if (!wrap) return;
    var blocks = CFG.FOCUS || [];

    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var section = document.createElement("div");
      section.className = "focus";
      section.id = b.id || "";

      var points = "";
      for (var p = 0; p < (b.points || []).length; p++) {
        points += "<li>" + esc(b.points[p]) + "</li>";
      }

      section.innerHTML =
        '<figure class="focus__media rise">' +
          '<img src="' + esc(b.image) + '" alt="' + esc(b.alt || "") + '" loading="lazy">' +
          '<span class="focus__sheen" aria-hidden="true"></span>' +
        "</figure>" +
        '<div class="focus__text">' +
          '<p class="eyebrow rise"><span class="eyebrow__lead" aria-hidden="true"></span>' +
            esc(b.eyebrow) + "</p>" +
          '<h2 class="focus__title rise" data-delay="1">' + esc(b.title) + "</h2>" +
          '<p class="focus__body rise" data-delay="2">' + esc(b.body) + "</p>" +
          '<ul class="focus__points rise" data-delay="3">' + points + "</ul>" +
        "</div>";

      wrap.appendChild(section);
    }
  }

  /* ===================================================================
     Sectors, reasons, steps
     =================================================================== */
  function buildSectors() {
    var grid = el("sectorGrid");
    if (!grid) return;
    var items = CFG.SECTORS || [];

    for (var i = 0; i < items.length; i++) {
      var li = document.createElement("li");
      li.className = "sector rise";
      li.setAttribute("data-delay", String(i % 4));
      li.innerHTML =
        '<span class="sector__title">' + esc(items[i].title) + "</span>" +
        '<p class="sector__note">' + esc(items[i].note) + "</p>";
      grid.appendChild(li);
    }
  }

  function buildReasons() {
    var grid = el("reasonGrid");
    if (!grid) return;
    var items = CFG.REASONS || [];

    for (var i = 0; i < items.length; i++) {
      var li = document.createElement("li");
      li.className = "reason rise";
      li.setAttribute("data-delay", String(i % 4));
      li.innerHTML =
        '<span class="reason__mark" aria-hidden="true"></span>' +
        '<h3 class="reason__title">' + esc(items[i].title) + "</h3>" +
        '<p class="reason__note">' + esc(items[i].note) + "</p>";
      grid.appendChild(li);
    }
  }

  function buildSteps() {
    var list = el("stepList");
    if (!list) return;
    var items = CFG.STEPS || [];

    for (var i = 0; i < items.length; i++) {
      var li = document.createElement("li");
      li.className = "step rise";
      li.setAttribute("data-delay", String(i % 4));
      li.innerHTML =
        '<span class="step__num">' + esc(T.stepLabel || "Hapi") + " " + pad(i + 1) + "</span>" +
        '<h3 class="step__title">' + esc(items[i].title) + "</h3>" +
        '<p class="step__note">' + esc(items[i].note) + "</p>";
      list.appendChild(li);
    }
  }

  /* ===================================================================
     Quote form
     ---------------------------------------------------------------
     There is no server behind this site, so the form does not pretend
     to send anything by itself. It assembles the request and hands it
     to WhatsApp or to the visitor's mail client — both of which the
     visitor can see and edit before sending.
     =================================================================== */
  function buildFormControls() {
    var select = el("q-object");
    if (select) {
      var objects = F.objects || [];
      for (var i = 0; i < objects.length; i++) {
        var opt = document.createElement("option");
        opt.value = objects[i];
        opt.textContent = objects[i];
        select.appendChild(opt);
      }
    }

    var picks = el("servicePicks");
    if (picks) {
      var list = F.picks || [];
      for (var j = 0; j < list.length; j++) {
        var btn = document.createElement("button");
        btn.className = "pick";
        btn.type = "button";
        btn.textContent = list[j];
        btn.setAttribute("aria-pressed", "false");
        picks.appendChild(btn);
      }

      picks.addEventListener("click", function (event) {
        var btn = event.target.closest(".pick");
        if (!btn) return;
        var on = btn.classList.toggle("is-picked");
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        clearError(picks.parentNode);
      });
    }
  }

  function selectedPicks() {
    var nodes = document.querySelectorAll("#servicePicks .pick.is-picked");
    var out = [];
    for (var i = 0; i < nodes.length; i++) out.push(nodes[i].textContent);
    return out;
  }

  function showError(field, message) {
    if (!field) return;
    field.classList.add("has-error");
    var slot = field.querySelector(".field-error");
    if (slot) slot.textContent = message;
  }

  function clearError(field) {
    if (field && field.classList) field.classList.remove("has-error");
  }

  function groupOf(input) {
    return input ? input.closest(".field-group") : null;
  }

  function validate() {
    var errors = F.errors || {};
    var ok = true;
    var first = null;

    var name = el("q-name");
    var phone = el("q-phone");
    var email = el("q-email");
    var picksWrap = el("servicePicks") ? el("servicePicks").parentNode : null;

    [groupOf(name), groupOf(phone), groupOf(email), picksWrap].forEach(clearError);

    if (!name.value.trim()) {
      showError(groupOf(name), errors.name);
      first = first || name;
      ok = false;
    }

    // Deliberately loose: Kosovo numbers get written a dozen ways and a
    // strict pattern would reject real ones.
    var digits = phone.value.replace(/[^0-9]/g, "");
    if (digits.length < 8) {
      showError(groupOf(phone), errors.phone);
      first = first || phone;
      ok = false;
    }

    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
      showError(groupOf(email), errors.email);
      first = first || email;
      ok = false;
    }

    if (!selectedPicks().length) {
      showError(picksWrap, errors.picks);
      first = first || el("servicePicks").querySelector(".pick");
      ok = false;
    }

    if (!ok && first) first.focus();
    return ok;
  }

  function composeMessage() {
    var lines = [];
    lines.push(F.subject || zgT("Kërkesë për ofertë"));
    lines.push("");
    lines.push(zgT("Emri: ") + el("q-name").value.trim());

    var company = el("q-company").value.trim();
    if (company) lines.push(zgT("Kompania: ") + company);

    lines.push(zgT("Telefoni: ") + el("q-phone").value.trim());

    var email = el("q-email").value.trim();
    if (email) lines.push(zgT("Email: ") + email);

    var location = el("q-location").value.trim();
    if (location) lines.push(zgT("Lokacioni: ") + location);

    lines.push(zgT("Lloji i objektit: ") + el("q-object").value);
    lines.push(zgT("Shërbimet: ") + selectedPicks().join(", "));

    var message = el("q-message").value.trim();
    if (message) {
      lines.push("");
      lines.push(zgT("Përshkrimi:"));
      lines.push(message);
    }

    return lines.join("\n");
  }

  function note(text, sent) {
    var slot = el("formNote");
    if (!slot) return;
    slot.textContent = text;
    slot.classList.toggle("is-sent", !!sent);
  }

  function initForm() {
    var form = el("quoteForm");
    if (!form) return;

    buildFormControls();

    // Clear an error the moment the visitor starts fixing it.
    form.addEventListener("input", function (event) {
      clearError(groupOf(event.target));
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) return;

      var url = "https://wa.me/" + (CFG.WHATSAPP || "") +
        "?text=" + encodeURIComponent(composeMessage());
      window.open(url, "_blank", "noopener");
      note(F.sent || "", true);
    });

    var mailBtn = el("mailBtn");
    if (mailBtn) {
      mailBtn.addEventListener("click", function () {
        if (!validate()) return;
        var href = "mailto:" + (CFG.EMAIL || "") +
          "?subject=" + encodeURIComponent(F.subject || "") +
          "&body=" + encodeURIComponent(composeMessage());
        window.location.href = href;
        note(F.sentMail || "", true);
      });
    }
  }

  /* ===================================================================
     Detail panel
     =================================================================== */
  function openDetail(index) {
    var item = SERVICES[index];
    if (!item) return;

    var panel = el("detail");
    var body = el("detailBody");

    var includes = "";
    if (item.includes && item.includes.length) {
      includes = '<p class="detail__subhead">' + esc(T.detailIncludes || "Çfarë përfshin") +
        '</p><ul class="detail__list">';
      for (var i = 0; i < item.includes.length; i++) {
        includes += "<li>" + esc(item.includes[i]) + "</li>";
      }
      includes += "</ul>";
    }

    var tags = "";
    if (item.good_for && item.good_for.length) {
      tags = '<p class="detail__subhead">' + esc(T.detailFor || "Ku përdoret") +
        '</p><div class="detail__tags">';
      for (var j = 0; j < item.good_for.length; j++) {
        tags += '<span class="detail__tag">' + esc(item.good_for[j]) + "</span>";
      }
      tags += "</div>";
    }

    body.innerHTML =
      '<div class="detail__head">' +
        '<span class="detail__icon">' + icon(item.icon) + "</span>" +
        "<div>" +
          '<h2 class="detail__title" id="detailTitle">' + esc(item.title) + "</h2>" +
          '<p class="detail__tagline">' + esc(item.tagline || "") + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="detail__body">' +
        '<p class="detail__text">' + esc(item.details || item.summary || "") + "</p>" +
        includes +
        tags +
        '<div class="detail__actions">' +
          '<a class="btn btn--primary" href="#kontakt" data-close>' +
            "<span>" + esc(T.detailQuote || "Kërko ofertë") + "</span>" +
            '<span class="btn__sweep" aria-hidden="true"></span></a>' +
          '<a class="btn btn--ghost" href="tel:' + esc(CFG.CALL_PHONE || "") + '">' +
            "<span>" + esc(T.detailCall || "Telefono") + " " + esc(CFG.DISPLAY_PHONE || "") + "</span>" +
            '<span class="btn__sweep" aria-hidden="true"></span></a>' +
        "</div>" +
        '<p class="detail__note">' + esc(T.detailNote || "") + " " + esc(item.title) + "</p>" +
      "</div>";

    panel.hidden = false;
    document.body.classList.add("is-locked");
    el("detailBody").scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = el("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  function initDetail() {
    var panel = el("detail");
    if (!panel) return;

    panel.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeDetail();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });

    // Keep tabbing inside the panel while it is open.
    panel.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var focusable = panel.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    fillContact();
    buildFilters();
    renderCards(false);
    buildPath();
    buildFocus();
    buildSectors();
    buildReasons();
    buildSteps();
    initForm();
    initDetail();

    if (window.ZoneSignal) window.ZoneSignal.observe();
  });
})();
