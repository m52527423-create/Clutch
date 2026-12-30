NOPIC='data:image/gif;base64,R0lGODlhAQABAAAAACw='
CAT_FRAMES=[ # url, name, rarity, price
("/_blob/8772fe9c8e04e2e0e0dd369878056c8e","Ледяной кристалл","epic",12000),
("/_blob/84407d9fd98d656bf099658ea4387095","Аметист","rare",7500),
("/_blob/f8b1a0e3fcc28de87b1862528cadf8aa","Рубиновое золото","legend",20000),
("/_blob/dfe9c41a886ab4785e214b9bf8f1df51","Иней","rare",7500),
("/_blob/477571b91d5418e6c49d57985eef0366","Некромант","legend",20000),
(NOPIC,"Пламя","common",5000), # taken out of the project (owner, 27.12): only the slot stays, so the numbers of the other frames do not move
("/_blob/7a31987fab4089de034ba41daafbe525","Óни","legend",22000),
("/_blob/b6e64a10c1a7dfe34bb2e63f57f7f075","Синее пламя","epic",12000),
("/_blob/00434e38cd6656c1489845b30db76e0b","Лазурь","epic",14000),
("/_blob/b5aee1dd51e650d1ac37c5845ffad97c","Неон","rare",9000),
("/_blob/0220b1d66cf14501c75eebf643f134cc","DOX","legend",20000),
("/_blob/f1c12a9f2919a8a6b11afa891156e28b","Premium","legend",0), # not sold: worn while Premium is active
("/_blob/dd2e34669617070c41a1946fd4e5bb7b","Оковы","epic",0), # only from the weekly case (30.12), made for the banner «В цепях»: design/blender/chains
]
# frames that are no more: not in the shop, cases, gifts, inventory (the server gave their owners the coins back)
FRAME_GONE=[5]
# frames sold only in the shop: never dropped by cases
FRAME_NOCASE=[5,10,11,12]
FRAME_PREM=11
FRAME_WEEK=12
FRAMES_ON=[i for i in range(len(CAT_FRAMES)) if i not in FRAME_GONE]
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
("/_blob/87ed64564040be99fca52f1f4be085d8","Раскат","epic",14000), # the owner's picture instead of «Гуль» (27.12): 2048x316, whole
("/_blob/ca032e76c7c2f78277ebb500434f1731","Бензопила","legend",22000),
("/_blob/1ec3e679f02322c2d4ebe5a0ed4e9556","Странник","rare",9500),
("/_blob/c1d01cf5e4ee13649f735b4a957d20fd","Змей","epic",15000),
]
RAR={"common":("ОБЫЧНАЯ","#A8B0C0"),"rare":("РЕДКАЯ","#4A8CFF"),"epic":("ЭПИЧЕСКАЯ","#A35CFF"),"legend":("ЛЕГЕНДАРНАЯ","#FFB020")}
# How a frame sits on the avatar (owner, 27.12: small, like the competitor's, the bars lie on the avatar's edge, only the ornaments stick out).
# In the 360x360 picture: side of the avatar's square, its centre x and y, the avatar's corner radius in % of the side. The picture is 360/side times the avatar: 1.2–1.35.
# Frames 1, 2, 3, 6, 7, 8 are measured on the competitor's screenshot; the others follow the same rule.
FRFIT=[[288,180,180.5,10],[298,180.5,180.5,10],[283,180,180,10],[281,180.5,181,10],[270,178.5,181,10],[281,180,180,10],[280,175.5,187,10],[279,180.3,179.5,10],[290,180.5,180.5,10],[274,180,176,26],[286,180,190,10],[292,183,183,10],[286,180,180,7]]
# horizontal focus of each banner (object-position x %)
BFOC=[75,75,55,70,65,45,65,85,60,88,70,85,80]
# achievement and level banners (src/achievements.json): given by tasks, never sold or dropped
import json as _aj
_AJ = _aj.load(open('/home/claude/clutch/src/achievements.json'))
_AIDS = _aj.load(open('/home/claude/gen/achids.json'))
ACH_BANNERS = [(u, b[0], b[1], 0) for u, b in zip(_AIDS['banners'], _AJ['banners'])]
ALL_BANNERS = CAT_BANNERS + ACH_BANNERS
BFOC = BFOC + [b[2] for b in _AJ['banners']]
def frame_geo(i,A):
    s,cx,cy=FRFIT[i][:3]; W=A*360/s
    return round(A/2-cx/360*W,1), round(A/2-cy/360*W,1), round(W,1)
def frame_img(i,A,extra=""):
    l,t,w=frame_geo(i,A)
    return f'<img src="{CAT_FRAMES[i][0]}" alt="" style="position: absolute; left: {l}px; top: {t}px; width: {w}px; height: {w}px; pointer-events: none; {extra}">'
def frame_rad(i,A):
    """Corner radius of an avatar of side A under frame i: small, so the corners do not show gaps inside the frame."""
    return f'{round(A*FRFIT[i][3]/100,1):g}px'
def frame_on(i,A):
    """The player's own avatar in frame i: shop tiles, inventory, the editor's row."""
    return f'<div style="position: relative; width: {A}px; height: {A}px"><div style="position: absolute; inset: 0; border-radius: {frame_rad(i,A)}; overflow: hidden; background: linear-gradient(160deg, #2A2A30, #141416)"><img src="{{{{avShow}}}}" alt="" style="display: block; width: 100%; height: 100%; object-fit: cover"></div>{frame_img(i,A)}</div>'
def banner_style(i):
    return f"object-fit: cover; object-position: {BFOC[i]}% center"

# ---- the case of the 7th day (30.12, the owner's list): never sold, prizes and chances (%) of its own; the owner changes the chances in the settings ----
WEEK_CASE=9
WEEK_BANNER=62
WK_PRIZES=[["prem",30,"legend"],["banner",WEEK_BANNER,"epic"],["frame",FRAME_WEEK,"epic"],["nc",30,"epic"],["coin",1000,"rare"],["coin",500,"rare"],["coin",300,"common"],["case",WEEK_CASE,"common"]]
WK_W=[5,8,7,10,10,18,27,15]
assert sum(WK_W)==100
WK_ART="/_blob/497655b3131a7ddd220ac239a4449f62"
WK_CROWN="/_blob/297a7933ad7c115fece170ab5f3fe311"
WK_NICK="/_blob/376b23caf5b9eb65c129c56a641eb022"
