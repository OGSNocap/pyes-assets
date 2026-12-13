
import os, sys, random, subprocess, shutil, requests
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
WD='/tmp/w'; os.makedirs(WD,exist_ok=True); os.chdir(WD)
try: import imageio_ffmpeg
except ImportError:
    subprocess.run([sys.executable,'-m','pip','install','-q','imageio-ffmpeg'],capture_output=True); import imageio_ffmpeg
FF=imageio_ffmpeg.get_ffmpeg_exe()
SRC={'photoD.png':'https://d8j0ntlcm91z4.cloudfront.net/user_3NLy3t1iiNhlnIAJaed0Ckx7MAX/hf_20261212_150059_d8d40424-390e-434b-b8ff-7af40d83d1cc.png',
 'ws.ttf':'https://github.com/google/fonts/raw/main/ofl/worksans/WorkSans%5Bwght%5D.ttf','is.ttf':'https://github.com/google/fonts/raw/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf',
 'logo.png':'https://raw.githubusercontent.com/OGSNocap/pyes-assets/main/ads/logo.png',
 'p2.mp4':'https://v15-kling.klingai.com/bs2/upload-ylab-stunt-sgp/01124fa7-a251-4cbb-8cb9-44aae4dcc537-wM_lPKzHqsEY5wPV3I7JCA-output.mp4?x-kcdn-pid=112372',
 'p1.mp4':'https://v15-kling.klingai.com/bs2/upload-ylab-stunt-sgp/89c5d8c9-2072-4df0-8275-ed170aaeff1f-9n9WiBSe2Z9vxl8yuCfXwQ-output.mp4?x-kcdn-pid=112372'}
def need(*ns):
    for n in ns:
        if not os.path.exists(n): open(n,'wb').write(requests.get(SRC[n],timeout=120,headers={'Referer':'https://kling.ai/'}).content)
W,H=1080,1920; FPS=30; CREAM=(244,237,225); GREEN=(13,32,16); ORANGE=(246,160,7)
SIZES=['110 p','520 p','1014 p']
def F(n,s,w=None):
    need(n+'.ttf'); f=ImageFont.truetype(n+'.ttf',s)
    if w:
        try: f.set_variation_by_axes([w])
        except Exception: pass
    return f
def bg():
    im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im)
    for y in range(H): t=y/H; d.line([(0,y),(W,y)],fill=tuple(int(a*(1-t)+b*t) for a,b in zip((247,241,231),(234,222,203))))
    return im
def eo(t): t=max(0,min(1,t)); return 1-(1-t)**3
def eb(t,s=1.4): t=max(0,min(1,t)); t-=1; return t*t*((s+1)*t+s)+1
def run(c):
    r=subprocess.run([FF,'-y','-v','error','-threads','2']+c,capture_output=True,text=True)
    if r.returncode: print(r.stderr[-800:])
X=['-an','-c:v','libx264','-preset','veryfast','-threads','2','-crf','19','-pix_fmt','yuv420p','-r','30','-video_track_timescale','15360']
def enc(d,out): run(['-framerate','30','-i',d+'/%04d.jpg','-vf','format=yuv420p,setsar=1']+X+[out]); shutil.rmtree(d,ignore_errors=True)
def board():
    need('photoD.png'); BW,BH=900,1200; ph=Image.open('photoD.png').convert('RGB'); sc=max(BW/ph.width,BH/ph.height)
    ph=ph.resize((round(ph.width*sc),round(ph.height*sc)),Image.LANCZOS); return ph.crop(((ph.width-BW)//2,(ph.height-BH)//2,(ph.width-BW)//2+BW,(ph.height-BH)//2+BH))
LOOK=("scale=1120:-2,crop=1080:1920:x='20+8*sin(t*1.7)+4*sin(t*4.3)':y='(ih-1920)/2+6*sin(t*1.3)+3*cos(t*3.7)',gblur=sigma=0.6,"
      "eq=saturation=0.9:contrast=0.96:gamma=1.02,colorbalance=rs=0.03:bs=-0.03:rm=0.02:bm=-0.02,noise=alls=9:allf=t,vignette=PI/6")
def cap2(lines,name,y,size=66):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im); f=F('ws',size,800); yy=y
    for ln in lines:
        w=d.textlength(ln,font=f); d.text(((W-w)/2+3,yy+5),ln,font=f,fill=(0,0,0,90))
        d.text(((W-w)/2,yy),ln,font=f,fill=(255,255,255),stroke_width=6,stroke_fill=(15,15,15)); yy+=int(size*1.25)
    im.save(name)
step=sys.argv[1]
if step=='A':
    need('p1.mp4'); cap2(['Les fêtes…'],'k1.png',1230); cap2(['Son anniversaire…'],'k2.png',1230); cap2(['La Saint-Valentin…'],'k3.png',1230)
    cap2(['Qu’est-ce que je pourrais','bien offrir à mamie ?'],'k4.png',1200)
    en=["between(t,0.2,1.0)","between(t,1.0,1.8)","between(t,1.8,2.6)","gte(t,2.6)"]
    fc=f"[0:v]scale=1080:1934,crop=1080:1920,{LOOK},fps=30,setsar=1[v0];"
    for i in range(4): fc+=f"[v{i}][{i+1}:v]overlay=0:0:enable='{en[i]}'[v{i+1}];"
    run(['-ss','1.0','-t','6.6','-i','p1.mp4','-i','k1.png','-i','k2.png','-i','k3.png','-i','k4.png','-filter_complex',fc+"[v4]format=yuv420p[v]",'-map','[v]']+X+['A.mp4'])
if step=='B':
    need('p2.mp4'); cap2(['Puis j’ai trouvé','LE cadeau.'],'k5.png',1200)
    run(['-ss','2.2','-t','6.0','-i','p2.mp4','-i','k5.png','-filter_complex',f"[0:v]scale=1080:1934,crop=1080:1920,{LOOK},fps=30,setsar=1[v0];[v0][1:v]overlay=0:0:enable='between(t,1.1,5.55)',format=yuv420p[v]",'-map','[v]']+X+['B.mp4'])
if step.startswith('xf'):
    _,a,b,out,trans,dur,off=step.split('|')
    fc=f"[0:v]settb=AVTB,fps=30,format=yuv420p,setsar=1[a];[1:v]settb=AVTB,fps=30,format=yuv420p,setsar=1[b];[a][b]xfade=transition={trans}:duration={dur}:offset={off}[v]"
    run(['-i',a,'-i',b,'-filter_complex',fc,'-map','[v]','-an','-c:v','libx264','-preset','veryfast','-threads','2','-crf','18','-pix_fmt','yuv420p','-r','30',out])

if step=='pz':
    COLS,ROWS,CELL,M,R=6,8,150,40,25; BW,BH=900,1200; BX=(W-BW)//2; BY=360; ph=board()
    pad=Image.new('RGB',(BW+2*M,BH+2*M),(200,190,170)); pad.paste(ph,(M,M)); random.seed(7)
    Hh=[[random.choice([1,-1]) for c in range(COLS)] for r in range(ROWS-1)]; Vv=[[random.choice([1,-1]) for c in range(COLS-1)] for r in range(ROWS)]
    S=2; SZ=CELL+2*M
    def mask(r,c):
        m=Image.new('L',(SZ*S,SZ*S),0); d=ImageDraw.Draw(m); d.rectangle([M*S,M*S,(M+CELL)*S-1,(M+CELL)*S-1],fill=255); cx=cy=M+CELL/2; sd=[]
        if r>0: sd.append(('t',-Hh[r-1][c]))
        if r<ROWS-1: sd.append(('b',Hh[r][c]))
        if c>0: sd.append(('l',-Vv[r][c-1]))
        if c<COLS-1: sd.append(('r',Vv[r][c]))
        for s,v in sd:
            off=R*0.75*v; x,y={'t':(cx,M-off),'b':(cx,M+CELL+off),'l':(M-off,cy),'r':(M+CELL+off,cy)}[s]
            d.ellipse([(x-R)*S,(y-R)*S,(x+R)*S,(y+R)*S],fill=255 if v>0 else 0)
        return m.resize((SZ,SZ),Image.LANCZOS)
    PC={};SH={}
    for r in range(ROWS):
        for c in range(COLS):
            mk=mask(r,c); img=pad.crop((c*CELL,r*CELL,c*CELL+SZ,r*CELL+SZ)).convert('RGBA')
            e=ImageChops.subtract(mk,mk.filter(ImageFilter.MinFilter(5))); dk=Image.new('RGBA',(SZ,SZ),(40,25,10,0)); dk.putalpha(e.point(lambda p:int(p*0.45))); img=Image.alpha_composite(img,dk)
            hi=ImageChops.subtract(mk,ImageChops.offset(mk,2,2)); lt=Image.new('RGBA',(SZ,SZ),(255,255,255,0)); lt.putalpha(hi.point(lambda p:int(p*0.35))); img=Image.alpha_composite(img,lt)
            img.putalpha(mk); PC[(r,c)]=img; a=mk.filter(ImageFilter.GaussianBlur(10)); s=Image.new('RGBA',(SZ,SZ),(60,40,20,0)); s.putalpha(a.point(lambda p:int(p*0.45))); SH[(r,c)]=s
    base=bg(); d=ImageDraw.Draw(base); tray=Image.new('RGBA',(BW+40,BH+40),(0,0,0,0)); ImageDraw.Draw(tray).rounded_rectangle([0,0,BW+39,BH+39],24,fill=(222,208,186,255)); base.paste(tray,(BX-20,BY-20),tray)
    inner=Image.new('L',(BW,BH),0); ImageDraw.Draw(inner).rectangle([0,0,BW,12],fill=90); ImageDraw.Draw(inner).rectangle([0,0,12,BH],fill=60); base.paste(Image.new('RGB',(BW,BH),(150,125,95)),(BX,BY),inner.filter(ImageFilter.GaussianBlur(8)))
    f1=F('is',84)
    for y,txt,col in [(110,'Leur plus beau souvenir,',GREEN),(205,'en 520 pièces.',(196,120,0))]:
        w=d.textlength(txt,font=f1); d.text(((W-w)/2,y),txt,font=f1,fill=col)
    base=base.convert('RGBA'); LAST=(2,2); random.seed(3); order=sorted([k for k in PC if k!=LAST],key=lambda k:random.random())
    info={k:(0.05+1.45*i/len(order),random.uniform(-150,W-80),random.uniform(BY+BH+80,H+150)) for i,k in enumerate(order)}
    os.makedirs('pz',exist_ok=True)
    for fi in range(102):
        t=fi/FPS; fr=base.copy(); fl=[]
        for k in order:
            s,sx,sy=info[k]; r,c=k; tx,ty=BX+c*CELL-M,BY+r*CELL-M
            if t<s: continue
            p=(t-s)/0.7
            if p>=1: fr.alpha_composite(PC[k],(tx,ty))
            else: fl.append((k,p,sx,sy,tx,ty))
        for k,p,sx,sy,tx,ty in fl:
            e=eb(p,1.2); x=int(sx+(tx-sx)*e); y=int(sy+(ty-sy)*e); fr.alpha_composite(SH[k],(x+10,y+18)); fr.alpha_composite(PC[k],(x,y))
        r,c=LAST; tx,ty=BX+c*CELL-M,BY+r*CELL-M
        if t>=2.15:
            p=eo((t-2.15)/0.6); s2=1.14-0.14*p; yy=ty-380*(1-p); im=PC[LAST]
            if s2!=1: im=im.resize((int(im.width*s2),int(im.height*s2)),Image.LANCZOS)
            if p<1: fr.alpha_composite(SH[LAST],(tx+int(26*(1-p))+4,ty+int(40*(1-p))+6))
            fr.alpha_composite(im,(int(tx-(im.width-PC[LAST].width)/2),int(yy-(im.height-PC[LAST].height)/2)))
        if 2.8<=t<=3.35:
            q=(t-2.8)/0.55; band=Image.new('L',(BW,BH),0); bd=ImageDraw.Draw(band); cxp=-400+q*(BW+800)
            for i in range(-60,61,4): bd.line([(cxp+i,0),(cxp+i-500,BH)],fill=int(70*(1-abs(i)/60)),width=4)
            wl=Image.new('RGBA',(BW,BH),(255,255,255,0)); wl.putalpha(band); fr.alpha_composite(wl,(BX,BY))
        fr.convert('RGB').save(f'pz/{fi:04d}.jpg',quality=92)
    enc('pz','pz.mp4')
if step=='ph':
    ph=board(); need('logo.png'); logo=Image.open('logo.png').convert('RGBA'); PW,PHh=660,1340; SW,SHh=PW-36,PHh-36; RAD=86
    def screen(state,tap=None):
        s=Image.new('RGBA',(SW,SHh),(252,250,246,255)); d=ImageDraw.Draw(s)
        d.text((44,22),'9:41',font=F('ws',24,600),fill=(20,20,20)); d.rounded_rectangle([SW-110,28,SW-60,48],6,outline=(20,20,20),width=2); d.rectangle([SW-106,32,SW-72,44],fill=(20,20,20))
        s.alpha_composite(logo.resize((150,60),Image.LANCZOS),((SW-150)//2,70))
        iw=SW-60; ih=int(iw*4/3*0.86); im=ph.resize((iw,int(iw*1200/900)),Image.LANCZOS).crop((0,0,iw,ih)); g=ImageDraw.Draw(im)
        for i in range(1,6): g.line([(i*iw/6,0),(i*iw/6,ih)],fill=(255,255,255),width=1)
        for j in range(1,7): g.line([(0,j*ih/7),(iw,j*ih/7)],fill=(255,255,255),width=1)
        m=Image.new('L',(iw,ih),0); ImageDraw.Draw(m).rounded_rectangle([0,0,iw-1,ih-1],26,fill=255); s.paste(im,(30,150),m)
        y=150+ih+28; d.text((30,y),'Puzzle photo personnalisé',font=F('ws',36,600),fill=GREEN); y+=52
        d.text((30,y),'Dès 34,90 €',font=F('ws',30,500),fill=(90,80,70)); y+=56; cx=30
        for i,lab in enumerate(SIZES):
            f=F('ws',26,600); w=d.textlength(lab,font=f)+44; sel=i==1
            d.rounded_rectangle([cx,y,cx+w,y+52],26,fill=GREEN if sel else (240,234,224)); d.text((cx+22,y+11),lab,font=f,fill=(255,255,255) if sel else GREEN); cx+=w+14
        by=y+84; f=F('ws',32,700)
        if state=='added':
            d.rounded_rectangle([30,by,SW-30,by+96],48,fill=ORANGE); txt='Ajouté au panier'; w=d.textlength(txt,font=f); x0=(SW-w-44)/2
            d.text((x0+44,by+28),txt,font=f,fill=(255,255,255)); d.line([(x0+2,by+50),(x0+13,by+61),(x0+32,by+38)],fill=(255,255,255),width=6,joint='curve')
        else:
            d.rounded_rectangle([30,by,SW-30,by+96],48,fill=GREEN); txt='Ajouter au panier'; w=d.textlength(txt,font=f); d.text(((SW-w)/2,by+28),txt,font=f,fill=(255,255,255))
        if tap is not None:
            rr=int(30+60*tap); ov=Image.new('RGBA',(SW,SHh),(0,0,0,0)); tx,ty=SW//2+90,by+48
            ImageDraw.Draw(ov).ellipse([tx-rr,ty-rr,tx+rr,ty+rr],fill=(255,255,255,int(120*(1-tap)))); s.alpha_composite(ov)
        mm=Image.new('L',(SW,SHh),0); ImageDraw.Draw(mm).rounded_rectangle([0,0,SW-1,SHh-1],RAD-16,fill=255); s.putalpha(mm); return s
    def phone(state,tap=None):
        p=Image.new('RGBA',(PW,PHh),(0,0,0,0)); d=ImageDraw.Draw(p)
        d.rounded_rectangle([0,0,PW-1,PHh-1],RAD,fill=(18,18,20,255)); d.rounded_rectangle([3,3,PW-4,PHh-4],RAD-3,outline=(70,70,74),width=2)
        p.alpha_composite(screen(state,tap),(18,18)); d.rounded_rectangle([PW//2-70,34,PW//2+70,70],18,fill=(10,10,12)); return p
    B=bg().convert('RGBA'); sh=Image.new('L',(PW+160,PHh+160),0); ImageDraw.Draw(sh).rounded_rectangle([80,100,PW+80,PHh+90],RAD,fill=110); sh=sh.filter(ImageFilter.GaussianBlur(30))
    shadow=Image.new('RGBA',sh.size,(70,45,20,0)); shadow.putalpha(sh); Pn=phone('idle'); Pa=phone('added'); cp=F('is',72); os.makedirs('ph',exist_ok=True)
    for fi in range(90):
        t=fi/FPS; fr=B.copy(); Q=phone('idle',(t-1.35)/0.4) if 1.35<=t<1.75 else (Pa if t>=1.75 else Pn)
        sc=1.28-0.28*eo(t/0.45); pw,phh=int(PW*sc),int(PHh*sc); Pi=Q if sc==1 else Q.resize((pw,phh),Image.BILINEAR); y0=(H-phh)//2+60; x0=(W-pw)//2
        if sc<1.05: fr.alpha_composite(shadow,((W-shadow.width)//2,y0-80))
        fr.alpha_composite(Pi,(x0,y0)); a=eo((t-0.3)/0.4)
        if a>0:
            tl=Image.new('RGBA',(W,140),(0,0,0,0)); dd=ImageDraw.Draw(tl); txt='Sa photo, en puzzle.'; w=dd.textlength(txt,font=cp); dd.text(((W-w)/2,20),txt,font=cp,fill=GREEN+(int(255*a),)); fr.alpha_composite(tl,(0,int(150+20*(1-a))))
        fr.convert('RGB').save(f'ph/{fi:04d}.jpg',quality=92)
    enc('ph','ph.mp4')
if step=='ec':
    need('logo.png'); logo=Image.open('logo.png').convert('RGBA'); B=bg().convert('RGBA'); L=logo.resize((660,264),Image.LANCZOS); os.makedirs('ec',exist_ok=True)
    for fi in range(66):
        t=fi/FPS; fr=B.copy(); a=eo(t/0.5); s2=0.92+0.08*a
        Li=L.resize((int(660*s2),int(264*s2)),Image.LANCZOS); Li.putalpha(Li.split()[3].point(lambda p:int(p*a))); fr.alpha_composite(Li,((W-Li.width)//2,640-Li.height//2))
        for y,txt,font,col,dl in [(820,'Ta photo en puzzle',F('is',86),GREEN,0.25),(950,'Dès 34,90 €  ·  Livraison offerte aux Antilles',F('ws',36,500),(90,80,70),0.45)]:
            b=eo((t-dl)/0.4)
            if b>0:
                l=Image.new('RGBA',(W,140),(0,0,0,0)); dd=ImageDraw.Draw(l); w=dd.textlength(txt,font=font); dd.text(((W-w)/2,10),txt,font=font,fill=col+(int(255*b),)); fr.alpha_composite(l,(0,int(y+18*(1-b))))
        b=eo((t-0.65)/0.4)
        if b>0:
            f=F('ws',38,700); txt='Commande en lien de la bio'; l=Image.new('RGBA',(W,140),(0,0,0,0)); dd=ImageDraw.Draw(l); w=dd.textlength(txt,font=f)
            dd.rounded_rectangle([(W-w)/2-44,10,(W+w)/2+44,110],50,fill=ORANGE+(int(255*b),)); dd.text(((W-w)/2,38),txt,font=f,fill=(255,255,255,int(255*b))); fr.alpha_composite(l,(0,1090))
        fr.convert('RGB').save(f'ec/{fi:04d}.jpg',quality=92)
    enc('ec','ec.mp4')
