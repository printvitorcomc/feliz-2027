// Renderiza a mesma cena em alta resolução para o estado final e modo estático.
const fs=require('node:fs'),{createCanvas,ImageData}=require('@napi-rs/canvas');
const {painter}=require('./.cena.cjs');
const module3D=new WebAssembly.Module(fs.readFileSync('dist/assets/papel.wasm'));
const wasm=new WebAssembly.Instance(module3D).exports;
const canvas=createCanvas(20,20);
const paint=painter(wasm,canvas,createCanvas,(p,w,h)=>new ImageData(p.slice(),w,h));
paint(30,1575,1080,.987,1,true);
fs.writeFileSync('dist/assets/cidade.webp',canvas.toBuffer('image/webp',89));
