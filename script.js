document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-open");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });
  }

  // 2. Donation Modal Logic
  const donationModal = document.getElementById("donationModal");
  const openDonationBtns = document.querySelectorAll(".openDonationBtn");
  const closeDonationBtn = document.getElementById("closeDonationBtn");
  
  // Amount Selection Elements
  const amountBtns = document.querySelectorAll(".amount-btn");
  const customAmountBtn = document.getElementById("customAmountBtn");
  const customInputWrapper = document.getElementById("customInputWrapper");
  const customAmountInput = document.getElementById("customAmountInput");
  const processPaymentBtn = document.getElementById("processPaymentBtn");

  // Payment Method Elements
  const methodRadios = document.querySelectorAll('input[name="payMethod"]');
  const bankDetailsBox = document.getElementById("bankDetailsBox");

  let selectedAmount = 5; // Default amount

  if (donationModal) {
    // Open modal on clicking ANY Support Us button
    openDonationBtns.forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        donationModal.style.display = "flex";
      });
    });

    // Close Modal
    if (closeDonationBtn) {
      closeDonationBtn.addEventListener("click", () => {
        donationModal.style.display = "none";
      });
    }

    window.addEventListener("click", (e) => {
      if (e.target === donationModal) {
        donationModal.style.display = "none";
      }
    });

    // Handle Amount Button Clicks
    amountBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        amountBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        if (btn === customAmountBtn) {
          customInputWrapper.style.display = "block";
          selectedAmount = customAmountInput.value || 0;
        } else {
          customInputWrapper.style.display = "none";
          selectedAmount = btn.getAttribute("data-amount");
        }
        updatePayButtonText();
      });
    });

    if (customAmountInput) {
      customAmountInput.addEventListener("input", () => {
        selectedAmount = customAmountInput.value || 0;
        updatePayButtonText();
      });
    }

    // Handle Payment Method Toggle
    methodRadios.forEach(radio => {
      radio.addEventListener("change", (e) => {
        document.querySelectorAll(".method-card").forEach(c => c.classList.remove("active"));
        e.target.closest(".method-card").classList.add("active");

        if (e.target.value === "transfer") {
          bankDetailsBox.style.display = "block";
          processPaymentBtn.style.display = "none";
        } else {
          bankDetailsBox.style.display = "none";
          processPaymentBtn.style.display = "block";
        }
      });
    });

    function updatePayButtonText() {
      const isKa = document.documentElement.lang === "ka";
      if (processPaymentBtn) {
        processPaymentBtn.textContent = isKa 
          ? `გადახდა (${selectedAmount} GEL)` 
          : `Proceed to Pay (${selectedAmount} GEL)`;
      }
    }
  }

  // 3. Netlify Form AJAX Submission Handler
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(newsletterForm);

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      })
        .then(() => {
          alert("გმადლობთ გამოწერისთვის! / Thank you for subscribing!");
          newsletterForm.reset();
        })
        .catch((error) => alert("Error: " + error));
    });
  }
});