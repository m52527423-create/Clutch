CAT_FRAMES=[ # url, name, rarity, price
("/_blob/8772fe9c8e04e2e0e0dd369878056c8e","Ледяной кристалл","epic",12000),
("/_blob/84407d9fd98d656bf099658ea4387095","Аметист","rare",7500),
("/_blob/f8b1a0e3fcc28de87b1862528cadf8aa","Рубиновое золото","legend",20000),
("/_blob/dfe9c41a886ab4785e214b9bf8f1df51","Иней","rare",7500),
("/_blob/477571b91d5418e6c49d57985eef0366","Некромант","legend",20000),
("/_blob/03cda0ce6869548023b90ba0867f729b","Пламя","common",5000),
("/_blob/7a31987fab4089de034ba41daafbe525","Óни","legend",22000),
("/_blob/b6e64a10c1a7dfe34bb2e63f57f7f075","Синее пламя","epic",12000),
("/_blob/00434e38cd6656c1489845b30db76e0b","Лазурь","epic",14000),
("/_blob/b5aee1dd51e650d1ac37c5845ffad97c","Неон","rare",9000),
("/_blob/0220b1d66cf14501c75eebf643f134cc","DOX","legend",20000),
("/_blob/f1c12a9f2919a8a6b11afa891156e28b","Premium","legend",0), # not sold: worn while Premium is active
]
# frames sold only in the shop: never dropped by cases
FRAME_NOCASE=[10,11]
FRAME_PREM=11
CAT_BANNERS=[ # 1600x400, upscaled x4 (Real-ESRGAN), subject on the right
("/_blob/f46e60b12adee3bea05fdc9a65ede604","Глубина","rare",9000),
("/_blob/63b2bf74ce7d0d1da0d492a93f8b4854","Кицунэ","epic",14000),
("/_blob/ec8598c66c8faecc6df776597fbe3539","Позывной","epic",12500),
("/_blob/e8fbfbfeeb376f653ce1875c05933c56","Взгляд","rare",9000),
("/_blob/9933d0b6ecca077737d81de4a2afb504","Самоцвет","legend",20000),
("/_blob/49a4a59daa829181b504358a5162e452","Скульптор","common",6000),
("/_blob/86e2a61c8bb3b158f282a70e4e63de5d","Проклятие","epic",14000),
("/_blob/97e3f5d1755af522fe0f634749f24b9f","Приговор","legend",20000),
("/_blob/7f6d5dcafc3e32f1ac53a99861e08c12","Тень","rare",9000),
("/_blob/af850be886d6fc1c9561b69e539a6cfb","Гуль","epic",14000),
("/_blob/ca032e76c7c2f78277ebb500434f1731","Бензопила","legend",22000),
("/_blob/1ec3e679f02322c2d4ebe5a0ed4e9556","Странник","rare",9500),
("/_blob/c1d01cf5e4ee13649f735b4a957d20fd","Змей","epic",15000),
]
RAR={"common":("ОБЫЧНАЯ","#A8B0C0"),"rare":("РЕДКАЯ","#4A8CFF"),"epic":("ЭПИЧЕСКАЯ","#A35CFF"),"legend":("ЛЕГЕНДАРНАЯ","#FFB020")}
# avatar opening of each frame image (360x360): side, centre x, centre y
FRFIT=[[261.4,179.5,178.5],[243.0,180.0,181.0],[225.7,179.5,175.5],[272.2,179.0,179.0],[210.6,180.5,177.5],[233.3,172.0,167.0],[216.0,172.5,191.5],[222.5,180.0,178.0],[283.0,179.0,178.0],[200.3,181.5,161.0],[252.0,180.0,190.0],[253.8,185.5,185.7]]
# horizontal focus of each banner (object-position x %)
BFOC=[75,75,55,70,65,45,65,85,60,80,70,85,80]
# achievement and level banners (src/achievements.json): given by tasks, never sold or dropped
import json as _aj
_AJ = _aj.load(open('/home/claude/clutch/src/achievements.json'))
_AIDS = _aj.load(open('/home/claude/gen/achids.json'))
ACH_BANNERS = [(u, b[0], b[1], 0) for u, b in zip(_AIDS['banners'], _AJ['banners'])]
ALL_BANNERS = CAT_BANNERS + ACH_BANNERS
BFOC = BFOC + [b[2] for b in _AJ['banners']]
def frame_geo(i,A):
    s,cx,cy=FRFIT[i]; W=A*360/s
    return round(A/2-cx/360*W,1), round(A/2-cy/360*W,1), round(W,1)
def frame_img(i,A,extra=""):
    l,t,w=frame_geo(i,A)
    return f'<img src="{CAT_FRAMES[i][0]}" alt="" style="position: absolute; left: {l}px; top: {t}px; width: {w}px; height: {w}px; pointer-events: none; {extra}">'
def banner_style(i):
    return f"object-fit: cover; object-position: {BFOC[i]}% center"
