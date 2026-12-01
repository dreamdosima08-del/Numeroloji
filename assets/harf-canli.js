/* Numerolojim · Harf sayfası canlı kutusu: "İsminde bu harf var mı?"
   Yazarken anında: ismin harfleri (bu harf vurgulu, her harf kendi sayfasına bağlı), kaç kez geçtiği, baş harf olup olmadığı,
   ismin sayısı. Hesap ortak motordan (NMJ) gelir. Ad hiçbir yere gönderilmez; yalnızca "tam analiz" düğmesine basılırsa
   bu sekme açıkken sessionStorage'a yazılır (isim analizi formunu doldurmak için), sekme kapanınca silinir. */
(function (w, doc) {
  "use strict";
  var kutu = doc.querySelector(".hk[data-h]");
  if (!kutu || !w.NMJ) return;
  var N = w.NMJ, aranan = kutu.getAttribute("data-h").split(","), ad = kutu.getAttribute("data-ad");
  var inp = kutu.querySelector("input"), out = kutu.querySelector(".hk-out"), zam = 0;
  var SLUG = { "ç": "c2", "ğ": "g2", "ı": "i", "i": "i", "ö": "o2", "ş": "s2", "ü": "u2", "â": "a", "î": "i", "û": "u" };
  var YOK = { q: 1, w: 1, x: 1 };
  function slug(h) { return SLUG[h] || h; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function ciz() {
    var v = inp.value.trim(), hs = N.harfler(v);
    if (hs.length < 2) { out.innerHTML = ""; kutu.classList.remove("dolu"); return; }
    var say = 0, bas = aranan.indexOf(hs[0].h) > -1;
    var cip = hs.map(function (x) {
      var on = aranan.indexOf(x.h) > -1; if (on) say++;
      var c = "hk-c" + (on ? " on" : "") + (x.s ? " sesli" : ""), ic = "<b>" + esc(N.harfBuyuk(x.h)) + "</b><small>" + x.d + "</small>";
      return YOK[x.h] ? '<span class="' + c + '">' + ic + "</span>" : '<a class="' + c + '" href="/harf-' + slug(x.h) + '.html">' + ic + "</a>";
    }).join("");
    var s = N.isimSayisi(v, "hepsi");
    var msg = say
      ? "<b>" + ad + "</b> harfi isminde <b>" + say + " kez</b> geçiyor" + (bas ? " ve <b>baş harfin</b>. Numerolojide baş harf, ilk izlenimle ilişkilendirilir." : ". Bu harfin teması isminin parçası.")
      : "İsminde <b>" + ad + "</b> harfi yok. Harflerine dokunup her birinin anlamını okuyabilirsin.";
    out.innerHTML = '<div class="hk-cips">' + cip + "</div><p class=\"hk-m\">" + msg + "</p>" +
      '<p class="hk-s">İsminin harf toplamı ' + s.toplam + " → <b>" + s.sayi + "</b></p>" +
      '<div class="hk-d"><a class="btn" href="/isim-analizi.html" data-git>İsminin tam analizini gör →</a><a class="btn ghost" href="/rapor.html" data-git>Ücretsiz raporun</a></div>';
    kutu.classList.add("dolu");
  }
  inp.addEventListener("input", function () { clearTimeout(zam); zam = setTimeout(ciz, 120); });
  out.addEventListener("click", function (e) {
    var a = e.target.closest("[data-git]");
    if (!a) return;
    try { var k = "nmj_oturum", o = JSON.parse(sessionStorage.getItem(k) || "{}") || {}; o.isim = inp.value.trim(); sessionStorage.setItem(k, JSON.stringify(o)); } catch (x) {}
    try { w.gtag && w.gtag("event", "harf_kutu_git", { hedef: a.getAttribute("href") }); } catch (x) {}
  });
})(window, document);
