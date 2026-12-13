import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob('prev/*.jpg'));out=sys.argv[1];cols=4
ims=[Image.open(f).resize((480,270)) for f in fs];rows=(len(ims)+cols-1)//cols
s=Image.new('RGB',(480*cols,270*rows));d=ImageDraw.Draw(s)
for i,(f,im) in enumerate(zip(fs,ims)):
    s.paste(im,((i%cols)*480,(i//cols)*270));d.text(((i%cols)*480+6,(i//cols)*270+4),f[6:-4],fill=(255,255,0))
s.save(out,quality=80)
