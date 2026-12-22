"""Builds src/chart/engine/summerTimeData.ts from the IANA time-zone database (J68).

A browser can say how far a clock was ahead of Greenwich, but not how much of that was summer
time. This lists, for every zone, when the clocks were ahead and by how many minutes.

    pip install --target /tmp/tz tzdata
    python3 scripts/summer-time.py /tmp/tz/tzdata > src/chart/engine/summerTimeData.ts

Run it again only if the database corrects an old rule, or to go past 2037.
"""
import os
import re
import sys
import zoneinfo
from datetime import datetime, timezone

ROOT = os.path.abspath(sys.argv[1])
zoneinfo.reset_tzpath([os.path.join(ROOT, 'zoneinfo')])
FIRST = int(datetime(1900, 1, 1, tzinfo=timezone.utc).timestamp())
LAST = int(datetime(2038, 1, 1, tzinfo=timezone.utc).timestamp())
DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz'


def changes(name):
    """[start, offset, summer part] in seconds, each time either changes. A summer part under 0 is a winter the law calls the exception (Ireland)."""
    zone = zoneinfo.ZoneInfo(name)

    def state(t):
        d = datetime.fromtimestamp(t, zone)
        return int(d.utcoffset().total_seconds()), int(d.dst().total_seconds())

    out, t = [(FIRST, *state(FIRST))], FIRST
    while t < LAST:
        n = t + 86400
        if state(n) == out[-1][1:]:
            t = n
            continue
        a, b = t, n
        while b - a > 60:
            m = (a + b) // 120 * 60
            a, b = (m, b) if state(m) == out[-1][1:] else (a, m)
        out.append((b, *state(b)))
        t = b
    return out


def periods(name):
    rows = changes(name)
    exception = [i for i, r in enumerate(rows) if r[2] < 0]
    standard, out = rows[0][1], []
    for i, (start, offset, summer) in enumerate(rows):
        end = rows[i + 1][0] if i + 1 < len(rows) else LAST
        ahead = 0
        if summer > 0:
            after = next((r[1] for r in rows[i:] if r[2] == 0), standard)
            # Measured from the time in force before, so that a double summer hour counts as two.
            ahead = offset - standard
            if after != standard and offset - summer in (standard, after):
                ahead = summer
            if ahead <= 0:
                ahead = summer
        elif exception and exception[0] < i < exception[-1] and offset > rows[exception[0]][1]:
            ahead = offset - rows[exception[0]][1]
        else:
            standard = offset
        if ahead > 0:
            out.append((start, end, ahead // 60))
    return out


def b36(n):
    s = ''
    while True:
        n, r = divmod(n, 36)
        s = DIGITS[r] + s
        if not n:
            return s


def code(rows):
    out, last = [], FIRST
    for start, end, ahead in rows:
        out.append(f'{b36((start - last) // 60)}.{b36((end - start) // 60)}' + ('' if ahead == 60 else f'.{b36(ahead)}'))
        last = end
    return ' '.join(out)


with open(os.path.join(ROOT, 'zones')) as f:
    names = sorted(x.strip() for x in f if x.strip())
with open(os.path.join(ROOT, '__init__.py')) as f:
    version = re.search(r'IANA_VERSION = "(\w+)"', f.read()).group(1)
groups = {}
for name in names:
    rows = periods(name)
    if rows:
        groups.setdefault(code(rows), []).append(name)
print(f'// Made by scripts/summer-time.py from the IANA time-zone database {version}. Do not edit by hand.')
print('// One line for each set of zones with the same history, "names|periods". A period is written')
print('// "wait.length" in minutes and base 36, the wait counted from the end of the period before (the')
print('// first from 1 January 1900, UTC). A third number is the minutes ahead, when it is not 60.')
print('export const SUMMER_TIME = `' + '\n'.join(' '.join(z) + '|' + c for c, z in sorted(groups.items(), key=lambda g: g[1])) + '`')
