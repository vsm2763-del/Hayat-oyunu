"""Ofis parçalarını android/index.template.html içine yerleştirir ve index.html dosyasını üretir.
Kullanım: python3 ofis/derle.py            (yazar)
          python3 ofis/derle.py --denetle  (yalnız karşılaştırır, fark varsa 1 ile çıkar)"""
import json, pathlib, re, sys

KOK = pathlib.Path(__file__).resolve().parent.parent
oku = lambda ad: (KOK / 'ofis' / ad).read_text(encoding='utf-8')
BAS, SON = '<!-- OFIS:{}:BAS (ofis/ klasöründen üretilir, burada düzenleme) -->', '<!-- OFIS:{}:SON -->'


def yerlestir(s, ad, icerik):
    b, e = BAS.format(ad), SON.format(ad)
    assert s.count(b) == 1 and s.count(e) == 1, f'{ad} işareti bulunamadı'
    i, j = s.index(b) + len(b), s.index(e)
    return s[:i] + '\n' + icerik.strip() + '\n' + s[j:]


def uret():
    css = re.sub(r'/\*.*?\*/', '', oku('ofis.css'), flags=re.S)
    css = re.sub(r'\n\s*', '\n', css).strip()
    js = '\n'.join(oku(a) for a in ('kayit.js', 'veri.js', 'demo.js', 'ekran.js'))
    assert '</script' not in js.lower() and '</style' not in css.lower()
    # Sayfa çizilmeden önce çalışır; Hayat'ın bir an görünüp kaybolmasını önler.
    bas = f'''<style>
{oku('kabuk.css').strip()}
</style>
<script>try{{var _p=localStorage.getItem('hayat-oyun-active')||'p1';document.documentElement.dataset.alan=localStorage.getItem('ofis-alan'+(_p==='p1'?'':'@'+_p))==='ofis'?'ofis':'hayat'}}catch(e){{}}</script>'''
    govde = f'''<script>
(function(){{'use strict';
const OFIS_CSS={json.dumps(css, ensure_ascii=False)};
{js.strip()}
}})();
</script>
<script>if(!window.__ofisHazir){{document.documentElement.dataset.alan='hayat';var _o=document.getElementById('ofis');if(_o)_o.remove()}}</script>'''
    t = (KOK / 'android/index.template.html').read_text(encoding='utf-8')
    t = yerlestir(yerlestir(t, 'KABUK', bas), 'GOVDE', govde)
    assert t.count('__CAL__') == 1
    return t, t.replace('__CAL__', '[]')


if __name__ == '__main__':
    fark = False
    for yol, yeni in zip(('android/index.template.html', 'index.html'), uret()):
        p = KOK / yol
        if p.read_text(encoding='utf-8') != yeni:
            fark = True
            if '--denetle' not in sys.argv:
                p.write_text(yeni, encoding='utf-8')
                print('yazıldı:', yol)
    if '--denetle' in sys.argv and fark:
        sys.exit('index.html güncel değil: python3 ofis/derle.py çalıştır')
