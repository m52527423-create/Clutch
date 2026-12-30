"""The whole pack of drawings: python3 pack.py [names] -> tgs/01_logo.tgs … 64_fall.tgs (OUT=<dir> = somewhere else).
The movement (the owner, 30.12 evening: more dynamic, the shape itself lives): rubfx.py, rubfx2.py, rubfx3.py on the rubber kit rub.py; the fire = flame.py (a flow, about 4 minutes the first time, then from the
cache FLAME=/tmp/clutch-flame.npy). OLD=1 = the version with effects only (emojifx*.py, kit fx.py). emoji20.py and emoji63.py keep the drawings, the order and the characters of the pack."""
import os, sys
from lot import save
from emoji20 import PACK, HERE
from emoji63 import PACK2
if os.environ.get('OLD'):
    from emojifx import FX; from emojifx2 import FX2; from emojifx3 import FX3; ALL = {**FX, **FX2, **FX3}
else:
    from rubfx import SMP; from rubfx2 import SMP2; from rubfx3 import SMP3; ALL = {**SMP, **SMP2, **SMP3}
N = [p[0] for p in PACK + PACK2]; assert set(N) == set(ALL), set(N) ^ set(ALL)
if __name__ == '__main__':
    d = os.environ.get('OUT', HERE + '/tgs'); os.makedirs(d, exist_ok=True)
    for i, n in enumerate(N):
        if sys.argv[1:] and n not in sys.argv[1:]: continue
        z = save(ALL[n](), f'{d}/{i + 1:02d}_{n}.tgs'); print(f'{n} {z / 1024:.1f}', end=' · ' if z <= 65536 else ' TOO BIG · ', flush=True)
