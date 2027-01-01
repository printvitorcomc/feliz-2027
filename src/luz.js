import {studio,mix,clamp,smooth} from './cidade.js';
const tau=Math.PI*2, {min,max,sin,cos}=Math;
function gradient(g,stops){
 for(const [k,v] of stops)g.addColorStop(k,v);
 return g
}
function mist(ctx,x,y,r,colors){
 ctx.fillStyle=gradient(ctx.createRadialGradient(x,y,0,x,y,r),colors);
 ctx.fillRect(x-r,y-r,r*2,r*2)
}
const tint=(a,b,t)=>'rgb('+a.map((v,i)=>mix(v,b[i],t)|0)+')';
const dot=(ctx,x,y,r,c)=>{
 ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
}
function star(ctx,x,y,r,ink){
 ctx.beginPath();ctx.moveTo(x,y-r*1.41);
 for(let i=0;i<4;i++){
  let a=(i-1)*tau/4,b=a+tau/4;
  ctx.quadraticCurveTo(x+r*.128*(cos(a)+cos(b)),y+r*.128*(sin(a)+sin(b)),x+r*cos(b),y+1.41*r*sin(b))
 }
 ctx.fillStyle=ink;ctx.fill()
}
function sky(ctx,d,w,h,t){
 const {dawn,horizon,sunX:x,sunY:y,sunR:r,arrive,glow}=d;
 let warmth=smooth(11.8,21.81,t);
 const ground=max(horizon,h*.51),m=min(w,h);
 let g=gradient(ctx.createLinearGradient(0,0,0,ground),[
  [0,tint([5,16,31],[22,42,64],warmth)],
  [.28,tint([12,28,53],[121,84,84],warmth)],
  [.61,tint([24,48,75],[230,133,77],warmth)],
  [.877,tint([47,69,96],[255,194,110],warmth)],
  [1,tint([89,91,113],[255,229,171],warmth)]
 ]);
 ctx.save();ctx.globalAlpha*=smooth(4.1,8.35,t)*(1-smooth(24.93,29.46,t));
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
 ctx.save();ctx.globalAlpha*=1-smooth(10.5,14.5,t);
 g=gradient(ctx.createLinearGradient(0,0,0,h),[[0,'#08172a'],[.19,'#112847'],[.54,'#304763'],[.81,'#112440'],[1,'#051324']]);
 ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.restore();
 let seed=791;
 const random=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296);
 // Pontos de luz esparsos, como perfurações em papel escuro.
 ctx.save();ctx.globalAlpha*=.92*(1-.77*warmth);
 for(let i=0;i<min(280,96*w/h+53);i++){
  let px=(w*(1+random())-m*.0022*t)%w,py=(h*random()+t*m*.0011)%h;
  let a=random()*.45+.18+.099*sin(i*133+t*1.5);
  const sz=m*(.0005+random()*.0016);
  if(i%14===0)star(ctx,px,py,m*.0064,'rgba(255,215,145,'+a+')');
  else dot(ctx,px,py,max(.57,sz),'rgba(255,233,188,'+a+')')
 }
 ctx.restore();
 ctx.restore();
 if(t>11.3){
  ctx.save();ctx.globalAlpha*=smooth(11.3,16.7,t);
  ctx.save();ctx.globalAlpha*=1-arrive;
  mist(ctx,x,y,r*4.5,[[0,'#fff8c6'],[.227,'#ffdf9499'],[.48,'#ffab5c43'],[1,'#ffa35700']]);
  ctx.restore();
  // Fluxo aleatório independente. A contagem de estrelas varia com a tela.
  seed=72131;
  // O disco visto na ponte é o mesmo que se assenta no alto da folha.
  ctx.save();ctx.globalAlpha*=smooth(16.5,21.23,t);
  ctx.save();ctx.globalAlpha*=1-arrive;
  mist(ctx,x,y,r*2.2,[[0,'#ffefd2'],[.43,'#ffe499c2'],[1,'#f8ac4500']]);
  ctx.beginPath();
  for(let i=0;i<91;i++){
   let a=i*tau/91,l=1.29+.12*random()+(i%4===0?.21:0);
   ctx.moveTo(x+1.078*r*cos(a),y+1.078*r*sin(a));ctx.lineTo(x+l*r*cos(a),y+l*r*sin(a))
  }
  ctx.lineWidth=m*.00125;ctx.strokeStyle='#ffedba9e';ctx.stroke();
  for(let s of [1.031,1.652,1.69,2.089]){
   ctx.beginPath();ctx.arc(x,y,r*s,0,tau);ctx.strokeStyle=s>1.2?'#ffeac45c':'#fff0ccbf';ctx.stroke()
  }
  ctx.restore();
  ctx.globalAlpha*=1-smooth(.04,.66,d.collapse??0);disk(ctx,x,y,r,arrive);
  ctx.restore();
  seed=33678;ctx.globalAlpha*=1-smooth(24.71,28.58,t);
  // Silhuetas de montanhas de papel em três planos.
  for(let j=0;j<3;j++){
   let Y=max(horizon+h*.026,y+r*.67);
   ctx.beginPath();ctx.moveTo(-10,h);
   for(let i=-1;i<39;i++){
    let X=i*w/35+sin(.34*t+j)*w*.024;
    ctx.lineTo(X,Y-m*(.075+.039*random()+.014*cos(i*1.8+j)+.067*Math.abs((i-17)/17))*(1-j*.26))
   }
   ctx.lineTo(w+10,h);ctx.closePath();ctx.fillStyle='rgba('+(88+j*24)+','+(72+j*13)+','+(76+j*9)+','+(.18+j*.038)+')';ctx.fill()
  }
  ctx.restore();
 }
 if(t>15.15&&t<25.89){
  ctx.save();ctx.globalAlpha*=smooth(15.15,17.21,t)*(1-smooth(23.68,25.89,t));
  for(let i=0;i<3;i++){
   let u=(t-15.18)/10.76;
   let X=w*(.106+.767*u)-i*m*.071,Y=h*.296-m*(.089*u+.033*sin(u*6+i))+(i===0?0:i*.024*m);
   let l=m*(i===0?.029:.021),s=sin(t*2.7+i*2);
   for(let a of [1,-1]){
    ctx.beginPath();ctx.moveTo(X,Y);
    ctx.lineTo(X+l*a,Y-l*(.45+.48*s));ctx.lineTo(X+.34*l*a,Y-.32*l);ctx.closePath();
    ctx.fillStyle=a<0?'#f7d79d':'#ffefc2';ctx.fill();
   }
  }
  ctx.restore();
 }
}
function disk(ctx,cx,cy,R,arrive){
 ctx.save();ctx.globalAlpha*=arrive;
 if(arrive>0){
  mist(ctx,cx,cy,R*1.32,[[0,'#fbb75ec9'],[.63,'#d38f4e43'],[1,'#f9a73900']]);
  ctx.lineWidth=max(.76,R*.004);
  for(let k of [1.022,1.242,1.279]){
   ctx.beginPath();ctx.arc(cx,cy,R*k,Math.PI*.936,Math.PI*2.064);ctx.strokeStyle='#f8d599b8';ctx.stroke()
  }
  ctx.beginPath();
  for(let i=0;i<64;i++){
   let a=(i/63+1)*Math.PI,v=i%3?1.136:1.205;
   ctx.moveTo(cx+cos(a)*R*1.061,cy+sin(a)*R*1.061);ctx.lineTo(cx+cos(a)*R*v,cy+sin(a)*R*v)
  }
  ctx.stroke()
 }
 ctx.restore();
 dot(ctx,cx,cy,R,gradient(ctx.createLinearGradient(cx,cy-R,cx,cy+R),[
  [0,tint([255,249,223],[255,243,199],arrive)],[.57,tint([255,228,164],[255,203,115],arrive)],[1,tint([255,187,99],[214,136,54],arrive)]
 ]));
}
// A tela visível permanece intacta enquanto o próximo quadro é preparado.
// Cada passe tem dimensões estáveis. Só uma mudança de janela altera o destino.
export function painter(wasm,surface,makeCanvas,image){
 const world=studio(wasm),dest=surface.getContext('2d');
 const layer=makeCanvas(2,2),g=layer.getContext('2d'),frame=makeCanvas(2,2),ctx=frame.getContext('2d');
 function paint(t,w,h,top,card,cut=false,layout={}){
  if(frame.width!==w||frame.height!==h){frame.width=layer.width=w;frame.height=layer.height=h}
  const d=world.draw(t,w,h,top,card,layout);
  const {sunX:x,sunY:y,sunR:r,arrive,glow}=d;
  ctx.clearRect(0,0,w,h);
  if(cut)disk(ctx,x,y,r,1);
  else if(t>4.1)sky(ctx,d,w,h,t);
  g.putImageData(image(d.pixels,w,h),0,0);
  if(t<10||arrive>.32){
   ctx.save();
   ctx.shadowOffsetY=w*.016;
   ctx.shadowBlur=min(w,h)*.045;
   ctx.shadowColor='rgba(0,6,16,'+max(.45*(1-smooth(6.45,9.95,t)),.37*smooth(.32,1,arrive))+')';
   ctx.drawImage(layer,0,0);ctx.restore()
  }else ctx.drawImage(layer,0,0);
  if(!cut){
   if(glow>0){
    ctx.save();ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=.48*glow;
    mist(ctx,x,y,r*2.32,[[0,'#ffbd51bd'],[.48,'#fa904424'],[1,'#e87a3200']]);ctx.restore()
   }
   ctx.save();ctx.globalAlpha=(1-arrive)*smooth(4.1,8.35,t);
   let radius=Math.hypot(w,h)*.54;
   mist(ctx,w*.5,h*.45,radius,[[0,'#04102300'],[.389,'#04102300'],[.76,'#07162b2f'],[1,'#020918b8']]);
   ctx.restore()
  }
  if(surface.width!==w)surface.width=w;
  if(surface.height!==h)surface.height=h;
  dest.globalCompositeOperation='copy';
  dest.drawImage(frame,0,0);
  return {spine:d.spine,back:d.back,focal:d.focal,sheet:d.sheet,paper:d.paper}
 }
 return paint
}
