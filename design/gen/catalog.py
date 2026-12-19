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
]
CAT_BANNERS=[
("/_blob/3d9e7bfba0ff47e3e8079497c6c47ada","Глубина","rare",9000),
("/_blob/e1ca6505e1a0d5ac2259036e01fa850b","Кицунэ","epic",14000),
("/_blob/0db3612dd6deb30c70185df430361ca8","Позывной","epic",12500),
("/_blob/d831b4d48fe84a2429ff5bdffaf7dc05","Взгляд","rare",9000),
("/_blob/15b1b9f37d6202023b45b85fd355e609","Самоцвет","legend",20000),
("/_blob/ba3766c551ada9f695f93d291b346b15","Скульптор","common",6000),
]
RAR={"common":("ОБЫЧНАЯ","#A8B0C0"),"rare":("РЕДКАЯ","#4A8CFF"),"epic":("ЭПИЧЕСКАЯ","#A35CFF"),"legend":("ЛЕГЕНДАРНАЯ","#FFB020")}
# avatar opening of each frame image (360x360): side, centre x, centre y
FRFIT=[[261.4,179.5,178.5],[243.0,180.0,181.0],[225.7,179.5,175.5],[272.2,179.0,179.0],[210.6,180.5,177.5],[233.3,172.0,167.0],[216.0,172.5,191.5],[222.5,180.0,178.0],[283.0,179.0,178.0],[200.3,181.5,161.0]]
# horizontal focus of each banner (object-position x %) and zoom to hide baked edges
BFOC=[78,86,74,80,70,76]
def frame_geo(i,A):
    s,cx,cy=FRFIT[i]; W=A*360/s
    return round(A/2-cx/360*W,1), round(A/2-cy/360*W,1), round(W,1)
def frame_img(i,A,extra=""):
    l,t,w=frame_geo(i,A)
    return f'<img src="{CAT_FRAMES[i][0]}" alt="" style="position: absolute; left: {l}px; top: {t}px; width: {w}px; height: {w}px; pointer-events: none; {extra}">'
def banner_style(i):
    return f"object-fit: cover; object-position: {BFOC[i]}% center; transform: scale(1.04); transform-origin: {BFOC[i]}% center"
