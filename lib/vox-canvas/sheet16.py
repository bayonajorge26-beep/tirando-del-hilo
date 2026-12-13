# hoja de contactos 16:9 con zona segura: python3 sheet16.py carpeta_jpg salida.jpg
import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/*.jpg'));out=sys.argv[2];cols=4;w=480;h=270
rows=(len(fs)+cols-1)//cols;S=Image.new('RGB',(cols*w,rows*(h+22)),(30,30,30));d=ImageDraw.Draw(S)
for i,f in enumerate(fs):
  im=Image.open(f).resize((w,h));x=(i%cols)*w;y=(i//cols)*(h+22);S.paste(im,(x,y))
  d.rectangle([x+200/4,y+110/4,x+w-200/4,y+h-110/4],outline=(0,255,0));d.text((x+6,y+h+4),f.split('/')[-1],fill=(255,255,255))
S.save(out,quality=88)
