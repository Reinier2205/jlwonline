(function(){
  var d=document;
  d.documentElement.classList.remove('no-js');
  var yr=d.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();

  // Fade-in on scroll
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }

  // Site address included in every WhatsApp message so customers can find their way back
  var SITE=(location.protocol.indexOf('http')===0 && !/^(localhost|127\.)/.test(location.hostname))?location.origin:'https://jlwonline.pages.dev';
  var FOOT='\n\nSent from the JLW Plumbing website: '+SITE;
  [].forEach.call(d.querySelectorAll('a[href^="https://wa.me/"]'),function(a){
    a.href='https://wa.me/27812447205?text='+encodeURIComponent('Hi Cobus, I need a plumber.'+FOOT);
  });


  // Service cards pre-select the matching option in the contact form
  [].forEach.call(d.querySelectorAll('a[data-type]'),function(a){
    a.addEventListener('click',function(){ var sel=d.querySelector('#wa-form select[name=type]'); if(sel) sel.value=a.getAttribute('data-type'); });
  });

  // Contact form -> pre-filled WhatsApp message (nothing is stored)
  var f=d.getElementById('wa-form');
  if(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      var name=f.name.value.trim(), area=f.area.value.trim();
      [f.name,f.area].forEach(function(i){ i.classList.toggle('bad',!i.value.trim()); });
      if(!name||!area){ (name?f.area:f.name).focus(); return; }
      var t='Hi Cobus, my name is '+name+'. I am in '+area+'.\nI need: '+f.type.value+'.';
      var m=f.msg.value.trim(); if(m) t+='\n'+m;
      t+=FOOT;
      window.open('https://wa.me/27812447205?text='+encodeURIComponent(t),'_blank','noopener');
    });
    f.addEventListener('input',function(e){ e.target.classList.remove('bad'); });
  }
})();
