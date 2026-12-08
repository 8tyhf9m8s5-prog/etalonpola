document.addEventListener("DOMContentLoaded", () => {
  if (typeof SITE_DATA === "undefined") return;
  const workerUrl = "https://" + SITE_DATA.workerHost;

  document.querySelectorAll("[data-phone]").forEach(el => {
    el.textContent = SITE_DATA.phoneDisplay;
    if (el.tagName === "A") el.href = SITE_DATA.phoneHref;
  });

  const msgWrap = document.getElementById("messengerLinks");
  if (msgWrap) {
    let html = "";
    if (SITE_DATA.telegramUrl && SITE_DATA.telegramUrl.startsWith("https://")) {
      html += `<a class="btn btn-outline btn-sm" href="${SITE_DATA.telegramUrl}" target="_blank" rel="noopener">Написать в Telegram</a>`;
    }
    if (SITE_DATA.maxUrl && SITE_DATA.maxUrl.startsWith("https://")) {
      html += `<a class="btn btn-outline btn-sm" href="${SITE_DATA.maxUrl}" target="_blank" rel="noopener">Написать в MAX</a>`;
    }
    msgWrap.innerHTML = html;
  }

  const srvBox = document.getElementById("servicesList");
  if (srvBox) {
    srvBox.innerHTML = SITE_DATA.services.map(s => `
      <article class="card">
        <span class="tag">${s.price}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <a href="#calc" class="btn btn-outline btn-sm" data-pick="${s.title}">Рассчитать за 5 минут</a>
      </article>
    `).join("");
    srvBox.querySelectorAll("[data-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sel = document.querySelector("select[name='service']");
        if (sel) sel.value = btn.dataset.pick;
      });
    });
  }

  const faqBox = document.getElementById("faqList");
  if (faqBox) {
    faqBox.innerHTML = SITE_DATA.faq.map(f => `
      <div class="faq-item">
        <div class="faq-q">${f.q}</div>
        <div class="faq-a">${f.a}</div>
      </div>
    `).join("");
  }

  // Ползунок площади в квизе
  const range = document.getElementById("areaRange");
  const areaInp = document.querySelector("input[name='area']");
  const areaVal = document.getElementById("areaVal");
  if (range && areaInp && areaVal) {
    range.addEventListener("input", () => {
      areaInp.value = range.value;
      areaVal.textContent = range.value + " м²";
    });
    areaInp.addEventListener("input", () => {
      if (areaInp.value) {
        range.value = Math.min(200, Math.max(10, areaInp.value));
        areaVal.textContent = areaInp.value + " м²";
      }
    });
  }

  // Отправка формы в Telegram через шлюз api.etalonpola.ru
  const form = document.getElementById("leadForm");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type='submit']");
      const status = document.getElementById("formStatus");
      btn.disabled = true;
      btn.textContent = "Отправляем заявку...";
      status.className = "status-msg";

      const extras = Array.from(form.querySelectorAll("input[name='extra']:checked")).map(c => c.value);

      const text = [
        "Новая заявка с сайта ЭТАЛОН ПОЛА",
        "",
        "Имя: " + form.name.value,
        "Телефон: " + form.phone.value,
        "Город: " + (form.city ? form.city.value : "-"),
        "Покрытие: " + (form.service ? form.service.value : "-"),
        "Площадь: " + (form.area && form.area.value ? form.area.value + " м²" : "Не указана"),
        "Доп. работы: " + (extras.length ? extras.join(", ") : "Не выбраны"),
        "Комментарий: " + (form.comment && form.comment.value ? form.comment.value : "-"),
        "Страница: " + document.title
      ].join("\n");

      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);

      try {
        const r = await fetch(workerUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
          signal: ctrl.signal
        });
        clearTimeout(timer);
        const d = await r.json();
        if (!d.ok) throw new Error();

        const files = form.photos ? form.photos.files : [];
        for (let i = 0; i < files.length; i++) {
          const fd = new FormData();
          fd.append("photo", files[i]);
          fd.append("caption", "Фото к заявке: " + form.name.value + " (" + form.phone.value + ")");
          await fetch(workerUrl, { method: "POST", body: fd });
        }

        status.className = "status-msg status-ok";
        status.textContent = "Заявка принята! Оценим объём работ и свяжемся с вами в течение 5 минут.";
        form.reset();
        if (areaVal) areaVal.textContent = "45 м²";
      } catch (err) {
        clearTimeout(timer);
        status.className = "status-msg status-err";
        status.textContent = "Не удалось отправить заявку автоматически. Позвоните нам по номеру " + SITE_DATA.phoneDisplay + ".";
      } finally {
        btn.disabled = false;
        btn.textContent = "Получить расчёт за 5 минут";
      }
    });
  }

  // Сетка скриншотов отзывов с Авито (9 шт.)
  const revGrid = document.getElementById("avitoReviews");
  if (revGrid) {
    let cards = "";
    for (let i = 1; i <= 18; i++) {
      cards += `<div class="card" style="padding:10px;cursor:zoom-in" onclick="openRev('images/rev-${i}.png')"><img src="images/rev-${i}.png" alt="Отзыв с Авито №${i}" loading="lazy" style="width:100%;border-radius:8px"></div>`;
    }
    revGrid.innerHTML = cards;
  }
});

function openRev(src) {
  const m = document.createElement("div");
  m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.82);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;cursor:zoom-out";
  m.innerHTML = `<img src="${src}" style="max-width:100%;max-height:92vh;border-radius:12px;background:#fff">`;
  m.onclick = () => m.remove();
  document.body.appendChild(m);
}
