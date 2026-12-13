# Recorte de objetos generados sobre fondo blanco (solo si Jorge NO pasa PNG transparente).
# uso: python3 cut_v3.py src.png dst.png [glass]
import sys,numpy as np
from PIL import Image,ImageFilter
from scipy import ndimage as nd
def cut(src,dst,glass=False,shadow=165):
    im=Image.open(src).convert('RGB');a=np.asarray(im).astype(np.int16);mn=a.min(2);sat=a.max(2)-mn
    seed=np.zeros_like(mn,bool);seed[0]=seed[-1]=True;seed[:,0]=seed[:,-1]=True
    bg=nd.binary_propagation(seed,mask=(mn>(215 if glass else shadow))&(sat<(14 if glass else 26)))
    if not glass:
        cand=(mn>195)&(sat<26);l,n=nd.label(cand&~bg);idx=np.arange(1,n+1)
        if n:
            sz=nd.sum(np.ones_like(mn),l,idx);mm=nd.mean(mn,l,idx);ss=nd.mean(sat,l,idx)
            bg|=np.isin(l,idx[((mm>244)&(ss<4))|((mm>240)&(ss<5)&(sz>3000))|((sz>5000)&(ss<10))])
        bg=nd.binary_propagation(bg,mask=bg|((mn>175)&(sat<22)))
    fg=~bg;fg=nd.binary_opening(fg,iterations=1);lab,n=nd.label(fg);s2=nd.sum(fg,lab,range(1,n+1));fg=np.isin(lab,1+np.where(s2>s2.max()*.01)[0]);fg=nd.binary_erosion(fg,iterations=1)
    A=Image.fromarray((fg*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0));o=im.convert('RGBA');o.putalpha(A);o=o.crop(A.getbbox());o.save(dst);print('ok',dst)
if __name__=='__main__':cut(sys.argv[1],sys.argv[2],glass='glass' in sys.argv[3:])
