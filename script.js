// Кристальная свежесть — интерактивность промо-страницы

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const toast = document.getElementById("toast");
  const orderForm = document.getElementById("orderForm");

  // Фон шапки при прокрутке
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Отправка заявки (без бэкенда — просто подтверждение пользователю)
  let toastTimer = null;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4000);
  };

  if (orderForm) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = orderForm.elements.name.value.trim();
      showToast(
        name
          ? `Спасибо, ${name}! Заявка отправлена — мы скоро свяжемся с вами.`
          : "Заявка отправлена! Мы скоро свяжемся с вами."
      );
      orderForm.reset();
    });
  }
});
