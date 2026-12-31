/* Numerolojim · çakra sonucunun altındaki "Sırada ne var?" kartı.
   İsim, yalnızca karttaki bir bağlantıya dokununca bu sekmenin oturumuna yazılır (diğer aracın formu dolsun diye);
   sekme kapanınca silinir, sunucuya gitmez. Uygulama satırı uygulamanın içinde ve iPhone/iPad'de çıkmaz. */
(function (w, doc) {
  "use strict";
  var out = doc.getElementById("ck-out"), f = doc.querySelector("form[data-cakra]"), inp = f && f.querySelector("[name=name]");
  if (!out || !inp) return;
  var ua = navigator.userAgent || "", app = /NumerolojimApp/.test(ua);
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var pwa = w.matchMedia && w.matchMedia("(display-mode: standalone)").matches;
  var PLAY = "https://play.google.com/store/apps/details?id=tr.com.numerolojim&referrer=utm_source%3Dnumerolojim.com.tr%26utm_medium%3Dcakra_sonuc%26utm_campaign%3Duygulama";
  function olay(ad, p) { try { w.gtag && w.gtag("event", ad, p || {}); } catch (e) {} }
  function ilkAd() {
    var a = inp.value.trim().split(/\s+/)[0] || "";
    return a.charAt(0).toLocaleUpperCase("tr") + a.slice(1).toLocaleLowerCase("tr");
  }
  var S = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var IK = {
    isim: S + '<path d="M8 14h20l12 10-12 10H8z"/><circle cx="15" cy="24" r="2.2"/><path d="M21 21h8M21 27h6"/></svg>',
    uyum: S + '<path d="M20 34S7 27 7 18a6.500 6.500 0 0113-1.500A6.500 6.500 0 0133 18c0 9-13 16-13 16z"/><path d="M34 15a5.500 5.500 0 017 5.300c0 6.700-9 12.200-13 14.700"/></svg>'
  };
  function satir(cls, href, ik, bas, alt, git) {
    return '<a class="cd-s ' + cls + '" href="' + href + '" data-git="' + git + '"><span class="cd-i">' + ik + '</span><span class="cd-t"><b></b><small>' + alt + '</small></span><span class="cd-o" aria-hidden="true">→</span></a>';
  }
  function kur() {
    var oz = out.querySelector(".ck-summary");
    if (!oz || out.querySelector(".cd")) return;
    var ad = ilkAd(), k = doc.createElement("nav");
    k.className = "cd no-print"; k.setAttribute("aria-label", "Sıradaki adım");
    k.innerHTML = '<p class="cd-b">Sırada ne var?</p>' +
      satir("cd-ana", "/isim-analizi.html#sonuc", IK.isim, "", "İfade, ruh ve kişilik sayın · sonucun hemen açılır", "isim") +
      satir("", "/uyum-hesapla.html", IK.uyum, "", "Partnerinin bilgilerini ekle, uyumunuzu gör", "uyum") +
      '<p class="cd-n">İsmin yalnızca bu sekmede öbür sayfaya taşınır, kaydedilmez.</p>' +
      (app || ios || pwa ? "" : '<div class="cd-app"><img src="/assets/logo-96.webp" width="42" height="42" alt=""><span class="cd-t"><b>Numerolojim uygulaması</b><small>6 oyun, günlük sayın ve rapor kartın. Ücretsiz.</small></span><a href="' + PLAY + '" rel="noopener"' + (/Android/i.test(ua) ? "" : ' target="_blank"') + ' data-play>Yükle</a></div>');
    var b = k.querySelectorAll(".cd-s b");
    b[0].textContent = (ad ? ad + ", isminin" : "İsminin") + " tam analizi"; b[1].textContent = "Aşk uyumuna bak";
    oz.insertAdjacentElement("afterend", k);
    olay("cakra_devam_goster");
  }
  out.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-git],[data-play]");
    if (!a) return;
    if (a.hasAttribute("data-play")) { try { w.localStorage.setItem("nmj_uyg_bildirim", JSON.stringify({ indirdi: Date.now() })); } catch (x) {} olay("cakra_devam_uygulama"); return; }
    try { var K = "nmj_oturum", o = JSON.parse(w.sessionStorage.getItem(K) || "{}") || {}; o.isim = inp.value.trim(); w.sessionStorage.setItem(K, JSON.stringify(o)); } catch (x) {}
    olay("cakra_devam_git", { hedef: a.getAttribute("data-git") });
  });
  new MutationObserver(kur).observe(out, { childList: true });
  kur();
})(window, document);
