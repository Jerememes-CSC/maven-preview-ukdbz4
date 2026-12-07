(function(){
  var d=document;d.documentElement.classList.add('js');
  // mobile menu
  var nav=d.querySelector('.nav'),burger=d.querySelector('.burger'),menu=d.getElementById('menu');
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}});
  // package tabs
  var tabs=d.querySelectorAll('.tab');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false');d.getElementById(x.getAttribute('aria-controls')).hidden=true;d.getElementById(x.getAttribute('aria-controls')).classList.remove('on')});
    t.classList.add('on');t.setAttribute('aria-selected','true');var p=d.getElementById(t.getAttribute('aria-controls'));p.hidden=false;p.classList.add('on');
  })});
  // gallery filter
  var chips=d.querySelectorAll('.chip'),items=[].slice.call(d.querySelectorAll('.g'));
  chips.forEach(function(c){c.addEventListener('click',function(){
    chips.forEach(function(x){x.classList.remove('on')});c.classList.add('on');
    var f=c.dataset.f;items.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.dataset.c!==f)});
  })});
  // lightbox
  var lb=d.getElementById('lb'),img=d.getElementById('lbImg'),cap=d.getElementById('lbCap'),idx=0;
  function vis(){return items.filter(function(g){return !g.classList.contains('hide')})}
  function show(i){var v=vis();idx=(i+v.length)%v.length;var g=v[idx];img.src=g.getAttribute('href');img.alt=g.querySelector('img').alt;cap.textContent=g.dataset.cap||''}
  items.forEach(function(g){g.addEventListener('click',function(e){e.preventDefault();lb.hidden=false;show(vis().indexOf(g))})});
  function close(){lb.hidden=true}
  d.querySelector('.lb-x').addEventListener('click',close);
  d.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1)});
  d.querySelector('.lb-next').addEventListener('click',function(){show(idx+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
  // video slots: swap placeholder badge out once a real file loads
  d.querySelectorAll('.vslot').forEach(function(s){
    var v=s.querySelector('video');if(!v)return;
    v.addEventListener('loadedmetadata',function(){
      s.classList.remove('is-empty');
      if(s.dataset.slot==='hero-reel'){v.play().catch(function(){})}
      else{s.addEventListener('click',function(){if(v.paused){v.controls=true;v.muted=false;v.play()}})}
    });
  });
  // reveal on scroll
  var rv=d.querySelectorAll('section .wrap > *:not(.hero-copy)');
  rv.forEach(function(el){el.classList.add('rv')});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px',threshold:.05});
    rv.forEach(function(el){io.observe(el)});
  }else{rv.forEach(function(el){el.classList.add('in')})}
  // mock form
  var f=d.getElementById('mockForm'),note=d.getElementById('formNote');
  f.addEventListener('submit',function(e){e.preventDefault();note.textContent='This is a mockup. Nothing was sent. The live form will book your free strategy session.'});
})();
