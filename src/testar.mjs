import assert from 'node:assert/strict';
import {clean,seal,unseal,namedDisplay,sealNamedAlias,readNamedAlias} from './privacidade.mjs';
import {readFileSync, readdirSync} from 'node:fs';
assert.equal(clean('A\u0301urea Íris'), 'Áurea Íris');
assert.equal(clean('W'.repeat(120)).length,120);
assert.equal(clean('W'.repeat(121)), '');
assert.equal(clean('<>'), '');
assert.equal(clean(null), '');
assert.equal(clean('D’Ávila'), 'D’Ávila');
for (const no of ['','#texto','#1234','#fio=outra','#%ZZ']) {
 let called=false;
 const invalid=await unseal(no,async()=>{called=true});
 assert.equal(invalid,'');assert.equal(called,false)
}
assert.equal(namedDisplay('#maria-da-silva-37'),'Maria');
assert.equal(namedDisplay('#jos%C3%A9-pessoa-28'),'José');
assert.equal(namedDisplay('#vovó-10'),'Vovó');
assert.equal(namedDisplay('#vovo-11'),'Vovo');
assert.equal(namedDisplay('#nome-01'),'Nome');
for(const bad of ['#nome-1','#nome-101','#nome-xx','#<script>-12','#nome-12/','#%ZZ','#nome-12?x'])assert.equal(namedDisplay(bad),'');
const override=await sealNamedAlias('#pessoa-exemplo-42','Querida');
const manifest={[override.id]:override.record};
assert.equal(await readNamedAlias('#pessoa-exemplo-42',manifest),'Querida');
assert.equal(await readNamedAlias('#pessoa-exemplo-43',manifest),'');
assert.equal(await readNamedAlias('#%70essoa-exemplo-42',manifest),'Querida');
// Verifica a personalização sem utilizar qualquer destinatário real.
const name='Pessoa Exemplo';
const {id,token,packet}=await seal(name);
assert.equal(packet.length,540);
assert.equal(await unseal('#'+token,async key=>key===id?packet:null),name);
const modified=packet.slice();modified[20]^=1;
assert.equal(await unseal('#'+token,async()=>modified),'');
const other=await seal(name);
assert.notEqual(token,other.token);
assert.notEqual(id,other.id);
assert.equal(await unseal('#'+other.token,async()=>packet),'');
const dist=new URL('../dist/',import.meta.url);
const files=readdirSync(dist);
assert.equal(files.includes('PRIVADO.json'),false);
const js=readFileSync(new URL('carta.js',dist),'utf8');
assert.equal(js.includes('PRIVADO.json'),false);
assert.equal(js.includes('getRandomValues(new Uint8Array(32))'),false);
assert.equal(js.includes('AES-GCM'),true);
assert.equal(js.includes('cartas/'),true);
console.log('OK · normalização, comprimentos, código ausente ou fora do formato, pacote sem gerador.');
