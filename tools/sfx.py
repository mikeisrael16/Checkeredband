import numpy as np,subprocess,os,json
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=44100;rng=np.random.default_rng(11);O={}
T=lambda d:np.arange(int(d*SR))/SR
no=lambda d:rng.normal(0,1,int(d*SR))
def f(x,c,t='low',o=2): return sosfilt(butter(o,np.array(c)/(SR/2),t,output='sos'),x)
e=lambda x,d,a=.001:x*np.minimum(1,T(len(x)/SR+.01)[:len(x)]/a)*np.exp(-T(len(x)/SR+.01)[:len(x)]/d)
def sw(d,f0,f1,dc,ph=.04): t=T(d);q=f1+(f0-f1)*np.exp(-t/ph);return e(np.sin(2*np.pi*np.cumsum(q)/SR),dc)
def mixat(*p):
    n=max(int(a*SR)+len(x) for a,x in p);o=np.zeros(n)
    for a,x in p:i=int(a*SR);o[i:i+len(x)]+=x
    return o
def room(x,wet=.2,d=.35,lo=300,hi=6000):
    n=int(d*4*SR);r=[f(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR/d),[lo,hi],'band') for _ in 'ab'];r=[q/np.sqrt((q**2).sum()) for q in r]
    x=np.concatenate([x,np.zeros(int(d*2.2*SR))]);return np.stack([x+wet*fftconvolve(x,q)[:len(x)] for q in r],1)
def modal(fr,dc,am,d): t=T(d);return sum(a*np.sin(2*np.pi*q*t+rng.random()*6)*np.exp(-t/c) for q,c,a in zip(fr,dc,am))
sat=lambda x,k:np.tanh(x*k)/np.tanh(k)
def save(n,x,g=.92,wet=.16,d=.18):
    x=x/np.abs(x).max();x=room(x,wet,d) if x.ndim==1 else x;x=x/np.abs(x).max()*g;z=np.where(np.abs(x).max(1)>.0012)[0][-1];x=x[:z+1].copy();m=min(800,len(x));x[-m:]*=np.linspace(1,0,m)[:,None];O[n]=x
# удары: тело + хруст + щелчок, по три варианта
for i in range(3):
    b=sw(.3,190-20*i,52,.09,.02);c=e(f(no(.12),[700+150*i,3800],'band'),.018);k=e(f(no(.02),2500,'high'),.004)
    save(f'hit{i}',sat(mixat((0,b*1.2),(0,c*.8),(0,k*.5),(.012,e(f(no(.08),[300,1400],'band'),.02)*.5)),2.6))
    w=modal([410+30*i,870,1510,2350],[.05,.035,.02,.012],[1,.6,.4,.25],.25);save(f'bat{i}',sat(mixat((0,w*1.1),(0,b*1.1),(0,c*.7)),2.4))
m=modal([523,1187,1933,2874,3950,5210],[.32,.26,.2,.14,.1,.07],[1,.8,.7,.5,.4,.3],.9);save('metal',sat(mixat((0,m*.8),(0,sw(.3,170,55,.08)*1.2),(0,e(no(.03),.006)*.7)),1.8),.85)
save('hammer',sat(mixat((0,sw(.7,130,34,.22,.05)*1.7),(0,e(f(no(.5),[80,900],'band'),.12)*1.1),(0,modal([310,690,1240],[.2,.12,.08],[.6,.4,.3],.5)*.6),(.05,e(f(no(.4),[1500,6000],'band'),.09)*.25)),2.6),.95,.25,.3)
for i in range(3):
    d=.24+.03*i;x=no(d);o=np.zeros(len(x));B=256
    for q in range(0,len(x),B):
        k=q/len(x);cf=500+2300*np.sin(np.pi*min(1,k*1.15))**1.5;o[q:q+B]=f(x[max(0,q-1024):q+B],[cf*.6,cf*1.7],'band')[-len(o[q:q+B]):]
    save(f'swing{i}',o*np.sin(np.pi*np.linspace(0,1,len(o)))**1.4,.5,.08)
def gun(b,cr,tail,lo):
    return sat(mixat((0,e(no(.012),.003)*1.6),(0,e(f(no(.25),[400,cr],'band'),.03)*1.5),(0,sw(.35,220,lo,.075,.018)*1.7),(.004,e(f(no(tail*3),[150,2600],'band'),tail)*.5)),b)
save('pistol',gun(3.5,7000,.13,60),.93,.4,.4);save('shotgun',gun(4.5,4200,.24,42),.97,.5,.55)
save('ak',mixat(*[(k*.095,gun(3.4,5800,.1,55)*(1-.06*k)) for k in range(4)]),.93,.35,.4)
save('rifle',mixat((0,gun(4,8000,.2,50)),(.0,e(f(no(.1),3000,'high'),.012)*.4)),.95,.55,.7)
ck=lambda a,b=.006:e(f(no(.05),[a,a*2.6],'band'),b)
save('reload',mixat((0,ck(1800)),(.05,ck(900,.012)*.8),(.24,ck(1300,.01)),(.28,modal([2100,3400],[.03,.02],[.5,.4],.1)),(.44,ck(2200)*1.1),(.47,ck(1100,.014))),.7)
save('dry',ck(2600,.004),.5)
save('glass',mixat((0,e(f(no(.3),3500,'high'),.03)*1.2),*[(rng.random()*.35,modal([rng.uniform(2500,9000)],[rng.uniform(.03,.14)],[rng.uniform(.2,.6)],.5)) for _ in range(34)],(0,sw(.1,300,120,.03)*.6)),.8,.2,.2)
x=no(1.5);t=T(1.5);fl=f(x,[90,1400],'band')*(np.minimum(1,t/.12)*np.exp(-t/.5))+.4*f(no(1.5),[1500,7000],'band')*np.exp(-t/.25)*np.minimum(1,t/.05);cr=np.zeros(len(t));cr[rng.integers(0,len(t),90)]=rng.random(90)*6;save('fire',sat(fl+.5*f(cr,[1200,8000],'band')*np.exp(-t/.7),1.6),.85,.2,.3)
for i in range(4): save(f'step{i}',mixat((0,e(f(no(.09),[900+200*i,5200],'band')*(rng.random(int(.09*SR))**3),.03,.006)),(.045,e(f(no(.07),[600,3600],'band')*(rng.random(int(.07*SR))**3),.02,.004)*.6),(0,sw(.08,110,60,.02)*.25)),.36,.05)
save('fallbody',sat(mixat((0,sw(.4,120,40,.1)*1.4),(0,e(f(no(.2),[120,1200],'band'),.05)),(.11,sw(.3,95,38,.07)*.8),(.11,e(f(no(.2),[700,4000],'band'),.04)*.4)),2.2),.9)
t=T(1.1);q=900*np.exp(-t*1.9)+90;hs=sum(np.sin(2*np.pi*np.cumsum(q*k*(1+.012*np.sin(2*np.pi*6*t)))/SR)/k for k in (1,2,3));save('hatch',mixat((0,modal([620,1480,2300],[.12,.09,.06],[.8,.5,.4],.3)),(.03,f(hs,2600)*np.minimum(1,t/.03)*np.exp(-t/.5)*.55),(.95,e(f(no(.7),[200,3000],'band'),.14)*1.1),(.95,sw(.4,140,45,.1))),.85,.5,.7)
t=T(.9);eg=sum(np.sin(2*np.pi*np.cumsum((46+38*t)*k)/SR+k)/k**.7 for k in range(1,9));save('car',sat(f(eg+no(.9)*.5,900)*np.minimum(1,t/.05)*np.minimum(1,(.9-t)/.2),1.6),.75,.1)
save('crash',sat(mixat((0,sw(.6,120,36,.16)*1.6),(0,e(f(no(.9),[300,5000],'band'),.16)),(0,modal([286,512,934,1622,2410],[.4,.3,.2,.15,.1],[.9,.8,.6,.4,.3],1.0)*.8),(.09,O['glass'][:,0][:SR//2]*.8)),2.3),.96,.3,.4)
save('wood',sat(mixat((0,modal([260,540,980,1700],[.06,.045,.03,.02],[1,.8,.5,.3],.3)),(0,e(f(no(.2),[500,6000],'band'),.03)),*[(.03+.03*k,e(f(no(.06),[900,5000],'band'),.008)*.5) for k in range(5)]),2),.85)
save('spill',mixat((0,modal([190,430,770,1290],[.3,.22,.14,.1],[1,.8,.6,.4],.8)),*[(.08+rng.random()*.5,modal([rng.uniform(500,3200)],[.03],[.4],.2)+0) for _ in range(16)],(.05,e(f(no(.5),[600,5000],'band'),.15,.05)*.5)),.8)
save('chain',mixat(*[(k*.013+rng.random()*.008,modal([rng.uniform(2600,6800),rng.uniform(1700,3000)],[.03,.04],[.5,.35],.16)) for k in range(17)],(.1,O['swing1'][:,0]*.8)),.6,.12)
save('punchup',O['hit1'][:,0][:9000]+0)
# интерфейс
save('ui',mixat((0,modal([980,1960],[.018,.01],[1,.4],.08)),(0,ck(2400,.003)*.4)),.4,.04)
save('back',modal([520,1040],[.03,.014],[1,.3],.1),.35,.04)
save('deny',mixat((0,f(np.sign(np.sin(2*np.pi*130*T(.09)))*1.,900)),(.11,f(np.sign(np.sin(2*np.pi*104*T(.13)))*1.,900))),.35,.05)
save('cash',mixat((0,ck(1500,.012)),(.06,ck(1100,.02)),(.13,modal([2093,4186,6280,3140],[.5,.35,.2,.3],[1,.6,.3,.4],1.0)),(.2,modal([2637,5274],[.45,.25],[.7,.3],.9)*.7)),.6,.2,.3)
save('equip',mixat((0,ck(700,.03)),(.07,modal([1240,2380,3720],[.09,.06,.04],[.8,.5,.3],.3)),(.07,ck(2600,.004))),.6)
def brass(fr,d,a=.02): t=T(d);y=sum(np.sin(2*np.pi*fr*k*t+.3*k)/k**(1.1+.6*np.exp(-t[-1]))*np.clip(1.4-k*.1,0,1) for k in range(1,12));return f(y,3200)*np.minimum(1,t/a)*np.minimum(1,(d-t)/.08)
def orch(fr): return sum(brass(q*(1+j),.0+.5) for q in fr for j in (-.003,.004))
save('level',mixat(*[(k*.085,modal([q,q*2,q*3],[.35,.2,.1],[1,.4,.2],.9)) for k,q in enumerate([440,554.4,659.3,880,1108.7])]),.6,.35,.5)
save('win',mixat((0,orch([220,277.2,329.6])*.7),(.22,orch([220,277.2,329.6])*.6),(.44,orch([246.9,311.1,370])*.8),(.88,np.concatenate([orch([293.7,370,440]),orch([293.7,370,440,587.3])*np.exp(-T(.5)/.35)])),(0,sw(.6,120,45,.14)*9),(.88,sw(.8,120,40,.2)*11),(.88,e(f(no(1.5),4000,'high'),.4)*2)),.85,.45,.7)
save('lose',mixat((0,orch([174.6,207.7,261.6])*.7),(.5,orch([155.6,185,233.1])*.7),(1.0,np.concatenate([orch([130.8,155.6,196]),orch([130.8,155.6,196])*np.exp(-T(.5)/.3)])),(1.0,sw(1.2,80,32,.35)*9)),.8,.5,.9)
save('power',mixat((0,f(no(.45),[400,6000],'band')*np.linspace(0,1,int(.45*SR))**3*1.2),(.44,sw(1,150,34,.28,.05)*2),(.44,orch([146.8,220,293.7])*.3*np.exp(-T(.5)/.2)),(.44,e(f(no(.8),3500,'high'),.2)*.5)),.95,.4,.5)
save('turn',mixat((0,sw(.5,95,40,.13)*1.6),(0,orch([110,164.8])*.14*np.exp(-T(.5)/.13))),.7,.35,.5)
save('boss',mixat((0,orch([98,116.5,146.8])*.8*np.exp(-T(.5)/.3)),(0,sw(1.6,75,28,.5)*7),(0,modal([49,147,310],[1.6,1,.5],[3,1.4,.7],2.4)*2)),.9,.6,1.1)
save('heal',mixat((0,e(f(no(.3),[1200,5000],'band')*np.abs(np.sin(np.linspace(0,14,int(.3*SR)))),.12,.02)*.6),(.1,modal([659,988],[.2,.16],[.6,.4],.6))),.5)
save('stun',mixat(*[(k*.07,modal([1500-140*k,2250-190*k],[.12,.08],[.6,.3],.3)) for k in range(4)]),.45,.25)
save('scared',mixat((0,f(np.sin(2*np.pi*np.cumsum(520+260*np.sin(T(.35)*9)+80*np.sin(T(.35)*48))/SR),2500)*np.sin(np.pi*np.linspace(0,1,int(.35*SR))))),.45,.2)
save('door',mixat((0,ck(500,.03)),(.08,modal([96,170,420],[.18,.12,.06],[1.4,1,.5],.5)),(.09,e(f(no(.2),[150,1500],'band'),.04))),.7,.3,.35)
save('splat',sat(mixat((0,e(f(no(.16),[250,2400],'band'),.03)*1.1),(.02,e(f(no(.12),[1200,6000],'band')*rng.random(int(.12*SR))**2,.03)*.7)),2),.5)
# один файл-спрайт
os.makedirs('out',exist_ok=True);pos=0;parts=[];idx={}
for n,x in O.items():
    idx[n]=[round(pos/SR,4),round(len(x)/SR,4)];g=np.zeros((int(.12*SR),2));parts+=[x,g];pos+=len(x)+len(g)
a=np.concatenate(parts);wavfile.write('sfx.wav',SR,(a*32000).astype(np.int16));subprocess.run(['ffmpeg','-y','-loglevel','error','-i','sfx.wav','-b:a','160k','sfx.mp3'],check=True);json.dump(idx,open('sfx.json','w'),separators=(',',':'))
print(len(O),'звуков',round(pos/SR,1),'сек',os.path.getsize('sfx.mp3')//1024,'КБ',max(idx.items(),key=lambda z:z[1][1]))
