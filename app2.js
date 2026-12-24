
window.CCat=()=>cur===1||(lift.fl===1&&lift.state==='open')||!!(window.DSX&&DSX.F.m==='fp'&&Math.abs(DSX.F.y-FH)<1.5);
/*P4-BEGIN*/
(()=>{
// ================= Phase 4 : People (receptionist, waiting room, visitor) =================
// Rig: root(feet) > pel(hip height) > [thigh>shin>foot]x2, spine > [torso, shoulders>arms>hands>fingers], neck > head > face
// Conventions (root-local, character faces +z, character LEFT = +x): rot.x + swings hanging limbs BACKWARD, head rot.x + = nod down, head rot.y + = turn to character left.
const PI=Math.PI,V3=THREE.Vector3,LOW=MOB;
const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sm=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},dmp=(c,t,k,dt)=>c+(t-c)*(1-Math.exp(-k*dt)),rr=(a,b)=>a+Math.random()*(b-a),
 angD=(a,b)=>{let d=a-b;while(d>PI)d-=2*PI;while(d<-PI)d+=2*PI;return d};
// ---- shared materials / geometry (cached, so 6 people share them) ----
const MT=LOW?THREE.MeshLambertMaterial:THREE.MeshStandardMaterial,MC={};
const mat=(c,r=.7)=>MC[c+'_'+r]||(MC[c+'_'+r]=new MT(LOW?{color:c}:{color:c,roughness:r}));
const mBasic=c=>MC['b'+c]||(MC['b'+c]=new THREE.MeshBasicMaterial({color:c})),hitM=new THREE.MeshBasicMaterial({visible:false});
const GC={},G=(k,f)=>GC[k]||(GC[k]=f());
const SG=LOW?[14,10]:[26,18],EG=LOW?[8,6]:[14,10],RS=LOW?8:12;
const sph=(w,h)=>G('s'+w+'_'+h,()=>new THREE.SphereGeometry(1,w,h));
const lat=(k,pts)=>G('l'+k,()=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),RS+(LOW?0:4)));
// limb capsule hanging down from y=0 (profile runs bottom->top so faces point outward)
const cap=(L,a,b)=>G('c'+L+'_'+a+'_'+b,()=>{const p=[];for(let i=0;i<=3;i++){const t=i/3*PI/2;p.push(new THREE.Vector2(b*Math.sin(t),-(L-b)-b*Math.cos(t)))}for(let i=0;i<=3;i++){const t=i/3*PI/2;p.push(new THREE.Vector2(a*Math.cos(t),-a+a*Math.sin(t)))}return new THREE.LatheGeometry(p,RS)});
function mk(g,m,p,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m),u=sx==null?1:sx;o.position.set(x||0,y||0,z||0);o.scale.set(u,sy==null?u:sy,sz==null?u:sz);p.add(o);return o}
const ca=o=>{o.castShadow=true;return o};
// ---- 2-bone planar IK (y up, z forward). s=-1 knee (bends back), s=+1 elbow (bends forward). returns [upper rot.x, lower rot.x]
function ik2(L1,L2,tz,ty,s){let d=Math.hypot(tz,ty);d=clamp(d,Math.abs(L1-L2)+.001,L1+L2-.001);
 const aT=Math.atan2(-tz,-ty),al=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),ga=Math.acos(clamp((L1*L1+L2*L2-d*d)/(2*L1*L2),-1,1));return[aT+s*al,-s*(PI-ga)]}

// ---- finger layout (x from thumb side, len1, len2, radius) ----
const FING=[[.027,.040,.028,.0092],[.009,.045,.031,.0095],[-.009,.042,.029,.0090],[-.027,.033,.023,.0080]];

function Human(c){
 const g=new THREE.Group(),h=c.h,sk=mat(c.sk,.55),hm=mat(c.hr,.6),lp=mat(c.lip,.4),top=mat(c.top,.9),bot=mat(c.bot,.85),shoe=mat(c.shoe,.45),
  sleeve=c.sleeve==='short'?sk:top,Rg={g,h,c,id:c.id};
 g.scale.setScalar(h);g.userData.person=c.n;
 const pel=Rg.pel=new THREE.Group();pel.position.y=.925;g.add(pel);
 // pelvis + skirt
 ca(mk(lat('hips',[[0,-.16],[.09,-.15],[.15,-.1],[.168,-.03],[.158,.04],[.12,.08],[0,.085]]),c.skirt?top:bot,pel,0,0,0,c.hw*c.bw,1,.72*c.bw));
 if(c.skirt)ca(mk(lat('skirt',[[0,-.47],[.118,-.47],[.135,-.32],[.165,-.12],[.16,-.02],[.13,.07],[0,.075]]),top,pel,0,0,0,c.hw*c.bw,1,.95*c.bw));
 // legs
 const hos=c.skirt?mat(c.hos,.5):bot;
 Rg.leg=[1,-1].map(s=>{const th=new THREE.Group();th.position.set(s*.088*c.hw,0,0);pel.add(th);
  ca(mk(cap(.44,.086,.057),hos,th,0,0,0,c.bw,1,c.bw));
  const sn=new THREE.Group();sn.position.y=-.44;th.add(sn);ca(mk(cap(.42,.057,.039),hos,sn,0,0,0,c.bw,1,c.bw));
  const ft=new THREE.Group();ft.position.y=-.42;sn.add(ft);
  mk(sph(10,8),shoe,ft,0,-.03,.05,.047,.04,.12);mk(UB,mat(c.sole||0x222222,.8),ft,0,-.064,.05,.088,.012,.235);
  return{th,sn,ft,s}});
 // spine / torso
 const sp=Rg.sp=new THREE.Group();sp.position.y=.04;pel.add(sp);
 const tx=c.sw*c.bw*1.12,tz=(c.fem?.64:.7)*c.bw;
 const tor=Rg.tor=ca(mk(lat('tor',[[0,-.04],[.1,-.03],[.115,0],[.118,.08],[.13,.16],[.15,.26],[.16,.34],[.158,.40],[.145,.45],[.1,.49],[.05,.515],[0,.52]]),top,sp,0,0,0,tx,1,tz));Rg.tb=[tx,1,tz];
 if(c.fem)[1,-1].forEach(s=>mk(sph(12,8),top,sp,s*.05*c.sw,.335,.078,.047,.045,.042));
 if(c.belly)mk(sph(12,8),top,sp,0,.1,.06,.145*c.bw,.15,.11*c.bw);
 // neck / head
 const nk=Rg.nk=new THREE.Group();nk.position.y=.5;sp.add(nk);mk(G('neck',()=>new THREE.CylinderGeometry(.043,.05,.11,10)),sk,nk,0,.04,0);
 if(c.collar){const o=mk(G('col',()=>new THREE.TorusGeometry(.054,.013,6,14)),mat(c.collar,.8),nk,0,.0,0);o.rotation.x=PI/2}
 const hd=Rg.hd=new THREE.Group();hd.position.y=.062;nk.add(hd);
 const hc=Rg.hc=new THREE.Group();hc.position.y=.105;hd.add(hc);
 const rx=.078*c.fw,ry=.105,rz=.095;
 ca(mk(sph(SG[0],SG[1]),sk,hc,0,0,0,rx,ry,rz));
 mk(sph(SG[0]-4,SG[1]-4),sk,hc,0,-.07,.004,.06*c.fw,.045,.074);                 // jaw/chin
 [1,-1].forEach(s=>mk(sph(8,6),sk,hc,s*(rx-.001),-.002,-.006,.009,.022,.015));   // ears
 // ---- face (toggled by distance LOD) ----
 const fg=Rg.fg=new THREE.Group();hc.add(fg);Rg.eye=[];Rg.lid=[];Rg.brow=[];
 const eyeM=mat(0xf1eee8,.3),irisM=mat(c.eye,.35),pupM=mat(0x050505,.3),glintM=mBasic(0xffffff);
 [1,-1].forEach(s=>{const ex=s*.034*c.fw,eg=new THREE.Group();eg.position.set(ex,.016,.0725);fg.add(eg);
  mk(sph(EG[0],EG[1]),eyeM,eg,0,0,0,.0127);
  mk(G('iris',()=>new THREE.SphereGeometry(1,EG[0],4,0,2*PI,0,.5).rotateX(PI/2)),irisM,eg,0,0,0,.0129);
  mk(G('pup',()=>new THREE.SphereGeometry(1,EG[0],3,0,2*PI,0,.22).rotateX(PI/2)),pupM,eg,0,0,0,.0131);
  mk(sph(5,4),glintM,eg,.0035,.0035,.0128,.0017);Rg.eye.push(eg);
  const lg=new THREE.Group();lg.position.set(ex,.016,.0725);fg.add(lg);mk(G('lid',()=>new THREE.SphereGeometry(1,EG[0],EG[1],0,2*PI,0,PI/2)),sk,lg,0,0,0,.0139);Rg.lid.push(lg);
  const b=mk(UB,mat(c.brow,.8),fg,s*.035*c.fw,.049,.0745,.04*c.bs,.0075*c.bs,.009);Rg.brow.push(b)});
 // nose
 const nb=mk(G('nb',()=>new THREE.CylinderGeometry(.0085,.0125,.045,8)),sk,fg,0,.002,.091,c.ns);nb.rotation.x=-.39;
 mk(sph(10,8),sk,fg,0,-.027,.0985,.0135*c.ns,.0115*c.ns,.0135*c.ns);
 [1,-1].forEach(s=>mk(sph(8,6),sk,fg,s*.0105*c.ns,-.03,.0925,.0072*c.ns,.0062,.0068));
 // mouth
 Rg.up=mk(sph(10,6),lp,fg,0,-.0525,.0875,.0215*c.lw,.0052*c.lt,.0075);
 Rg.lo=mk(sph(10,6),lp,fg,0,-.0645,.0872,.019*c.lw,.0058*c.lt,.0078);
 Rg.mi=mk(sph(8,6),mBasic(0x2a0a0c),fg,0,-.0585,.0842,.0165*c.lw,.001,.004);
 Rg.te=mk(UB,mBasic(0xf4f0ea),fg,0,-.0565,.0865,.0135*c.lw,.0035,.0022);Rg.te.visible=false;
 Rg.mc=[1,-1].map(s=>mk(sph(6,5),lp,fg,s*.0215*c.lw,-.0585,.0845,.0042));
 // hair
 const hs=c.hs,sh=(k,t0,t1,p0,pl,sc,y)=>mk(G('h'+k+t0+'_'+t1+'_'+p0+'_'+pl,()=>new THREE.SphereGeometry(1,SG[0],SG[1]-4,p0,pl,t0,t1-t0)),hm,hc,0,y||0,0,rx*sc,ry*sc,rz*sc);
 if(hs==='short'||hs==='side'||hs==='bun'||hs==='long'){const cut=hs==='bun'?.82:hs==='long'?.92:.88;
  sh('top',0,cut,0,2*PI,1.075);sh('side',cut-.05,1.36,PI-.55,PI+1.1,1.07);
  sh('back',1.2,hs==='long'?2.4:hs==='bun'?1.5:1.78,PI+.15,PI-.3,1.075)}
 if(hs==='bun'){mk(sph(12,9),hm,hc,0,.085,-.088,.046);mk(sph(10,8),hm,hc,0,.06,-.075,.052,.03,.04)}
 if(hs==='long'){mk(sph(12,9),hm,hc,0,-.14,-.07,.085*c.fw,.17,.05);[1,-1].forEach(s=>mk(cap(.2,.021,.016),hm,hc,s*.083*c.fw,-.01,.015,1,1,.9))}
 if(hs==='side'){mk(sph(10,8),hm,hc,.02,.098,.05,.045,.028,.035)}
 if(hs==='bald'){sh('ring',1.02,1.75,PI-.9,PI+1.8,1.06)}
 if(hs==='curly'){sh('top',0,.8,0,2*PI,1.06);let sd=17;const r2=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<(LOW?9:16);i++){const th=.15+r2()*1.05,ph=r2()*2*PI,kx=Math.sin(th)*Math.cos(ph),kz=Math.sin(th)*Math.sin(ph);
   mk(sph(7,5),hm,hc,kx*rx*1.02,Math.cos(th)*ry*1.02,kz*rz*1.0,.036)}}
 // facial hair / glasses / accessories
 if(c.stache)[1,-1].forEach(s=>{const o=mk(sph(7,5),hm,fg,s*.012,-.0425,.0925,.0125,.0048,.0075);o.rotation.z=-s*.25});
 if(c.beard){mk(sph(10,8),hm,fg,0,-.092,.042,.052,.042,.05);[1,-1].forEach(s=>mk(sph(8,6),hm,fg,s*.056,-.062,.016,.02,.042,.05))}
 if(c.glass){const gm=mat(0x111111,.4);[1,-1].forEach(s=>{const r=mk(G('gl',()=>new THREE.TorusGeometry(.0185,.0022,6,16)),gm,fg,s*.034*c.fw,.016,.091);mk(UB,gm,fg,s*.077*c.fw,.017,.04,.0022,.0022,.1)});mk(UB,gm,fg,0,.019,.092,.016,.0022,.0022)}
 if(c.phones){const o=mk(G('hp',()=>new THREE.TorusGeometry(.085,.011,6,18,PI*1.2)),mat(0x15151a,.5),nk,0,.03,-.01);o.rotation.set(PI/2,0,PI*.9)}
 // clothes details
 if(c.lapel){[1,-1].forEach(s=>{const o=mk(UB,mat(c.lapel,.85),sp,s*.045*c.sw,.40,.1,.03,.14,.01);o.rotation.z=-s*.3});mk(sph(10,8),mat(c.inner,.8),sp,0,.455,.075,.045*c.sw,.035,.03)}
 if(c.tie){mk(UB,mat(c.tie,.6),sp,0,.34,.112,.034,.22,.012);mk(UB,mat(c.tie,.6),sp,0,.435,.112,.045,.04,.016)}
 if(c.hood)mk(sph(10,8),top,sp,0,.505,-.085,.09,.06,.05);
 if(c.badge){const cv=document.createElement('canvas');cv.width=128;cv.height=40;const q=cv.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,128,40);q.fillStyle='#12c4ff';q.fillRect(0,0,128,8);q.fillStyle='#111';q.font='bold 17px Arial';q.textAlign='center';q.fillText(c.badge[0],64,25);q.font='11px Arial';q.fillText(c.badge[1],64,37);
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;const b=new THREE.Mesh(new THREE.PlaneGeometry(.062,.02),new THREE.MeshBasicMaterial({map:t}));b.position.set(.07,.34,.1);b.rotation.y=.35;sp.add(b)}
 // arms + hands
 Rg.arm=[1,-1].map(s=>{const a=new THREE.Group();a.position.set(s*.19*c.sw*c.bw,.455,0);sp.add(a);
  mk(sph(10,8),c.sleeve==='short'?sleeve:top,a,0,0,0,.05*c.bw);
  const tw=new THREE.Group();a.add(tw);ca(mk(cap(.29,.047,.037),sleeve,tw,0,0,0,c.bw,1,c.bw));
  const el=new THREE.Group();el.position.y=-.29;tw.add(el);
  const fw=new THREE.Group();el.add(fw);ca(mk(cap(.26,.037,.026),c.sleeve==='long'?top:sk,fw,0,0,0,1,1,1));
  if(c.sleeve==='long')mk(cap(.03,.03,.029),mat(c.cuff||c.top,.9),fw,0,-.232,0);
  const wr=new THREE.Group();wr.position.y=-.26;fw.add(wr);
  const hand=new THREE.Group();hand.rotation.y=-s*PI/2;wr.add(hand);
  mk(sph(10,8),sk,hand,0,-.05,0,.043,.053,.017);
  const fgrp=new THREE.Group();hand.add(fgrp);const fi=FING.map(f=>{const g1=new THREE.Group();g1.position.set(s*f[0],-.09,0);fgrp.add(g1);let g2=null;
   if(LOW)mk(cap(f[1]+f[2],f[3],f[3]*.78),sk,g1);else{mk(cap(f[1],f[3],f[3]*.9),sk,g1);g2=new THREE.Group();g2.position.y=-f[1];g1.add(g2);mk(cap(f[2],f[3]*.9,f[3]*.72),sk,g2)}return[g1,g2]});
  const t1=new THREE.Group();t1.position.set(s*.03,-.028,.006);t1.rotation.z=s*.5;fgrp.add(t1);mk(cap(.04,.0108,.0095),sk,t1);const t2=new THREE.Group();t2.position.y=-.04;t1.add(t2);mk(cap(.032,.0095,.0078),sk,t2);
  return{a,tw,el,fw,wr,hand,fgrp,fi,t1,t2,s}});
 if(c.id==='p1'){const ph=mk(UB,mat(0x0d0d10,.3),sp,0,.2,.2,.07,.14,.008);ph.rotation.x=-.9;Rg.phone=ph;mk(UB,mBasic(0x4aa8ff),ph,0,0,.6,.9,.9,.2)}
 if(c.case){const bg=new THREE.Group();bg.position.set(0,-.085,0);Rg.arm[0].wr.add(bg);mk(UB,mat(0x2a2220,.7),bg,0,-.2,0,.075,.26,.36);mk(UB,mat(0x111111,.6),bg,0,-.03,0,.015,.06,.14);Rg.bag=bg}
 const hb=new THREE.Mesh(UB,hitM);hb.position.set(0,.9+(c.sit?.0:.3),0);hb.scale.set(.62,c.sit?.8:1.15,.5);hb.userData.hit=1;g.add(hb);
 // detail LOD list + state
 Rg.P={px:0,py:.925,pz:0,pry:0,prz:0,sx:0,sy:0,sz:0,hy:0,hx:0,hz:0,ey:0,ex:0,sm:.2,br:0};
 Rg.A=[0,1].map(()=>({f:.04,a:.07,t:0,e:-.18,ft:0,w:0,wz:0,c:.3,p:0}));Rg.ag=[0,1].map(()=>Object.assign({},Rg.A[0]));
 Rg.ikT=[new V3(),new V3()];Rg.ikOn=[false,false];Rg.iw=[0,0];Rg.lt=[{z:.02,y:.065,p:0},{z:-.02,y:.065,p:0}];
 Rg.s={t:rr(0,20),bl:rr(1,4),bt:-1,gy:0,gx:0,gt:rr(0,2),ey:0,ex:0,tk:0,talk:0,pulse:0,act:null,at:0,speaking:false,amp:1,react:0,cam:false,gz:0};
 Rg.v1=new V3();Rg.v2=new V3();
 return Rg}

// ---------------- pose application ----------------
const ARMK=['f','a','t','e','ft','w','wz','c','p'];
function apply(H,dt){const P=H.P,s=H.s,R=H,tb=R.tb,t=s.t,br=Math.sin(t*1.7+H.c.n),ba=H.walk?1.6:1;
 R.pel.position.set(P.px,P.py,P.pz);R.pel.rotation.set(0,P.pry,P.prz);
 R.sp.rotation.set(P.sx+.011*br,P.sy,P.sz);R.tor.scale.set(R.tb[0]*(1+.012*br),1+.006*br,R.tb[2]*(1+.02*br));
 // legs (IK keeps feet planted at lt targets)
 for(let i=0;i<2;i++){const L=R.leg[i],q=R.lt[i],r=ik2(.44,.42,q.z-P.pz,q.y-P.py,-1);L.th.rotation.set(r[0],0,L.s*.035);L.sn.rotation.x=r[1];L.ft.rotation.set((q.p||0)-(r[0]+r[1]),0,-L.s*.035)}
 // head & eyes
 const jx=.025*Math.sin(t*.7+1)+.015*Math.sin(t*1.3),jy=.03*Math.sin(t*.5)+.02*Math.sin(t*1.1+2);
 R.hd.rotation.set((P.hx+jx)*.7,(P.hy+jy)*.7,P.hz*.7);R.nk.rotation.set((P.hx+jx)*.3,(P.hy+jy)*.3,P.hz*.3);
 s.bt-=dt;if(s.bt<0&&s.bl<=0){s.bt=.17;s.bl=rr(2.2,5.5);if(Math.random()<.18)s.bl=.25}s.bl-=dt;
 const bk=s.bt>0?Math.sin(PI*(1-s.bt/.17)):0;
 R.eye.forEach(e=>e.rotation.set(P.ex,P.ey,0));
 const lo=-.78+Math.max(0,P.ex)*1.1+(s.wide||0)*-.3+bk*2.3;R.lid.forEach(l=>l.rotation.x=lo);
 R.brow.forEach((b,i)=>{b.position.y=.049+P.br*.008;b.rotation.z=(i?1:-1)*P.br*.18});
 // mouth: talk envelope + word pulses
 s.talk=dmp(s.talk,s.tk,9,dt);s.pulse=Math.max(0,s.pulse-dt*4);
 const syl=.55*Math.abs(Math.sin(t*10.3+Math.sin(t*2.7)*2))+.45*Math.abs(Math.sin(t*6.1+1));
 const mo=clamp(Math.max(s.talk*(.1+.9*syl)*s.amp,s.pulse*.8),0,1);
 R.lo.position.y=-.0645-mo*.017;R.lo.position.z=.0872-mo*.003;R.mi.scale.y=.001+mo*.011;R.mi.position.y=-.0585-mo*.007;R.te.visible=mo>.3;
 const wd=1+s.talk*.1*Math.sin(t*5);R.up.scale.x=.0215*H.c.lw*wd;R.lo.scale.x=.019*H.c.lw*wd;
 R.mc.forEach(m=>{m.position.y=-.0585+P.sm*.0075-mo*.002;m.position.x=m.position.x>0?.0215*H.c.lw*(1+P.sm*.15):-.0215*H.c.lw*(1+P.sm*.15)});R.up.position.y=-.0525+P.sm*.0008;
 // arms
 R.g.updateMatrixWorld(true);
 for(let i=0;i<2;i++){const a=R.A[i],q=R.ag[i],ar=R.arm[i],sx=ar.s;
  for(const k of ARMK)a[k]=dmp(a[k],q[k],H.ar||5,dt);
  R.iw[i]=dmp(R.iw[i],R.ikOn[i]?1:0,5,dt);let f=a.f,e=a.e;
  if(R.iw[i]>.003){const v=R.v1.copy(R.ikT[i]);R.sp.worldToLocal(v);const r=ik2(.29,.26,v.z-ar.a.position.z,v.y-ar.a.position.y,1);f=lerp(f,r[0],R.iw[i]);e=lerp(e,r[1],R.iw[i])}
  ar.a.rotation.set(f,0,sx*a.a);ar.tw.rotation.y=sx*a.t;ar.el.rotation.x=e;ar.fw.rotation.y=sx*a.ft;ar.wr.rotation.set(a.w,0,sx*a.wz);
  const cI=a.c*(1-a.p),cO=lerp(a.c,.95,a.p);
  ar.fi.forEach((fi,j)=>{const cc=j===0?cI:cO,x=-(cc*1.15+j*.05);fi[0].rotation.x=x;if(fi[1])fi[1].rotation.x=-(cc*1.3)});
  ar.t1.rotation.x=-.15-a.c*.45;ar.t2.rotation.x=-a.c*.5;
  if(R.bag&&i===0)R.bag.rotation.x=-(f+e+a.w)}
 // fine finger motion (typing / thumb scroll)
 if(s.fing)for(let i=0;i<2;i++)R.arm[i].fi.forEach((fi,j)=>{fi[0].rotation.x+=-.22*Math.max(0,Math.sin(t*13+j*1.7+i*2))*s.fing})}

// ---------------- speech (Web Speech API with fallbacks) ----------------
const SP={ok:typeof speechSynthesis!=='undefined'&&typeof SpeechSynthesisUtterance!=='undefined',voices:[],bn:null,en:null,ac:null,log:[]};
function loadV(){if(!SP.ok)return;try{SP.voices=speechSynthesis.getVoices()||[];SP.bn=SP.voices.find(v=>/^bn/i.test(v.lang)||/bengali|bangla/i.test(v.name))||null;const en=SP.voices.filter(v=>/^en/i.test(v.lang));
 SP.en=en.find(v=>/david|mark|guy|daniel|george|ryan|james|alex|fred|rishi|google uk english male|\bmale\b/i.test(v.name)&&!/female/i.test(v.name))||en.find(v=>/google/i.test(v.name))||en[0]||null}catch(e){SP.ok=false}}
if(SP.ok){loadV();try{speechSynthesis.onvoiceschanged=loadV}catch(e){}}
const cap_=document.createElement('div');cap_.id='say';cap_.style.cssText='position:fixed;left:50%;bottom:92px;transform:translateX(-50%);max-width:min(560px,86vw);background:#0b1620ee;border:1px solid #1fb8f0;border-radius:14px;padding:10px 16px;font-size:15px;line-height:1.45;color:#eaf6ff;text-align:center;display:none;z-index:5;pointer-events:none';document.body.appendChild(cap_);
let capT=0;function showCap(txt,sec){cap_.innerHTML=txt;cap_.style.display='block';clearTimeout(capT);capT=setTimeout(()=>cap_.style.display='none',sec*1000)}
function chime(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;SP.ac=SP.ac||new AC();const a=SP.ac,n=a.currentTime;[[660,0],[880,.22]].forEach(p=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=p[0];g.gain.setValueAtTime(.0001,n+p[1]);g.gain.exponentialRampToValueAtTime(.18,n+p[1]+.03);g.gain.exponentialRampToValueAtTime(.0001,n+p[1]+.5);o.connect(g);g.connect(a.destination);o.start(n+p[1]);o.stop(n+p[1]+.55)})}catch(e){}}
let sayTok=0;
// lines:[{t:text,l:'bn'|'en'}], returns nothing; H.s.speaking true while active (mouth animates in all modes)
function say(H,lines,capHtml,done){const s=H.s,tok=++sayTok;let i=0,fin=false,mode='tts',tm=0;s.speaking=true;
 const est=lines.reduce((a,l)=>a+l.t.length*.075+.6,0)+.8;showCap(capHtml,est+1.5);
 const end=()=>{if(fin||tok!==sayTok)return;fin=true;clearTimeout(tm);s.speaking=false;done&&done()};
 const timed=why=>{if(fin||tok!==sayTok||mode==='timed')return;mode='timed';SP.log.push('fallback:'+why);try{speechSynthesis.cancel()}catch(e){}chime();clearTimeout(tm);tm=setTimeout(end,est*1000)};
 if(!SP.ok){timed('no-speechSynthesis');return}
 loadV();const noBn=SP.voices.length>0&&!SP.bn;
 const q=lines.filter(l=>!(l.l==='bn'&&noBn));if(noBn)SP.log.push('no-bangla-voice');
 if(!q.length){timed('nothing-to-speak');return}
 const next=()=>{if(fin||tok!==sayTok||mode!=='tts')return;if(i>=q.length)return end();const L=q[i++];let u;try{u=new SpeechSynthesisUtterance(L.t)}catch(e){return timed('utterance')}
  u.lang=L.l==='bn'?'bn-BD':'en-US';const v=L.l==='bn'?SP.bn:SP.en;if(v){u.voice=v;u.lang=v.lang}u.rate=.95;u.pitch=.88;let started=false;
  u.onstart=()=>{started=true;s.pulse=1};u.onboundary=()=>{s.pulse=1};u.onend=()=>{started=true;next()};u.onerror=e=>{if(!started){timed('error:'+(e&&e.error))}else next()};
  clearTimeout(tm);tm=setTimeout(()=>{if(!started)timed('no-start-timeout')},3000);try{speechSynthesis.speak(u)}catch(e){timed('speak-throw')}};
 try{speechSynthesis.cancel()}catch(e){}
 next()}

// ---------------- building the cast ----------------
const SK={rec:0xdcaa86,p1:0x80563a,p2:0xf0cdb0,p3:0xb88862,p4:0x5a3827,vis:0xc89c78};
const base={fw:1,sw:1,hw:1,bw:1,bs:1,ns:1,lw:1,lt:1,sleeve:'long',sole:0x222222,brow:0x1a120c,eye:0x3a2414,collar:0};
const CFG=[
 {n:0,id:'rec',h:1.02,sk:0xb07a55,lip:0x84503e,eye:0x2a1a10,hr:0x15100c,hs:'short',top:0x1f2f4f,bot:0x242a36,shoe:0x15151a,lapel:0x16233b,inner:0xf6f6f8,tie:0x1fa8d8,bw:1.0,fw:1.0,ns:1.08,bs:1.2,brow:0x15100c,cuff:0xf6f6f8,badge:['RAKIB','Receptionist']},
 {n:1,id:'p1',h:1.03,sk:SK.p1,lip:0x7a4535,eye:0x24160c,hr:0x15100c,hs:'short',top:0x7b2332,bot:0x2c3f5e,shoe:0xe8e8e8,sole:0xcccccc,sleeve:'short',stache:1,bw:1.03,fw:1.03,ns:1.1,bs:1.25,brow:0x15100c,collar:0x6a1c2a,sit:1},
 {n:2,id:'p2',h:.93,sk:SK.p2,lip:0xc2605f,eye:0x6b4a2a,hr:0x1a120c,hs:'side',stache:1,top:0xd7a23a,bot:0x25262b,shoe:0x7a5a3a,lapel:0,inner:0xf4f1ea,sw:1,bw:1,ns:1.05,brow:0x3a2012,sit:1},
 {n:3,id:'p3',h:.97,sk:SK.p3,lip:0x9a6048,eye:0x3a2a1c,hr:0xbcbcbc,hs:'bald',top:0x6a4a35,bot:0x55585e,shoe:0x3a2a20,stache:1,beard:1,glass:1,belly:1,bw:1.1,fw:1.04,ns:1.18,bs:1.5,brow:0xa0a0a0,collar:0xece6d4,sit:1},
 {n:4,id:'p4',h:1.09,sk:SK.p4,lip:0x6a3a2c,eye:0x1c120a,hr:0x120d0a,hs:'curly',top:0xe0782a,bot:0x1b1b1f,shoe:0xf0f0f0,sole:0xdddddd,hood:1,phones:1,sw:1.02,bw:.94,fw:.98,ns:1.05,lw:1.08,lt:1.2,brow:0x120d0a,sit:1},
 {n:5,id:'vis',h:1.0,sk:SK.vis,lip:0x8a5642,eye:0x2a1a10,hr:0x2b1d14,hs:'side',top:0x4a4f58,bot:0x3e434b,shoe:0x121214,lapel:0x3a3e46,inner:0xbfd7ea,tie:0x8c1d2c,case:1,bw:1,fw:1,ns:1.05,brow:0x2b1d14,cuff:0xbfd7ea}
].map(c=>Object.assign({},base,c));
const Hs=CFG.map(Human),PEOPLE=Hs.map(H=>H.g);Hs.forEach(H=>f0.add(H.g));
const [REC,P1,P2,P3,P4,VIS]=Hs;
// stand/sit placement
REC.g.position.set(1.9,.2,2.52);
function seat(H,anc,lx,sit){H.g.position.set(lx,0,-.12);anc.add(H.g);H.sit=1;H.P.py=(.54+.08)/H.h;H.P.pz=0;H.seatZ=.0}
const ancA=new THREE.Group(),ancB=new THREE.Group();[[ancA,5.3],[ancB,2.3]].forEach(a=>{a[0].position.set(-8.4,.2,a[1]);a[0].rotation.y=-PI/2;f0.add(a[0])});
seat(P1,ancA,-.5);seat(P2,ancA,.5);seat(P3,ancB,-.5);seat(P4,ancB,.5);
VIS.g.position.set(2.1,.2,4.45);VIS.g.rotation.y=PI;
// ---------------- arm pose presets (left-arm convention; right arm mirrors automatically) ----------------
const AP={rest:{f:.04,a:.07,t:0,e:-.18,ft:0,w:0,wz:0,c:.3,p:0},
 grip:{f:.02,a:.05,t:0,e:-.12,ft:0,w:0,wz:0,c:.95,p:0},
 counter:{f:-.9,a:0,t:0,e:-.9,ft:-1.45,w:-.05,wz:0,c:.18,p:0},
 open:{f:-.55,a:.3,t:0,e:-1.3,ft:-.55,w:-.15,wz:0,c:.12,p:0},
 wave:{f:-.2,a:1.0,t:0,e:-2.0,ft:.35,w:-.1,wz:0,c:.05,p:0},
 point:{f:.35,a:1.35,t:0,e:-.25,ft:-.4,w:0,wz:0,c:.1,p:0},
 phone:{f:-.62,a:-.12,t:0,e:-1.62,ft:-.7,w:-.35,wz:0,c:.55,p:0},
 lap:{f:-.62,a:.0,t:0,e:-1.0,ft:-1.15,w:-.05,wz:0,c:.3,p:0},
 knee:{f:-.5,a:.08,t:0,e:-.95,ft:-1.2,w:-.05,wz:0,c:.35,p:0},
 chin:{f:-.8,a:.1,t:0,e:-2.2,ft:-.6,w:-.2,wz:0,c:.4,p:0},
 press:{f:-.5,a:0,t:0,e:-.9,ft:-.9,w:0,wz:0,c:.4,p:1}};
const setArm=(H,i,p,k)=>{const g=H.ag[i];for(const n of ARMK)g[n]=p[n];if(k)for(const n in k)g[n]=k[n]};
const setIK=(H,i,x,y,z,on)=>{H.ikT[i].set(x,y,z);H.ikOn[i]=on};
const ikL=(H,i,x,y,z)=>{H.g.updateMatrixWorld(true);H.ikT[i].set(x,y,z);H.g.localToWorld(H.ikT[i]);H.ikOn[i]=true};
const camV=new V3(),tmpV=new V3();
// look direction (character-local yaw/pitch) toward a world point
function lookAt(H,w){H.g.updateMatrixWorld(true);H.hd.getWorldPosition(tmpV);const l=H.g.worldToLocal(camV.copy(w)),o=H.g.worldToLocal(tmpV.clone());const dx=l.x-o.x,dy=l.y-o.y,dz=l.z-o.z;return[Math.atan2(dx,dz),Math.atan2(-dy,Math.hypot(dx,dz))]}
function gazeStep(H,dt,list){const s=H.s;if(s.cam){const l=lookAt(H,C.position);s.gy=clamp(l[0],-1.25,1.25);s.gx=clamp(l[1],-.5,.5);return}
 s.gt-=dt;if(s.gt<=0){let r=Math.random()*list.reduce((a,b)=>a+b.w,0),pk=list[0];for(const o of list){if((r-=o.w)<=0){pk=o;break}}s.gy=pk.y+rr(-.07,.07);s.gx=pk.p+rr(-.05,.05);s.gt=rr(pk.d[0],pk.d[1])}}
function headEyes(H,dt,share){const P=H.P,s=H.s;share=share||.62;P.hy=dmp(P.hy,s.gy*share,3.2,dt);P.hx=dmp(P.hx,s.gx*share,3.2,dt);
 s.ey=dmp(s.ey,clamp(s.gy-P.hy*1.0,-.55,.55),16,dt);s.ex=dmp(s.ex,clamp(s.gx-P.hx,-.35,.4),16,dt);P.ey=s.ey;P.ex=s.ex}
const S3=(H,k,v,r,dt)=>H.P[k]=dmp(H.P[k],v,r||3,dt);
// ---------------- seated people ----------------
// seated legs/hips: ankle target forward/down from the hip, solved by IK
function sit(H,az,az2){H.lt[0].z=az;H.lt[1].z=az2==null?az:az2;H.lt[0].y=H.lt[1].y=.065;H.lt[0].p=H.lt[1].p=0}
const CV={t:0,who:-1,next:5,last:-1};
function convo(dt){CV.t+=dt;if(CV.t<CV.next)return;if(CV.who<0){CV.who=Math.random()<.5?3:4;CV.next=CV.t+rr(2.4,4.2)}else{const o=CV.who;CV.who=-1;if(Math.random()<.35){CV.who=o===3?4:3;CV.next=CV.t+rr(1.8,3)}else CV.next=CV.t+rr(5,11)}}
function seatBrain(H,dt,t){const s=H.s,P=H.P,id=H.id,beat=Math.sin(t*2.3)+.6*Math.sin(t*3.7);
 H.ar=4;s.t+=dt;
 // posture drift (every few seconds)
 s.pt=(s.pt||0)-dt;if(s.pt<=0){s.pt=rr(7,16);s.lean=rr(-.08,.1);s.shift=rr(-.02,.02)}
 S3(H,'sx',(s.lean||0)-.04,1.2,dt);S3(H,'px',s.shift||0,1.2,dt);S3(H,'py',(.54+.08)/H.h+.0,3,dt);
 if(s.react>0){s.react-=dt;s.cam=s.react>0}
 const lst=[{y:0,p:.04,w:4,d:[2.5,6]},{y:.25,p:.1,w:1,d:[1.5,3]},{y:-.3,p:.0,w:1,d:[1.5,3]}];
 if(id==='p1'){sit(H,.34);const up=Math.sin(t*.35)>.6||s.cam;
  setArm(H,0,AP.phone,{a:-.25});setArm(H,1,AP.phone,{a:-.25});ikL(H,0,0,P.py+.4,.3);ikL(H,1,0,P.py+.4,.3);s.fing=up?0:.5;
  if(!up){s.gy=.05;s.gx=.55;S3(H,'br',-.1,3,dt);S3(H,'sm',.25,2,dt)}else gazeStep(H,dt,lst);S3(H,'sx',.1,1.5,dt);S3(H,'sm',up?.2:.3,2,dt)}
 else if(id==='p2'){sit(H,.3,.26);setArm(H,0,AP.lap,{a:-.12});setArm(H,1,AP.lap,{a:-.12});ikL(H,0,0,P.py+.0,.2);ikL(H,1,0,P.py+.0,.22);
  const lk=Math.sin(t*.27+1)>.75;if(lk&&!s.cam){s.gy=.0;s.gx=0;const l=(Math.sin(t*.27+1)>.9);s.gy=-.8}else gazeStep(H,dt,lst);S3(H,'sm',lk?.6:.25,2,dt);S3(H,'hz',lk?.08:0,2,dt)}
 else if(id==='p3'||id==='p4'){const me=H.id==='p3'?3:4,sp=CV.who===me,lis=CV.who>=0&&!sp,oth=me===3?.9:-.9;
  sit(H,id==='p3'?.34:.52,id==='p3'?.34:.5);
  s.tk=sp?1:0;
  const gi=id==='p3'?0:1,oi=1-gi;setArm(H,gi,sp?AP.open:AP.knee,sp?{f:-.5+.2*beat,e:-1.3+.15*beat}:{a:-.1});setArm(H,oi,AP.knee,{a:-.1});
  ikL(H,oi,0,P.py-.01,.32);if(sp)H.ikOn[gi]=false;else ikL(H,gi,0,P.py-.01,.32);
  if(sp||lis){if(!s.cam){s.gy=oth;s.gx=.02}S3(H,'hx',lis?.04*Math.sin(t*4)+.03:0,3,dt);S3(H,'sm',sp?.45:.35,2,dt);S3(H,'br',sp?.3:.1,3,dt)}else{gazeStep(H,dt,lst);S3(H,'sm',.2,2,dt);S3(H,'br',0,3,dt)}
  if(lis)s.nod=.07*Math.sin(t*3.2);else s.nod=0;
  if(id==='p4')S3(H,'sx',-.12+(s.lean||0)*.3,1.2,dt)}
 headEyes(H,dt,id==='p1'&&!s.cam?.9:.62);if(s.nod)H.P.hx+=s.nod;apply(H,dt)}

// ---------------- receptionist ----------------
const RLINES={bn:'আসসালামু আলাইকুম! ডিজিটাল সেবায় আপনাকে স্বাগতম। আমি আপনাকে কীভাবে সাহায্য করতে পারি?',en:'Hello, welcome to Digital Seba. How may I help you today?'};
function greet(){const s=REC.s;if(s.act==='greet'||s.speaking)return false;s.act='greet';s.at=0;s.cam=true;
 say(REC,[{t:RLINES.bn,l:'bn'},{t:RLINES.en,l:'en'}],'<b>রাকিব – রিসেপশনিস্ট</b><br>'+RLINES.bn+'<br><span style="color:#9fd3ea">'+RLINES.en+'</span>',()=>{s.sdone=s.at});return true}
const RL2={bn:'অনুগ্রহ করে লিফটে করে প্রথম তলায় যান।',en:'Please take the lift to the first floor.'};
function brainRec(H,dt,t){const s=H.s,P=H.P,V=VIS.v;H.ar=6;s.t+=dt;let wave=0,open=0,point=0;
 H.lt[0].z=.05;H.lt[1].z=-.03;H.lt[0].y=H.lt[1].y=.065;
 const lst=[{y:0,p:.04,w:3,d:[2,4.5]},{y:.7,p:.22,w:2,d:[1.5,3]},{y:-.42,p:0,w:1.5,d:[1.5,3]}];
 if(s.act==='greet'){s.at+=dt;wave=sm((s.at-.15)/.5)*(1-sm((s.at-2.3)/.5));open=sm((s.at-2.3)/.6)*(s.speaking?1:Math.max(0,1-(s.at-(s.sdone||99))/.5));
  if(s.at>2.6&&!s.speaking&&s.sdone!=null&&s.at-s.sdone>.8){s.act=null;s.cam=false;s.sdone=null}}
 else if(s.act==='point'){s.at+=dt;point=sm((s.at-.2)/.5)*(s.speaking?1:Math.max(0,1-(s.at-(s.sdone||99))/.6));if(!s.speaking&&s.sdone!=null&&s.at-s.sdone>.8){s.act=null;s.sdone=null}}
 else if(s.react>0){s.react-=dt;s.cam=s.react>0;wave=.0}
 if(s.act==='point'||V.st==='talk1'||V.st==='reply'){const l=lookAt(REC,VIS.hd.getWorldPosition(new V3()));s.gy=clamp(l[0],-1,1);s.gx=clamp(l[1],-.4,.4);if(V.st==='talk1')s.tk=0}
 else gazeStep(H,dt,lst);
 s.tk=s.speaking?1:0;s.amp=1;
 // arms: counter (IK) unless gesturing
 const mir=i=>i?-1:1;
 for(let i=0;i<2;i++){let on=true;
  if(wave>.02&&i===1){on=false;setArm(H,1,AP.wave,{wz:.5*Math.sin(t*9)})}
  else if(open>.02){on=false;const b=Math.sin(t*2.6+i*1.4);setArm(H,i,AP.open,{f:-.55+.12*b,e:-1.3+.1*b,wz:.12*Math.sin(t*3+i)})}
  else if(point>.02&&i===0){on=false;setArm(H,0,AP.point)}
  else setArm(H,i,AP.counter);
  if(on){const sh=H.arm[i].a;sh.getWorldPosition(tmpV);setIK(H,i,tmpV.x,1.322,2.96,true)}else H.ikOn[i]=false}
 s.fing=(s.act||open>.02||wave>.02)?0:(Math.sin(t*.4)>.5?.45:0);
 // body
 const wv=Math.max(wave,open,point);
 S3(H,'sm',.3+.55*wv+(s.speaking?.15:0),3,dt);S3(H,'br',.1+.5*wv,3,dt);
 S3(H,'sx',.07+(s.act==='greet'&&s.at<.9?.06:0),2,dt);S3(H,'sy',clamp(s.gy,-.6,.6)*.35,2.5,dt);S3(H,'px',.012*Math.sin(t*.35),1,dt);S3(H,'py',.915,2,dt);
 if(s.act==='greet')S3(H,'hx',.0+.05*Math.sin(t*2.2),3,dt);
 headEyes(H,dt,.65);apply(H,dt)}

// ---------------- visitor: stand, talk, walk to lift, ride ----------------
VIS.v={st:'idle',tm:0,yaw:PI,yr:0,v:0,ph:0,wk:0,go:false,hide:0};VIS.walk=0;
const PATH1=[[2.1,4.45],[5.2,4.9],[7.7,4.4],[8.56,-.95],[8.56,-1.38]];
function turnTo(H,hd,dt){const V=H.v,d=angD(hd,V.yaw);V.yr=dmp(V.yr,clamp(d*4,-2.6,2.6),9,dt);V.yaw+=V.yr*dt;H.g.rotation.y=V.yaw;return Math.abs(d)}
function moveTo(H,dt,x,z,vmax,stop){const g=H.g,V=H.v,dx=x-g.position.x,dz=z-g.position.z,d=Math.hypot(dx,dz);const dh=turnTo(H,Math.atan2(dx,dz),dt);
 const want=Math.min(vmax,Math.sqrt(2*1.1*Math.max(0,d-(stop||0))))*(dh<.45?1:.15);V.v=dmp(V.v,want,5,dt);g.position.x+=Math.sin(V.yaw)*V.v*dt;g.position.z+=Math.cos(V.yaw)*V.v*dt;return d}
function gfoot(ph,str,lift){const st=.6,d=.3*str;let z,y=0,p;if(ph<st){const u=ph/st;z=d*(1-2*u);p=u<.15?lerp(-.2,0,u/.15):u>.8?lerp(0,.45,(u-.8)/.2):0}else{const u=(ph-st)/(1-st),e=sm(u);z=lerp(-d,d,e);y=lift*Math.sin(PI*u);p=lerp(.45,-.2,e)}return{z,y:.065+y,p}}
function gait(H,dt,turning){const V=H.v,P=H.P,h=H.h,fq=1.05;let str=V.v>.04?V.v/(h*fq):(turning?.22:0);const on=str>.02;V.wk=dmp(V.wk,on?1:0,7,dt);H.walk=V.wk>.05;
 if(on)V.ph=(V.ph+fq*dt)%1;const sv=clamp(str/1.0,0,1.15);
 const f0_=gfoot(V.ph,str,.075),f1_=gfoot((V.ph+.5)%1,str,.075),st=[{z:.03,y:.065,p:0},{z:-.03,y:.065,p:0}];
 [f0_,f1_].forEach((f,i)=>{const L=H.lt[i];L.z=lerp(st[i].z,f.z,V.wk);L.y=lerp(.065,f.y,V.wk);L.p=lerp(0,f.p,V.wk)});
 let py=.915;if(V.wk>.02){let m=.925;[[f0_,V.ph],[f1_,(V.ph+.5)%1]].forEach(a=>{if(a[1]<.6){const q=.065+Math.sqrt(.856*.856-a[0].z*a[0].z);m=Math.min(m,q)}});py=lerp(.915,Math.min(.915,m-.004),V.wk)}
 S3(H,'py',py,14,dt);const c2=Math.cos(2*PI*V.ph),s2=Math.sin(2*PI*V.ph);
 S3(H,'sy',-.14*s2*sv*V.wk,10,dt);S3(H,'pry',.1*s2*sv*V.wk,10,dt);S3(H,'sx',.05*sv*V.wk,6,dt);S3(H,'px',.012*s2*V.wk,10,dt);return{sv,c2,s2}}
const ownArms=(H,left,right)=>{setArm(H,0,left);setArm(H,1,right)};
function startWalk(){const V=VIS.v;if(V.st!=='idle'||V.go)return false;V.go=true;return true}
function resetVis(){const V=VIS.v;V.st='idle';V.tm=0;V.go=false;V.yaw=PI;V.yr=0;V.v=0;V.ph=0;V.wk=0;VIS.g.visible=true;VIS.g.position.set(2.1,.2,4.45);VIS.g.rotation.y=PI;VIS.ikOn[0]=VIS.ikOn[1]=false;VIS.P.py=.915;VIS.s.tk=0;REC.s.act=null;REC.s.speaking=false}
function brainVis(H,dt,t){const s=H.s,P=H.P,V=H.v,g=H.g;H.ar=5;s.t+=dt;V.tm+=dt;let turning=false,arms='idle',look=null;
 const lst=[{y:0,p:.0,w:3,d:[2,4]},{y:-.15,p:.2,w:1,d:[1.5,3]}],recW=REC.hd.getWorldPosition(new V3());
 const lifted=()=>{g.position.y=cabin.position.y+.1};
 switch(V.st){
 case 'idle':{const l=lookAt(H,recW);if(!s.cam)gazeStep(H,dt,[{y:l[0],p:l[1],w:4,d:[2,5]},{y:l[0]+.5,p:.1,w:1,d:[1,2]}]);S3(H,'py',.915,3,dt);S3(H,'px',.012*Math.sin(t*.3),1,dt);H.lt[0].z=.05;H.lt[1].z=-.03;V.v=dmp(V.v,0,6,dt);gait(H,dt,false);
  if(V.go){V.st='talk1';V.tm=0}break}
 case 'talk1':{const l=lookAt(H,recW);s.gy=l[0];s.gx=l[1];s.tk=1;if(V.tm>2.6){s.tk=0;V.st='reply';V.tm=0;REC.s.act='point';REC.s.at=0;REC.s.sdone=null;say(REC,[{t:RL2.bn,l:'bn'},{t:RL2.en,l:'en'}],'<b>রাকিব</b><br>'+RL2.bn+'<br><span style="color:#9fd3ea">'+RL2.en+'</span>',()=>{REC.s.sdone=REC.s.at})}gait(H,dt,false);arms='talk';break}
 case 'reply':{const l=lookAt(H,recW);s.gy=l[0];s.gx=l[1];s.tk=0;H.P.hx+=0;if(V.tm>.8&&REC.s.act==null){V.st='walk';V.tm=0;V.i=1}gait(H,dt,false);arms='listen';break}
 case 'walk':{s.tk=0;s.gy=0;s.gx=.03;const p=PATH1[V.i];const d=moveTo(H,dt,p[0],p[1],1.15,V.i===PATH1.length-1?.02:0);turning=V.v<.2;
  if(d<(V.i===PATH1.length-1?.07:.35)){if(V.i<PATH1.length-1)V.i++;else{V.st='press';V.tm=0}}gait(H,dt,turning);arms='walk';break}
 case 'press':{V.v=dmp(V.v,0,8,dt);const a=turnTo(H,PI,dt);gait(H,dt,a>.3);s.gy=-.35;s.gx=.1;arms='press';if(V.tm>.9&&!V.called){V.called=1;callLift(0)}if(V.tm>1.6){V.st='wait';V.tm=0;V.called=0}break}
 case 'wait':{V.v=dmp(V.v,0,8,dt);gait(H,dt,false);s.gy=0;s.gx=-.4;arms='idle';if(lift.fl===0&&lift.state==='open'&&lift.door>.95){V.st='enter';V.tm=0;V.i=0}else if(V.tm>30){resetVis()}break}
 case 'enter':{s.gy=0;s.gx=.05;const P3=[[7.85,-1.15],[7.85,-3.35]],p=P3[V.i],d=moveTo(H,dt,p[0],p[1],.95,V.i===1?.02:0);turning=V.v<.2;if(d<(V.i===1?.06:.25)){if(V.i<1)V.i++;else{V.st='turnin';V.tm=0}}gait(H,dt,turning);arms='walk';break}
 case 'turnin':{V.v=dmp(V.v,0,8,dt);const a=turnTo(H,0,dt);gait(H,dt,a>.25);arms='idle';if(a<.08&&V.tm>.4){V.st='ride';V.tm=0;callLift(1)}break}
 case 'ride':{lifted();V.v=dmp(V.v,0,8,dt);gait(H,dt,false);arms='idle';s.gy=0;s.gx=-.45;if(lift.fl===1&&lift.state==='open'&&lift.door>.95){V.st='exit';V.tm=0;V.i=0}else if(V.tm>40){V.st='gone';V.tm=0}break}
 case 'exit':{lifted();s.gy=0;s.gx=.03;const P4=[[7.85,-1.2],[6.6,.4],[5.4,1.2]],p=P4[V.i];turnTo(H,Math.atan2(p[0]-g.position.x,p[1]-g.position.z),dt);const d=moveTo(H,dt,p[0],p[1],1.1,0);turning=false;if(d<.3){if(V.i<2)V.i++;else{V.st='gone';V.tm=0}}gait(H,dt,false);arms='walk';
  if(g.position.z>-1.7)g.position.y=floors[1].position.y+.2;break}
 case 'gone':{if(!V.gd){V.gd=1;g.visible=false;callLift(0)}if(V.tm>6){V.gd=0;resetVis()}return}
 }
 // arms by state
 const sv=H.walk?clamp(V.v/1.1,0,1.1):0;
 if(arms==='walk'||arms==='idle'||arms==='talk'||arms==='listen'){
  const sw=Math.cos(2*PI*V.ph)*.42*Math.min(1,sv)*V.wk,b=Math.sin(t*2.5);H.ikOn[0]=H.ikOn[1]=false;
  setArm(H,0,AP.grip,{f:.02-.12*Math.max(0,-sw)*.0+(-.1*sw)});
  if(arms==='talk'){setArm(H,1,AP.open,{f:-.55+.15*b,e:-1.35+.12*b,wz:.1*Math.sin(t*3)})}else setArm(H,1,AP.rest,{f:-sw*1.0+.04,e:-.2-.45*Math.abs(sw)});
  H.ag[0].f=.03+sw*.25}
 if(arms==='press'){H.ag[0].f=.03;setArm(H,1,AP.press);setIK(H,1,0,1.285,-1.62,V.tm>.15)}
 else if(arms!=='press')H.ikOn[1]=false;
 S3(H,'sm',arms==='talk'?.4:.15,3,dt);if(arms==='talk'){s.amp=1}
 s.fing=0;headEyes(H,dt,.65);apply(H,dt)}

// ---------------- main loop hooks / API ----------------
let LODD=LOW?8:14;
window.peopleQ=n=>{LODD=n==='Low'?8:n==='Medium'?14:22};
window.peopleTick=(dt,now)=>{convo(dt);for(let i=0;i<Hs.length;i++){const H=Hs[i];if(!H.g.visible&&H!==VIS)continue;H.g.updateMatrixWorld(true);
  if(H!==VIS||H.g.visible){const near=C.position.distanceTo(H.g.position)<LODD*(LOW?1:1);H.fg.visible=near;H.arm.forEach(a=>a.fgrp.visible=near)}
  (H===REC?brainRec:H===VIS?brainVis:seatBrain)(H,dt,H.s.t)}};
window.personClick=i=>{const H=Hs[i];if(!H)return;if(i===0){greet()}else if(i===5){if(!startWalk())H.s.react=2}else{H.s.react=3}};
window.DSPeople={Hs,REC,VIS,greet,startWalk,resetVis,say,SP,CV,ik2,AP,apply,PEOPLE,lookAt};
// UI: extra buttons in the ROOMS panel
{const r=document.getElementById('rooms'),l=document.createElement('small');l.textContent='PEOPLE';l.style.marginTop='6px';r.appendChild(l);
 [['Greet receptionist',()=>{greet()}],['Visitor → lift',()=>{if(navRoom!==null&&navRoom!=='reception'&&navRoom!=='lift'||(navRoom===null&&!fm))navTo('reception');startWalk()}],['Reset people',()=>{resetVis()}]].forEach(a=>{const b=document.createElement('button');b.textContent=a[0];b.id='pp'+a[0][0];b.onclick=a[1];r.appendChild(b)})}
window.peopleQ(qs.value);
})();
/*P4-END*/
