import glob,re
RULE='img[src*="dadc7e09f421"]{filter: grayscale(1) brightness(2.6) contrast(1.35) !important}'
files=glob.glob('/home/claude/clutch-bg/project/*.dc.html')+['/home/claude/gen/Welcome.final.html','/home/claude/gen/ProfileFinal.html']
n=0
for f in files:
    try: s=open(f).read()
    except FileNotFoundError: continue
    if RULE in s: continue
    if '<helmet>' not in s: print('no helmet',f); continue
    if re.search(r'<helmet>.*?<style>',s,re.S) and s.index('<style>')<s.index('</helmet>'):
        s=s.replace('<style>','<style>\n'+RULE,1)
    else:
        s=s.replace('<helmet>','<helmet>\n<style>'+RULE+'</style>',1)
    open(f,'w').write(s); n+=1
print(n)
