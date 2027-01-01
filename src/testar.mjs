import assert from 'node:assert/strict';
import {clean,unseal} from './privacidade.mjs';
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
const dist=new URL('../dist/',import.meta.url);
const files=readdirSync(dist);
assert.equal(files.includes('PRIVADO.json'),false);
const js=readFileSync(new URL('carta.js',dist),'utf8');
assert.equal(js.includes('PRIVADO.json'),false);
assert.equal(js.includes('getRandomValues(new Uint8Array(32))'),false);
assert.equal(js.includes('AES-GCM'),true);
assert.equal(js.includes('cartas/'),true);
console.log('OK · normalização, comprimentos, código ausente ou fora do formato, pacote sem gerador.');
