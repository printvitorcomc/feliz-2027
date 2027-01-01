"""Materiais procedurais originais do cartão. Sem fotos ou texturas de terceiros."""
from PIL import Image, ImageDraw
import math, random
import numpy as np
from scipy.ndimage import gaussian_filter
from pathlib import Path
root = Path('dist/assets')
random.seed(2027)
rng=np.random.default_rng(2027)

def field(n,scale=3):
    src=rng.normal(size=(n,n))
    out=gaussian_filter(src,scale,mode='wrap') if scale else src
    return out/(out.std()+1e-8)

def finish(a):return Image.fromarray(np.clip(a,0,255).astype(np.uint8))

# Papel cru com pequenas inclusões desiguais e fios curtos de celulose.
n=660
m=128+field(n,0)*18+field(n,.8)*8+field(n,2.2)*4+field(n,14)*4
fib=Image.new('L',(n,n),128)
p=ImageDraw.Draw(fib)
for _ in range(6300):
    x,y=random.randrange(n),random.randrange(n)
    d=random.uniform(1,12);a=random.uniform(-math.pi,math.pi)
    pix=random.choice([75,181,115,152,54,200])
    p.line([(x,y),(x+math.cos(a)*d*.5+random.random(),y+math.sin(a)*d*.5),(x+math.cos(a)*d,y+math.sin(a)*d)],fill=pix)
m+=gaussian_filter(np.array(fib).astype(float)-128,.43)*1.3
finish(m).save(root/'fibra.webp',quality=84,method=6)

# Moeda de lacre: desenho paramétrico, altura, cunhagem, rebordo, iluminação.
n=640
Y,X=np.mgrid[-1:1:complex(n),-1:1:complex(n)]
r=np.hypot(X,Y);a=np.arctan2(Y,X)
F=field(n,5)
def bump(x,c,w):return np.exp(-((x-c)/w)**2)
bound=.922+.021*np.cos(5*a+.3)+.011*np.sin(10*a)+.011*np.sin(3*a)+.006*np.sin(17*a+.2)+.005*F
height=.014*F+.0032*field(n,1)+.003*field(n,0)
height*=.19+.68*np.clip(7*(r-.74),0,1)
height+=.145*np.sqrt(np.clip((bound-r)*8,0,1))+.034*bump(r,bound-.083,.047)-.067*bump(r,.756,.023)
height+=.021*bump(r,.711,.012)+.011*bump(r,.685,.007)
height+=.053*bump(r,.05,.65)
def line(x0,y0,x1,y1):
    dx=x1-x0;dy=y1-y0
    k=np.clip(((X-x0)*dx+(Y-y0)*dy)/(dx*dx+dy*dy),0,1)
    return np.hypot(X-x0-k*dx,Y-y0-k*dy)
mark=np.ones_like(r)
def etch(d,w):
    global mark
    mark=np.minimum(mark,d/w)
ys=.157
d=np.hypot(X,Y-ys)
etch(np.maximum(abs(d-.245),Y-ys),.023)
etch(np.maximum(abs(d-.18),Y-ys),.011)
for i in range(23):
    t=(i+1)*math.pi/24
    length=(.613 if i==11 else .55 if i%3==2 else .442 if i%2 else .39)+.064*math.sin(t)
    etch(line(.307*math.cos(t),ys-.307*math.sin(t),length*math.cos(t),ys-length*math.sin(t)),.015 if i%3!=2 else .021)
for dy,span,wd in [(ys,.533,.022),(.25,.416,.015),(.339,.282,.014),(.415,.118,.012)]:
    etch(line(-span,dy,span,dy),wd)
for px,py,sz in [(-.43,-.324,.034),(.43,-.324,.034),(0,.514,.032)]:
    etch(np.abs(X-px)+np.abs(Y-py)*.57,sz)
for i in range(48):
    t=i*math.pi/24
    etch(np.hypot(X-.639*math.cos(t),Y-.639*math.sin(t)),.008 if i%4 else .014)
height+=.032*np.exp(-mark**2)-.009*np.exp(-((mark-1.55)/.61)**2)
dy,dx=np.gradient(gaussian_filter(height,1.3),2/n)
norm=np.sqrt(dx**2+dy**2+1)
lx=(.61*dx+.56*dy+.55)/norm
D=np.maximum(0,lx*.92+.12)
spec=(.16*dx+.32*dy+.926)/norm
high=np.clip(spec,0,1)**33
sec=np.clip((-.39*dx-.34*dy+.848)/norm,0,1)**34
h=field(n,.4)*5+field(n,1.2)*2
base=.49+.43*D+.12*F*.15-.16*X-.08*Y+.055*np.sin(6*a+r*5)
base-=.26*bump(r,.756,.026)+.24*bump(mark,1.36,.72)
base+=.28*bump(mark,.012,1)
colour=np.empty((n,n,4))
for i,(b,hi,k) in enumerate([(248,94,93),(186,100,86),(99,112,64)]):
    colour[:,:,i]=b*base+hi*high+k*sec+h+(-33+29*D)*(i*.44)
colour[:,:,3]=255*np.clip((bound-r)*105,0,1)
finish(colour).save(root/'lacre.webp',quality=95,method=6)

# Gravura de um vale em curvas de nível, no rodapé do envelope.
def ribbon(x,layer):
    return 501+39*math.sin(x/217-1.3+layer*.3)+26*math.cos(x/128+layer*.1)+layer*4
def pt(x):return f'{x:.2f}'
s=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 620" fill="none">',
'''<defs><linearGradient id="f"><stop stop-color="#a56e27"/><stop offset=".22" stop-color="#dfbb6b"/><stop offset=".53" stop-color="#a97226"/><stop offset=".81" stop-color="#d7a64d"/><stop offset="1" stop-color="#945f24"/></linearGradient></defs><g stroke="url(#f)">''']
for i in range(0,24):
    coords=[(x,ribbon(x,i)+11*math.cos(x/136+.02*i)+(.028*i**2)) for x in range(-5,1010,6)]
    path="M"+" ".join(str(x)+" "+pt(y) for x,y in coords)
    s.append(f'<path d="{path}" stroke-width="{1.7 if i%6==0 else 1}" opacity="{.85-i*.019:.3f}"/>')
for x in [58,85,183,213,268,306,460,509,631,682,713,809,925,956]:
    y=random.uniform(391,469)
    if 361<x<650:y+=55
    L=random.uniform(4,10)
    s.append(f'<path d="M{x} {pt(y-L)}q1 {pt(L)} {pt(.74*L)} {pt(L)}q-{pt(.74*L)} 1 -{pt(.74*L)} {pt(L)}q-1 -{pt(L)} -{pt(.74*L)} -{pt(L)}q{pt(.74*L)} 0 {pt(.74*L)} -{pt(L)}Z" fill="#be944b" stroke="none"/>')
s.append('</g></svg>')
(root/'vale.svg').write_text(''.join(s))

