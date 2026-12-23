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
