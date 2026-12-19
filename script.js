document.addEventListener("DOMContentLoaded", () => {
  // Accessible mobile menu.
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("mobile-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars", !open);
        icon.classList.toggle("fa-xmark", open);
      }
    });
  }

  // Existing donation modal controls. No payment is processed by this front-end.
  const modal = document.getElementById("donationModal");
  const openButtons = document.querySelectorAll(".openDonationBtn");
  const closeButton = document.getElementById("closeDonationBtn");
  const amountButtons = document.querySelectorAll(".amount-btn");
  const customButton = document.getElementById("customAmountBtn");
  const customWrap = document.getElementById("customInputWrapper");
  const customInput = document.getElementById("customAmountInput");
  const payButton = document.getElementById("processPaymentBtn");
  const bankBox = document.getElementById("bankDetailsBox");
  let amount = 5;
  if (modal) {
    openButtons.forEach(button => button.addEventListener("click", event => {
      event.preventDefault();
      modal.style.display = "flex";
      if (closeButton) closeButton.focus();
    }));
    const closeModal = () => { modal.style.display = "none"; };
    if (closeButton) closeButton.addEventListener("click", closeModal);
    window.addEventListener("click", event => { if (event.target === modal) closeModal(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
    amountButtons.forEach(button => button.addEventListener("click", () => {
      amountButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      if (button === customButton) {
        if (customWrap) customWrap.style.display = "block";
        amount = customInput ? Number(customInput.value) || 0 : 0;
      } else {
        if (customWrap) customWrap.style.display = "none";
        amount = Number(button.dataset.amount) || 0;
      }
      updatePaymentLabel();
    }));
    if (customInput) customInput.addEventListener("input", () => {
      amount = Number(customInput.value) || 0;
      updatePaymentLabel();
    });
    document.querySelectorAll('input[name="payMethod"]').forEach(radio => radio.addEventListener("change", event => {
      document.querySelectorAll(".method-card").forEach(card => card.classList.remove("active"));
      event.target.closest(".method-card")?.classList.add("active");
      if (bankBox) bankBox.style.display = event.target.value === "transfer" ? "block" : "none";
      if (payButton) payButton.style.display = event.target.value === "transfer" ? "none" : "block";
    }));
    function updatePaymentLabel() {
      if (payButton) payButton.textContent = document.documentElement.lang === "ka"
        ? `გადახდა (${amount} GEL)` : `Proceed to Pay (${amount} GEL)`;
    }
    if (payButton) payButton.addEventListener("click", () => {
      alert(document.documentElement.lang === "ka"
        ? "ბარათით გადახდა ჯერ არ არის კონფიგურირებული. გთხოვთ, დაგვიკავშირდეთ ელფოსტით."
        : "Card payments are not configured yet. Please contact us by email.");
    });
  }

  // Optional Google Analytics 4. Configure the real measurement ID only after setup.
  const GA_MEASUREMENT_ID = ""; // Intentionally blank until the organisation creates its GA4 property.
  const CONSENT_KEY = "ygp-analytics-consent-v1";
  let analyticsLoaded = false;

  function loadAnalytics() {
    if (!GA_MEASUREMENT_ID || analyticsLoaded) return;
    analyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_MEASUREMENT_ID);
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(tag);
  }

  function trackEvent(eventName, parameters = {}) {
    if (analyticsLoaded && typeof window.gtag === "function") {
      window.gtag("event", eventName, parameters);
    }
  }

  function showAnalyticsChoice() {
    if (!GA_MEASUREMENT_ID || localStorage.getItem(CONSENT_KEY)) return;
    const ka = document.documentElement.lang === "ka";
    const privacyHref = /\/guides\//.test(location.pathname) ? "../privacy.html" : "privacy.html";
    const banner = document.createElement("aside");
    banner.className = "cookie-consent";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", ka ? "ანალიტიკის არჩევანი" : "Optional analytics");
    banner.innerHTML = `<div><strong>${ka ? "ანალიტიკის არჩევანი" : "Optional analytics"}</strong>
      <p>${ka ? "ანალიტიკა გვეხმარება გავიგოთ, როგორ იყენებენ ვებგვერდს. შეგიძლიათ უარი თქვათ და ვებგვერდი ჩვეულებრივ გამოიყენოთ." : "Analytics helps us understand how the website is used. You can reject optional analytics and continue using the site."}
      <a href="${privacyHref}">${ka ? "კონფიდენციალურობის შეტყობინება" : "Privacy notice"}</a>.</p></div>
      <div class="cookie-actions"><button type="button" class="cookie-reject">${ka ? "უარი" : "Reject"}</button>
      <button type="button" class="cookie-accept">${ka ? "თანხმობა" : "Accept analytics"}</button></div>`;
    document.body.appendChild(banner);
    banner.querySelector(".cookie-accept").addEventListener("click", () => {
      localStorage.setItem(CONSENT_KEY, "accepted");
      banner.remove();
      loadAnalytics();
    });
    banner.querySelector(".cookie-reject").addEventListener("click", () => {
      localStorage.setItem(CONSENT_KEY, "rejected");
      banner.remove();
    });
  }

  try {
    if (localStorage.getItem(CONSENT_KEY) === "accepted") loadAnalytics();
    showAnalyticsChoice();
  } catch (error) {
    // If browser storage is unavailable, analytics remains disabled.
  }

  // Measure only high-intent actions, and only after optional analytics consent.
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener("click", () => trackEvent("email_click"));
  });
  document.querySelectorAll(".hero-actions a, .text-link, .btn-primary").forEach(link => {
    link.addEventListener("click", () => trackEvent("cta_click", {
      link_text: (link.textContent || "").trim().slice(0, 80)
    }));
  });

  // Netlify Forms: check the HTTP response before showing success or recording conversion.
  document.querySelectorAll('form[data-ajax-form="true"]').forEach(form => {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const button = form.querySelector('button[type="submit"]');
      const status = form.querySelector(".form-status");
      const originalLabel = button ? button.textContent : "";
      if (button) {
        button.disabled = true;
        button.textContent = document.documentElement.lang === "ka" ? "იგზავნება…" : "Sending…";
      }
      if (status) {
        status.textContent = "";
        status.classList.remove("error");
      }
      try {
        const formData = new FormData(form);
        const encoded = new URLSearchParams();
        for (const [key, value] of formData.entries()) encoded.append(key, value);
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encoded.toString()
        });
        if (!response.ok) throw new Error("Netlify Forms returned HTTP " + response.status);
        if (status) status.textContent = form.dataset.successMessage ||
          (document.documentElement.lang === "ka" ? "გაგზავნილია." : "Submitted successfully.");
        trackEvent("form_submission", {
          form_type: form.dataset.formType || form.getAttribute("name") || "unknown"
        });
        form.reset();
      } catch (error) {
        if (status) {
          status.textContent = form.dataset.errorMessage ||
            (document.documentElement.lang === "ka" ? "გაგზავნა ვერ მოხერხდა. სცადეთ ხელახლა." : "Submission failed. Please try again.");
          status.classList.add("error");
        } else {
          alert(document.documentElement.lang === "ka"
            ? "ფორმის გაგზავნა ვერ მოხერხდა. სცადეთ ხელახლა."
            : "The form could not be submitted. Please try again.");
        }
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent = originalLabel;
        }
      }
    });
  });
});
