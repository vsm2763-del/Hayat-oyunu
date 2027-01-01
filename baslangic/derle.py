"""Başlangıç ekranını android/index.template.html içine yerleştirir ve index.html dosyasını üretir.
Kullanım: python3 baslangic/derle.py            (yazar)
          python3 baslangic/derle.py --denetle  (yalnız karşılaştırır, fark varsa 1 ile çıkar)"""
import json, pathlib, re, sys

KOK = pathlib.Path(__file__).resolve().parent.parent
oku = lambda ad: (KOK / 'baslangic' / ad).read_text(encoding='utf-8')
BAS, SON = '<!-- BASLANGIC:{}:BAS (baslangic/ klasöründen üretilir, burada düzenleme) -->', '<!-- BASLANGIC:{}:SON -->'


def yerlestir(s, ad, icerik):
    b, e = BAS.format(ad), SON.format(ad)
    assert s.count(b) == 1 and s.count(e) == 1, f'{ad} işareti bulunamadı'
    i, j = s.index(b) + len(b), s.index(e)
    return s[:i] + '\n' + icerik.strip() + '\n' + s[j:]


def uret():
    css = re.sub(r'\n\s*', '\n', re.sub(r'/\*.*?\*/', '', oku('baslangic.css'), flags=re.S)).strip()
    js = oku('sahne.js') + oku('ekran.js')
    assert '</script' not in (js + oku('oturum.js')).lower() and '</style' not in css.lower()
    t = (KOK / 'android/index.template.html').read_text(encoding='utf-8')
    # karar sayfa çizilmeden önce, ekran gövdenin en başında: ağır bölümler yüklenirken bile görünür ve dokunulabilir
    t = yerlestir(t, 'KABUK', f"<style>\n{oku('kabuk.css').strip()}\n</style>\n<script>\n{oku('oturum.js').strip()}\n</script>")
    t = yerlestir(t, 'GOVDE', f"<script>\n(function(){{'use strict';\nconst CSS_B={json.dumps(css, ensure_ascii=False)};\n{js.strip()}\n}})();\n</script>\n"
                  "<script>if(!window.__baslangic)document.documentElement.removeAttribute('data-basla')</script>")
    t = yerlestir(t, 'HAZIR', '<script>if(window.__baslangic)window.__baslangic.hazir()</script>')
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
        sys.exit('index.html güncel değil: python3 baslangic/derle.py çalıştır')
