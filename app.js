const TG_BOT_TOKEN = "9277160516:AAFabG1t9jdx0xYlpEk2aTyde1MmAVNydx0";
const TG_CHAT_ID = "974676394";
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("leadForm");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    const status = document.getElementById("formStatus");
    btn.disabled = true;
    btn.textContent = "Отправляем заявку...";
    status.className = "status-msg";
    const api = "https://" + "api.telegram.org/bot" + TG_BOT_TOKEN;
    const text = "Новая заявка с сайта ЭТАЛОН ПОЛА\n\nИмя: " + form.name.value + "\nТелефон: " + form.phone.value + "\nГород: " + form.city.value + "\nУслуга: " + form.service.value + "\nПлощадь: " + (form.area.value || "Не указана") + " м2\nКомментарий: " + (form.comment.value || "-") + "\nСтраница: " + document.title;
    try {
      const r = await fetch(api + "/sendMessage", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chat_id: TG_CHAT_ID, text }) });
      const d = await r.json();
      if (!d.ok) throw new Error();
      const files = form.photos ? form.photos.files : [];
      for (let i = 0; i < files.length; i++) {
        const fd = new FormData();
        fd.append("chat_id", TG_CHAT_ID);
        fd.append("photo", files[i]);
        fd.append("caption", "Фото к заявке: " + form.name.value + " (" + form.phone.value + ")");
        await fetch(api + "/sendPhoto", { method: "POST", body: fd });
      }
      status.className = "status-msg status-ok";
      status.textContent = "Заявка принята! Мы свяжемся с вами в ближайшее рабочее время.";
      form.reset();
    } catch (err) {
      status.className = "status-msg status-err";
      status.textContent = "Ошибка отправки. Позвоните нам: +7 969 428-91-01";
    } finally {
      btn.disabled = false;
      btn.textContent = "Получить расчёт стоимости";
    }
  });
});
