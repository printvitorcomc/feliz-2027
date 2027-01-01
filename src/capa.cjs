// Composição do Open Graph genérico. Inclui o mesmo lacre usado na abertura.
const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs');
for(let [family,file] of Object.entries({Carta:'letra',Italic:'italico',Tinta:'assinatura'}))
 GlobalFonts.registerFromPath('dist/assets/'+file+'.woff2',family);
const C=createCanvas(1200,630),g=C.getContext('2d');
const {PI,cos,sin}=Math;
function fade(gradient,...stops){stops.forEach((c,i)=>gradient.addColorStop(i/(stops.length-1),c));return gradient}
const grad=(a,b,c,d,...s)=>fade(g.createLinearGradient(a,b,c,d),...s);
function line(pts,fill,color,width=1){
 g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
 if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 if(color){g.strokeStyle=color;g.lineWidth=width;g.stroke()}
}
function text(x,y,str,f,size,color){
 g.fillStyle=color;g.font=size+'px '+f;g.textAlign='center';g.fillText(str,x,y)
}
function star(x,y,r){
 g.save();g.translate(x,y);g.beginPath();g.moveTo(-r,0);
 g.quadraticCurveTo(-.11*r,-.11*r,0,-1.35*r);
 g.quadraticCurveTo(.11*r,-.11*r,r,0);
 g.quadraticCurveTo(.11*r,.11*r,0,1.35*r);
 g.quadraticCurveTo(-.11*r,.11*r,-r,0);
 g.fillStyle='#f5ce84';g.fill();g.restore()
}
async function make(){
 const img=file=>loadImage('dist/assets/'+file);
 const [seal,paper,valley]=await Promise.all([img('lacre.webp'),img('fibra.webp'),img('vale.svg')]);
 const gold='#edd29b';
 g.fillStyle=fade(g.createRadialGradient(767,233,24,650,287,741),'#314a61','#19334c','#0d2138','#051225');g.fillRect(0,0,1200,630);
 g.save();g.globalAlpha=.6;g.globalCompositeOperation='overlay';
 for(let x=0;x<1200;x+=330)for(let y=0;y<630;y+=330)g.drawImage(paper,x,y,330,330);g.restore();
 for(let r of [312,340,347,396]){
  g.beginPath();g.arc(868,325,r,0,PI*2);
  g.strokeStyle='#e6bc7355';g.lineWidth=1;
  if(r===347)g.setLineDash([1,5]);else g.setLineDash([]);g.stroke();
 }
 let seed=824;
 const rnd=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296);
 for(let i=0;i<145;i++){
  let x=1200*rnd(),y=630*rnd();if(x<560&&y>140&&y<510)continue;
  if(i%14===0)star(x,y,rnd()*6+3);
  else{g.beginPath();g.arc(x,y,rnd()*1+.28,0,PI*2);g.fillStyle='#ebcb90ad';g.fill()}
 }
 text(279,167,'2 0 2 7','Carta',34,gold);star(198,159,7);star(360,159,7);
 line([[119,159],[180,159]],null,'#d0b07dba');line([[378,159],[440,159]],null,'#d0b07dba');
 text(279,278,'O mundo','Carta',95,'#fff7e8');
 text(279,371,'que te desejo','Italic',95,gold);
 text(279,472,'Uma carta para você','Italic',37,'#f3e9d5');
 g.save();g.translate(851,315);g.rotate(-.11);g.scale(.582,.582);g.translate(-500,-310);
 g.shadowBlur=38;g.shadowColor='#000000ce';g.shadowOffsetX=14;g.shadowOffsetY=33;g.fillStyle='#cfb78c';g.fillRect(0,0,1000,629);
 g.shadowColor='transparent';
 g.fillStyle=grad(0,600,950,0,'#f3e3c3','#d3b890','#eedbb7');g.fillRect(0,0,1000,620);
 g.shadowColor='#693c1966';g.shadowBlur=6;g.shadowOffsetY=-3;g.shadowOffsetX=0;
 line([[0,620],[459,245],[542,245],[1000,620]],grad(50,350,979,570,'#fff5db','#f6e8ce','#e2cead'));
 g.shadowColor='transparent';g.globalAlpha=.83;g.drawImage(valley,0,0,1000,620);g.globalAlpha=1;
 g.shadowColor='#55300f59';g.shadowBlur=7;g.shadowOffsetY=5;
 line([[0,0],[1000,0],[1000,6],[515,320],[485,320],[0,6]],grad(0,20,780,400,'#fff9e9','#f7ecd3','#edddbe'));
 g.shadowColor='transparent';
 for(let c of [0,14])line([[10+c,0],[500,313-.76*c],[990-c,0]],null,'#bd9957',2);
 g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.095;g.drawImage(paper,0,0,1000,620);g.restore();
 text(500,132,'Para você','Italic',82,'#4c3823');
 g.shadowColor='#51321797';g.shadowBlur=8;g.shadowOffsetX=4;g.shadowOffsetY=8;g.drawImage(seal,396,197,208,208);
 g.restore();
 fs.writeFileSync('dist/assets/amanhecer.jpg',C.toBuffer('image/jpeg',92))
}
make().catch(e=>{console.error(e);process.exit(1)})
