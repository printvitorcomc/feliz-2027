// Links legíveis são interpretados localmente. O formato cifrado legado continua válido.
// Fragmentos não fazem parte da requisição HTTP.
const encoder=new TextEncoder();
const tag=encoder.encode("carta-2027/v2");
export function clean(value){
 if(typeof value!=='string'||value.length>500)return '';
 const name=value.normalize('NFC').replace(/[^\p{L}\p{M} \u2019.'-]/gu,'').replace(/\s+/g,' ').trim();
 return /\p{L}/u.test(name)&&Array.from(name).length<=120?name:''
}
export const tokenBytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));
export async function fileId(secret){
 const digest=await crypto.subtle.digest('SHA-256',secret);
 return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('')
}
const tokenFor=secret=>btoa(String.fromCharCode(...secret)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
async function sealWithKey(name,secret){
 if(!clean(name)||clean(name)!==name)throw Error('Revise o nome de exibição.');
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const key=await crypto.subtle.importKey('raw',secret,'AES-GCM',false,['encrypt']);
 const payload=new Uint8Array(512);
 payload.set(encoder.encode(name));
 const bytes=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:tag},key,payload));
 const packet=new Uint8Array(12+bytes.length);packet.set(iv);packet.set(bytes,12);
 const token=tokenFor(secret);
 return {id:await fileId(secret),token,packet}
}
export async function seal(name){return sealWithKey(name,crypto.getRandomValues(new Uint8Array(32)))}
export async function unseal(fragment,getBytes){
 const m=/^#([a-zA-Z0-9_-]{42}[AEIMQUYcgkosw048])$/.exec(fragment);
 if(!m||!globalThis.crypto?.subtle)return '';
 try{
  const secret=tokenBytes(m[1]),id=await fileId(secret);
  const packet=await getBytes(id);
  if(!packet||packet.length!==540)return '';
  const key=await crypto.subtle.importKey('raw',secret,'AES-GCM',false,['decrypt']);
  const out=await crypto.subtle.decrypt({name:'AES-GCM',iv:packet.subarray(0,12),additionalData:tag},key,packet.subarray(12));
  const n=new TextDecoder('utf-8',{fatal:true}).decode(out).replace(/\0+$/,'');
  return clean(n)===n?n:''
 }catch{return ''}
}
// Convenção: #nome-sobrenome-XX. O ID é apenas um identificador, não uma senha.
export function namedDisplay(fragment){
 if(typeof fragment!=='string'||fragment.length>600)return '';
 let slug;try{slug=decodeURIComponent(fragment).normalize('NFC')}catch{return ''}
 const m=/^#([\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*)-([0-9]{2})$/u.exec(slug);
 if(!m||Array.from(m[1]).length>120)return '';
 const first=m[1].split('-')[0].toLocaleLowerCase('pt-BR');
 return first[0].toLocaleUpperCase('pt-BR')+first.slice(1)
}
// Optional per-link salutation records have no plaintext recipient directory.
async function namedSecret(fragment){
 const canonical=decodeURIComponent(fragment).normalize('NFC').toLocaleLowerCase('pt-BR');
 return new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode('carta-2027/alias/v1:'+canonical)));
}
export async function sealNamedAlias(fragment,display){
 if(!namedDisplay(fragment))throw Error('Link legível inválido.');
 const sealed=await sealWithKey(display,await namedSecret(fragment));
 return {id:sealed.id,record:btoa(String.fromCharCode(...sealed.packet))}
}
export async function readNamedAlias(fragment,manifest){
 if(!namedDisplay(fragment)||!globalThis.crypto?.subtle)return '';
 try{
  const secret=await namedSecret(fragment);
  return await unseal('#'+tokenFor(secret),async id=>{
   const record=manifest[id];
   return typeof record==='string'?Uint8Array.from(atob(record),c=>c.charCodeAt(0)):null;
  })
 }catch{return ''}
}
export async function resolveDisplay(fragment){
 const named=namedDisplay(fragment);
 if(named){
  if(location.protocol==='file:')return named;
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),1600);
  try{
   const r=await fetch('aliases.json',{referrerPolicy:'no-referrer',cache:'no-store',signal:abort.signal,redirect:'error'});
   if(r.ok){const alias=await readNamedAlias(fragment,await r.json());if(alias)return alias}
  }catch{}finally{clearTimeout(timer)}
  return named
 }
 return unseal(fragment,async id=>{
  const demo=document.getElementById('demo');
  if(demo&&demo.dataset.record===id)return Uint8Array.from(atob(demo.textContent.trim()),c=>c.charCodeAt(0));
  if(location.protocol==='file:')return;
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),4100);
  try{
   const r=await fetch('cartas/'+id+'.bin',{referrerPolicy:'no-referrer',cache:'no-store',signal:abort.signal,redirect:'error'});
   if(!r.ok)return;
   return new Uint8Array(await r.arrayBuffer())
  }finally{clearTimeout(timer)}
 })
}
