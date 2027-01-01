import { Group, PerspectiveCamera, Vector3, Shape, Path, ExtrudeGeometry } from 'three';

export const clamp=x=>Math.max(0,Math.min(1,x));
export const mix=(a,b,x)=>a+(b-a)*x;
export function smooth(a,b,t){const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
const {sin,cos,PI}=Math;
const tau=2*PI;
const stock=[0xfff4db,0xf6e6c4,0xfdedd3,0xfff9ec,0xf9dbac,0xece0cb];
const cream=0xfff4dd, edge=0xe8be84, brass=0xd19441, ink=0x394960;
const foil=1,windowLight=2,lantern=3,flat=4,year=5;

function model(wasm){
 const scene=new Group(),groups=[],data=new Float32Array(wasm.memory.buffer,wasm.mesh(),68000*12);
 const matrices=new Float32Array(wasm.memory.buffer,wasm.mats(),768*16);
 let last=9816,faces=0,id=0;
 const rnd=()=>((last=Math.imul(48271,last)>>>0)/4294967296);
 const pick=a=>a[Math.floor(rnd()*a.length)];
 function group(x,y,z,at=0,duration=0,mode='stand',rot=0){
  const node=new Group();node.position.set(x,y,z);scene.add(node);
  id=groups.push({node,at,duration,mode,rot,x,y,z})-1;return id;
 }
 function tri(a,b,c,color,mat=0){
  if(faces>=68000)throw Error('Limite da maquete');
  data.set([...a,...b,...c,color,mat,id],faces++*12);
 }
 function quad(a,b,c,d,color,mat=0){tri(a,b,c,color,mat);tri(a,c,d,color,mat)}
 function wall(x,y,z,w,h,color,mat=0){quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],color,mat)}
 function side(x,y,z,w,h,color,mat=0){quad([x,y,z-w/2],[x,y,z+w/2],[x,y+h,z+w/2],[x,y+h,z-w/2],color,mat)}
 function floor(x,y,z,w,d,color,mat=0){quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],color,mat)}
 function box(x,y,z,w,h,d,col,m=0){
  wall(x,y,z+d/2,w,h,col,m);wall(x,y,z-d/2,w,h,col,m);
  side(x+w/2,y,z,d,h,col,m);side(x-w/2,y,z,d,h,col,m);
  floor(x,y+h,z,w,d,col,m);floor(x,y,z,w,d,col,m);
 }
 function polygon(points,col,mat=0){
  for(let i=1;i<points.length-1;i++)tri(points[0],points[i],points[i+1],col,mat);
 }
 function disc(x,y,z,r,col,mat=0,n=24){
  const pt=a=>[x+cos(a)*r,y+sin(a)*r,z];
  for(let i=0;i<n;i++)tri([x,y,z],pt(i*tau/n),pt((i+1)*tau/n),col,mat);
 }
 function ring(x,y,z,r,width,col,mat=0,n=40,a0=0,a1=tau){
  const pt=(a,k)=>[x+cos(a)*k,y+sin(a)*k,z];
  for(let i=0;i<n;i++){
   let a=mix(a0,a1,i/n),b=mix(a0,a1,(i+1)/n);
   quad(pt(a,r),pt(b,r),pt(b,r-width),pt(a,r-width),col,mat);
  }
 }
 function rod(a,b,w,c,m=0){
  const v=new Vector3(...b).sub(new Vector3(...a));
  const u=new Vector3(-v.y,v.x,0);if(u.lengthSq()<.000001)u.set(1,0,0);
  u.setLength(w/2);
  const p=(k,s)=>[k[0]+u.x*s,k[1]+u.y*s,k[2]+u.z*s];
  quad(p(a,-1),p(b,-1),p(b,1),p(a,1),c,m);
 }
 function spire(x,y,z,r1,r2,h,col,m=0,n=8){
  const pt=(a,r,b)=>[x+cos(a)*r,y+b,z+sin(a)*r];
  for(let i=0;i<n;i++){
   let a=(i+.5)*tau/n,b=(i+1.5)*tau/n;
   quad(pt(a,r1,0),pt(b,r1,0),pt(b,r2,h),pt(a,r2,h),col,m)
  }
 }
 function arch(x,y,z,w,h,c,m=0,isSide=false){
  const p=(a,b)=>isSide?[x,y+b,z+a]:[x+a,y+b,z];
  let pts=[p(-w/2,0),p(w/2,0)];
  for(let i=0;i<=6;i++){let a=i*PI/6;pts.push(p(w/2*cos(a),h-w/2+w/2*sin(a)))}
  polygon(pts,c,m);
 }
 function house(x,z,w,h,d,style,angle=0){
  let start=5.59+(z+3.15)*.335+(Math.abs(x)-1)*.165+rnd()*.37;
  const base=pick(stock),roof=pick([0xffefcb,0xe7c289,0xeee2c9,0xffedc7,0xa1a9af,0x788694]);
  group(x,.018,z,start,1.86,'stand',angle);
  box(0,0,0,w,h,d,base);
  box(0,.016,0,w+.047,.063,d+.043,edge);
  box(0,h-.057,0,w+.045,.07,d+.045,cream);
  box(0,h+.014,0,w+.065,.024,d+.065,brass,foil);
  const a=w/2,b=d/2,rows=Math.max(2,Math.round(h/.33)),cols=w<.72?2:3;
  const rhythm=(h-.13)/rows,sill=Math.min(w/cols*.54,.136);
  for(let j=0;j<rows;j++){
   let y=.102+j*rhythm;
   if(j>0&&j%2===0)box(0,y-.069,0,w+.025,.022,d+.028,cream);
   for(let k=0;k<cols;k++){
    let u=(k+.5)/cols-.5,X=u*w,Z=u*d;
    for(let sideView of [false,true]){
     const f=sideView?-Math.sign(x)*(a+.004):X,g=sideView?Z:b+.004;
     let ht=rhythm*.65,ww=Math.min(sill,sideView?d/cols*.55:1);
     if(!j&&k===Math.floor(cols/2)){
      ht=y+rhythm*.77;ww*=1.26;
      arch(f,.038,g,ww+.048,ht+.028,edge,0,sideView);
      arch(f*(sideView?1.02:1),.038,g+(sideView?0:.006),ww,ht,ink,0,sideView);
      arch(f*(sideView?1.04:1),.102,g+(sideView?0:.012),ww*.67,ht*.65,0x85,windowLight,sideView);
      continue;
     }
     const l=sideView?f-Math.sign(x)*.005:f,R=sideView?g:g+.005;
     let shade=17+Math.floor(rnd()*340);
     if(!j||style===2&&j===rows-1){
      arch(f,y,g,ww+.026,ht+.023,0xae9271,0,sideView);
      arch(l,y+.01,R,ww,ht,shade,windowLight,sideView);
     }else{
      const draw=sideView?side:wall;
      draw(f,y,g,ww+.024,ht+.022,0xae9271);
      draw(l,y+.01,R,ww,ht,shade,windowLight);
     }
     if(!sideView){
      box(X,y-.014,b+.012,ww+.052,.024,.052,cream);
      if(h<1.75)wall(X,y+.013,b+.014,.009,ht-.014,base);
     }else if(Math.abs(x)<2)side(l-Math.sign(x)*.006,y+.08,R,ww,.014,cream);
    }
   }
  }
  if(style===1){
   box(0,h+.028,0,w*.86,.11,d*.9,base);
   box(0,h+.136,0,w*.89,.018,d*.94,cream);
   for(let i=0;i<cols;i++)wall((i-(cols-1)/2)*w*.25,h+.05,b*.91,w*.13,.052,brass,foil);
  }else{
   let rh=w*(style===2?.60:.37),Y=h+.041;
   for(let sg of [-1,1]){
    let f=sg*b;
    tri([-a,Y,f],[a,Y,f],[0,Y+rh,f],base);
    const pt=(k,m)=>[sg*k*(a+.048),Y+rh*(1-k),m*(b+.042)];
    quad(pt(1,1),pt(1,-1),pt(0,-1),pt(0,1),roof);
    rod(pt(1,1),pt(0,1),.032,cream);
    rod(pt(1,1),pt(1,-1),.017,brass,foil);
   }
   disc(0,Y+rh*.34,b+.01,.071,edge);
   disc(0,Y+rh*.34,b+.018,.049,121,windowLight);
   if(rnd()>.23){
    box(w*.27,Y+rh*.31,-d*.23,.09,rh*.56+.09,.102,base);
    box(w*.27,Y+rh*.87+.09,-d*.23,.119,.028,.125,cream);
   }
  }
 }
 // Colunas da torre, mostrador recortado e cúpula em gomos.
 function tower(x,z,high,clock){
  group(x,.012,z,5.79+Math.abs(z)*.24,2.66,'stand',-.052);
  const w=clock?.67:.53;
  box(0,0,0,w,high,w,cream);
  for(let s of [-1,1])box(s*(w/2-.04),0,w/2,.056,high,.036,edge);
  for(let i=0;i<5;i++){
   const y=.16+i*(high-.84)/5;
   for(let j=-1;j<=1;j++)arch(.143*j,y,w/2+.008,.076,.197,72+i*3+j,windowLight);
  }
  for(let y of [high,high-.68,.1]){
   box(0,y,0,w+.08,.06,w+.08,cream);
   box(0,y+.06,0,w+.096,.026,w+.096,brass,foil);
  }
  if(clock){
   let Y=high-.302,Z=w/2+.014;
   disc(0,Y,Z,.248,brass,foil);disc(0,Y,Z+.005,.211,0xffdf9d,flat);
   for(let i=0;i<12;i++){
    let a=i*tau/12;
    rod([.15*cos(a),Y+.15*sin(a),Z+.01],[.187*cos(a),Y+.187*sin(a),Z+.01],.014,ink);
   }
   rod([0,Y,Z+.014],[-.016,Y+.171,Z+.014],.019,ink);
   rod([0,Y,Z+.014],[-.038,Y+.106,Z+.014],.019,ink);
  }else for(let i=-1;i<=1;i++)arch(i*.125,high-.554,w/2+.007,.082,.43,171,windowLight);
  const y=high+.086;
  spire(0,y,0,w*.62,w*.41,.181,0x947458,foil);
  spire(0,y+.181,0,w*.41,w*.41,.29,cream);
  for(let i=0;i<8;i++){
   const a=(i+.5)*PI/4;
   box(w*.403*sin(a),y+.18,w*.403*cos(a),.027,.29,.027,brass,foil);
  }
  spire(0,y+.47,0,w*.48,w*.33,.17,brass,foil);
  spire(0,y+.64,0,w*.33,0,clock?.56:.38,0xdaaf66,foil);
  let tip=y+(clock?1.2:1.02);
  spire(0,tip-.06,0,.02,.009,.21,brass,foil,5);
  disc(0,tip+.15,0,.036,0xf3ce82,foil,10);
 }
 function tree(x,z,h,kind,at){
  group(x,.023,z,at??(5.59+rnd()*.72+.365*(z+3)),1.4,'tree',rnd()*.85-.42);
  const b=h*.22,w=h*(kind===2?.215:.294);
  box(0,0,0,h*.041,h*.83,.038,brass,foil);
  const color=kind===1?pick([0xbb792e,0xcc8836,0xd29441]):kind===0?pick([0xf6eacd,0xfff3d7,0xefd6a3]):pick([0x566b72,0x74878a,0x9ca195]);
  const leaf=(k,a)=>[w*sin(k*PI)**.72*cos(a),b+(h-b)*k,.76*w*sin(k*PI)**.72*sin(a)];
  for(let i=0;i<6;i++){
   let a=PI*i/3;
   for(let j=0;j<7;j++){
    let p=j/7,q=(j+1)/7;
    quad([0,b+(h-b)*p,0],leaf(p,a),leaf(q,a),[0,b+(h-b)*q,0],color,kind===1?foil:0);
   }
  }
  for(let s of [-1,1])for(let i=0;i<3;i++){
   let y=(.37+i*.138)*h;
   rod([0,y,0],[s*w*.67,y+h*.115,.006],.012,brass,foil);
  }
 }
 function lamp(x,z,height=.51,base=0){
  group(x,base,z,6.49+(z+3)*.33,1.16,'tree');
  let y=height-.125;
  spire(0,0,0,.045,.035,.085,brass,foil,5);
  spire(0,.04,0,.021,.013,y-.04,0x554539,foil,5);
  spire(0,y,0,.055,.072,.108,0xffc378,lantern,6);
  spire(0,y+.108,0,.086,.014,.061,brass,foil,6);
  spire(0,y+.169,0,.014,0,.041,brass,foil,6);
 }
 function bridge(){
  group(0,0,0,5.16,2.12,'lift');
  let top=z=>.083+.246*(1-Math.pow(z/1.52,2));
  for(let s of [-1,1]){
   let X=s*.688;
   for(let i=0;i<24;i++){
    let z=i*.125-1.5,b=z+.125;
    const V=(x,a,h=0)=>[x,top(a)+h,a];
    const low=a=>[X,.205*Math.sqrt(Math.max(0,1-a*a/1.47))-.038,a];
    if(s===1){
     quad(V(-.688,z),V(.688,z),V(.688,b),V(-.688,b),i%2?0xffefcf:0xf9e5be);
     quad(V(-.671,z,.002),V(.671,z,.002),V(.671,z+.009,.002),V(-.671,z+.009,.002),edge);
    }
    quad(low(z),low(b),V(X,b),V(X,z),cream);
    for(let h of [.006,.217]){
     quad(V(X-.047,z,h),V(X-.047,b,h),V(X+.047,b,h),V(X+.047,z,h),h>.1?brass:edge,foil);
     quad(V(X,z,h),V(X,b,h),V(X,b,h-.026),V(X,z,h-.026),brass,foil);
    }
    box(X,top(z),z,.043,.21,.04,cream);
    if(i%6===0)box(X,top(z)-.011,z,.091,.267,.08,cream);
   }
   for(let z of [-1.5,1.5])box(X,.012,z,.14,.332,.14,cream);
  }
  for(let s of [-1,1])for(let t of [-1,1])lamp(.688*s,1.5*t,.43,.34);
 }

 // Relevo do vale. Cada serra tem um vinco no centro e uma face sombreada.
 function ridge(x,y,z,w,h,col,start){
  group(x,y,z,start,2.39,'stand');
  const p=[-w/2,0,0],q=[w/2,0,0],t=[w*(rnd()-.5)*.23,h,-.024],s=[0,0,.39];
  tri(p,s,t,col);tri(t,s,q,col);
  let cut=mix3(t,p,.26),cut2=mix3(t,q,.225),fold=mix3(t,s,.35);
  for(let pt of [cut,cut2]){pt[2]+=.009;fold[2]+=.006;tri([t[0],t[1],t[2]+.009],pt,fold,cream)}
 }
 const mix3=(a,b,t)=>a.map((k,i)=>mix(k,b[i],t));
 // Matrizes tipográficas próprias com contorno duplo e profundidade de lombada.
 function digits(){
  function shape(n){
   let g=new Shape();
   if(n===0){
    g.absellipse(.383,.50,.361,.514,0,tau,false,0);
    let h=new Path();h.absellipse(.383,.50,.202,.462,0,tau,true,-.073);g.holes.push(h);
   }else if(n===2){
    g.moveTo(.025,.004);g.lineTo(.025,.052);g.bezierCurveTo(.172,.211,.478,.501,.478,.745);
    g.bezierCurveTo(.478,1.005,.165,1.012,.066,.777);g.lineTo(.024,.791);
    g.bezierCurveTo(.114,1.117,.644,1.095,.644,.774);
    g.bezierCurveTo(.644,.575,.417,.417,.151,.142);
    g.lineTo(.480,.142);g.quadraticCurveTo(.605,.142,.645,.278);g.lineTo(.687,.27);
    g.lineTo(.633,.004);g.closePath();
   }else{
    g.moveTo(.027,.754);g.lineTo(.076,1);g.lineTo(.709,1);g.lineTo(.709,.962);
    g.bezierCurveTo(.545,.676,.374,.225,.312,-.018);
    g.lineTo(.176,-.018);g.bezierCurveTo(.236,.224,.47,.63,.585,.862);
    g.lineTo(.221,.862);g.quadraticCurveTo(.106,.862,.067,.744);g.closePath()
   }
   return g;
  }
  [2,0,2,7].forEach((n,i)=>{
   const s=1.68;
   group((-.395*4+i*.79)*s,1.665,-3.22,18.50+.396*i,2.76,'number');
   for(let k=0;k<2;k++){
    const geo=new ExtrudeGeometry(shape(n),{depth:k?.021:.117,bevelEnabled:true,bevelSize:k?.006:.015,bevelThickness:.008,bevelSegments:1,curveSegments:24});
    const pos=geo.getAttribute('position');
    let pt=j=>[pos.getX(j)*s,pos.getY(j)*s,(pos.getZ(j)+(k?.12:0))*s];
    for(let j=0;j<pos.count;j+=3){
     let a=pt(j),b=pt(j+1),c=pt(j+2);
     let front=Math.min(a[2],b[2],c[2])>(k?.245:.20);
     tri(a,b,c,k?(front?0xfac058:0xffe7a3):0xaf6d28,front&&k?year:foil);
    }
    geo.dispose();
   }
   // Apoio em sanfona atrás dos algarismos.
   for(let t of (n===7?[.388]:n===0?[.541,.686]:[.38,.77])){
    quad([t,0,0],[t+.061,0,0],[t+.061,-.75,-.125],[t,-.75,-.125],brass,foil);
    quad([t,-.75,-.125],[t+.061,-.75,-.125],[t+.061,-1.666,0],[t,-1.666,0],edge);
   }
  });
 }
 group(0,0,0,0,0,'base');
 box(0,-.266,0,10.50,.092,7.82,cream);
 box(0,-.176,0,10.46,.029,7.78,brass,foil);
 box(0,-.147,0,10.43,.092,7.75,cream);
 for(let s of [-1,1]){
  box(0,-.055,s*2.39,10.334,.067,2.815,cream);
  box(0,.011,s*1.008,10.334,.03,.06,edge,foil);
  floor(0,.016,s*2.58,1.336,2.43,0xd6b984);
  for(let j=0;j<12;j++){
   floor(0,.024,s*(1.51+j*.195),1.286,.186,j%2?0xffeccb:0xf8e2b7);
   for(let p of [-1,1])floor(.572*p,.025,s*(1.51+j*.195),.02,.195,brass,foil);
  }
  for(let a of [1.79,2.82])floor(2.9*s,.016,a,4.3,.18,edge);
 }
 // Canal de papel dobrado, reflexos da cidade e pequenos barcos.
 for(let i=0;i<26;i++){
  let x=i*.394-5.115;
  for(let j=0;j<4;j++){
   let z=j*.487-.97,k=(i+j)%2;
   let a=[x,k*.028-.05,z],b=[x+.395,(1-k)*.028-.05,z],c=[x+.395,k*.028-.05,z+.49],d=[x,(1-k)*.028-.05,z+.49];
   tri(a,b,c,pick([0x7f9ca9,0x98afb2,0x78909c,0x94a9af]));tri(a,c,d,pick([0xa9bbc0,0x9ab0af,0x9ba6a9]));
  }
 }
 for(let i=0;i<89;i++)floor((rnd()-.5)*9.85,-.011,rnd()*1.90-.95,.07+rnd()*.37,.014,pick([brass,cream,edge]),foil);
 for(let sg of [-1,1]){
  group(sg*2.26,0,sg*.25,7.15,1.61,'tree',-.28*sg);
  quad([-.17,.015,0],[.16,.015,0],[.28,.129,0],[-.28,.129,0],cream);
  tri([-.08,.14,.03],[.054,.43,0],[.054,.14,0],cream);
  tri([.068,.14,0],[.068,.36,0],[.174,.14,.02],brass,foil);
 }
 bridge();
 for(let i=0;i<10;i++){
  let x=(i-4.5)*.974;
  ridge(x,.014,-3.69,1.25+rnd()*.51,(.83+rnd()*.7)*(Math.abs(x)<1?.63:1),pick([0x99a49e,0xedc991,0xb2aea2]),5.36+rnd()*.604);
 }
 for(let s of [-1,1]){
  // Faixas radiais de ruas, margens do rio e fachadas em planos sucessivos.
  for(let i=0;i<4;i++){
   let x=(1.19+i*1.045)*s;
   house(x,-2.85,.78+rnd()*.158,i===0?.64:.77+rnd()*1.02,.724,i%3,(rnd()-.5)*.19);
   if(i!==2)house(x+.26*s,-1.68,.75+rnd()*.192,.723+rnd()*.52,.77,(i+1)%3,-s*.27);
   if(i!==1)house(x+.15*s,2.2,.72+rnd()*.158,.753+rnd()*.66,.716,(i+2)%3,-s*.28);
   if(i!==0)house(x+.02*s,3.282,.669+rnd()*.24,.586+rnd()*.44,.648,i%3,-s*.11);
   tree(x+.47*s,-2.26,.59+rnd()*.57,Math.floor(rnd()*3));
   tree(x-.207*s,-1.15,.52+rnd()*.4,i%3);
   tree(x+.119*s,1.33,.65+rnd()*.48,(i+1)%3);
   tree(x+.538*s,2.884,.708+rnd()*.486,i%2);
   if(i!==0)tree(x-.49*s,3.429,.59+rnd()*.602,2);
  }
  tower(3.314*s,-1.942,s<0?2.384:1.866,s<0);
  tree(.878*s,3.129,1.307,0);
  tree(2.319*s,1.81,1.53,2);
  tree(2.062*s,2.406,.993,1);
  tree(.914*s,-2.075,s===1?1.284:.988,0);
  tree(4.77*s,1.616,1.31,0);
  for(let z of [3.53,2.51,-2.68])lamp(s*.67,z,.575,.025);
  lamp(s*2.845,1.166,.482,.031);lamp(s*2.725,-1.152,.475,.031);
 }
 digits();
 return {faces,groups,update(t){
  groups.forEach(({node,at,duration,mode,rot,x,y,z},i)=>{
   let a=duration?smooth(at,at+duration,t):1;
   // As peças planas já estão assentadas sob a capa antes de levantar.
   if(!a&&mode==='number'){matrices[i*16+15]=0;return}
   node.rotation.set(0,rot,0);
   if(mode==='number'){
    node.position.y=mix(.032,y,a);
    node.rotation.x=-1.55*(1-a);node.scale.set(1,.42+.58*a,1)
   }else if(mode==='stand'){
    // Dobra em V. O painel sai do plano de uma base com articulação fixa.
    // O lado de trás cede até a fachada ficar vertical.
    const phi=(1-a)*1.392;
    node.rotation.x=-phi;node.scale.set(1,.097+.903*a,.014+.986*a*a);
    node.position.y=y+(.006+.16*a*a)*sin(phi);
   }else if(mode==='tree'){
    node.rotation.z=(x>0?1:-1)*(1-a)*1.18;
    node.scale.set(.04+.96*a,.10+.9*a,.07+.93*a);
   }else if(mode==='lift')node.scale.set(1,.063+.937*a,1);
   node.updateMatrix();node.matrix.toArray(matrices,i*16)
  });
 }}
}

// Movimentos de câmera em segundos. Interpolação cúbica de Hermite com
// tangentes limitadas para não cruzar o piso nem as colunas da ponte.
// t, x, y, z, inclinação abaixo do horizonte, desvio horizontal, campo horizontal, centro Y.
const poses=[
 [4.26,0,24,0,Math.PI/2,0,12.0,.48],
 [5.78,0,12.84,6.77,1.113,0,10.78,.475],
 [7.15,2.38,8.18,9.04,.695,.253,10.12,.496],
 [8.8, 4.68,5.01,9.66,.33,.437,9.15,.505],
 [10.8, 2.12,3.96,8.56,.304,.248,7.42,.493],
 [12.88,.134,1.19,5.09,.111,.043,3.72,.503],
 [14.75,-.119,.721,2.81,.029,-.041,3.26,.521],
 [16.95,.073,.784,.729,.018,.014,2.761,.546],
 [18.37,.12,.883,-.286,-.064,.044,2.86,.558],
 [20.2,-.033,1.897,1.785,-.071,-.008,5.684,.512],
 [22.95,-.346,2.981,5.37,.075,-.043,7.395,.478],
 [24.84,-.261,3.49,6.651,.122,-.027,8.11,.469],
 [26.95,0,6.66,13.64,.453,0,10.6,.48],
 [29.87,0,8.7,17.70,Math.atan2(8.7,17.7-3.91),0,10.50,.49]
];
function sample(t){
 let i=0;
 while(i<poses.length-2&&t>poses[i+1][0])i++;
 const p=poses[Math.max(0,i-1)],a=poses[i],b=poses[i+1],c=poses[Math.min(i+2,poses.length-1)];
 const delta=b[0]-a[0],q=clamp((t-a[0])/delta);
 return a.map((v,j)=>{
  const r=b[j],limit=Math.abs(r-v)*2;
  function tangent(s,k){if((s[j]-v)*(k[j]-v)>0)return 0;const m=delta*(k[j]-s[j])/(k[0]-s[0]);return Math.sign(m)*Math.min(Math.abs(m),limit)}
  const ta=(v-p[j])*(r-v)>0?tangent(p,b):0,tb=(r-v)*(c[j]-r)>0?tangent(a,c):0;
  return mix(v,r,q*q*(3-2*q))+q*(1-q)*((1-q)*ta-q*tb)
 })
}
// Uma única câmera. A primeira posição fica normal ao plano do envelope.
// A última mira a aresta dianteira da base, onde a folha está presa.
export function studio(wasm){
 const world=model(wasm),camera=new PerspectiveCamera(),view=new Float32Array(wasm.memory.buffer,wasm.view(),24);
 return {count:world.faces,draw(t,w,h,top=.49,card=.845,layout={}){
  let [_,x,y,z,pitch,yaw,field,c0]=sample(t);
  const back=layout.close??0,arrive=smooth(24.84,29.87,t);
  x=mix(x,0,back);y=mix(y,24,back);z=mix(z,0,back);pitch=mix(pitch,PI/2,back);
  const wide=smooth(.68,1.71,w/h),into=smooth(4.26,6.82,t);
  let focus=mix(Math.hypot(x,y-.68,z),4.02,smooth(10.8,13.45,t));
  focus=mix(focus,Math.hypot(x,y-2.18,z+3.12),smooth(18.39,21.14,t));
  let cabin=mix(1,.495+.178*wide,smooth(11,14,t)*(1-smooth(18.45,20.57,t)));
  let focal=Math.min(w,h*1.25)*focus/field*cabin;
  focal=mix((layout.span??.84)*w*Math.hypot(x,y,z)/10.5,focal,into);
  // Alinha ponto a ponto a dobra do cartão e as duas extremidades da aresta.
  focal=mix(focal,Math.hypot(8.7,17.7-3.91)*card*w/10.5,arrive);
  let cx=mix(.5,layout.center??.5,arrive)*w,cy=mix(mix(layout.pos??.46,c0,into),top,arrive)*h;
  if(back>0){
   const frontWidth=mix(card,layout.span,back)*w;
   const stop=cos(pitch)*(z-3.91)+sin(pitch)*y;
   focal=frontWidth*stop/10.5;
   cx=mix(cx,w*.5,back);
   const edgeY=mix(top*h,layout.pos*h+frontWidth*3.91/10.5,back);
   cy=edgeY-(cos(pitch)*y-sin(pitch)*(z-3.91))*frontWidth/10.5;
  }
  camera.position.set(x,y,z);camera.rotation.set(-pitch,yaw,0,'YXZ');
  camera.updateMatrixWorld();camera.matrixWorldInverse.toArray(view,0);camera.position.toArray(view,16);
  function at(X,Y,Z){
   const v=new Vector3(X,Y,Z).applyMatrix4(camera.matrixWorldInverse);
   return [cx-v.x*focal/v.z,cy+v.y*focal/v.z,-v.z];
  }
  const dawn=smooth(14.69,22.74,t),horizon=t<10?cy:at(0,0,-1500)[1];
  const sunX=cx+Math.min(w,h)*.094*(1-arrive);
  const sunY=mix(mix(horizon+.166*h,cy-Math.min(w,h)*.264,smooth(16.81,23.10,t)),cy-card*w*(.309-.355*back),arrive);
  const sunR=mix(Math.min(w*.201,h*.202),w*card*.27*(1-.39*back),arrive);
  const glow=smooth(11.1,14.9,t)*(1-smooth(25,28.86,t));
  world.update(back>0?mix(23,3.9,smooth(.001,.94,back)):t);
  // Coordenadas homogêneas comuns à projeção de papel e à rasterização.
  function project(X,Y,Z){
   const v=new Vector3(X,Y,Z).applyMatrix4(camera.matrixWorldInverse),D=-v.z;
   return [(cx*D+v.x*focal)/w,(cy*D-v.y*focal)/h,D]
  }
  const sheet=(open)=>{
   const angle=open*(1.5*PI+Math.atan2(z-3.91,y));
   const far=3.91-7.82*cos(angle),height=7.82*sin(angle);
   return [project(-5.25,height,far),project(5.25,height,far),project(-5.25,0,3.91)]
  };
  // Folha do texto alinhada ao eixo dianteiro. Inclinação relativa à câmera.
  function paper(amount,ratio){
   const L=10.5*ratio,A=mix(PI-Math.atan2(y,z-3.91),PI/2-pitch,amount);
   return [project(-5.25,0,3.91),project(5.25,0,3.91),project(-5.25,-L*sin(A),3.91+L*cos(A))]
  }
  const ptr=wasm.paint(world.faces,w,h,focal,cx,cy,dawn*(1-back),smooth(6.05,10.91,t)*(1-back),glow,sunX,sunY);
  if(!ptr)throw Error('Resolução');
  return {pixels:new Uint8ClampedArray(wasm.memory.buffer,ptr,w*h*4),dawn,horizon,sunX,sunY,sunR,arrive,glow,collapse:back,
   paper,sheet,spine:[at(-5.25,0,3.91),at(5.25,0,3.91)],back:[at(-5.25,0,-3.91),at(5.25,0,-3.91)],focal};
 }}
}
