"""Empacota o cartão em um HTML autônomo, sem dependências de rede."""
from pathlib import Path
import re, base64, mimetypes, sys
root=Path("dist")
text=(root/"index.html").read_text()
text=re.sub(r'<link rel="preload"[^\n]*\n','',text)
text=text.replace('<link rel="stylesheet" href="carta.css">','<style>\n'+(root/'carta.css').read_text()+'\n</style>')
text=text.replace('<script src="carta.js" defer></script>','')
records=list((root/'cartas').glob('*.bin'))
# Só se embute o pacote de demonstração. A chave fica com o portador.
if len(records)==1:
 p=records[0]
 assert re.fullmatch('[a-f0-9]{64}',p.stem) and p.stat().st_size==540
 record='<script id="demo" type="application/octet-stream" data-record="'+p.stem+'">'+base64.b64encode(p.read_bytes()).decode()+'</script>'
 text=text.replace('</body>',record+'</body>')
text=text.replace('</body>','<script>\n'+(root/'carta.js').read_text().replace('</script','<\\/script')+'\n</script></body>')
text=text.replace('</html>','\n<!--\n'+ '\n'.join(p.read_text() for p in sorted((root/'licencas').glob('*.txt'))).replace('--','—')+'\n-->\n</html>')
def inline(m):
 p=m[1]
 data=(root/p).read_bytes()
 mime=mimetypes.guess_type(p)[0]
 return '"data:'+mime+';base64,'+base64.b64encode(data).decode()+'"'
text=re.sub(r'"(assets/[a-z0-9.-]+)"',inline,text)
assert 'src="assets' not in text and 'url("assets' not in text
Path(sys.argv[1] if len(sys.argv)>1 else 'Carta-2027-V2.html').write_text(text)
