const addButtons = document.querySelectorAll(".add-button");
const statusText = document.getElementById("selection-status");
let totalPrice = 0;
let selectedCount = 0;

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const itemName = button.dataset.name;
    const itemPrice = Number(button.dataset.price) || 0;

    selectedCount += 1;
    totalPrice += itemPrice;

    if (statusText) {
      statusText.textContent = اضافة تمت "${itemName}". مختار العناصر عدد: ${selectedCount} — المجموع: ${totalPrice.toLocaleString()} د.ع;
    }
  });
});

const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("name").value.trim();

    if (!nameInput) {
      formFeedback.textContent = "يرجى إدخال الاسم قبل الإرسال.";
      return;
    }

    formFeedback.textContent = شكراً لك يا ${nameInput}، تم تجهيز رسالتك بنجاح.;
    contactForm.reset();
  });
}