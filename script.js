(function () {
  const form = document.querySelector(".guest-form");
  const message = document.querySelector(".form-message");

  if (form && message) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      message.textContent = "Спасибо! Ответ сохранен на этой странице. Для настоящей отправки подключите форму к вашему сервису.";
    });
  }

  const counter = document.querySelector(".counter");
  if (!counter) return;

  const weddingDate = new Date(counter.dataset.weddingDate);
  const nodes = {
    days: counter.querySelector("[data-days]"),
    hours: counter.querySelector("[data-hours]"),
    minutes: counter.querySelector("[data-minutes]"),
    seconds: counter.querySelector("[data-seconds]")
  };

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function updateCountdown() {
    const diff = Math.max(0, weddingDate.getTime() - Date.now());
    const seconds = Math.floor(diff / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const restSeconds = seconds % 60;

    nodes.days.textContent = String(days);
    nodes.hours.textContent = pad(hours);
    nodes.minutes.textContent = pad(minutes);
    nodes.seconds.textContent = pad(restSeconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
