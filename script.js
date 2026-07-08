document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('am-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.textContent;b.textContent='Oinking...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Sent!';b.style.background='#fbbf24';b.style.color='#3a1a28';setTimeout(()=>{f.reset();b.textContent=o;b.disabled=false;b.style.opacity='';b.style.background='';b.style.color=''},3000)},1500)})}
    // Zigzag coins + floating hearts
    const cv=document.getElementById('zig-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const items=[];for(let i=0;i<22;i++){const isCoin=Math.random()>.6;items.push({x:Math.random()*w,y:Math.random()*h,type:isCoin?'coin':'heart',r:isCoin?Math.random()*5+3:Math.random()*6+4,vy:-(Math.random()*.3+.1),vx:(Math.random()-.5)*.2,o:Math.random()*(isCoin?.06:.04)+(isCoin?.01:.01),rot:Math.random()*360,rotS:(Math.random()-.5)*1,phase:Math.random()*Math.PI*2})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.02;
    items.forEach(it=>{it.x+=it.vx+Math.sin(t+it.phase)*.3;it.y+=it.vy;it.rot+=it.rotS;
    if(it.y<-20){it.y=h+20;it.x=Math.random()*w}
    const flicker=.7+.3*Math.sin(t*2+it.phase);
    ctx.save();ctx.translate(it.x,it.y);ctx.rotate(it.rot*Math.PI/180);
    if(it.type==='coin'){ctx.beginPath();ctx.arc(0,0,it.r,0,Math.PI*2);ctx.fillStyle=`rgba(251,191,36,${it.o*flicker})`;ctx.fill();
    ctx.beginPath();ctx.arc(0,0,it.r*.6,0,Math.PI*2);ctx.fillStyle=`rgba(251,191,36,${it.o*flicker*.5})`;ctx.fill()}else{
    const s=it.r;ctx.beginPath();ctx.moveTo(0,s*.3);ctx.bezierCurveTo(-s,-s*.3,-s*1.5,s*.6,0,s*1.2);ctx.bezierCurveTo(s*1.5,s*.6,s,-s*.3,0,s*.3);ctx.fillStyle=`rgba(244,114,182,${it.o*flicker})`;ctx.fill()}
    ctx.restore()});
    requestAnimationFrame(dr)}dr()}
});
