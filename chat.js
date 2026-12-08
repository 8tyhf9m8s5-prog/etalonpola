window.addEventListener("load", function() {
  var d = document.createElement("div");
  d.innerHTML = '<button id="cBtn" style="position:fixed;right:18px;bottom:80px;z-index:999;background:#252525;color:#fff;border:2px solid #B49A65;border-radius:99px;padding:12px 18px;font:600 14px sans-serif;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.2)">● Онлайн-чат</button><div id="cBox" style="display:none;position:fixed;right:18px;bottom:135px;z-index:999;width:310px;background:#fff;border:1px solid #ddd;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.2);overflow:hidden;font-family:sans-serif"><div style="background:#252525;color:#fff;padding:12px 15px;display:flex;justify-content:space-between"><b>ЭТАЛОН ПОЛА</b><span id="cX" style="cursor:pointer;font-size:18px">×</span></div><div id="cLog" style="padding:12px;background:#F5F5F2;font-size:13px">Напишите город, площадь и покрытие — рассчитаем за 5 минут.</div><form id="cForm" style="padding:10px;display:grid;gap:8px"><input name="c" placeholder="Телефон, MAX или Telegram *" required style="padding:8px;border:1px solid #ccc;border-radius:8px"><textarea name="m" rows="2" placeholder="Ваш вопрос *" required style="padding:8px;border:1px solid #ccc;border-radius:8px"></textarea><button type="submit" style="background:#B49A65;color:#fff;border:none;padding:10px;border-radius:8px;font-weight:600;cursor:pointer">Отправить</button></form></div>';
  document.body.appendChild(d);
  var b = document.getElementById("cBtn"), box = document.getElementById("cBox");
  if (window.innerWidth > 768) { b.style.bottom = "22px"; box.style.bottom = "78px"; }
  b.onclick = function() { box.style.display = box.style.display === "none" ? "block" : "none"; };
  document.getElementById("cX").onclick = function() { box.style.display = "none"; };
  document.getElementById("cForm").onsubmit = function(e) {
    e.preventDefault();
    var f = e.target, btn = f.querySelector("button");
    btn.textContent = "Отправка...";
    fetch("https://api." + "etalonpola.ru", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "💬 Онлайн-чат:\nКонтакт: " + f.c.value + "\nВопрос: " + f.m.value })
    }).then(function() {
      document.getElementById("cLog").innerHTML = "<b style='color:green'>Принято! Ответим по контакту в течение 5–10 минут.</b>";
      f.reset(); btn.textContent = "Отправить";
    });
  };
});
