// Ferramenta local de preparação. Não envia mensagens nem publica na rede.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {seal,clean,unseal} from './privacidade.mjs';
const [host,directory]=process.argv.slice(2);
const url=new URL(host);
if(!directory||url.protocol!=='https:'||url.search||url.hash||url.username||url.password||!url.pathname.endsWith('/'))throw Error('Use uma URL HTTPS limpa com barra final e uma pasta de saída nova.');
const folder=path.resolve(directory),out=path.join(fs.realpathSync(path.dirname(folder)),path.basename(folder));
const project=fs.realpathSync(fileURLToPath(new URL('../',import.meta.url)));
if(out===project||out.startsWith(project+path.sep)||fs.existsSync(out))throw Error('Escolha uma nova pasta privada fora do projeto.');
let names;
try{names=JSON.parse(fs.readFileSync(0,'utf8'))}catch{throw Error('O arquivo de entrada deve ser um array JSON válido.')}
if(!Array.isArray(names)||!names.length)throw Error('Entrada vazia.');
for(const [i,n] of names.entries())if(!clean(n)||clean(n)!==n)throw Error('Verifique o nome de exibição na linha '+(i+1)+'.');
process.umask(0o077);
fs.mkdirSync(out,{mode:0o700});
const files=path.join(out,'publicar','cartas');fs.mkdirSync(files,{recursive:true,mode:0o700});
const links=[];
for(const name of names){
 const {id,packet,token}=await seal(name);
 fs.writeFileSync(path.join(files,id+'.bin'),packet,{flag:'wx',mode:0o600});
 if(await unseal('#'+token,async i=>fs.readFileSync(path.join(files,i+'.bin')))!==name)throw Error('A verificação local falhou.');
 links.push(url.href+'#'+token)
}
fs.writeFileSync(path.join(out,'PRIVADO.json'),JSON.stringify(links,null,2)+'\n',{flag:'wx',mode:0o600});
console.log(links.length+' registro(s) verificado(s). Preserve PRIVADO.json fora da hospedagem.');
