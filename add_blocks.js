document.addEventListener("DOMContentLoaded", () => {
  const main = document.querySelector("main");
  if (!main || !document.title.includes("Профессиональная укладка")) return;

  const extra = document.createElement("div");
  extra.innerHTML = [
    '<section style="background:var(--bg);border-top:1px solid var(--line)"><div class="wrap">',
    '<h2>Какое покрытие и способ укладки выбрать</h2><p class="sub">Краткая памятка по требованиям к основанию и особенностям монтажа</p>',
    '<div class="grid-3">',
    '<div class="card"><span class="tag">Замковой кварцвинил / SPC</span><h3>Быстрый монтаж без клея</h3><p>Укладывается плавающим способом на подложку. Требует ровного основания и зазоров у стен.</p></div>',
    '<div class="card"><span class="tag">Клеевой кварцвинил (LVT)</span><h3>Единый контур без порожков</h3><p>Приклеивается к основанию, не боится перепадов температуры, подходит для больших площадей.</p></div>',
    '<div class="card"><span class="tag">Ламинат и линолеум</span><h3>Проверенная классика</h3><p>Прямая или диагональная раскладка ламината, а также настил линолеума со сваркой швов.</p></div>',
    '</div></div></section>',

    '<section id="calc" style="background:#fff;border-top:1px solid var(--line)"><div class="wrap grid-2" style="align-items:start">',
    '<div><h2>Расчёт стоимости за 5 минут</h2><p class="sub">Выберите параметры или прикрепите фото пола — оценим объём работ.</p>',
    '<div class="card" style="background:var(--bg)"><h3>От чего зависит итоговая стоимость</h3><ul class="list">',
    '<li>Тип покрытия и способ укладки</li><li>Состояние стяжки и подготовка</li><li>Общая площадь и дверные проёмы</li><li>Монтаж плинтусов и порожков</li>',
    '</ul></div></div>',

    '<form id="leadForm" class="card form-grid">',
    '<div class="full"><label>Площадь помещения: <strong id="areaVal" style="color:var(--accent)">45 м²</strong></label><input type="range" id="areaRange" min="10" max="200" value="45" style="padding:0;accent-color:var(--accent)"></div>',
    '<div><label>Точная площадь, м²</label><input type="number" name="area" value="45"></div>',
    '<div><label>Тип покрытия</label><select name="service"><option>Укладка кварцвинила и SPC</option><option>Укладка ламината</option><option>Подготовка основания</option></select></div>',
    '<div class="full" style="display:flex;flex-wrap:wrap;gap:12px;font-size:13px"><label><input type="checkbox" name="extra" value="Монтаж плинтуса"> Монтаж плинтуса</label><label><input type="checkbox" name="extra" value="Подготовка основания"> Подготовка основания</label></div>',
    '<div><label>Ваше имя *</label><input type="text" name="name" required></div>',
    '<div><label>Телефон *</label><input type="tel" name="phone" required></div>',
    '<div><label>Город и район (или улица) *</label><input type="text" name="city" placeholder="Например: Ижевск, Устиновский р-н" required></div>',
    '<div><label>Фото пола</label><input type="file" name="photos" accept="image/*" multiple></div>',
    '<div class="full"><button type="submit" class="btn btn-gold" style="width:100%">Получить расчёт за 5 минут</button><div id="formStatus" class="status-msg"></div></div>',
    '</form></div></section>',

    '<section style="background:var(--bg);border-top:1px solid var(--line)"><div class="wrap"><h2>Отзывы заказчиков с Авито</h2><div id="avitoReviews" class="grid-3"></div></div></section>',
    '<section style="background:#fff;border-top:1px solid var(--line)"><div class="wrap"><h2>Частые вопросы</h2><div id="faqList" class="card"></div></div></section>'
  ].join("");

  main.appendChild(extra);
});
