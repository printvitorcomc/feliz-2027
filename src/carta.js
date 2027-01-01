import {painter} from './luz.js';
import {mix,smooth,clamp} from './cidade.js';
import {resolveDisplay} from './privacidade.mjs';
import raster from '../dist/assets/papel.wasm';

const $=id=>document.getElementById(id), select=q=>document.querySelector(q);
const env=$('envelope'),intro=$('invitation'),header=$('heading'),openPanel=$('openPanel'),open=$('open'),
    stage=$('stage'),film=$('world'),fin=$('finale'),card=$('card'),letter=$('letter'),leaf=$('leaf'),
    sound=$('sound'),play=$('play'),score=$('score'),progress=select('#progress span'),
    flap=select('.lid'),glow=select('.glow'),insert=$('insert'),binding=$('binding'),seal=select('.seal'),
    reduce=matchMedia('(prefers-reduced-motion: reduce)');
for(const el of [insert,binding])el.firstElementChild.replaceWith($('front').content.firstElementChild.cloneNode(true));
const mode=state=>document.body.dataset.mode=state;
const original=$('wish').textContent;
const scratch=(w,h)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c};
const end=30.31,wrap=5.85;
let elapsed=0,origin=0,handle=0,running=false,paused=false,muted=false,resumeOnReturn=false;
let name='',draw=null,valid=false,ctx,fx,noise,sizzle=[],played=0,returning=false;
let dims={},budget=465000,request=0,done=false,prepared=false,lastPaint=0;
const ease=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*u*(10+u*(-15+6*u))};
function personalize(n){
 name=n;env.classList.toggle('many',name.length>27);
 $('to').textContent=name?'Para '+name:'Para você';
 env.setAttribute('aria-label',name?'Abrir a carta para '+name:'Abrir a carta');
 $('address').textContent=name?name+', ':'';
 $('address').classList.toggle('extended',name.length>64);
 $('wish').textContent=name?original[0].toLocaleLowerCase('pt-BR')+original.slice(1):original;
 fit()
}
async function address(){
 const id=++request;
 const n=await resolveDisplay(location.hash);
 if(id===request)personalize(n)
}
function fit(){
 const measure=running&&intro.hidden;
 if(measure)intro.hidden=false;
 if(env.offsetWidth){
  const tag=$('to'),rect=env.offsetWidth,len=tag.textContent.length,large=name.length>27;
  let size=rect*(len>30?.056:len>19?.068:.087);
  let width=(large?.79:len>18?.527:.615)*rect;
  tag.style.margin='0 auto';tag.style.width=width+'px';tag.style.fontSize=size+'px';
  while((tag.scrollHeight>rect*(large?.183:.128)||tag.scrollWidth>width+2)&&size>5.8){
   size-=.45;tag.style.fontSize=size+'px';
  }
  tag.parentElement.style.paddingTop=large?'0':tag.offsetHeight>rect*.103?'.24%':'2%';
 }
 const w=stage.clientWidth,h=stage.clientHeight;
 const ratio=Math.min(1.65,Math.sqrt(budget/(w*h)));
 const r=card.getBoundingClientRect(),m=select('.mini').getBoundingClientRect();
 const W=leaf.offsetWidth,H=leaf.offsetHeight,cw=env.offsetWidth||dims.cw;
 const x=r.x+leaf.offsetLeft,y=r.y+leaf.offsetTop;
 const size=Math.min(w*.872,h*.828);
 const low=m.width>0&&leaf.offsetLeft>W*.5;
 dims={w,h,a:Math.max(1,Math.round(w*ratio)),b:Math.max(1,Math.round(h*ratio)),
  left:x,up:y,W,H,low,card:m.width/w,center:(m.x+m.width*.5)/w,top:(m.bottom-m.width*.01)/h,
  cw,initial:env.offsetTop||dims.initial||.52*h,span:size/w,pos:.453,base:m.width};
 if(measure)intro.hidden=true;
 binding.style.width=size+'px';binding.style.height=size*7.82/10.5+'px';
}
function sprinkle(){
 let seed=11203;
 const random=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296);
 for(let i=0;i<114;i++){
  const dot=document.createElement('i');
  let big=i%13===1;
  let left=random()*100,upper=random()*100;
  if(left>18&&left<82&&(upper>9&&upper<35||upper>67&&upper<90))continue;
  if(big)dot.className='big';
  dot.style.cssText='left:'+left+'%;top:'+upper+'%;--s:'+(big?random()*7+6:random()*1.77+.45)+'px;--a:'+(random()*.51+.19)+';--delay:-'+random()*6+'s';
  $('stars').append(dot)
 }
}
// A trilha vem do Sound. Grãos de ruído filtrado dão som às dobras.
function prepareFX(){
 if(ctx||!(window.AudioContext||window.webkitAudioContext))return;
 try{
  ctx=new (window.AudioContext||window.webkitAudioContext)();
  fx=ctx.createGain();fx.gain.value=.58;fx.connect(ctx.destination);
  noise=ctx.createBuffer(1,ctx.sampleRate*1.35,ctx.sampleRate);
  const data=noise.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*2;
 }catch{}
}
function rustle(t,d,amplitude,freq){
 if(!ctx||!noise)return;
 const grain=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),v=ctx.createGain();
 grain.buffer=noise;filter.type='bandpass';filter.Q.value=.57;filter.frequency.setValueAtTime(freq,t);
 filter.frequency.exponentialRampToValueAtTime(freq*.48,t+d);
 grain.connect(filter);filter.connect(v);v.connect(fx);
 v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(amplitude,t+d*.31);
 v.gain.linearRampToValueAtTime(amplitude*.29,t+d*.53);v.gain.linearRampToValueAtTime(amplitude*.72,t+d*.66);
 v.gain.exponentialRampToValueAtTime(.0001,t+d);
 grain.start(t,.04,d);sizzle.push(grain)
}
const cues=[[.42,.28,.029,2400],[.78,1.17,.044,2120],[1.78,.68,.049,1800],[2.51,1.18,.044,2340],[3.11,.56,.022,3500],[4.38,1.06,.032,1740],[5.58,.9,.019,2230],[6.73,.93,.022,2040],[7.63,1.13,.017,2124],[8.71,.91,.014,3100],[18.96,1.22,.018,1710],[26.36,1.18,.029,1692]];
function stopFX(){
 sizzle.forEach(n=>{try{n.stop()}catch{}});sizzle=[]
}
function playSound(reset=false){
 if(muted||returning)return;
 prepareFX();ctx?.resume().catch(()=>{});
 if(reset||Math.abs(score.currentTime-elapsed)>.6)try{score.currentTime=elapsed}catch{}
 score.muted=false;
 score.play().catch(e=>{if(e.name!=='AbortError'&&!muted){muted=true;stopFX();updateSound()}});
}
function updateSound(){
 sound.querySelector('use').setAttribute('href',muted?'#silent':'#volume');
 sound.querySelector('span').hidden=!muted;
 sound.setAttribute('aria-label',muted?'Clique aqui para ativar o som':'Silenciar som');
}
sound.addEventListener('click',()=>{
 muted=!muted;updateSound();score.muted=muted;
 if(muted){score.pause();stopFX()}
 else if(running&&!paused)playSound();
 else if(done){if(score.ended||score.currentTime>=30)score.currentTime=0;score.play().catch(()=>{muted=true;updateSound()})}
});
function playback(label,icon){
 play.setAttribute('aria-label',label);
 play.querySelector('use').setAttribute('href','#'+icon)
}
function fold(t){
 const {w,h,cw,span,pos,initial}=dims;
 const zoom=smooth(0,1.62,t),flatten=ease(.15,1.99,t);
 const shift=ease(1.85,4.14,t),take=smooth(1.91,3.86,t);
 const off=ease(2.76,4.21,t);
 const scale=mix(mix(1,Math.min(w*.988,h*.94)/cw,zoom),span*w/(cw*.77),off);
 const height=.62*cw*scale,cy=mix(initial,h*.541,zoom);
 // O livro fica dentro do bolso até que a aba esteja atrás do vinco.
 const center=cy+(h+height*1.139-cy)*shift;
 const bookY=mix(cy,h*pos,take)-Math.sin(Math.PI*take)*Math.min(30,h*.043);
 const dz=-5*(1-flatten),ux=10*(1-flatten);
 const angle=179.75*ease(.39,2.22,t);
 env.style.transform='translate(-50%,-50%) translateY('+(center-initial)+'px) perspective(1400px) rotateZ('+dz+'deg) rotateX('+ux+'deg) scale('+scale+')';
 // A projeção é contínua nos 90°. O dorso gira pela mesma linha da frente.
 flap.style.transform='perspective('+Math.max(720,3.1*cw)+'px) rotateX('+angle+'deg)';
 flap.classList.toggle('turned',angle>90);
 flap.classList.toggle('lowered',angle>90);
 flap.style.filter='brightness('+(1-.27*Math.sin(angle*Math.PI/180))+')';
 seal.style.filter='drop-shadow(1px 2px 1px #612d10ad) drop-shadow(2px '+(3+7*smooth(.34,.77,t))+'px 4px #60361575) contrast(1.13)';
 glow.style.opacity=String(.83*smooth(.46,1.91,t)*(1-smooth(2.36,3.37,t)));
 insert.style.transform='translate(-50%,-50%) translateY('+((bookY-center)/scale)+'px)';
 const fade=returning||document.body.hasAttribute('data-replay')?1:smooth(.04,.82,t);
 header.style.opacity=openPanel.style.opacity=String(1-fade);
 header.hidden=openPanel.hidden=fade===1;
 intro.hidden=t>=4.24;
}
// Três pontos homogêneos projetados pela câmera determinam a folha toda.
// A última linha da matriz CSS preserva a divisão pela profundidade.
function project([a,b,c],width,height,offsetX=0,offsetY=0){
 const {w,h}=dims;
 const d=a[2],px=v=>(v[0]*w-offsetX*v[2])/d,py=v=>(v[1]*h-offsetY*v[2])/d;
 const x=px(a),y=py(a),dx=(b[2]/d-1)/width,dy=(c[2]/d-1)/height;
 const xx=(px(b)-x)/width,xy=(py(b)-y)/width,yx=(px(c)-x)/height,yy=(py(c)-y)/height;
 return {matrix:'matrix3d('+[xx,xy,0,dx,yx,yy,0,dy,0,0,1,0,x,y,0,1].join(',')+')',
 front:(xx-x*dx)*(yy-y*dy)-(xy-y*dx)*(yx-x*dy)>0}
}
function cover(geom,amount){
 const path=geom.sheet(amount);
 const span=dims.span*dims.w;
 const mapped=project(path,span,span*7.82/10.5);
 binding.hidden=false;binding.style.transform=mapped.matrix;
 binding.toggleAttribute('data-flipped',!mapped.front);
 binding.style.setProperty('--shade',String(.57*Math.sin(Math.PI*amount)))
}
function leafMotion(geom,amount){
 const {W,H,left,up,low}=dims;
 if(amount<=.00001){fin.style.visibility='hidden';return}
 fin.style.visibility='visible';
 if(low){
  const turn=ease(0,1,amount);
  leaf.style.transform='perspective(1100px) rotateY('+(-89.97*(1-turn))+'deg)';
  leaf.style.transformOrigin='0 50%'
 }else{
  const p=geom.paper(amount,H/W);
  leaf.style.transformOrigin='0 0';
  leaf.style.transform=project(p,W,H,left,up).matrix;
 }
 leaf.style.setProperty('--shade',String((1-amount)*.97));
 $('words').style.opacity=String(smooth(.42,.98,amount));
}
function render(t,close=0){
 const {a,b,top,card}=dims;
 return draw(t,a,b,top,card,false,{...dims,close})
}
function frame(t){
 if(t<4.24){
  fold(t);film.hidden=binding.hidden=true;
 }else{
  intro.hidden=header.hidden=openPanel.hidden=true;
  const geom=render(t);film.hidden=false;
  if(t<6.22)cover(geom,ease(4.24,6.22,t));else binding.hidden=true;
  leafMotion(geom,ease(dims.low?27.36:26.14,29.91,t))
 }
 progress.style.transform='scaleX('+clamp(t/end)+')';
 while(played<cues.length&&t>=cues[played][0]){
  const [time,d,volume,hz]=cues[played++];
  if(ctx&&!muted&&t-time<.34)try{rustle(ctx.currentTime+.021,d,volume,hz)}catch{}
 }
}
// Rebobinar a viagem inteira quebraria o sentido da luz. No replay, dobra-se
// a folha para baixo, recolhem-se os relevos e fecha-se a capa pelo mesmo eixo.
function rewind(t){
 const contraction=ease(.73,2.44,t),amount=1-ease(2.26,3.47,t);
 progress.style.transform='scaleX(0)';
 if(t<=3.47){
  film.hidden=false;
  const geom=render(end,contraction);
  leafMotion(geom,1-ease(0,1.01,t));
  if(t>2.26)cover(geom,amount);else binding.hidden=true;
 }else{
  binding.hidden=film.hidden=true;
  fold(4.24*(1-smooth(3.47,wrap,t)))
 }
}
function step(now){
 if(!running||paused)return;
 const delta=clamp((now-lastPaint)/1000);
 lastPaint=now;
 // Evita um salto de vários segundos ao voltar de uma aba em segundo plano.
 elapsed=Math.min(elapsed+Math.min(delta,.18),Math.max(0,(now-origin)/1000));
 if((now-origin)/1000-elapsed>.22){origin=now-elapsed*1000;if(!returning&&!muted)playSound()}
 if(returning&&elapsed>=wrap){returning=false;elapsed=played=0;origin=now;playSound(true)}
 if(!returning&&elapsed>=end){showEnd();return}
 try{if(returning)rewind(elapsed);else frame(elapsed)}
 catch{valid=false;showEnd();return}
 if(running)handle=requestAnimationFrame(step)
}
function showEnd(){
 cancelAnimationFrame(handle);running=paused=returning=false;done=true;
 const live=valid&&!reduce.matches;
 fit();
 intro.hidden=header.hidden=openPanel.hidden=binding.hidden=true;
 fin.inert=false;fin.removeAttribute('aria-hidden');
 fin.style.visibility='';leaf.style.transform='none';leaf.style.removeProperty('--shade');$('words').style.opacity='1';
 mode('final');fin.scrollTop=0;
 film.style.transform='';film.hidden=!live;document.body.toggleAttribute('data-live',live);
 if(live)try{render(end)}catch{fallback()}
 playback('Rever a carta','repeat');
 $('status').textContent='';letter.focus({preventScroll:true})
}
function fallback(){
 valid=false;film.hidden=true;document.body.removeAttribute('data-live')
}
function start(){
 if(!prepared||running)return;
 const again=done;
 document.body.toggleAttribute('data-replay',again&&valid&&!reduce.matches);
 if(again){
  score.pause();stopFX();fin.scrollTop=0;film.style.transform='';
  if(reduce.matches||!valid){
   done=false;mode('waiting');open.disabled=env.disabled=false;
   fin.inert=true;fin.setAttribute('aria-hidden','true');film.hidden=true;
   intro.inert=openPanel.inert=intro.hidden=openPanel.hidden=header.hidden=false;
   fit();fold(0);playback('Reproduzir carta','continue');open.focus({preventScroll:true});return
  }
 }
 running=true;paused=false;elapsed=played=0;done=false;
 returning=again&&valid&&!reduce.matches;
 if(!returning)playSound(true);
 if(reduce.matches||!valid){showEnd();return}
 mode('film');
 // O envelope é medido de novo para o retorno após uma rotação de tela.
 if(returning)intro.hidden=false;
 fin.inert=true;fin.setAttribute('aria-hidden','true');
 openPanel.inert=true;intro.inert=true;open.disabled=env.disabled=true;
 document.body.setAttribute('data-live','');
 fit();if(returning){intro.hidden=true;fin.style.visibility='visible'}
 $('status').textContent='A carta se abre. Uma cidade de papel desperta e o primeiro sol de 2027 nasce sobre a ponte.';
 playback('Pausar animação','hold');play.focus({preventScroll:true});
 origin=lastPaint=performance.now();handle=requestAnimationFrame(step)
}
function toggle(){
 if(!running){start();return}
 if(paused){
  paused=false;lastPaint=performance.now();origin=lastPaint-elapsed*1000;
  playback('Pausar animação','hold');playSound();handle=requestAnimationFrame(step)
 }else{
  paused=true;cancelAnimationFrame(handle);score.pause();stopFX();
  playback('Continuar animação','continue')
 }
}
play.addEventListener('click',toggle);
open.addEventListener('click',start);
env.addEventListener('click',start);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){resumeOnReturn=running&&!paused;if(resumeOnReturn)toggle();else if(!running)score.pause()}
 else if(resumeOnReturn&&paused){resumeOnReturn=false;toggle()}
});
fin.addEventListener('scroll',()=>{
 if(done&&!film.hidden)film.style.transform='translateY('+(-fin.scrollTop)+'px)'
},{passive:true});
function view(){
 const v=window.visualViewport,h=(v&&Math.abs(v.scale-1)<.01?v.height:innerHeight);
 if(h>0)document.documentElement.style.setProperty('--vh',Math.ceil(h)+'px');
 fit();
 if(!prepared||!valid)return;
 if(done&&!film.hidden){
  const scroll=fin.scrollTop;dims.top+=scroll/dims.h;
  try{render(end)}catch{fallback()}
 }else if(running&&paused)try{returning?rewind(elapsed):frame(elapsed)}catch{fallback();showEnd()}
}
let resizing=0;
function refresh(){
 cancelAnimationFrame(resizing);resizing=requestAnimationFrame(view)
}
for(const type of ['resize','orientationchange','pageshow'])addEventListener(type,refresh);
window.visualViewport?.addEventListener('resize',refresh,{passive:true});
window.visualViewport?.addEventListener('scroll',refresh,{passive:true});
reduce.addEventListener?.('change',()=>{
 if(reduce.matches&&running)showEnd();
 else if(!reduce.matches&&!valid)warm().catch(fallback);
});
window.addEventListener('hashchange',()=>{personalize('');address().then(view)});
function waitFrame(){return new Promise(resolve=>requestAnimationFrame(resolve))}
async function warm(){
 if(reduce.matches||!window.WebAssembly?.instantiate||!film.getContext('2d'))return;
 const {instance}=await WebAssembly.instantiate(raster);
 draw=painter(instance.exports,film,scratch,(p,w,h)=>new ImageData(p,w,h));
 // A carga fria exercita o disco, a sombra e a passagem pela rua antes do gesto.
 // Resolvem-se as dimensões uma vez. O céu não é realocado durante a viagem.
 await waitFrame();
 render(23.12);
 await waitFrame();
 let t0=performance.now();render(12.9);let t1=performance.now()-t0;
 await waitFrame();
 t0=performance.now();render(15.45);let cost=Math.min(t1,performance.now()-t0);
 budget=cost>68?216000:cost>44?299000:cost>27?415000:cost>16?532000:683000;
 if(dims.w>dims.h)budget=Math.min(940000,budget*1.36);
 fit();render(4.24);valid=true
}
async function boot(){
 fin.inert=true;fin.setAttribute('aria-hidden','true');sprinkle();view();

 const ready=Promise.allSettled([...Array.from(document.images).map(i=>i.decode?.()),document.fonts?.ready]);
 await Promise.all([address(),warm().catch(fallback),Promise.race([ready,new Promise(ok=>setTimeout(ok,3900))])]);
 view();
 document.fonts?.ready.then(view);
 prepared=true;document.body.removeAttribute('data-preparing');play.disabled=open.disabled=env.disabled=false;
}
boot();
