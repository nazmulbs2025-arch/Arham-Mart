/* ARHAM MART add-on: index.html er </body> er thik age boshan:
   <script src="arham-extra.js"></script> */
(function(){
/* ===== Apnar video/chobi: index.html er pashe ei namgulo diye rakhun ===== */
var MEDIA={
  hero:'hero.mp4',          // landscape, 10-15 sec
  heroPoster:'hero.jpg',    // video load howar age ja dekhabe
  looks:[['look1.mp4','Polo shirts','Polo Shirts'],['look2.mp4','T-Shirts','T-Shirts'],['look3.mp4','Jeans','Jeans']]
};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function q(s){return document.querySelector(s)}
function vid(src,poster){return '<video muted loop playsinline preload="metadata"'+(poster?' poster="'+poster+'"':'')+' src="'+src+'"></video>'}

var css=document.createElement('style');
css.textContent=
/* logo animation */
'.al path{stroke-dasharray:260;animation:draw 2s ease both}.al path:nth-child(3){animation-delay:.7s}'
+'.al g{transform-origin:60px 12px;animation:swing 5s 2s ease-in-out infinite}'
+'@keyframes draw{from{stroke-dashoffset:260}to{stroke-dashoffset:0}}'
+'@keyframes swing{0%,40%,100%{transform:rotate(0)}10%{transform:rotate(7deg)}20%{transform:rotate(-5deg)}30%{transform:rotate(2deg)}}'
+'.logo>span{background:linear-gradient(100deg,currentColor 40%,#d6b36a 50%,currentColor 60%) 100% 0/300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shine 5s linear infinite}.logo>span span{-webkit-text-fill-color:#b8923f}'
+'@keyframes shine{to{background-position:-50% 0}}'
+'#intro{position:fixed;inset:0;z-index:100;background:#111;display:grid;place-content:center;justify-items:center;gap:18px;color:#d6b36a;font:600 2rem "Cormorant Garamond",serif;letter-spacing:.3em;animation:gone .6s 2.2s forwards}'
+'@keyframes gone{to{opacity:0;visibility:hidden}}'
/* transparent header + full screen hero */
+'header{transition:background .3s,color .3s}header.top{background:linear-gradient(rgba(0,0,0,.55),transparent);border-color:transparent;color:#fff;backdrop-filter:none}header.top .ib,header.top .search{color:#111}'
+'.hero{position:relative;overflow:hidden;padding:0;margin-top:-73px;height:100vh;height:100svh;min-height:520px;background:#111}'
+'.hero video,.hero .kb{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
+'.kb{background:radial-gradient(circle at 30% 30%,#5a4520,transparent 55%),radial-gradient(circle at 75% 65%,#3b2f1c,transparent 50%),#111;animation:kb 14s ease-in-out infinite alternate}'
+'@keyframes kb{to{transform:scale(1.25) translate(-3%,2%)}}'
+'.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(0,0,0,.7))}'
+'.hero .ht{position:absolute;z-index:1;left:0;right:0;bottom:11vh;text-align:center;padding:0 20px}'
+'.hero h1{margin:0 0 24px}.hero .cta{justify-content:center}'
+'.hero .kb{background:url(hero.jpg) center/cover #111;animation-name:kbh}@keyframes kbh{to{transform:scale(1.06)}}'
/* slider + lookbook */
+'.rail{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 20px 14px;scrollbar-width:thin}'
+'.rail .pc{flex:0 0 min(360px,78vw);scroll-snap-align:start;border:0;background:none}.rail .ph{aspect-ratio:3/4}.rail img{transition:transform .8s}.rail .pc:hover img{transform:scale(1.07)}'
+'.nav2{display:flex;justify-content:center;gap:10px;margin-top:14px}'
+'.looks{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}'
+'.look{position:relative;aspect-ratio:9/16;overflow:hidden;background:#111;color:#fff;display:block}'
+'.look video{width:100%;height:100%;object-fit:cover}.look .kb{position:absolute;inset:0}'
+'.look b{position:absolute;left:18px;bottom:18px;font:600 2rem "Cormorant Garamond",serif;text-shadow:0 2px 12px #000}'
+'@media(max-width:700px){.looks{display:flex;overflow-x:auto;scroll-snap-type:x mandatory}.look{flex:0 0 80vw;scroll-snap-align:center}}'
+'@media(prefers-reduced-motion:reduce){#intro{display:none}*{animation:none!important}}';
/* layout fix: menu ek line e, banner e lekha logo-r upor porbe na */
css.textContent+='header .wrap{max-width:1400px;gap:14px}header .logo{font-size:1.35rem;white-space:nowrap}header nav{gap:14px;margin-left:0;font-size:.72rem;white-space:nowrap}header .search{width:170px}header .ib{flex:none}'
+'@media(max-width:1150px){header nav{display:none}}@media(max-width:520px){header .logo{font-size:1.05rem;letter-spacing:.08em}}'
+'.hero .kb{background-position:center top;transform-origin:top}'
+'.hero h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.hero .ht{bottom:8vh}';
css.textContent+='.hero video{object-position:center top}';
css.textContent+='.hero .ht{left:5vw;right:5vw;bottom:8vh;text-align:left;padding:0}.hero .cta{justify-content:flex-start}'
+'.hero h1{position:static;width:auto;height:auto;clip-path:none;overflow:visible;font-size:clamp(2.4rem,5vw,4.6rem);max-width:12ch;line-height:1;margin:10px 0 24px;text-shadow:0 2px 24px rgba(0,0,0,.5)}'
+'.hero:after{background:linear-gradient(transparent 45%,rgba(0,0,0,.78)),linear-gradient(90deg,rgba(0,0,0,.45),transparent 50%)}'
+'.hero .btn:not(.o){background:#faf6ee;border-color:#faf6ee;color:#111}'
+'.look:after{content:"";position:absolute;inset:55% 0 0;background:linear-gradient(transparent,rgba(0,0,0,.65))}.look b{z-index:1;bottom:44px}.look b:after{content:"SHOP NOW";position:absolute;left:0;top:100%;white-space:nowrap;font:700 .7rem Manrope,sans-serif;letter-spacing:.25em;border-bottom:1px solid #d6b36a;padding:6px 0 3px}';
document.head.appendChild(css);

/* logo: inline SVG jate animate kora jay */
var art=q('#lg').innerHTML;
function logo(n){return '<svg class="al" viewBox="0 0 120 120" width="'+n+'" height="'+n+'" aria-hidden="true">'+art+'</svg>'}
document.querySelectorAll('svg use[href="#lg"]').forEach(function(u){
  var s=u.parentNode;s.classList.add('al');s.setAttribute('viewBox','0 0 120 120');s.innerHTML=art});
if(!still){document.body.insertAdjacentHTML('beforeend','<div id="intro">'+logo(130)+'ARHAM MART</div>');
  setTimeout(function(){q('#intro').remove()},2900)}

/* video hero */
q('.hero').innerHTML='<div class="kb"></div>'+vid(MEDIA.hero,MEDIA.heroPoster)
 +'<div class="ht"><p class="eyebrow">THE 2027 EDIT</p><h1>Dress with quiet confidence.</h1><div class="cta"><a href="#new" class="btn">New arrivals</a><a href="#shop" class="btn o">Shop all</a></div></div>';
var hd=q('header');
function top_(){hd.classList.toggle('top',scrollY<innerHeight*.7)}
addEventListener('scroll',top_,{passive:true});top_();

/* new arrivals slider */
q('#cats').insertAdjacentHTML('beforebegin','<section id="new"><div class="hd"><h2>New arrivals</h2></div><div class="rail" id="rail"></div><div class="nav2"><button class="ib" id="pv" aria-label="Previous">‹</button><button class="ib" id="nx" aria-label="Next">›</button></div></section>');
var rail=q('#rail'),hold=false;
function renderNew(){
  q('#new').style.display=PRODUCTS.length?'':'none';
  rail.innerHTML=PRODUCTS.slice().sort(function(a,b){return b.id-a.id}).slice(0,10).map(function(p){
    return '<article class="pc" tabindex="0" data-p="'+p.id+'">'+ph(p)+'<div class="pi"><h3>'+esc(p.name)+'</h3><div class="pr"><b>'+tk(p.price)+'</b></div></div></article>'}).join('');
}
var old=renderGrid;renderGrid=function(){old();renderNew()};
if(PRODUCTS.length)renderNew();
function move(d){var c=rail.firstElementChild;if(!c)return;
  var end=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-5;
  if(d>0&&end)rail.scrollTo({left:0,behavior:'smooth'});else rail.scrollBy({left:d*(c.offsetWidth+16),behavior:'smooth'})}
q('#pv').onclick=function(){move(-1)};q('#nx').onclick=function(){move(1)};
['pointerenter','touchstart','focusin'].forEach(function(e){rail.addEventListener(e,function(){hold=true},{passive:true})});
['pointerleave','touchend','focusout'].forEach(function(e){rail.addEventListener(e,function(){hold=false})});
if(!still)setInterval(function(){var r=rail.getBoundingClientRect();if(!hold&&r.top<innerHeight&&r.bottom>0)move(1)},3500);

/* photoshoot / lookbook videos */
q('.deal').insertAdjacentHTML('beforebegin','<section id="lookbook" style="padding-bottom:0"><div class="hd"><h2>The photoshoot</h2></div><div class="looks">'
 +MEDIA.looks.map(function(l){return '<a class="look" href="#shop" data-f="'+l[2]+'"><div class="kb"></div>'+vid(l[0]).replace('<video','<video style="position:relative"')+'<b>'+l[1]+'</b></a>'}).join('')+'</div></section>');

/* video: file na thakle animated background thakbe; screen e asle play */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting&&!still)e.target.play().catch(function(){});else e.target.pause()})},{threshold:.25});
document.querySelectorAll('video').forEach(function(v){
  v.muted=true;
  /* upload kora naam jai hok (.mp4.mp4 ba look.1), ek ek kore khuje dekhbe */
  var base=v.getAttribute('src').replace('.mp4',''),dot=base.replace(/(\d)$/,'.$1');
  var list=[base+'.mp4',base+'.mp4.mp4',dot+'.mp4.mp4',dot+'.mp4'].filter(function(n,i,a){return a.indexOf(n)===i});
  v.onerror=function(){io.unobserve(v);if(list.length){v.src=list.shift();io.observe(v)}else v.remove()};
  v.src=list.shift();io.observe(v)});
})();
