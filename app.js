document.addEventListener("DOMContentLoaded", () => {
  if (typeof SITE_DATA === "undefined") return;
  const workerUrl = "https://" + SITE_DATA.workerHost;

  // Динамическая подстановка контактов и кнопок мессенджеров (только если заданы валидные ссылки)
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

  // Рендер карточек услуг из data.js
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

  // Рендер портфолио из data.js
  const workBox = document.getElementById("worksList");
  if (workBox) {
    if (!SITE_DATA.works.length) {
      workBox.innerHTML = `<div class="card slot-empty full"><strong>Раздел выполненных объектов обновляется</strong><p style="margin:6px 0 0">Добавьте фото и описание объектов в массив <code>works</code> файла <code>data.js</code> — карточки появятся здесь автоматически.</p></div>`;
    } else {
      workBox.innerHTML = SITE_DATA.works.map(w => `
        <article class="card">
          ${w.img ? `<img src="${w.img}" alt="${w.title}" style="border-radius:10px;margin-bottom:12px;aspect-ratio:16/10;object-fit:cover">` : ""}
          <span class="tag">${w.area} • ${w.term}</span>
          <h3>${w.title}</h3>
          <p>${w.task}</p>
        </article>
      `).join("");
    }
  }

  // Рендер отзывов из data.js
  const revBox = document.getElementById("reviewsList");
  if (revBox) {
    if (!SITE_DATA.reviews.length) {
      revBox.innerHTML = `<div class="card slot-empty full"><strong>Раздел отзывов подготовлен</strong><p style="margin:6px 0 0">Добавьте проверенные отзывы в массив <code>reviews</code> файла <code>data.js</code> — они автоматически отобразятся на странице.</p></div>`;
    } else {
      revBox.innerHTML = SITE_DATA.reviews.map(r => `
        <article class="card">
          <span class="tag">${r.source}</span>
          <h3>${r.author}</h3>
          <p style="margin:0">${r.text}</p>
        </article>
      `).join("");
    }
  }

  // Рендер FAQ из data.js
  const faqBox = document.getElementById("faqList");
  if (faqBox) {
    faqBox.innerHTML = SITE_DATA.faq.map(f => `
      <div class="faq-item">
        <div class="faq-q">${f.q}</div>
        <div class="faq-a">${f.a}</div>
      </div>
    `).join("");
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

      const text = [
        "Новая заявка с сайта ЭТАЛОН ПОЛА",
        "",
        "Имя: " + form.name.value,
        "Телефон: " + form.phone.value,
        "Город: " + (form.city ? form.city.value : "-"),
        "Покрытие: " + (form.service ? form.service.value : "-"),
        "Площадь: " + (form.area && form.area.value ? form.area.value + " м²" : "Не указана"),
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
        status.textContent = "Заявка принята! Рассчитаем стоимость и свяжемся с вами в течение 5 минут в рабочее время.";
        form.reset();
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
});
