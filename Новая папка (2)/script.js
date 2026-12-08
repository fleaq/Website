document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name) {
      statusEl.textContent = "Ошибка: укажите ваше имя.";
      statusEl.className = "form__status form__status--error";
      return;
    }

    if (!email.includes("@") || email.startsWith("@") || email.endsWith("@")) {
      statusEl.textContent = "Ошибка: введите корректный email (должен содержать символ @).";
      statusEl.className = "form__status form__status--error";
      return;
    }

    if (!message) {
      statusEl.textContent = "Ошибка: напишите, какая мебель или комплектующие вас интересуют.";
      statusEl.className = "form__status form__status--error";
      return;
    }

    statusEl.textContent = `Спасибо, ${name}! Ваша заявка на расчет принята.`;
    statusEl.className = "form__status form__status--ok";
    form.reset();
  });
});
