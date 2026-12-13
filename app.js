(function () {
  "use strict";

  const service = window.SERVICE;
  if (!service) return;

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  document.querySelectorAll("[data-card-link]").forEach((link) => {
    link.href = service.cardUrl;
  });
  document.querySelectorAll("[data-gallery-link]").forEach((link) => {
    link.href = service.galleryUrl;
  });
  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    link.href = service.phoneHref;
  });

  document.querySelectorAll("[data-phone]").forEach((element) => {
    element.textContent = service.phone;
  });
  document.querySelectorAll("[data-address]").forEach((element) => {
    element.textContent = service.address;
  });
  document.querySelectorAll("[data-hours]").forEach((element) => {
    element.textContent = service.hours;
  });
  document.querySelectorAll("[data-city]").forEach((element) => {
    element.textContent = service.city.toUpperCase();
  });
  document.querySelectorAll("[data-category]").forEach((element) => {
    element.textContent = service.category.toUpperCase();
  });

  const reviewCount = document.querySelector("[data-review-count]");
  if (reviewCount) reviewCount.textContent = service.reviewCount;

  const benefitGrid = document.getElementById("benefitGrid");
  if (benefitGrid) {
    benefitGrid.innerHTML = service.benefits.map((benefit) =>
      '<article class="benefit-card" role="listitem">' +
        '<span class="benefit-card__number">' + escapeHtml(benefit.number) + '</span>' +
        '<span class="benefit-card__symbol" aria-hidden="true">✳</span>' +
        '<h3>' + escapeHtml(benefit.title) + '</h3>' +
        '<p>' + escapeHtml(benefit.text) + '</p>' +
      '</article>'
    ).join("");
  }

  const serviceGrid = document.getElementById("serviceGrid");
  if (serviceGrid) {
    serviceGrid.innerHTML = service.services.map((item, index) =>
      '<article class="service-card" role="listitem">' +
        '<span class="service-card__index">0' + (index + 1) + '</span>' +
        '<span class="service-card__icon" aria-hidden="true">' + (index === 0 ? '✳' : index === 1 ? '⌕' : '⚙') + '</span>' +
        '<h3>' + escapeHtml(item.title) + '</h3>' +
        '<p>' + escapeHtml(item.text) + '</p>' +
      '</article>'
    ).join("");
  }

  const sourceNote = document.querySelector("[data-source-note]");
  if (sourceNote) sourceNote.textContent = service.sourceNote;

  const copyButton = document.querySelector("[data-copy-phone]");
  const copyStatus = document.querySelector("[data-copy-status]");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(service.phone);
          copied = true;
        }
      } catch (_) {
        copied = false;
      }

      if (!copied) {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = service.phone;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.append(temporaryInput);
        temporaryInput.select();
        try {
          copied = document.execCommand("copy");
        } catch (_) {
          copied = false;
        }
        temporaryInput.remove();
      }

      if (copyStatus) {
        copyStatus.textContent = copied
          ? "Номер скопирован."
          : "Не удалось скопировать. Выделите номер вручную.";
      }
      copyButton.innerHTML = copied
        ? '<span aria-hidden="true">✓</span> Скопировано'
        : '<span aria-hidden="true">▢</span> Повторить';
      copyButton.setAttribute("aria-label", copied ? "Номер скопирован" : "Повторить копирование номера");
      if (copied) {
        window.setTimeout(() => {
          copyButton.innerHTML = '<span aria-hidden="true">▢</span> Копировать';
          copyButton.setAttribute("aria-label", "Скопировать номер телефона");
        }, 2200);
      }
    });
  }
})();
