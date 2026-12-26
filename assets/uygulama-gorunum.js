(function(){
  var d=document; if(!d.documentElement.classList.contains("in-app")) return;
  var h=d.querySelector(".site-head .in"); if(!h) return;
  var I={ana:'<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',arac:'<path d="M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z"/>',
    oyun:'<path d="M8 4h8v4a4 4 0 0 1-8 0zM8 6H5c0 3 1.5 4 3 4M16 6h3c0 3-1.5 4-3 4M12 12v4M8 20h8M10 16h4"/>',
    rapor:'<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>',melek:'<path d="M12 3l2.2 5.6L20 9l-4.5 3.8L17 19l-5-3.3L7 19l1.5-6.2L4 9l5.8-.4z"/>'};
  var S=[["ana","Ana sayfa","/"],["arac","Araçlar","/araclar.html"],["oyun","Oyunlar","/oyunlar/"],["rapor","Rapor","/rapor.html"],["melek","Melek","/melek-sayilari-anlami.html"]];
  var p=location.pathname.replace(/index\.html$/,""), main=d.querySelector("main");
  var arac=!!(main&&main.querySelector(".calc"))&&p!=="/";
  var aktif=p==="/"?"ana":p.indexOf("/oyunlar")===0?"oyun":p==="/rapor.html"?"rapor":p.indexOf("/melek")===0?"melek":(arac||p==="/araclar.html")?"arac":"";
  var n=d.createElement("nav"); n.className="uyg-sekme"; n.setAttribute("aria-label","Uygulama menüsü");
  n.innerHTML=S.map(function(s){return '<a href="'+s[2]+'"'+(s[0]===aktif?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true">'+I[s[0]]+'</svg>'+s[1]+'</a>'}).join("");
  h.appendChild(n);
  if(arac){ main.classList.add("uyg-arac"); var l=main.querySelector(".lede"), c=main.querySelector(".calc"), o=d.getElementById("sonuc");
    if(l&&c) (o&&o.parentNode===c.parentNode?o:c).insertAdjacentElement("afterend",l); }
})();

/* İsteğe bağlı ek yorum (ödüllü reklam) ve oyunlarda "Tekrar oyna" geçişi. Yalnız uygulamada. */
(function(){
  var d=document, m=navigator.userAgent.match(/NumerolojimApp\/(\d+)\.(\d+)/);
  var v=m?(+m[1])*100+(+m[2]):0;
  if(v<102||!window.NumerolojimApp) return;
  function gonder(o){try{window.NumerolojimApp.postMessage(JSON.stringify(o))}catch(e){}}
  function olay(a){try{window.gtag&&gtag("event",a)}catch(e){}}

  /* 1.3.2+ : reklam varsa yeni tur, reklam kapanınca başlar */
  if(v>=104&&location.pathname.indexOf("/oyunlar/")===0){
    var bekleyen=null, gecir=false;
    d.addEventListener("click",function(e){
      var b=e.target.closest&&e.target.closest("button");
      if(!b||gecir||b.textContent.trim()!=="Tekrar oyna") return;
      e.preventDefault(); e.stopImmediatePropagation();
      if(bekleyen) return;
      bekleyen=b; gonder({t:"tur"});
    },true);
    window.nmjTurDevam=function(){ var b=bekleyen; bekleyen=null; if(!b)return; gecir=true; b.click(); gecir=false; };
  }

  /* Sayıya göre ek yorum: güçlü yan, dikkat noktası, küçük bir deneme. Kehanet içermez. */
  var E={
    1:["İlk adımı atabilmen: kararsız bir ortamda başlangıcı yapan kişi olabiliyorsun.","Her şeyi tek başına yüklenmek seni yorabilir; yardım istemek gücünü azaltmaz.","Ertelediğin küçük bir işi bugün on dakikalığına başlat."],
    2:["Dinleme ve arayı bulma: insanların söylemediğini de fark edebiliyorsun.","Kırmamak için kendi isteğini sürekli geri plana atma.","Bir konuda ne istediğini tek cümleyle açıkça söylemeyi dene."],
    3:["Anlatma ve neşe: bir fikri canlı hale getirip paylaşabiliyorsun.","Aynı anda çok şeye başlayıp yarım bırakmaya dikkat et.","Aklındaki bir fikri bir sayfaya yaz ya da çiz, sonuna kadar bitir."],
    4:["Düzen ve sabır: sağlam temel kurup işi sürdürebiliyorsun.","Planın değişmesi canını sıktığında esnemeye küçük bir pay bırak.","Haftanın en dağınık köşesini seçip on beş dakikada topla."],
    5:["Uyum ve merak: yeni durumlara hızlı alışabiliyorsun.","Sıkılınca yön değiştirmeden önce başladığın işin neresinde olduğuna bak.","Her zamanki yolun yerine farklı bir yol ya da yöntem dene."],
    6:["Sorumluluk ve şefkat: çevrendekilerin kendini güvende hissetmesini sağlayabiliyorsun.","Herkesin yükünü üstlenmek zorunda değilsin.","Kendin için de yarım saatlik bir zaman ayır ve ona sadık kal."],
    7:["Araştırma ve derinlik: yüzeyde kalmayıp nedenini sorabiliyorsun.","Düşünmek uzadıkça insanlardan uzaklaşmamaya özen göster.","Merak ettiğin bir konuyu güvenilir bir kaynaktan okuyup birine anlat."],
    8:["Yönetme ve sonuç alma: dağınık bir işi hedefe bağlayabiliyorsun.","Başarıyı tek ölçü yapma; dinlenmek ve teşekkür etmek de işin parçası.","Bu haftanın tek önemli hedefini seç ve ilk adımını takvime yaz."],
    9:["Geniş bakış ve cömertlik: kendinden büyük bir fayda için çaba gösterebiliyorsun.","Biten şeyleri bırakmakta zorlanabilirsin; vedaya da yer aç.","Kimseden karşılık beklemeden küçük bir iyilik yap."],
    11:["Sezgi ve ilham: ortamın havasını hızlı okuyup insanlara umut verebiliyorsun.","Yüksek beklenti ve hassasiyet seni yorabilir; sade bir rutine yaslan.","Gün içinde beş dakika sessiz kalıp aklındakileri not et."],
    22:["Büyük resmi somut plana çevirme: hayali adımlara bölebiliyorsun.","Her şeyin kusursuz olmasını beklemek başlamayı geciktirebilir.","Büyük bir hedefini üç küçük adıma böl, ilkini bu hafta yap."],
    33:["Öğretme ve destek olma: bildiğini sabırla aktarabiliyorsun.","Başkalarına yetişirken kendi sınırını da koru.","Bildiğin bir şeyi ihtiyacı olan birine öğret."]};
  var sonSayi=null;
  function ac(kart){
    var n=sonSayi, t=E[n]; if(!t)return;
    kart.innerHTML='<h3>Sayın '+n+' için ek yorum</h3><dl><dt>Güçlü yanın</dt><dd>'+t[0]+'</dd><dt>Dikkat et</dt><dd>'+t[1]+'</dd><dt>Bu hafta dene</dt><dd>'+t[2]+'</dd></dl><p class="uyg-not">Eğlence ve kendini tanıma amaçlıdır; gaybı yalnızca Allah bilir.</p>';
    olay("ek_yorum_acildi");
  }
  var onceki=window.nmjOdulVerildi;
  window.nmjOdulVerildi=function(k){ if(k==="ek"){var x=d.querySelector(".uyg-ek"); if(x)ac(x); return;} onceki&&onceki(k); };
  var sonuc=d.getElementById("sonuc"); if(!sonuc) return;
  function kur(){
    var hs=sonuc.querySelectorAll("h2,h3"), n=null, i, r;
    for(i=0;i<hs.length;i++){ if(hs[i].closest(".uyg-ek"))continue; r=hs[i].textContent.match(/sayısı:?\s*(\d{1,2})/i); if(r&&E[+r[1]]){n=+r[1];break;} }
    if(n===null) return;
    var var_=sonuc.querySelector(".uyg-ek");
    if(var_&&n===sonSayi) return;
    if(var_) var_.remove();
    sonSayi=n;
    var k=d.createElement("div"); k.className="uyg-ek";
    k.innerHTML='<h3>Sayın '+n+' için bir adım daha</h3><p>Güçlü yanın, dikkat noktan ve bu hafta deneyebileceğin küçük bir adım.</p><button type="button">▶ Kısa reklam izle, ek yorumu aç</button><small>İstersen izlersin; yukarıdaki sonuçların tamamı ücretsiz.</small>';
    k.querySelector("button").addEventListener("click",function(){this.disabled=true;this.textContent="Açılıyor…";olay("ek_yorum_istek");gonder({t:"odul",k:"ek"})});
    var ilk=hs[i].closest("#sonuc > *")||hs[i];
    ilk.insertAdjacentElement("afterend",k);
  }
  new MutationObserver(kur).observe(sonuc,{childList:true,subtree:true}); kur();
})();
