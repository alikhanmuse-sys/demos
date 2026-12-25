// ZK Event Planner — concept demo interactions
(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Menu band karein" : "Menu kholein");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Estimate calculator: guests x per-head price
  var menuSelect = document.getElementById("calcMenu");
  var guestsRange = document.getElementById("calcGuestsRange");
  var guestsInput = document.getElementById("calcGuests");
  var guestLabel = document.getElementById("guestCountLabel");
  var totalEl = document.getElementById("calcTotal");
  var breakdownEl = document.getElementById("calcBreakdown");

  function formatRs(n) {
    return "Rs " + n.toLocaleString("en-PK");
  }
  function clampGuests(v) {
    v = parseInt(v, 10);
    if (isNaN(v) || v < 1) v = 1;
    if (v > 10000) v = 10000;
    return v;
  }
  var addonBoxes = document.querySelectorAll(".calc-addon");
  function addonsPerHead() {
    var sum = 0;
    for (var a = 0; a < addonBoxes.length; a++) {
      if (addonBoxes[a].checked) sum += parseInt(addonBoxes[a].value, 10) || 0;
    }
    return sum;
  }
  function updateCalc(source) {
    if (!menuSelect || !guestsInput) return;
    var menuPrice = parseInt(menuSelect.value, 10);
    var addonPrice = addonsPerHead();
    var price = menuPrice + addonPrice;
    var guests = clampGuests(source === "range" ? guestsRange.value : guestsInput.value);
    guestsInput.value = guests;
    if (guestsRange) {
      guestsRange.value = Math.min(Math.max(guests, 50), 1000);
    }
    if (guestLabel) guestLabel.textContent = guests.toLocaleString("en-PK");
    if (totalEl) totalEl.textContent = formatRs(price * guests);
    if (breakdownEl) {
      breakdownEl.textContent =
        guests.toLocaleString("en-PK") + " mehman × " + formatRs(price) +
        " per head" +
        (addonPrice > 0
          ? " (menu " + formatRs(menuPrice) + " + add-ons " + formatRs(addonPrice) + ")"
          : "") +
        " — sirf andaza, final quote WhatsApp par";
    }
  }
  if (menuSelect && guestsInput) {
    menuSelect.addEventListener("change", function () { updateCalc("menu"); });
    guestsInput.addEventListener("input", function () { updateCalc("input"); });
    if (guestsRange) {
      guestsRange.addEventListener("input", function () { updateCalc("range"); });
    }
    for (var b = 0; b < addonBoxes.length; b++) {
      addonBoxes[b].addEventListener("change", function () { updateCalc("addon"); });
    }
    updateCalc("init");
  }

  // FAQ: close other items when one opens (accordion behaviour)
  var faqItems = document.querySelectorAll(".faq-item");
  for (var j = 0; j < faqItems.length; j++) {
    faqItems[j].addEventListener("toggle", function () {
      if (!this.open) return;
      for (var k = 0; k < faqItems.length; k++) {
        if (faqItems[k] !== this) faqItems[k].open = false;
      }
    });
  }
})();
