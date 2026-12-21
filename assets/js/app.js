(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){nav.classList.toggle('mopen')});}
  $$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav&&nav.classList.remove('mopen')});});

  var io=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.05,rootMargin:'0px 0px -40px 0px'});
  }
  function rev(){$$('.rv').forEach(function(el){if(io){io.observe(el)}else{el.classList.add('in')}});}

  function acc(){
    $$('.faq__q').forEach(function(b){
      b.addEventListener('click',function(){
        var item=b.closest('.faq__i'),panel=$('.faq__a',item),open=item.classList.contains('on');
        $$('.faq__i').forEach(function(o){o.classList.remove('on');var pp=$('.faq__a',o);if(pp)pp.style.maxHeight='0px';});
        if(!open){item.classList.add('on');panel.style.maxHeight=(panel.scrollHeight+40)+'px';}
      });
    });
  }

  /* дневной рейл */
  function dayRail(){
    var box=$('#day'); if(!box) return;
    var tabs=$$('.day__t',box);
    var t=$('#dayTitle',box), d=$('#dayDesc',box), img=$('#dayImg',box), list=$('#dayList',box);
    function pick(i){
      tabs.forEach(function(x,k){x.classList.toggle('on',k===i)});
      var s=tabs[i];
      if(t) t.textContent=s.getAttribute('data-title')||'';
      if(d) d.textContent=s.getAttribute('data-desc')||'';
      if(img){var src=s.getAttribute('data-img'); if(src&&img.getAttribute('src')!==src) img.src=src;}
      if(list){
        var items=(s.getAttribute('data-list')||'').split('|').filter(Boolean);
        list.innerHTML=items.map(function(x){return '<li>'+x+'</li>'}).join('');
      }
    }
    tabs.forEach(function(x,i){x.addEventListener('click',function(){pick(i)});});
    pick(0);
  }

  /* сборка стены по скроллу */
  function build(){
    var box=$('#build'); if(!box) return;
    var layers=$$('.build__viz .l',box), steps=$$('.build__steps li',box);
    var total=layers.length;
    if(!total) return;
    if(window.matchMedia('(max-width:900px)').matches){
      layers.forEach(function(l){l.classList.add('in')});
      steps.forEach(function(s){s.classList.add('on')});
      return;
    }
    function upd(){
      var r=box.getBoundingClientRect();
      var vh=window.innerHeight;
      var span=r.height-vh;
      var p=span>0?(-r.top)/(span):1;
      p=Math.max(0,Math.min(1,p));
      var idx=Math.min(total-1, Math.floor(p*total));
      layers.forEach(function(l,i){l.classList.toggle('in',i<=idx)});
      steps.forEach(function(s,i){s.classList.toggle('on',i<=idx)});
    }
    window.addEventListener('scroll',upd,{passive:true});
    window.addEventListener('resize',upd);
    upd();
  }

  function init(){rev();acc();dayRail();build();}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
