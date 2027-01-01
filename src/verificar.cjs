const fs=require('node:fs'),assert=require('node:assert/strict');
const doc=fs.readFileSync('dist/index.html','utf8'),css=fs.readFileSync('dist/carta.css','utf8');
assert.match(doc,/<html lang="pt-BR"/);
assert.match(doc,/<meta property="og:image" content="https:\/\/[^"]+\/assets\/amanhecer.jpg">/);
assert(!doc.includes('id="skip"'));
assert(!/medicao|prova\.html|gerador\.html/.test(doc));
for(const [,file] of (doc+css).matchAll(/(?:href=|src=|url\()"([^"]+)"/g)){
 if(file.startsWith('#'))continue;
 assert(!/^https?:/i.test(file),'Recurso de rede');
 assert(fs.statSync('dist/'+file).size>0,file)
}
for(const file of fs.readdirSync('dist'))assert(['assets','aliases.json','index.html','carta.css','carta.js','licencas','cartas'].includes(file),'Arquivo não previsto na pasta pública — '+file);
assert(WebAssembly.validate(fs.readFileSync('dist/assets/papel.wasm')));
assert(fs.statSync('dist/assets/cidade.webp').size>20000);
assert(fs.statSync('dist/assets/amanhecer.mp3').size>100000);
const js=fs.readFileSync('dist/carta.js','utf8');
assert(!/Ir [aà] mensagem|#para=|Com som|Escape/.test(doc+js));
assert(doc.includes('Clique aqui para ativar o som')&&doc.includes('Que seja um ano bonito de viver.'));
assert(!doc.includes('PRIVADO.json'));
const files=fs.readdirSync('dist/cartas');
for(const f of files.filter(f=>f!=='.gitkeep'))assert(/^[a-f0-9]{64}\.bin$/.test(f)&&fs.statSync('dist/cartas/'+f).size===540);
console.log('OK · HTML, arquivos locais, Open Graph, WebAssembly, miniatura e trilha.');
