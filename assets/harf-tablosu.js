/* Numerolojim · canlı harf tablosu: isim yazılınca tablodaki harfler yanar, kaç kez geçtiği ve toplam görünür.
   Hesap ortak motordan (NMJ) gelir. Ad hiçbir yere gönderilmez; yalnızca analiz bağlantısına dokununca bu sekmenin
   oturumuna yazılır (formu doldurmak için), sekme kapanınca silinir. */
(function (w, doc) {
  "use strict";
  var k = doc.querySelector(".ht"), N = w.NMJ;
  if (!k || !N) return;
  var inp = k.querySelector("input"), out = k.querySelector(".ht-out"), kutular = k.querySelectorAll(".letter-cell"), olculdu = false;
  var SLUG = { "ç": "c2", "ğ": "g2", "ı": "i", "i": "i", "ö": "o2", "ş": "s2", "ü": "u2", "â": "a", "î": "i", "û": "u" };
  function olay(ad, p) { try { w.gtag && w.gtag("event", ad, p || {}); } catch (e) {} }
  function ciz() {
    var hs = N.harfler(inp.value.trim()), say = {};
    hs.forEach(function (x) { var s = SLUG[x.h] || x.h; say[s] = (say[s] || 0) + 1; });
    k.classList.toggle("dolu", hs.length > 0);
    Array.prototype.forEach.call(kutular, function (c) {
      var n = say[(c.getAttribute("href").match(/harf-(\w+)\.html/) || [])[1]] || 0;
      c.classList.toggle("on", n > 0);
      if (n > 1) c.setAttribute("data-kez", "×" + n); else c.removeAttribute("data-kez");
    });
    if (hs.length < 2) { out.hidden = true; return; }
    var s = N.isimSayisi(inp.value.trim(), "hepsi");
    out.querySelector(".ht-t").innerHTML = hs.map(function (x) { return x.d; }).join(" + ") + " = " + s.toplam + " → <b>" + s.sayi + "</b>";
    out.hidden = false;
    if (!olculdu) { olculdu = true; olay("harf_tablosu_kullan"); }
  }
  inp.addEventListener("input", ciz);
  out.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-git]"); if (!a) return;
    try { var K = "nmj_oturum", o = JSON.parse(w.sessionStorage.getItem(K) || "{}") || {}; o.isim = inp.value.trim(); w.sessionStorage.setItem(K, JSON.stringify(o)); } catch (x) {}
    olay("harf_tablosu_git", { hedef: a.getAttribute("data-git") });
  });
  ciz();
})(window, document);
