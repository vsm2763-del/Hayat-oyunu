"""Test görsellerini üretir: gerçek soru, gerçek kullanıcı görseli yok. python3 paragraf/test/gorsel_uret.py"""
from PIL import Image,ImageDraw,ImageFont
import os,glob,random
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'gorsel');os.makedirs(D,exist_ok=True);y=lambda a:os.path.join(D,a)
F=next((f for p in('/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf','/usr/share/fonts/**/*erif*egular*.ttf','/usr/share/fonts/**/*.ttf')for f in glob.glob(p,recursive=True)),None)
yz=lambda n:ImageFont.truetype(F,n) if F else ImageFont.load_default()
T='Bir kitabı ikinci kez okumak, aynı ırmağa yeniden girmeye benzer. Cümleler yerinde durur, sayfalar değişmemiştir; fakat okur, aradan geçen yıllarda başka biri olmuştur. İlk okuyuşta üzerinde durmadan geçtiği bir satır bu kez onu saatlerce düşündürebilir.'.split()
def sayfa(no,w=1240,h=1500,b=34):
    i=Image.new('RGB',(w,h),'#fffdf9');d=ImageDraw.Draw(i);d.rectangle((0,0,w,70),fill='#b4521c');d.text((60,16),f'TEST SORUSU {no}',font=yz(30),fill='white');x,yy=70,120
    for k in T*3:
        g=d.textlength(k+' ',font=yz(b))
        if x+g>w-60:x=70;yy+=int(b*1.55)
        d.text((x,yy),k,font=yz(b),fill='#231f20');x+=g
    for n,s in enumerate('ABCDE'):d.text((90,yy+90+n*60),f'{s}) Şık metni {no}{s}',font=yz(b),fill='#231f20')
    return i
for n in range(1,9):sayfa(n,900,1000,26).save(y(f'soru{n}.png'))
sayfa('uzun').save(y('paragraf.png'));sayfa('webp').save(y('paragraf.webp'),quality=92)
# telefon fotoğrafı gibi: yan kaydedilmiş, EXIF'te yön 6, cihaz adı ve konum var
i=sayfa('jpg').rotate(90,expand=True);e=Image.Exif();e[0x112]=6;e[0x10f]='GIZLI-CIHAZ';g=e.get_ifd(0x8825);g[1]='N';g[2]=(41.0,1.0,2.0);i.save(y('yan-exif.jpg'),quality=90,exif=e)
# küçük yazı: 15 piksellik metin
sayfa('kucuk',1000,1400,15).save(y('kucuk-yazi.png'))
# koordinat denetimi: 1600x1200, 100 piksellik karelerin her biri ayrı renkte; renk konumu söyler
i=Image.new('RGB',(1600,1200));p=i.load()
for a in range(1600):
    for c in range(1200):p[a,c]=(20+a//100*14,20+c//100*18,128)
i.save(y('kareler.png'))
b=open(y('paragraf.png'),'rb').read();open(y('yarim.png'),'wb').write(b[:len(b)//2])
open(y('bozuk.png'),'wb').write(b[:600]+bytes(random.Random(1).randrange(256) for _ in range(4000))+b[-64:])
Image.new('1',(7000,6000)).save(y('dev.png'))
open(y('ornek.heic'),'wb').write(b'\0\0\0\x18ftypheic\0\0\0\0mif1heic'+bytes(200))
open(y('metin.png'),'wb').write('bu bir görsel değil'.encode());open(y('belge.pdf'),'wb').write(b'%PDF-1.4\n'+bytes(80))
