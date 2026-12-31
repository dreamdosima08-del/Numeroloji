/* Numerolojim · sonucun içinde ince uygulama satırı (yalnızca web; uygulamada, iPhone/iPad'de ve
   daha önce "Yükle"ye basmış olanlarda çıkmaz). İlk yorum kartından sonra gelir, sonucu kesmez. */
(function (w, doc) {
  "use strict";
  var out = doc.getElementById("sonuc"), ua = navigator.userAgent || "";
  if (!out || /NumerolojimApp/.test(ua) || /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return;
  if (w.matchMedia && w.matchMedia("(display-mode: standalone)").matches) return;
  try { if (JSON.parse(w.localStorage.getItem("nmj_uyg_bildirim") || "{}").indirdi) return; } catch (e) {}
  var uyum = /uyum/.test(location.pathname), yer = uyum ? "uyum_sonuc" : "isim_sonuc", gosterildi = false;
  var PLAY = "https://play.google.com/store/apps/details?id=tr.com.numerolojim&referrer=utm_source%3Dnumerolojim.com.tr%26utm_medium%3D" + yer + "%26utm_campaign%3Duygulama";
  function olay(ad) { try { w.gtag && w.gtag("event", ad, { yer: yer }); } catch (e) {} }
  function kur() {
    var ilk = out.querySelector(".rs-card");
    if (!ilk || out.querySelector(".uk")) return;
    var k = doc.createElement("aside");
    k.className = "uk no-print"; k.setAttribute("aria-label", "Numerolojim uygulaması");
    k.innerHTML = '<img src="/assets/logo-96.webp" width="42" height="42" alt=""><span class="uk-t"><b>' + (uyum ? "Arkadaşlarınla da dene" : "Her gün bir sayın var") + "</b><small>" +
      (uyum ? "Uyum testleri ve 6 oyun ücretsiz uygulamada" : "Günlük sayın ve 6 oyun ücretsiz uygulamada") + '</small></span><a href="' + PLAY + '" rel="noopener"' + (/Android/i.test(ua) ? "" : ' target="_blank"') + ">Yükle</a>";
    k.querySelector("a").addEventListener("click", function () { try { w.localStorage.setItem("nmj_uyg_bildirim", JSON.stringify({ indirdi: Date.now() })); } catch (e) {} olay("uyg_kart_tikla"); });
    ilk.insertAdjacentElement("afterend", k);
    if (!gosterildi) { gosterildi = true; olay("uyg_kart_goster"); }
  }
  new MutationObserver(kur).observe(out, { childList: true }); kur();
})(window, document);
