// Shared nav + cursor + scroll logic
(function(){
  // cursor
  const c1=document.getElementById('cur'),c2=document.getElementById('cur2');
  if(!c1)return;
  let mx=0,my=0,rx=0,ry=0;
  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    c1.style.left=mx+'px';c1.style.top=my+'px';
  });
  (function lag(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;c2.style.left=rx+'px';c2.style.top=ry+'px';requestAnimationFrame(lag);})();
  document.querySelectorAll('a,button,input,textarea,.proj-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>document.body.classList.add('hov'));
    el.addEventListener('mouseleave',()=>document.body.classList.remove('hov'));
  });
  // progress
  const prog=document.getElementById('prog');
  if(prog){
    window.addEventListener('scroll',()=>{
      prog.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%';
    });
  }
  // reveal
  document.querySelectorAll('.rv,.rvl,.rvr').forEach(el=>{
    new IntersectionObserver(([e])=>{if(e.isIntersecting)e.target.classList.add('on');},{threshold:.1}).observe(el);
  });
  // active nav
  const page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{
    const href=a.getAttribute('href').split('/').pop();
    if(href===page||(page===''&&href==='index.html'))a.classList.add('active');
  });
})();
