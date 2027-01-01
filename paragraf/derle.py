"""Paragraf Laboratuvarı parçalarını android/index.template.html içine yerleştirir ve index.html dosyasını üretir.
Kullanım: python3 paragraf/derle.py            (yazar)
          python3 paragraf/derle.py --denetle  (yalnız karşılaştırır, fark varsa 1 ile çıkar)"""
import pathlib, re, sys

KOK = pathlib.Path(__file__).resolve().parent.parent
oku = lambda ad: (KOK / 'paragraf' / ad).read_text(encoding='utf-8')
BAS, SON = '<!-- PARAGRAF:{}:BAS (paragraf/ klasöründen üretilir, burada düzenleme) -->', '<!-- PARAGRAF:{}:SON -->'


def yerlestir(s, ad, icerik):
    b, e = BAS.format(ad), SON.format(ad)
    assert s.count(b) == 1 and s.count(e) == 1, f'{ad} işareti bulunamadı'
    i, j = s.index(b) + len(b), s.index(e)
    return s[:i] + '\n' + icerik.strip() + '\n' + s[j:]


def guclendir(css):
    # Hayat'ın tema kuralları (:root[data-skin] button gibi) modülün düğmelerini ezmesin diye seçicilere aynı ağırlık eklenir
    def kural(m):
        ham = m.group(1)
        if ham.strip().startswith('@'):
            return m.group(0)
        bas = ham[:len(ham) - len(ham.lstrip())]
        sec = re.split(r',(?![^(]*\))', ham.strip())
        return bas + ','.join(x if x.startswith(':root') else ':root:root ' + x for x in sec) + '{'
    return re.sub(r'([^{}]+)\{', kural, css)


def uret():
    css = re.sub(r'/\*.*?\*/', '', oku('paragraf.css'), flags=re.S)
    css = guclendir(re.sub(r'\n\s*', '\n', css).strip())
    js = '\n'.join(oku(a).strip() for a in ('sabit.js', 'veri.js', 'depo.js', 'demo.js', 'cizim.js', 'rota.js', 'gorsel.js', 'zip.js', 'ekran.js',
                                          'duzen.js', 'aktar.js', 'depolama.js', 'yedek.js', 'gemini.js', 'basla.js'))
    assert '</script' not in js.lower() and '</style' not in css.lower()
    t = (KOK / 'android/index.template.html').read_text(encoding='utf-8')
    t = yerlestir(t, 'STIL', f'<style>\n{css}\n</style>')
    t = yerlestir(t, 'GOVDE', f"<script>\n(function(){{'use strict';const K=window.__hayatParagraf;delete window.__hayatParagraf;if(!K)return;\n{js}\n}})();\n</script>")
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
        sys.exit('index.html güncel değil: python3 paragraf/derle.py çalıştır')
