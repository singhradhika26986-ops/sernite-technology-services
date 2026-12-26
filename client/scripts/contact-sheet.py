from pathlib import Path
import json
from PIL import Image, ImageDraw, ImageFont
root=Path(__file__).resolve().parents[2]
docs=root/'docs'
pages=json.loads((docs/'page-status.json').read_text(encoding='utf-8'))
fontdir=Path('C:/Windows/Fonts')
def font(name,size):
    try: return ImageFont.truetype(str(fontdir/name),size)
    except OSError: return ImageFont.load_default(size=size)
title=font('segoeuib.ttf',34)
label=font('segoeuib.ttf',15)
small=font('segoeui.ttf',13)
w,h,g,margin,top=320,200,14,24,100
canvas=Image.new('RGB',(margin*2+5*w+4*g,top+6*(h+51+g)+margin),'#f1f3fa')
draw=ImageDraw.Draw(canvas)
draw.text((margin,16),'Sernite | 30 page previews',font=title,fill='#19243a')
draw.text((margin,63),'Local evaluation · 13 implemented · 12 partial · 5 pending',font=small,fill='#53617a')
colors={'Implemented':'#17613c','Partial':'#775012','Pending':'#8a2534'}
for i,p in enumerate(pages):
    x=margin+(i%5)*(w+g)
    y=top+(i//5)*(h+51+g)
    im=Image.open(docs/'screenshots'/'desktop'/p['image']).convert('RGB')
    im=im.crop((0,0,im.width,min(im.height,round(im.width*h/w))))
    im=im.resize((w,h),Image.Resampling.LANCZOS)
    canvas.paste(im,(x,y))
    draw.rectangle((x,y+h,x+w,y+h+51),fill='white')
    text=f"{p['number']:02d}  {p['title']}"
    while draw.textlength(text,font=label)>w-16: text=text[:-2]+'…'
    draw.text((x+8,y+h+3),text,font=label,fill='#19243a')
    draw.text((x+8,y+h+25),p['status'],font=small,fill=colors[p['status']])
canvas.save(docs/'sernite-30-page-overview.png')
print('Saved 30-page overview.')
