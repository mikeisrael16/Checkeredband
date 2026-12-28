# Оригинальный саундтрек: ноты пишутся здесь, инструменты FluidR3 GM (MIT), барабаны и сверхпила синтезируются
import numpy as np,mido,subprocess,os,sys
from scipy.signal import lfilter,butter,sosfilt
from scipy.io import wavfile
SR=44100;SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';rng=np.random.default_rng(4)
N={n:i for i,n in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}
def nt(s): return N[s[:-1]]+12*(int(s[-1])+1)
def filt(x,f,t='low',o=2): return sosfilt(butter(o,np.array(f)/(SR/2),t,output='sos'),x,axis=0)
class T:
    def __init__(s,bpm,bars,name): s.b=60/bpm;s.bars=bars;s.name=name;s.L=int(round(bars*4*s.b*SR));s.bpm=bpm;s.mix=np.zeros((s.L*2+SR*4,2));s.duck=np.ones(s.L*2+SR*4);s.p=[]
    def part(s,prog,notes,gain=1,pan=0,rev=40,ch=0,fx=None,duck=0,cho=0,bank=0):
        """notes: (доля, высота, длина, сила)"""
        m=mido.MidiFile(ticks_per_beat=480);t=mido.MidiTrack();m.tracks.append(t);t.append(mido.MetaMessage('set_tempo',tempo=int(6e7/s.bpm)))
        ev=[(0,mido.Message('control_change',channel=ch,control=0,value=bank)),(0,mido.Message('program_change',channel=ch,program=prog)),(0,mido.Message('control_change',channel=ch,control=91,value=rev)),(0,mido.Message('control_change',channel=ch,control=93,value=cho))]
        for k in (0,1):
            for (b,p,d,v) in notes:
                o=(b+k*s.bars*4)*480+rng.normal(0,3);o=max(1,int(o));vv=int(np.clip(v+rng.normal(0,3),1,127));ev+=[(o,mido.Message('note_on',channel=ch,note=p,velocity=vv)),(o+max(10,int(d*480)),mido.Message('note_off',channel=ch,note=p))]
        ev.sort(key=lambda e:(e[0],e[1].type=='note_on'));last=0
        for (tk,ms) in ev: t.append(ms.copy(time=tk-last));last=tk
        m.save('/tmp/p.mid');subprocess.run(['fluidsynth','-ni','-g','0.55','-r',str(SR),'-o','synth.reverb.room-size=0.7','-o','synth.reverb.level=0.8','-F','/tmp/p.wav',SF,'/tmp/p.mid'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        _,w=wavfile.read('/tmp/p.wav');w=w.astype(np.float64)/32768
        if fx: w=fx(w)
        s.add(w,gain,pan,duck)
    def add(s,w,gain=1,pan=0,duck=0,at=0,raw=0):
        if not raw: # выравниваем дорожку по громкости звучащих кусков
            q=w[:len(w)//2205*2205].reshape(-1,2205,2);e=np.sqrt((q**2).mean((1,2)));w=w*(.1/np.sqrt((e[e>e.max()*.08]**2).mean()))
        n=min(len(w),len(s.mix)-at);g=np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])*1.414
        s.p.append((w[:n]*g*gain,at,duck))
    def hits(s,snd,beats,gain=1,pan=0,duckit=0):
        if snd.ndim==1: snd=np.stack([snd,snd],1)
        buf=np.zeros((len(s.mix),2))
        for k in (0,1):
            for h in beats:
                b,v=(h if isinstance(h,tuple) else (h,1));i=int((b+k*s.bars*4)*s.b*SR);n=min(len(snd),len(buf)-i);buf[i:i+n]+=snd[:n]*v
                if duckit: e=np.linspace(0,1,int(.3*SR))**.7;m=min(len(e),len(s.duck)-i);s.duck[i:i+m]=np.minimum(s.duck[i:i+m],1-duckit+duckit*e[:m])
        s.add(buf,gain*.4,pan,raw=1)
    def out(s,lufs=-14.5):
        print(s.name,'дорожки дБ:',' '.join('%.0f'%(20*np.log10(np.sqrt((w[s.L-at if s.L>at else 0:]**2).mean())+1e-9)) for w,at,d in s.p))
        for w,at,d in s.p: s.mix[at:at+len(w)]+=w*(1-d+d*s.duck[at:at+len(w)])[:,None]
        x=s.mix[s.L:s.L*2+int(.4*SR)];x=np.vstack([x[:s.L],x[:int(.4*SR)]]) # второй проход: хвосты уже внутри
        x=filt(x,28,'high');x/=np.abs(x).max();x=np.tanh(x*1.5)/np.tanh(1.5)*.9
        wavfile.write(f'{s.name}.wav',SR,(x*32767).astype(np.int16))
        import re
        A='acompressor=threshold=-18dB:ratio=2.2:attack=12:release=160,treble=g=2:f=9000'
        r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f'{s.name}.wav','-af',A+',ebur128=framelog=quiet','-f','null','-'],capture_output=True,text=True).stderr
        I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{s.name}.wav','-af',A+f',volume={lufs-I}dB,alimiter=limit=0.89:level=false:attack=4:release=60','-ar','44100','-b:a','128k',f'{s.name}.mp3'],check=True)
        print('  громкость до',I)
        print(s.name,'петля',s.L/SR,'сек',os.path.getsize(f'{s.name}.mp3')//1024,'КБ')
# --- барабаны ---
def env(n,d): return np.exp(-np.arange(n)/SR/d)
def kick(f0=170,f1=47,d=.17,click=.5,drive=2.2):
    n=int(.42*SR);t=np.arange(n)/SR;f=f1+(f0-f1)*np.exp(-t/.028);x=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,d);x+=click*filt(rng.normal(0,1,n),[1500,7000],'band')*env(n,.004);return np.tanh(x*drive)/np.tanh(drive)
def snare(d=.11,tone=190,br=1):
    n=int(.35*SR);t=np.arange(n)/SR;x=.65*np.sin(2*np.pi*tone*t*(1+.5*np.exp(-t/.01)))*env(n,.06)+.8*br*filt(rng.normal(0,1,n),[1400,11000],'band')*env(n,d);return np.tanh(x*1.6)
def clap():
    n=int(.4*SR);x=np.zeros(n)
    for k in range(4): i=int(k*.0105*SR);m=n-i;x[i:]+=rng.normal(0,1,m)*env(m,.008 if k<3 else .1)
    x=filt(x,[900,7500],'band');return np.tanh(x*1.4)
def hat(d=.03): n=int(max(.08,d*5)*SR);return filt(rng.normal(0,1,n),7500,'high',4)*env(n,d)*1.15
def crash(): 
    n=int(2.2*SR);x=np.stack([filt(rng.normal(0,1,n),4200,'high')*env(n,.55) for _ in 'ab'],1);return x*.6
def riser(sec):
    n=int(sec*SR);t=np.linspace(0,1,n);x=rng.normal(0,1,n);o=np.zeros(n);B=2048
    for i in range(0,n,B): o[i:i+B]=filt(x[max(0,i-B):i+B],[300+6000*t[i]**2,900+11000*t[i]**2],'band')[-len(o[i:i+B]):]
    return o*t**2*.8
def saw(tr,notes,cut=5200,det=.011,voices=7,a=.005,r=.09,subs=0):
    buf=np.zeros((len(tr.mix),2))
    for k in (0,1):
        for (b,p,d,v) in notes:
            i=int((b+k*tr.bars*4)*tr.b*SR);n=int((d*tr.b+r)*SR);t=np.arange(n)/SR;f=440*2**((p-69)/12);L_=np.zeros(n);R_=np.zeros(n)
            for q in range(voices):
                g=f*(1+det*(q-(voices-1)/2)/((voices-1)/2));ph=(g*t+rng.random())%1;dt=g/SR;y=2*ph-1;m=ph<dt;y[m]-=(-(ph[m]/dt)**2+2*ph[m]/dt-1);m=ph>1-dt;y[m]-=((ph[m]-1)/dt)**2+2*(ph[m]-1)/dt+1;pn=q/(voices-1);L_+=y*(1-pn*.8);R_+=y*(.2+pn*.8)
            e=np.minimum(1,t/a)*np.where(t<d*tr.b,.72+.28*np.exp(-t/.12),0);hn=int(d*tr.b*SR);e[hn:]=.72*np.exp(-(t[hn:]-t[hn])/(r*.35));o=np.stack([L_,R_],1)*e[:,None]*v/127/voices**.6;m=min(n,len(buf)-i)
            if m>0: buf[i:i+m]+=o[:m]
    return filt(buf,cut)
def delay(w,sec,fb=.35,wet=.3):
    d=int(sec*SR);o=np.vstack([w,np.zeros((d*4,2))]);y=o.copy()
    for k in range(1,5): y[d*k:]+=np.roll(o,k%2,axis=1)[:len(o)-d*k]*fb**k*wet/fb
    return y
CH={'Am':('A','C','E'),'F':('F','A','C'),'C':('C','E','G'),'G':('G','B','D'),'Dm':('D','F','A'),'E':('E','G#','B'),'Em':('E','G','B'),'D':('D','F#','A'),'Bm':('B','D','F#'),'A#':('A#','D','F'),'Gm':('G','A#','D'),'A':('A','C#','E'),'Cm':('C','D#','G'),'G#':('G#','C','D#'),'Fm':('F','G#','C'),'D#':('D#','G','A#'),'B':('B','D#','F#')}
def ch(c,lo): # аккорд от заданной нижней ноты
    r=[]
    for n in CH[c]:
        p=N[n]
        while p<lo:p+=12
        r.append(p)
    return sorted(r)
def root(c,lo):
    p=N[CH[c][0]]
    while p<lo:p+=12
    return p
def mel(s,at=0,v=92,oct=0): # 'A4:1 C5:.5 -:1'
    o=[];b=at
    for q in s.split():
        n,d=q.split(':');d=eval(d)
        if n!='-': o.append((b,nt(n)+12*oct,d*.94,v))
        b+=d
    return o
def reps(f,bars): return [(b*4+x if not isinstance(x,tuple) else (b*4+x[0],x[1])) for b in bars for x in f]

def podval():
    t=T(82,24,'podval');P=['Am','F','C','G','Am','F','Dm','E']*3
    arp=[];pad=[];bs=[];pn=[]
    for i,c in enumerate(P):
        h=ch(c,57);a=[root(c,45),h[0],h[1],h[2],h[1]+12 if h[1]+12<77 else h[1],h[2],h[1],h[0]]
        arp+=[(i*4+k*.5,p,1.4,[88,60,66,72,80,64,68,58][k]) for k,p in enumerate(a)]
        if i>=4: pad+=[(i*4,p,4.05,58) for p in ch(c,55)+[root(c,43)]]
        if i>=8: bs+=[(i*4,root(c,33),1.4,92),(i*4+1.75,root(c,33),.7,74),(i*4+2.5,root(c,33)+(7 if i%2 else 12),.5,70),(i*4+3,root(c,33),.9,84)]
    A='E5:1.5 D5:.5 C5:1 B4:1 A4:3 -:1 G4:1 C5:1 E5:1.5 D5:.5 D5:3 -:1 C5:1.5 B4:.5 A4:1 C5:1 F5:2 E5:1 D5:1 D5:1.5 C5:.5 A4:1 F4:1 G#4:2 B4:2 '
    B='A5:1.5 G5:.5 E5:2 F5:1 E5:1 C5:2 E5:1.5 D5:.5 C5:1 E5:1 D5:3 B4:1 C5:1 E5:1 A5:2 G5:1 F5:1 E5:1 C5:1 D5:1.5 E5:.5 F5:1 A5:1 G#5:3 -:1'
    t.part(25,arp,.8,-.25,55,fx=lambda w:delay(w,60/82*.75,.3,.22));t.part(48,pad,.34,.1,80,ch=1);t.part(35,bs,.8,0,10,ch=2)
    t.part(0,mel(A,32,84),1.0,.2,70,ch=3);t.part(0,[(b,p-12,d,v-22) for b,p,d,v in mel(B,64,86)],.5,.2,70,ch=3);t.part(71,mel(B,64,80),.95,-.1,85,ch=4)
    k=kick(120,45,.2,.25,1.6);s=snare(.13,175,.9)
    t.hits(k,reps([0,(1.75,.6),2.5],range(8,24)),.62,0);t.hits(s,reps([1,3],range(8,24))+[(63.5,.4),(63.75,.6),(95.25,.35),(95.5,.5),(95.75,.7)],.42,.03);t.hits(hat(.022),reps([(x*.5,.5 if x%2 else .9) for x in range(8)],range(6,24)),.14,.3);t.hits(hat(.16),reps([3.5],range(9,24,2)),.12,.3);t.hits(crash(),[32,64],.13)
    n=t.L*2;v=filt(rng.normal(0,1,n),[1000,6000],'band')*.0025;c=np.zeros(n);c[rng.integers(0,n,int(n/SR*7))]=rng.random(int(n/SR*7))*.16;v+=filt(c,[1200,9000],'band');t.add(np.stack([v,v],1),.45,raw=1)
    t.out()
def raion():
    t=T(106,24,'raion');P=(['Em','C','G','D']*2+['Em','C','Am','B']*2+['C','D','Em','Em','C','D','B','B'])
    bs=[];st=[];pad=[];org=[]
    for i,c in enumerate(P):
        r=root(c,33)
        bs+=[(i*4+x,r+(12 if o else 0),.42,100 if not o else 84) for x,o in [(0,0),(.75,0),(1.5,1),(2,0),(2.75,0),(3.25,1),(3.5,0)]]
        st+=[(i*4+x,p,.22,86) for x in (.5,1.25,2.5,3.25) for p in ch(c,60)];pad+=[(i*4,p,4,52) for p in ch(c,55)]
        if 8<=i<16: org+=[(i*4+k*.5,(ch(c,64)+[ch(c,64)[0]+12])[k%4],.4,70) for k in range(8)]
    M='B4:.75 E5:.75 G5:.5 F#5:1 E5:1 G5:.75 E5:.75 C5:.5 E5:2 D5:.75 G5:.75 B5:.5 A5:1 G5:1 F#5:1.5 D5:.5 A4:2 B4:.75 E5:.75 G5:.5 F#5:1 E5:1 C6:1.5 B5:.5 G5:2 A5:.75 G5:.75 E5:.5 C5:1 E5:1 D#5:2 F#5:2 '
    H='E5:1 G5:1 C6:1.5 B5:.5 A5:1 F#5:1 D5:2 G5:1 F#5:.5 E5:.5 B4:2 E5:3 -:1 E5:1 G5:1 C6:1 D6:1 A5:1.5 B5:.5 A5:1 F#5:1 F#5:1.5 G5:.5 F#5:1 D#5:1 B4:3 -:1'
    t.part(38,bs,.85,0,5,duck=.35,fx=lambda w:np.tanh(filt(w,2400)*2.2)*.6);t.part(16,st,.34,.35,45,ch=1,duck=.2);t.part(50,pad,.3,-.15,80,ch=2,duck=.35);t.part(5,org,.4,-.35,60,ch=3,fx=lambda w:delay(w,60/106*.75))
    t.add(delay(saw(t,mel(M,32,96),3600,.008,5,.01),60/106*.75,.35,.3),.85,.05);t.part(80,mel(M,32,70),.35,.1,60,ch=4)
    t.add(delay(saw(t,mel(H,64,104),4600,.01,7,.01),60/106*.75,.35,.3),.8);t.part(73,mel(H,64,92),.6,-.1,75,ch=5);t.part(25,[(i*4+k*.5,(ch(c,57)+[ch(c,57)[1]+12])[[0,2,1,3,2,1,3,2][k]],.9,70) for i,c in enumerate(P) if i<8 for k in range(8)],.7,-.3,60,ch=6)
    k=kick(150,48,.16,.5);a=range(4,24)
    t.hits(k,reps([0,1,2,3],a),.62,0,1);t.hits(clap(),reps([1,3],a),.36,.04);t.hits(snare(.09),reps([1,3],a),.2);t.hits(hat(.028),reps([(x*.25,[.7,.25,.95,.35][x%4]) for x in range(16)],range(2,24)),.15,.25);t.hits(hat(.12),reps([.5,1.5,2.5,3.5],range(8,24)),.13,-.2);t.hits(crash(),[0,32,64],.16);t.hits(riser(4*t.b),[60],.12)
    t.out()
def strelka():
    t=T(138,32,'strelka');P=['Dm','A#','C','Am']*4+['Gm','Dm','A#','C','Gm','Dm','E','A']+['Dm','A#','C','Am']*2
    bs=[];stab=[];pad=[];ar=[]
    for i,c in enumerate(P):
        r=root(c,33);bs+=[(i*4+x*.5+.0,r+(12 if x%2 else 0),.24,112 if x%2 else 92) for x in range(8)]
        R=[0,.75,1.5,2,2.75,3.5]
        if i>=8: stab+=[(i*4+x,p,.26,100) for x in R for p in ch(c,60)+[ch(c,60)[0]+12]]
        pad+=[(i*4,p,4,58) for p in ch(c,55)];h=ch(c,62);ar+=[(i*4+k*.25,h[[0,1,2,1][k%4]]+(12 if k%8>3 else 0),.2,[96,62,78,62][k%4]) for k in range(16)]
    L='A4:.75 D5:.75 F5:.5 E5:.5 D5:.5 F5:1 D5:.75 F5:.75 A#5:.5 A5:.5 F5:.5 D5:1 E5:.75 G5:.75 C6:.5 A#5:.5 G5:.5 E5:1 A5:1.5 G5:.5 E5:1 C5:1 '
    L2='A4:.75 D5:.75 F5:.5 E5:.5 D5:.5 A5:1 A#5:.75 A5:.75 F5:.5 D5:1 F5:1 G5:.75 E5:.75 C5:.5 E5:.5 G5:.5 C6:1 A5:2 E5:1 G5:1 '
    B='A#4:1 D5:1 G5:1.5 F5:.5 F5:1 E5:.5 D5:.5 A4:2 D5:1 F5:1 A#5:1.5 A5:.5 G5:1.5 F5:.5 E5:2 A#4:1 D5:1 G5:1 A#5:1 A5:1.5 F5:.5 D5:2 G#5:1.5 F5:.5 E5:1 D5:1 C#5:1 E5:1 A5:2'
    t.part(38,bs,.85,0,0,duck=.55,fx=lambda w:np.tanh(filt(w,3000)*2.6)*.6);t.add(saw(t,stab,6500,.014,7,.003,.05),.45,0,.5);t.part(50,pad,.28,0,80,ch=1,duck=.6);t.part(81,ar,.34,.35,55,ch=2,duck=.4,fx=lambda w:delay(filt(w,5200),t.b*.75))
    t.add(delay(saw(t,mel(L+L2,32,108)+mel(L+L2,96,112),7000,.012,7),t.b*.75,.35,.35),1.0,0,.2);t.part(62,mel(L+L2,96,96),.4,.1,50,ch=3)
    t.part(52,mel(B,64,100)+[(b,p-12,d,80) for b,p,d,v in mel(B,64)],.7,0,90,ch=4);t.part(1,mel(B,64,92),.75,-.2,60,ch=5,fx=lambda w:delay(w,t.b*.75))
    k=kick(190,49,.17,.8,2.8);a=[i for i in range(32) if not 16<=i<20]
    t.hits(k,reps([0,1,2,3],a),.72,0,1);t.hits(clap(),reps([1,3],[i for i in a if i>1]),.4);t.hits(hat(.1),reps([.5,1.5,2.5,3.5],a),.22,.1);t.hits(hat(.02),reps([(x*.25,.8 if x%2 else .4) for x in range(16)],range(32)),.12,-.3)
    t.hits(snare(.1),[(92+x*.5,.35+x*.03) for x in range(4)]+[(94+x*.25,.5+x*.06) for x in range(8)]+[(30+x*.25,.4+x*.07) for x in range(8)],.42);t.hits(crash(),[0,32,64,96],.2);t.hits(riser(8*t.b),[24,88],.13)
    t.out()
def bugor():
    t=T(152,32,'bugor');P=['Cm','Cm','G#','G','Cm','Cm','Fm','G']*2+['G#','A#','Cm','Cm','G#','A#','G','G']+['Cm','Cm','G#','G','Cm','D#','Fm','G']
    gt=[];bs=[];cho_=[];tb=[]
    for i,c in enumerate(P):
        r=root(c,36)
        rh=[(0,.4),(.5,.2),(.75,.2),(1,.4),(1.5,.4),(2,.4),(2.5,.2),(2.75,.2),(3,.9)] if not 16<=i<24 else [(0,1.9),(2,1.9)]
        gt+=[(i*4+x,q,d,108) for x,d in rh for q in (r,r+7,r+12)];bs+=[(i*4+x*.5,r-12+(12 if x%4==3 else 0),.4,108) for x in range(8)]
        if i>=8: cho_+=[(i*4,p,4,96) for p in ch(c,55)+[root(c,43)]]
        if i>=16: tb+=[(i*4,r,.9,110),(i*4+2.5,r,.4,100),(i*4+3,r+7,.9,104)]
    L='C5:.5 D#5:.5 G5:1 F5:.5 D#5:.5 D5:.5 C5:.5 C5:.5 D#5:.5 G5:1 G#5:.5 G5:.5 D#5:1 G#5:1 G5:.5 F5:.5 D#5:1 C5:1 B4:1 D5:1 G5:2 '
    L2='C5:.5 D#5:.5 G5:1 F5:.5 D#5:.5 D5:.5 C5:.5 G5:1 A#5:1 C6:2 G#5:1 F5:1 C5:1 F5:1 G5:.5 F5:.5 D5:.5 B4:.5 G4:2 '
    def amp(w): x=np.tanh(filt(w,90,'high')*9);return filt(x,4300,'low',4)*.32
    t.part(30,gt,.42,-.65,15,fx=amp);t.part(29,[(b+.004,p,d,v) for b,p,d,v in gt],.42,.65,15,ch=1,fx=amp);t.part(38,bs,.8,0,0,ch=2,duck=.4,fx=lambda w:np.tanh(filt(w,1900)*3)*.55);t.part(52,cho_,.45,0,100,ch=3);t.part(48,cho_,.3,.2,80,ch=4);t.part(57,tb,.6,-.2,50,ch=5)
    t.add(delay(saw(t,mel(L+L2,32,108)+mel(L+L2,96,112),6200,.013,7),t.b*.75,.3,.3),1.0);t.part(56,mel(L+L2,96,100),.6,.15,50,ch=6)
    k=kick(200,50,.15,.9,3);a=[i for i in range(32) if not 16<=i<20]
    t.hits(k,reps([0,1,2,3],a),.7,0,1);t.hits(k,reps([(2.75,.8),(3.5,.8)],range(8,32)),.6);t.hits(snare(.12,200),reps([1,3],range(32)),.5);t.hits(hat(.03),reps([x*.5 for x in range(8)],range(32)),.2,.2);t.hits(crash(),[0,16,32,64,80,96,112],.22);t.hits(snare(.1),[(62+x*.25,.4+x*.07) for x in range(8)]+[(94+x*.25,.4+x*.07) for x in range(8)]+[(126+x*.25,.4+x*.07) for x in range(8)],.45);t.hits(riser(8*t.b),[88],.12)
    t.out()
for f in (sys.argv[1:] or ['podval','raion','strelka','bugor']): globals()[f]()
