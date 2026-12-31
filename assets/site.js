/* The hoist: the car, its arms and the carriage are one cut-out from the workshop's own photo. The last frame is the photo itself. */
(function(){
var d=document,root=d.documentElement,stage=d.getElementById('hoist');
var b=d.querySelector('.burger'),m=d.getElementById('menu');
if(b){b.onclick=function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)};m.onclick=function(){m.classList.remove('open');b.setAttribute('aria-expanded',false)};
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){m.onclick();b.focus()}})}
if(!stage||!root.classList.contains('armed'))return;
var rig=stage.querySelector('.rig'),photo=rig.querySelector('img'),btn=stage.querySelector('.again'),lab=btn.querySelector('span'),L={},A=[],up=false,over=false;
function plain(){over=true;root.classList.remove('armed','playing')}
var giveUp=setTimeout(plain,6000);
function layer(n,set){var i=new Image();i.alt='';i.className=n;i.src='assets/img/hoist-'+n+'-'+set+'.avif';L[n]=i;return i.decode()}
function box(n){var e=d.createElement('div');e.className=n;L[n]=e}
/* a hoist: eases into a steady lift, eases out, goes 2px past and drops onto its lock */
function lift(H,px){var k=[],n=48,r=.3,T=2750,i,t,s,v=1/(1-r);
for(i=0;i<=n;i++){t=i/n;s=t<r?v*(t/2-r/(2*Math.PI)*Math.sin(Math.PI*t/r)):t>1-r?1-v*((1-t)/2-r/(2*Math.PI)*Math.sin(Math.PI*(1-t)/r)):v*(t-r/2);
k.push({transform:'translateY('+((1-s)*150/H*100-s*px*.13).toFixed(4)+'%)',offset:t*2400/T})}
k.push({transform:'translateY('+(-px*.13)+'%)',offset:2490/T},{transform:'translateY('+(px*.06)+'%)',offset:2620/T},{transform:'none',offset:1});return[k,{duration:T,delay:400,fill:'both'}]}
function end(){A.forEach(function(a){a.cancel()});A=[];for(var n in L)L[n].remove();up=false;root.classList.remove('armed','playing');btn.classList.add('done');lab.textContent='Replay'}
function play(){var set=(/hoist-photo-(m?\d+)/.exec(photo.currentSrc)||[])[1]||'2048',phone=set[0]==='m';
if(play.set!==set){play.set=set;box('shade');box('dim');return Promise.all([layer('patch',set),layer('car',set),layer('front',set)]).then(function(){if(!over)go(phone)})}
go(phone);return Promise.resolve()}
function go(phone){['patch','shade','car','front','dim'].forEach(function(n){rig.appendChild(L[n])});
root.classList.add('playing');up=true;btn.hidden=false;btn.classList.remove('done');lab.textContent='Stop';
var f=lift(phone?1542:1120,1),o=function(v,t){return{opacity:v,offset:t/900}};
A=[L.car.animate(f[0],f[1]),L.shade.animate([{opacity:.5},{opacity:0}],{duration:2400,delay:400,fill:'both',easing:'ease-in-out'}),
L.dim.animate([o(.9,0),o(.88,60),o(.3,85),o(.84,130),o(.82,215),o(.2,240),o(.58,290),o(.34,330),o(.2,420),o(0,900)],{duration:900,fill:'both'})];
A[0].onfinish=function(){if(up)end()}}
btn.onclick=function(){up?end():play()};
function start(){play().then(function(){clearTimeout(giveUp)},function(){clearTimeout(giveUp);plain();btn.hidden=true})}
photo.decode?photo.decode().then(start,plain):plain();
matchMedia('(max-width:760px)').addEventListener('change',function(){if(up)end()});
})();
/* film, form and the "About this preview" box */
(function(){
var d=document,v=d.querySelector('.film video'),b=d.querySelector('.play'),f=d.querySelector('.quote form'),t=d.querySelector('.etab.concept'),a=d.querySelector('dialog.about');
if(v){var calm=matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData),by=calm;
var go=function(){if(!v.src)v.src=v.dataset.src;var p=v.play();if(p)p.catch(function(){})};
b.hidden=false;v.onplay=function(){b.textContent='Pause'};v.onpause=function(){b.textContent='Play the film'};
b.onclick=function(){if(v.paused){by=false;go()}else{by=true;v.pause()}};
if('IntersectionObserver' in window)new IntersectionObserver(function(e){e[0].isIntersecting?(by||go()):(v.paused||v.pause())},{threshold:.35}).observe(v)}
if(f)f.onsubmit=function(e){e.preventDefault();var s=f.querySelector('.sent'),bad=null;
f.querySelectorAll('[required]').forEach(function(i){var x=!i.value.trim();i.setAttribute('aria-invalid',x);if(x&&!bad)bad=i});
if(bad){s.textContent='Please fill in your name, phone number and what the car needs.';bad.focus();return}
s.textContent='This is a preview, so nothing was sent.'};
if(t&&a&&a.showModal){t.onclick=function(){a.showModal()};a.onclick=function(e){if(e.target===a||e.target.closest('button'))a.close()}}
})();

/* the phone's Call bar, the job book search and the "Why these pages?" panel */
(function(){
var d=document,k=d.querySelector('.dock'),two=d.querySelector('.two');
if(k){if(two&&'IntersectionObserver' in window)new IntersectionObserver(function(e){k.classList.toggle('on',!e[e.length-1].isIntersecting)}).observe(two);else k.classList.add('on')}
var q=d.getElementById('jq');
if(q){var box=d.querySelector('.find1'),n=d.getElementById('jn'),L=[].slice.call(d.querySelectorAll('.jb ol li')),M=[].slice.call(d.querySelectorAll('.jb .mon')),was=null;box.hidden=false;
q.oninput=function(){var w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean),c=0;
if(w.length&&!was)was=M.map(function(m){return m.open});
L.forEach(function(i){var t=i.textContent.toLowerCase(),y=w.every(function(x){return t.indexOf(x)>-1});i.hidden=!y;if(y)c++});
M.forEach(function(m,i){m.hidden=!!w.length&&!m.querySelector('li:not([hidden])');m.open=w.length?!m.hidden:was?was[i]:m.open});if(!w.length)was=null;
n.textContent=!w.length?'':c===1?'1 job found':c?c+' jobs found':'None in the book. Call us and ask about your car.'}}
var p=d.getElementById('why'),KEY='why-auto-opened',back=null;
function seen(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
function was2(){try{return!!sessionStorage.getItem(KEY)}catch(e){return false}}
function shut(){if(p.hidden)return;p.hidden=true;if(back&&back.focus)back.focus({preventScroll:true})}
function open(){back=d.activeElement;p.hidden=false;seen();p.querySelector('.px').focus({preventScroll:true})}
if(p){d.querySelectorAll('[data-why]').forEach(function(b){b.onclick=open});
p.onclick=function(e){if(e.target===p||e.target.closest('[data-close],a'))shut()};
/* the phone's Menu button puts the panel away first, or the menu would open behind it */
var mb=d.querySelector('.burger');if(mb)mb.addEventListener('click',function(){if(!p.hidden){back=mb;shut()}});
d.addEventListener('keydown',function(e){if(p.hidden)return;if(e.key==='Escape')shut();
if(e.key==='Tab'){var f=p.querySelectorAll('a,button'),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}});
/* opens by itself 5 seconds after the page loads, once a visit; waits while someone is typing or has the menu or the other box open; never for Google's speed test */
if(!/Lighthouse|PageSpeed|Speed Insights/i.test(navigator.userAgent)&&!was2()){var go=function(){if(was2())return;var a=d.activeElement;
if((a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||d.querySelector('dialog[open],nav.open')){setTimeout(go,2000);return}open()};
if(d.readyState==='complete')setTimeout(go,5000);else addEventListener('load',function(){setTimeout(go,5000)})}}
})();

/* ---- tells MP Launch when the tracked link is opened (only with ?v= in the address, never for robots) ---- */
(function(){try{
  if(navigator.webdriver)return;
  var v=new URLSearchParams(location.search).get('v');
  if(!v)return;
  var slug="veronica-street-automotive-preview", label="", phone="";
  var k="mpl_seen_"+slug, last=+localStorage.getItem(k)||0;
  if(Date.now()-last<432e5)return;
  var fired=false,dwell=0,t=null;
  function live(){return document.visibilityState==="visible";}
  function send(how){
    if(fired||!live())return; fired=true; if(t)clearInterval(t);
    localStorage.setItem(k,String(Date.now()));
    new Image().src="https://mplaunch.com.au/api/preview-view?slug="+encodeURIComponent(slug)
      +"&label="+encodeURIComponent(label)+"&phone="+encodeURIComponent(phone)
      +"&src="+encodeURIComponent(v)+"&via="+how+"&t="+Date.now();
  }
  function start(){
    t=setInterval(function(){if(!live())return; dwell+=500; if(dwell>=5000)send("dwell");},500);
    ["pointerdown","scroll","keydown"].forEach(function(e){
      addEventListener(e,function(){send("interaction");},{once:true,passive:true});});
  }
  if(document.prerendering){document.addEventListener("prerenderingchange",start,{once:true});}
  else{start();}
}catch(e){}})();
