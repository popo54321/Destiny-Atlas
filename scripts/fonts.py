"""The app's own copy of its fonts (HANDOVER "Fonts"), so no page asks another site for anything.

Run by hand after adding Chinese or Japanese text (src/fonts/fonts.test.ts says when), with internet:
    pip install fonttools brotli && python3 scripts/fonts.py

Writes src/fonts/: Google Fonts' files for the Thai and Latin letters as they are, Noto Serif SC cut down
to the characters the app uses, fonts.css, and characters.txt, the list the test reads. All four fonts
are under the SIL Open Font License, which allows this.
"""
import collections, io, pathlib, re, urllib.request
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = pathlib.Path(__file__).parent.parent
OUT = ROOT / 'src/fonts'
CSS = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;600&family=Noto+Serif:wght@600&family=Mitr:wght@400;500;600&display=swap'
SC = 'https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifsc/NotoSerifSC%5Bwght%5D.ttf'
KEEP = ('thai', 'latin', 'latin-ext')
# Characters used in the most files first, so an ordinary page needs only the small first part.
PARTS = (300, 900)


def get(url):
    # Google gives woff2 files only to a browser it knows.
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36'})
    return urllib.request.urlopen(req).read()


def faces_of(family, weights, file, letters):
    # A face for each weight, as Google writes them: a weight in between then takes the nearest one.
    return [f"@font-face {{ font-family: '{family}'; font-weight: {w}; font-display: swap; src: url('./{file}') format('woff2'); unicode-range: {letters}; }}" for w in weights]


for old in OUT.glob('*.woff2'):
    old.unlink()
css = ['/* Written by scripts/fonts.py: change it there. */']

# Thai and Latin: one file may serve several weights.
faces = {}
for name, face in re.findall(r'/\* ([\w-]+) \*/\n@font-face \{(.*?)\}', get(CSS).decode(), re.S):
    if name not in KEEP:
        continue
    family, weight, url, letters = (re.search(p, face).group(1) for p in (r"family: '(.+?)'", r'weight: (\d+)', r'url\((.+?)\)', r'unicode-range: (.+?);'))
    faces.setdefault(url, (family, name, letters, []))[3].append(weight)
for url, (family, name, letters, weights) in faces.items():
    file = f"{family.lower().replace(' ', '')}-{name}-{weights[0]}.woff2"
    (OUT / file).write_bytes(get(url))
    css += faces_of(family, weights, file, letters)

# Chinese characters and Japanese kana: those in the app's texts and in the calendar library's.
used = collections.Counter()
texts = [p for p in ROOT.glob('src/**/*.ts*') if '.test.' not in p.name] + list(ROOT.glob('node_modules/lunar-typescript/dist/**/*.js'))
for p in texts:
    used.update({c for c in p.read_text() if re.match('[\u2e80-\u9fff\uf900-\ufaff\U00020000-\U0003ffff]', c)})
(OUT / 'characters.txt').write_text(''.join(sorted(used)) + '\n')
source = get(SC)
has = TTFont(io.BytesIO(source)).getBestCmap()
order = [ord(c) for c, _ in sorted(used.items(), key=lambda x: (-x[1], x[0])) if ord(c) in has]
cuts = [0, *PARTS, len(order)]
for k in range(len(cuts) - 1):
    letters = sorted(order[cuts[k]:cuts[k + 1]] + (list(range(0x20, 0x7F)) if k == 0 else []))
    # The names hold the licence, which must travel with the font.
    options = subset.Options(flavor='woff2', layout_features=['*'], name_IDs=['*'])
    font = TTFont(io.BytesIO(source))
    cut = subset.Subsetter(options)
    cut.populate(unicodes=letters)
    cut.subset(font)
    font = instancer.instantiateVariableFont(font, {'wght': (400, 700)})
    file = f'notoserifsc-{k + 1}.woff2'
    subset.save_font(font, str(OUT / file), options)
    css += faces_of('Noto Serif SC', (400, 600, 700), file, ', '.join(f'U+{c:X}' for c in letters))

(OUT / 'fonts.css').write_text('\n'.join(css) + '\n')
