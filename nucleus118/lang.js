(function(){
  var ok=["ja","en","es"];
  var q=new URLSearchParams(location.search).get("lang");
  var saved=null; try{saved=localStorage.getItem("n118lang")}catch(e){}
  var nav=(navigator.language||"en").slice(0,2).toLowerCase();
  var l=ok.indexOf(q)>=0?q:ok.indexOf(saved)>=0?saved:ok.indexOf(nav)>=0?nav:"en";
  function set(x){
    document.documentElement.setAttribute("data-l",x);
    document.documentElement.lang=x;
    var t=document.querySelector('meta[name="title-'+x+'"]');
    if(t)document.title=t.content;
    document.querySelectorAll(".langs button").forEach(function(b){
      b.setAttribute("aria-pressed",b.dataset.set===x?"true":"false");
    });
    try{localStorage.setItem("n118lang",x)}catch(e){}
  }
  document.addEventListener("DOMContentLoaded",function(){
    document.querySelectorAll(".langs button").forEach(function(b){
      b.addEventListener("click",function(){set(b.dataset.set)});
    });
    set(l);
  });
  document.documentElement.setAttribute("data-l",l);
})();
