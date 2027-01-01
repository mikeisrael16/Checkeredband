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
# телефонный динамик не играет ниже 200 Гц: низ приглушаем, середину и хруст поднимаем, пики мягко срезаем
LOUD=('hit','bat','hammer','crit','block','pistol','shotgun','ak','rifle','fallbody','crash','metal','wood','splat','power','boss','punchup','jail','kick')
def phone(x):
    lo=f(x,150);mid=f(x,[170,1100],'band');hi=f(x,[1400,6500],'band')
    def n_(a): return a/(np.sqrt((a[:max(1,int(.25*SR))]**2).mean())+1e-9)
    r=np.abs(x).max();y=n_(lo)*.62+n_(mid)*1.0+n_(hi)*.5*min(1,6*np.sqrt((hi**2).mean()/((x**2).mean()+1e-12))+.55);return np.tanh(y*.75)
def save(n,x,g=.92,wet=.16,d=.18):
    if n.rstrip('0123456789') in LOUD and x.ndim==1: x=phone(x)
    x=x/np.abs(x).max();x=room(x,wet,d) if x.ndim==1 else x;x=x/np.abs(x).max()*g;z=np.where(np.abs(x).max(1)>.0012)[0][-1];x=x[:z+1].copy();m=min(800,len(x));x[-m:]*=np.linspace(1,0,m)[:,None];O[n]=x
# удары слоями: щелчок касания, мясо, хруст из мелких щелчков, низ в живот и короткая комната
def crunch(n,a,b,d,k=.009): return mixat(*[(rng.random()**1.6*d,e(f(no(.03),[a*rng.uniform(.8,1.3),b],'band'),k*rng.uniform(.5,1.4))*rng.uniform(.4,1)) for _ in range(n)])
def body(i,low=46): return mixat((0,sw(.42,210-18*i,low,.13,.022)*1.5),(.004,sw(.3,96,38,.11,.05)*.9),(0,e(f(no(.16),[180,950],'band'),.032)*1.1),(.018,e(f(no(.12),[260,1500],'band'),.02)*.6))
for i in range(3):
    save(f'hit{i}',sat(mixat((0,body(i)),(0,e(f(no(.014),2800,'high'),.003)*.8),(.003,crunch(9+2*i,1100+200*i,5200,.05)*.75)),3),.95,.24,.13)
    w=modal([360+40*i,760+50*i,1330,2210,3420],[.07,.045,.028,.016,.01],[1,.75,.5,.35,.2],.35)
    save(f'bat{i}',sat(mixat((0,w*1.5),(0,body(i,44)*1.05),(0,e(f(no(.02),1800,'high'),.004)*1.0),(.006,crunch(13,1500,6800,.07)*.8)),2.9),.96,.28,.16)
m=modal([523,1187,1933,2874,3950,5210],[.32,.26,.2,.14,.1,.07],[1,.8,.7,.5,.4,.3],.9);save('metal',sat(mixat((0,m*.8),(0,sw(.3,170,55,.08)*1.2),(0,e(no(.03),.006)*.7)),1.8),.85)
save('hammer',sat(mixat((0,sw(1.0,150,29,.32,.05)*2.0),(.01,sw(.6,62,26,.28,.1)*1.0),(0,e(f(no(.7),[70,1100],'band'),.15)*1.2),(0,modal([310,690,1240,1980],[.26,.16,.1,.06],[.7,.5,.35,.2],.7)*.7),(0,crunch(20,900,6000,.12,.012)*.8),(.06,e(f(no(.7),[1200,6500],'band'),.16)*.3)),3),.97,.36,.38)
# добивающий удар: втянуть воздух, хруст и провал вниз
save('crit',sat(mixat((0,f(no(.12),[700,5000],'band')*np.linspace(0,1,int(.12*SR))**3*.8),(.12,sw(1.3,170,24,.42,.06)*2.3),(.12,body(1,40)),(.122,crunch(30,900,7500,.14,.013)*1.1),(.13,e(f(no(1.0),[300,3200],'band'),.2)*.35)),3.2),.98,.42,.45)
# крышка, шапка, кость об железо
save('block',sat(mixat((0,modal([612,1340,2210,3380,4720],[.2,.15,.1,.07,.05],[1,.8,.6,.4,.3],.6)),(0,body(2)*.8),(0,e(f(no(.02),2500,'high'),.004))),2.2),.85,.25,.22)
for i in range(3):
    d=.24+.03*i;x=no(d);o=np.zeros(len(x));B=256
    for q in range(0,len(x),B):
        k=q/len(x);cf=500+2300*np.sin(np.pi*min(1,k*1.15))**1.5;o[q:q+B]=f(x[max(0,q-1024):q+B],[cf*.6,cf*1.7],'band')[-len(o[q:q+B]):]
    save(f'swing{i}',o*np.sin(np.pi*np.linspace(0,1,len(o)))**1.4,.5,.08)
def gun(b,cr,tail,lo):
    x=mixat((0,e(no(.014),.0032)*1.9),(0,e(f(no(.3),[350,cr],'band'),.034)*1.7),(0,sw(.5,240,lo,.1,.018)*2.1),(.003,sw(.3,90,34,.12,.04)*1.0),(.004,e(f(no(tail*3.4),[140,2800],'band'),tail)*.6))
    return sat(x,b)
def town(x,k=.34): # ответ от стен: два отражения, каждое глуше
    return mixat((0,x),(.155,f(x,[140,2400],'band')*k),(.31,f(x,[120,1300],'band')*k*.55),(.52,f(x,[100,800],'band')*k*.3))
mech=mixat((.07,modal([2600,4100],[.02,.014],[.5,.35],.07)),(.1,modal([1900,3300],[.025,.018],[.4,.3],.08)))
save('pistol',mixat((0,town(gun(4,7800,.15,54))),(0,mech*.35)),.95,.4,.45);save('shotgun',mixat((0,town(gun(5,4600,.3,36),.42)),(.5,mech*.5)),.98,.5,.6)
save('ak',mixat(*[(k*.092,gun(3.8,6400,.11,50)*(1-.05*k)) for k in range(4)],(.5,f(gun(3,3000,.2,50),[120,1200],'band')*.4)),.96,.38,.5)
save('rifle',town(mixat((0,gun(4.6,8800,.24,44)),(0,e(f(no(.1),3000,'high'),.014)*.6)),.46),.97,.55,.8)
ck=lambda a,b=.006:e(f(no(.05),[a,a*2.6],'band'),b)
save('reload',mixat((0,ck(1800)),(.05,ck(900,.012)*.8),(.24,ck(1300,.01)),(.28,modal([2100,3400],[.03,.02],[.5,.4],.1)),(.44,ck(2200)*1.1),(.47,ck(1100,.014))),.7)
save('dry',ck(2600,.004),.5)
save('glass',mixat((0,e(f(no(.3),3500,'high'),.03)*1.2),*[(rng.random()*.35,modal([rng.uniform(2500,9000)],[rng.uniform(.03,.14)],[rng.uniform(.2,.6)],.5)) for _ in range(34)],(0,sw(.1,300,120,.03)*.6)),.8,.2,.2)
x=no(1.5);t=T(1.5);fl=f(x,[90,1400],'band')*(np.minimum(1,t/.12)*np.exp(-t/.5))+.4*f(no(1.5),[1500,7000],'band')*np.exp(-t/.25)*np.minimum(1,t/.05);cr=np.zeros(len(t));cr[rng.integers(0,len(t),90)]=rng.random(90)*6;save('fire',sat(fl+.5*f(cr,[1200,8000],'band')*np.exp(-t/.7),1.6),.85,.2,.3)
for i in range(4): save(f'step{i}',mixat((0,e(f(no(.09),[900+200*i,5200],'band')*(rng.random(int(.09*SR))**3),.03,.006)),(.045,e(f(no(.07),[600,3600],'band')*(rng.random(int(.07*SR))**3),.02,.004)*.6),(0,sw(.08,110,60,.02)*.25)),.36,.05)
save('fallbody',sat(mixat((0,sw(.6,130,32,.16)*1.9),(0,e(f(no(.2),[120,1200],'band'),.05)),(.11,sw(.3,95,38,.07)*.8),(.11,e(f(no(.2),[700,4000],'band'),.04)*.4)),2.2),.9)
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
# милиция: сирена подъезжает, далёкая сирена, дверь камеры, телефон
def wail(d,lo,hi,sp):
    t=T(d);q=lo+(hi-lo)*(.5-.5*np.cos(2*np.pi*sp*t));p=2*np.pi*np.cumsum(q)/SR;return np.tanh(1.6*(np.sin(p)+.45*np.sin(2*p)+.25*np.sin(3*p)))
t=T(2.6);sr=f(wail(2.6,560,1250,1.15),[400,4200],'band');save('siren',mixat((0,sr*np.minimum(1,(t/1.1)**1.4+.12)*np.minimum(1,(2.6-t)/.5)),(1.5,e(f(no(.7),[200,2600],'band'),.25,.1)*.7),(1.72,sw(.4,120,40,.12)*1.1)),.8,.35,.5)
t=T(2.2);save('siren2',f(wail(2.2,520,1050,.9),[300,1500],'band')*np.sin(np.pi*np.linspace(0,1,len(t)))**1.2,.42,.9,1.0)
save('jail',sat(mixat((0,modal([92,183,410,790,1260],[.5,.4,.3,.2,.12],[1.4,1.1,.8,.5,.3],1.6)),(0,sw(.7,100,34,.2)*1.5),(.02,e(f(no(.5),[200,3500],'band'),.07)),(.34,modal([1800,2900],[.06,.04],[.5,.4],.15)),(.42,modal([1500,2500],[.05,.04],[.5,.4],.15))),2),.9,.5,.9)
rg=lambda: mixat(*[(k*.046,modal([1180,1490] if k%2 else [1320,1660],[.11,.09],[.8,.7],.22)+modal([2650,3320],[.05,.04],[.3,.25],.22)) for k in range(19)])
save('ring',mixat((0,rg()),(1.5,rg())),.62,.2,.3)
# один файл-спрайт
os.makedirs('out',exist_ok=True);pos=0;parts=[];idx={}
for n,x in O.items():
    idx[n]=[round(pos/SR,4),round(len(x)/SR,4)];g=np.zeros((int(.12*SR),2));parts+=[x,g];pos+=len(x)+len(g)
a=np.concatenate(parts);wavfile.write('sfx.wav',SR,(a*32000).astype(np.int16));subprocess.run(['ffmpeg','-y','-loglevel','error','-i','sfx.wav','-b:a','160k','sfx.mp3'],check=True);json.dump(idx,open('sfx.json','w'),separators=(',',':'))
print(len(O),'звуков',round(pos/SR,1),'сек',os.path.getsize('sfx.mp3')//1024,'КБ',max(idx.items(),key=lambda z:z[1][1]))
