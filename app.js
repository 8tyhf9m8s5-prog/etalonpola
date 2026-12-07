const WORKER_URL = "https://sparkling-wave-e71a.j7mg9srd84.workers.dev";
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
    const text = "Новая заявка с сайта ЭТАЛОН ПОЛА\n\nИмя: " + form.name.value + "\nТелефон: " + form.phone.value + "\nГород: " + form.city.value + "\nПокрытие: " + form.service.value + "\nПлощадь: " + (form.area.value || "Не указана") + " м2\nКомментарий: " + (form.comment.value || "-") + "\nСтраница: " + document.title;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    try {
      const r = await fetch(WORKER_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }), signal: ctrl.signal });
      clearTimeout(timer);
      const d = await r.json();
      if (!d.ok) throw new Error();
      const files = form.photos ? form.photos.files : [];
      for (let i = 0; i < files.length; i++) {
        const fd = new FormData();
        fd.append("photo", files[i]);
        fd.append("caption", "Фото к заявке: " + form.name.value + " (" + form.phone.value + ")");
        await fetch(WORKER_URL, { method: "POST", body: fd });
      }
      status.className = "status-msg status-ok";
      status.textContent = "Заявка принята! Мы свяжемся с вами в ближайшее рабочее время.";
      form.reset();
    } catch (err) {
      clearTimeout(timer);
      status.className = "status-msg status-err";
      status.textContent = "Не удалось отправить заявку. Позвоните нам по номеру +7 969 428-91-01.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Получить расчёт стоимости";
    }
  });
});
