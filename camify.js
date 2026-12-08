// Ana sayfadaki vizör: kamera seçilince görünüm değişir. Dış kaynak yok.
(function () {
  var vf = document.querySelector(".vf");
  if (!vf) return;
  var scene = vf.querySelector("svg.scene");

  // Çoklu pozlama için sahnenin ikinci kopyası (kimlikler çıkarılır).
  var ghost = scene.cloneNode(true);
  ghost.classList.remove("scene");
  ghost.classList.add("ghost");
  ghost.setAttribute("aria-hidden", "true");
  ghost.querySelectorAll("[id]").forEach(function (n) { n.removeAttribute("id"); });
  scene.after(ghost);

  // Tarih damgası: bugünün tarihi, eski kompaktların biçiminde.
  var d = new Date();
  var two = function (n) { return String(n).padStart(2, "0"); };
  var stamp = vf.querySelector(".stamp");
  if (stamp) stamp.textContent = "'" + two(d.getFullYear() % 100) + " " + two(d.getMonth() + 1) + " " + two(d.getDate());

  var code = document.querySelector(".info .code");
  var sub = document.querySelector(".info .sub");
  var desc = document.querySelector(".info .desc");
  var buttons = document.querySelectorAll(".chips button");

  function pick(btn, animate) {
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
    vf.className = "vf look-" + btn.dataset.id;
    if (animate) {
      void vf.offsetWidth; // deklanşör animasyonunu yeniden başlat
      vf.classList.add("snap");
    }
    code.textContent = btn.dataset.code;
    sub.textContent = btn.dataset.sub;
    desc.textContent = btn.dataset.desc;
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { pick(b, true); });
  });
  // Adres #noir400 gibi bir kamerayla açılırsa o kamera seçili gelir.
  var fromHash = location.hash && document.querySelector('.chips button[data-id="' + location.hash.slice(1).replace(/[^a-z0-9]/g, "") + '"]');
  var first = fromHash || document.querySelector('.chips button[aria-pressed="true"]') || buttons[0];
  pick(first, true);
})();
