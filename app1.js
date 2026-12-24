
const CY=0x12c4ff,FH=4,W=24,D=14,SL=.35,PI=Math.PI;
const FL=[["Ground Floor","Reception, product warehouse, packaging department and washroom."],
["First Floor","Natural Cure call center and moderator room."],
["Second Floor","Alishop call center and moderator room."],
["Third Floor","Deshi.Gift call center and moderator room."],["Fourth Floor","Wholesale Bangladesh call center and moderator room."],
["Fifth Floor","Courier Department and Executive Room."],["Sixth Floor","Open office workspace."],["Seventh Floor","Open office workspace."],["Eighth Floor","Open office workspace."],["Ninth Floor","Open office workspace."],["Tenth Floor","Open office workspace."],["Roof Garden","Roof garden with a pond, trees, flowers, benches and a view over the city."]];
const MOB=/Android|iPhone|iPad/i.test(navigator.userAgent);
const Q={Low:{pr:.85,sh:0},Medium:{pr:1.5,sh:1024},High:{pr:2,sh:2048}};
const R=new THREE.WebGLRenderer({antialias:!MOB,powerPreference:'high-performance'});R.debug.checkShaderErrors=false;
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.shadowMap.type=THREE.PCFSoftShadowMap;
document.body.prepend(R.domElement);
const S=new THREE.Scene();S.fog=new THREE.Fog(0xcfe3f0,90,260);
const C=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,.1,500);
const OC=new THREE.OrbitControls(C,R.domElement);OC.enableDamping=true;OC.maxPolarAngle=PI/2.02;OC.minDistance=1;OC.maxDistance=170;
// sky + image-based reflections
function sky(){const m=new THREE.Mesh(new THREE.SphereGeometry(350,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
uniforms:{uTop:{value:new THREE.Color(.28,.52,.8)},uHor:{value:new THREE.Color(.82,.89,.94)},uSunD:{value:new THREE.Vector3(.3,.8,.5).normalize()},uSunC:{value:new THREE.Color(1,.95,.85)},uStar:{value:0}},
vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform vec3 uTop,uHor,uSunC,uSunD;uniform float uStar;varying vec3 p;float hs(vec3 q){return fract(sin(dot(q,vec3(12.9898,78.233,37.719)))*43758.5453);}void main(){vec3 d=normalize(p);float h=clamp(d.y*1.6,0.,1.);vec3 c=mix(uHor,uTop,pow(h,.6));float s=max(dot(d,uSunD),0.);c+=uSunC*(pow(s,700.)*3.+pow(s,10.)*.22);c+=vec3(step(.9972,hs(floor(d*220.)))*smoothstep(0.,.2,d.y)*uStar);gl_FragColor=vec4(c,1.);\n#include <encodings_fragment>\n}'}));m.raycast=()=>{};return m}
const SKYM=sky();S.add(SKYM);{const sc=new THREE.Scene();sc.add(sky());S.environment=new THREE.PMREMGenerator(R).fromScene(sc,.02).texture}
const HEMI=new THREE.HemisphereLight(0xdff1ff,0x556655,.35);S.add(HEMI);
const sun=new THREE.DirectionalLight(0xfff2dd,2);sun.position.set(30,45,35);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:5,far:240});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;S.add(sun);
function applyQ(n){const q=Q[n];R.setPixelRatio(Math.min(devicePixelRatio,q.pr));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=q.sh>0;
if(q.sh){sun.shadow.mapSize.set(q.sh,q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
S.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>m.needsUpdate=true)});window.peopleQ&&peopleQ(n)}
// procedural PBR textures (colour + bump)
const rnd=Math.random;
function CT(sz,fn,rep,srgb=true){const c=document.createElement('canvas');c.width=c.height=sz;fn(c.getContext('2d'),sz);const t=new THREE.CanvasTexture(c);
t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=4;if(srgb)t.encoding=THREE.sRGBEncoding;return t}
function speck(g,s,n,a,c,z=2){for(let i=0;i<n;i++){g.fillStyle='rgba('+c+','+rnd()*a+')';g.fillRect(rnd()*s,rnd()*s,1+rnd()*z,1+rnd()*z)}}
const bNoise=CT(512,(g,s)=>{g.fillStyle='#888';g.fillRect(0,0,s,s);speck(g,s,12000,1,'0,0,0');speck(g,s,8000,1,'255,255,255')},[2,1],false);
const tConc=CT(512,(g,s)=>{g.fillStyle='#c9cdd0';g.fillRect(0,0,s,s);speck(g,s,9000,.18,'60,64,68');speck(g,s,6000,.12,'255,255,255')},[2,1]);
const tMarb=CT(512,(g,s)=>{for(let a=0;a<2;a++)for(let b=0;b<2;b++){g.fillStyle=(a+b)%2?'#e8e4dc':'#efece6';g.fillRect(a*256,b*256,256,256)}
g.lineWidth=1.2;for(let i=0;i<26;i++){g.strokeStyle='rgba(120,116,108,'+(.08+rnd()*.15)+')';g.beginPath();let x=rnd()*s,y=rnd()*s;g.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd()-.4)*70;y+=(rnd()-.4)*70;g.lineTo(x,y)}g.stroke()}
g.strokeStyle='rgba(90,90,90,.55)';g.lineWidth=2;for(let i=0;i<3;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,s);g.moveTo(0,i*256);g.lineTo(s,i*256);g.stroke()}},[10,5.5]);
const bMarb=CT(512,(g,s)=>{g.fillStyle='#ccc';g.fillRect(0,0,s,s);g.strokeStyle='#222';g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,s);g.moveTo(0,i*256);g.lineTo(s,i*256);g.stroke()}},[10,5.5],false);
const tWood=CT(512,(g,s)=>{for(let i=0;i<8;i++){g.fillStyle='hsl(28,'+(35+rnd()*10)+'%,'+(30+rnd()*10)+'%)';g.fillRect(0,i*64,s,64);
for(let k=0;k<40;k++){g.strokeStyle='rgba(40,20,5,'+rnd()*.25+')';g.beginPath();const y=i*64+rnd()*64;g.moveTo(0,y);g.bezierCurveTo(150,y+rnd()*6,350,y-rnd()*6,s,y);g.stroke()}g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,i*64,s,2)}},[6,3]);
const tAsph=CT(256,(g,s)=>{g.fillStyle='#34383c';g.fillRect(0,0,s,s);speck(g,s,5000,.5,'120,120,120',1);speck(g,s,3000,.5,'10,10,10')},[50,4]);
const tGrass=CT(256,(g,s)=>{g.fillStyle='#4a7d3e';g.fillRect(0,0,s,s);for(let i=0;i<2500;i++){g.strokeStyle='hsl('+(90+rnd()*30)+',45%,'+(22+rnd()*20)+'%)';const x=rnd()*s,y=rnd()*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd()*4-2,y-3-rnd()*6);g.stroke()}},[80,80]);
const pav=(h,sa,l,rep)=>CT(256,(g,s)=>{g.fillStyle='#555';g.fillRect(0,0,s,s);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle='hsl('+h+','+sa+'%,'+(l+rnd()*8)+'%)';g.fillRect(i*64+1,j*64+1,62,62)}},rep);
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o));
const mConc=M(0xffffff,{map:tConc,bumpMap:bNoise,bumpScale:1.5,roughness:.85});
const mMarb=M(0xffffff,{map:tMarb,bumpMap:bMarb,bumpScale:.6,roughness:.12,metalness:.05,envMapIntensity:.8});
const mWood=M(0xffffff,{map:tWood,bumpMap:bNoise,bumpScale:.8,roughness:.45});
const mAsph=M(0xffffff,{map:tAsph,bumpMap:bNoise,bumpScale:1,roughness:.95});
const mGrass=M(0xffffff,{map:tGrass,roughness:1});
const mPave=M(0xffffff,{map:pav(25,8,60,[18,5]),bumpMap:bNoise,bumpScale:1,roughness:.9});
const mRoof=M(0xffffff,{map:pav(15,14,52,[10,6]),bumpMap:bNoise,bumpScale:1,roughness:.85});
const mCeil=M(0xf4f4f2,{roughness:.9,side:THREE.DoubleSide}),mAl=M(0xaab2b8,{metalness:.9,roughness:.32}),mDk=M(0x1b2530,{metalness:.7,roughness:.35});
const mSill=M(0x8d959b,{metalness:.8,roughness:.4}),mCh=M(0xdddddd,{metalness:1,roughness:.15}),mWh=M(0xffffff,{roughness:.6});
const mCy=M(CY,{emissive:CY,emissiveIntensity:.8}),mLamp=M(0xfff2cc,{emissive:0xffe9b0,emissiveIntensity:.6});
const glass=new THREE.MeshPhysicalMaterial({color:0x9fd3ea,metalness:0,roughness:.03,transparent:true,opacity:.28,envMapIntensity:1.5,side:THREE.DoubleSide,depthWrite:false});
const UB=new THREE.BoxGeometry(1,1,1);
function box(w,h,d,m,x=0,y=0,z=0,p){const b=new THREE.Mesh(UB,m);b.scale.set(w,h,d);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;(p||S).add(b);return b}
function inst(geo,m,list,p){const im=new THREE.InstancedMesh(geo,m,list.length),o=new THREE.Object3D();
list.forEach((a,k)=>{o.position.set(a[0],a[1],a[2]);o.scale.set(a[3]||1,a[4]||1,a[5]||1);o.updateMatrix();im.setMatrixAt(k,o.matrix)});im.castShadow=im.receiveShadow=true;im.frustumCulled=false;(p||S).add(im);return im}
function pane(w,h,x,y,p){const g=new THREE.Mesh(new THREE.BoxGeometry(w,h,.03),glass);g.position.set(x,y,0);p.add(g)}
// ground, forecourt, parking, street
const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),mGrass);gr.rotation.x=-PI/2;gr.receiveShadow=true;S.add(gr);
box(36,.1,9.5,mPave,0,.05,11.75);box(22,.06,9.5,mAsph,26,.03,11.75);box(200,.14,3.6,mPave,0,.07,18.2);box(200,.1,18,mAsph,0,.05,29);
inst(UB,mWh,[...Array(25)].map((_,k)=>[-96+k*8,.11,29,2.4,.02,.2]),S);
inst(UB,mWh,[...Array(50)].map((_,k)=>[-96+(k%25)*8,.11,k<25?24:34,2.4,.02,.12]),S);
const lx=[-36,-24,-12,0,12,24,36];
inst(new THREE.CylinderGeometry(.09,.09,1,10),mDk,lx.map(x=>[x,4.2,19,1,8.4,1]),S);
inst(UB,mDk,lx.map(x=>[x,8.35,20.1,.1,.1,2.4]),S);inst(UB,mLamp,lx.map(x=>[x,8.25,21.1,.5,.12,1]),S);
inst(new THREE.CylinderGeometry(.08,.08,.9,10),mDk,[-8,-6,-4,4,6,8].map(x=>[x,.55,16.2,1,1,1]),S);
[[7.2,9],[8,9]].forEach(p=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(.26,.22,.8,14),M(0x2e6b3e,{roughness:.6}));b.position.set(p[0],.5,p[1]);b.castShadow=true;S.add(b)});
let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const tg=new THREE.CylinderGeometry(.12,.22,1,8),lg=new THREE.IcosahedronGeometry(1,2),mTr=M(0x5a4030,{roughness:.95,bumpMap:bNoise,bumpScale:2}),mLf=M(0x2f7d3a,{roughness:.8});
function tree(x,z,s){const g=new THREE.Group(),t=new THREE.Mesh(tg,mTr);t.scale.set(s,3*s,s);t.position.y=1.5*s;t.castShadow=true;g.add(t);
[[0,4.2,0,1.7],[.9,3.5,.4,1.2],[-.8,3.7,-.5,1.3]].forEach(c=>{const l=new THREE.Mesh(lg,mLf);l.scale.setScalar(c[3]*s);l.position.set(c[0]*s,c[1]*s,c[2]*s);l.castShadow=true;g.add(l)});g.position.set(x,0,z);S.add(g)}
[[-18,13],[-30,12],[30,12],[-26,-6],[26,-6],[0,-14],[-14,-14],[14,-14],[-34,-12],[34,-12],[-12,16.5],[12,16.5]].forEach(t=>tree(t[0],t[1],.9+rn()*.4));
// ---- Phase 2: slab openings, lift shaft/cabin, staircase ----
const HL=[[6.83,8.9,-6.52,-1.87],[9.1,11.575,-6.525,-2.6]];
function holed(w,d,hs){const s=new THREE.Shape();s.moveTo(-w/2,-d/2);s.lineTo(w/2,-d/2);s.lineTo(w/2,d/2);s.lineTo(-w/2,d/2);s.closePath();
hs.forEach(h=>{const p=new THREE.Path();p.moveTo(h[0],-h[3]);p.lineTo(h[1],-h[3]);p.lineTo(h[1],-h[2]);p.lineTo(h[0],-h[2]);p.closePath();s.holes.push(p)});return s}
function rep(m,r){const c=m.clone();['map','bumpMap'].forEach(k=>{if(c[k]){c[k]=c[k].clone();c[k].needsUpdate=true;c[k].repeat.set(r,r)}});return c}
const mMarbU=rep(mMarb,.4167),mWoodU=rep(mWood,.25),mConcU=rep(mConc,.25);
const mSt=M(0xc9ced2,{metalness:1,roughness:.3}),mTr2=M(0x3a3f45,{roughness:.5,metalness:.3}),TR=.445,landing=[],cabPan=[],cabBtn=[];
const dc=document.createElement('canvas');dc.width=128;dc.height=64;const dg=dc.getContext('2d'),dispTex=new THREE.CanvasTexture(dc);dispTex.encoding=THREE.sRGBEncoding;
const dispM=new THREE.MeshBasicMaterial({map:dispTex});let dTxt='';
function drawDisp(t){if(t===dTxt)return;dTxt=t;dg.fillStyle='#050a0e';dg.fillRect(0,0,128,64);dg.fillStyle='#ff5a3c';dg.font='bold 44px monospace';dg.textAlign='center';dg.textBaseline='middle';dg.fillText(t,64,34);dispTex.needsUpdate=true}
drawDisp('  1');
const stepsA=[],stepsB=[];for(let k=1;k<=11;k++){stepsA.push([9.7,.2+k/6-.03,-2.6-(k-.5)*.26,1.2,.06,.26]);stepsB.push([10.95,2.2+k/6-.03,-5.45+(k-.5)*.26,1.2,.06,.26])}
function core(g,i){const c=mConc;
box(.15,3.65,4.8,c,6.75,2,-4.15,g);box(.2,3.65,4.8,c,9,2,-4.15,g);box(.15,3.65,4.8,c,11.65,2,-4.15,g);box(5,3.65,.15,c,9.2,2,-6.6,g);
[[7,.6],[9.15,1.5],[11.4,.6]].forEach(s=>box(s[1],2.025,.15,c,s[0],1.1875,-1.8,g));box(5,1.625,.15,c,9.2,3.0125,-1.8,g);
box(1.2,.08,.1,mDk,7.85,2.24,-1.74,g);
const ls=[];[-1,1].forEach(s=>{const p=box(.55,2.0,.04,mSt,7.85+s*.275,1.2,-1.95,g);ls.push([p,s])});landing[i]=ls;
const d=new THREE.Mesh(new THREE.PlaneGeometry(.5,.22),dispM);d.position.set(7.85,2.6,-1.72);g.add(d);
const hb=box(.12,.2,.03,M(0x222222,{emissive:0x12c4ff,emissiveIntensity:.6}),8.75,1.2,-1.71,g);hb.userData.call=i;
if(i<11){inst(UB,mTr2,stepsA,g);inst(UB,mTr2,stepsB,g);box(2.475,.2,1.075,c,10.3375,2.1,-5.9875,g)}}
// ---- end ----
// building
const floors=[],walls=[[0,D/2-.2,W,0],[0,-D/2+.2,W,PI],[W/2-.2,0,D,PI/2],[-W/2+.2,0,D,-PI/2]];
for(let i=0;i<11;i++){const g=new THREE.Group();g.userData.i=i;
const hs=i>0?HL:[],sl=new THREE.Mesh(new THREE.ExtrudeGeometry(holed(W,D,hs),{depth:SL,bevelEnabled:false}).rotateX(-PI/2).translate(0,-SL/2,0),mConcU);sl.castShadow=sl.receiveShadow=true;g.add(sl);
const fn=new THREE.Mesh(new THREE.ShapeGeometry(holed(W-.8,D-.8,hs)).rotateX(-PI/2).translate(0,.195,0),i==1?mWoodU:mMarbU);fn.receiveShadow=true;g.add(fn);
g.add(new THREE.Mesh(new THREE.ShapeGeometry(holed(W-.8,D-.8,HL)).rotateX(-PI/2).translate(0,3.35,0),mCeil));
const cols=[];[-11.75,-6,0,6,11.75].forEach(x=>cols.push([x,2,6.75,.5,3.65,.5],[x,2,-6.75,.5,3.65,.5]));[-6,0,6].forEach(x=>cols.push([x,2,0,.5,3.65,.5]));
inst(UB,mConc,cols,g);box(W-1,.4,.3,mConc,0,3.625,0,g);box(.3,.4,D-1,mConc,-6,3.625,0,g);box(.3,.4,D-1,mConc,6,3.625,0,g);
core(g,i);
walls.forEach((w,wi)=>{const wg=new THREE.Group(),L=w[2],door=i==0&&wi==0;wg.position.set(w[0],0,w[1]);wg.rotation.y=w[3];g.add(wg);
box(L,.33,.2,mConc,0,3.66,0,wg);
const mu=[];for(let k=0,n=Math.round(L/2);k<=n;k++){const x=-L/2+k*L/n;if(!(door&&Math.abs(x)<.01))mu.push([x,2.225,0,.08,2.55,.14])}
if(!door){mu.push([0,2.2,0,L,.05,.1]);box(L,.05,.3,mSill,0,.95,.12,wg);box(L,.775,.12,mAl,0,.5625,0,wg);pane(L-.1,2.55,0,2.225,wg)}
else{[-7,7].forEach(x=>{mu.push([x,2.2,0,10,.05,.1]);box(10,.05,.3,mSill,x,.95,.12,wg);box(10,.775,.12,mAl,x,.5625,0,wg);pane(9.9,2.55,x,2.225,wg)});
mu.push([0,2.6,0,4,.1,.14]);pane(3.9,.9,0,3.05,wg)}
inst(UB,mAl,mu,wg)});
g.position.y=i*FH;S.add(g);floors.push(g)}
// roof: flooring, parapet, plant room, tank
const roof=new THREE.Group();{const rs=new THREE.Mesh(new THREE.ExtrudeGeometry(holed(W+.6,D+.6,HL),{depth:SL,bevelEnabled:false}).rotateX(-PI/2).translate(0,-SL/2,0),mConcU);rs.castShadow=rs.receiveShadow=true;roof.add(rs);
const rf=new THREE.Mesh(new THREE.ShapeGeometry(holed(W+.2,D+.2,HL)).rotateX(-PI/2).translate(0,.205,0),rep(mRoof,.4167));rf.receiveShadow=true;roof.add(rf)}
box(W+.6,.55,.25,mConc,0,.45,D/2+.175,roof);box(W+.6,.55,.25,mConc,0,.45,-D/2-.175,roof);box(.25,.55,D+.6,mConc,W/2+.175,.45,0,roof);box(.25,.55,D+.6,mConc,-W/2-.175,.45,0,roof);
box(W+.8,.08,.4,mDk,0,.75,D/2+.175,roof);
core(roof,11);box(5.2,.25,5.1,mConc,9.2,3.95,-4.2,roof);roof.position.y=11*FH;S.add(roof);
// ---- Phase 3: ground floor interior ----
const mPaint=M(0xf3f1ec,{roughness:.9,bumpMap:bNoise,bumpScale:.4}),mFab=M(0x2f4a6b,{roughness:1,bumpMap:bNoise,bumpScale:2}),mCard=M(0xb08a5a,{roughness:.9,bumpMap:bNoise,bumpScale:1.5}),
mTile=M(0xffffff,{map:pav(190,6,86,[6,4]),roughness:.15}),mMetal=M(0x9aa3a9,{metalness:.9,roughness:.35}),mPlast=M(0xf5f5f5,{roughness:.3}),mLed=M(0xffffff,{emissive:0xffffff,emissiveIntensity:1.4}),
mDesk=rep(mWood,1.5),mTop=rep(mMarb,1.5),mDark=M(0x0c1722,{roughness:.4});
function wl(x0,z0,x1,z1,g){box(Math.abs(x1-x0)||.15,3.15,Math.abs(z1-z0)||.15,mPaint,(x0+x1)/2,1.775,(z0+z1)/2,g)}
function plate(txt,x,z,g,ry,bg,y){const c=document.createElement('canvas');c.width=256;c.height=64;const q=c.getContext('2d');q.fillStyle=bg||'#0c1722';q.fillRect(0,0,256,64);q.fillStyle='#12c4ff';q.fillRect(0,0,256,4);q.fillStyle='#fff';q.font='bold 30px system-ui,Arial';q.textAlign='center';q.textBaseline='middle';q.fillText(txt,128,36);
const tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.125),new THREE.MeshBasicMaterial({map:tx}));m.position.set(x,y||2.05,z);m.rotation.y=ry||0;g.add(m)}
function sofa(x,z,ry,m,g){const s=new THREE.Group();s.position.set(x,.2,z);s.rotation.y=ry;g.add(s);box(2,.3,.9,m,0,.25,0,s);box(.9,.14,.8,m,-.5,.47,.02,s);box(.9,.14,.8,m,.5,.47,.02,s);box(2,.55,.2,m,0,.6,-.35,s);box(.18,.5,.9,m,-.91,.45,0,s);box(.18,.5,.9,m,.91,.45,0,s);
[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]].forEach(l=>box(.06,.1,.06,mDk,l[0],.05,l[1],s))}
function plant(x,z,s,g){const p=new THREE.Mesh(new THREE.CylinderGeometry(.22,.17,.4,14),mPlast);p.position.set(x,.4,z);g.add(p);[[0,.95,0,.35],[.15,1.25,.05,.28],[-.12,.7,.1,.25]].forEach(c=>{const l=new THREE.Mesh(lg,mLf);l.scale.setScalar(c[3]*s);l.position.set(x+c[0],c[1]+.2,z+c[2]);g.add(l)})}
function rack(cx,cz,len,dep,ax,g){const P=[],B=[],K=[],lv=[.55,1.15,1.75,2.35],n=Math.round(len/.7),pos=(l,w,y,sx,sy,sz)=>ax?[cx+l,y,cz+w,sx,sy,sz]:[cx+w,y,cz+l,sz,sy,sx];
for(let k=0;k<=n;k++)[-1,1].forEach(s=>P.push(pos(-len/2+k*len/n,s*dep/2,1.3,.05,2.2,.05)));
lv.forEach(y=>{B.push(pos(0,0,y,len,.04,dep));for(let k=0;k<n;k++)if(rn()<.8){const h=.25+rn()*.25;K.push(pos(-len/2+(k+.5)*len/n,0,y+.02+h/2,.55,h,dep-.12))}});inst(UB,mMetal,P,g);inst(UB,mMetal,B,g);inst(UB,mCard,K,g)}
function table(x,z,len,g){box(.9,.05,len,mDesk,x,.95,z,g);inst(UB,mMetal,[[-1,-1],[1,-1],[-1,1],[1,1]].map(s=>[x+s[0]*.4,.57,z+s[1]*(len/2-.1),.05,.75,.05]),g);
const K=[];for(let k=0;k<4;k++){const h=.15+rn()*.2;K.push([x+(rn()-.5)*.3,.975+h/2,z-len/2+.5+k*(len-1)/3,.35+rn()*.2,h,.4])}inst(UB,mCard,K,g);const r=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.05,12),mWh);r.position.set(x+.2,1.0,z+.2);g.add(r)}
const tvC=document.createElement('canvas');tvC.width=512;tvC.height=256;const tvG=tvC.getContext('2d'),tvTex=new THREE.CanvasTexture(tvC);tvTex.encoding=THREE.sRGBEncoding;let tvL=0;
const clkH=new THREE.Group(),clkM=new THREE.Group();
function tvTick(n){if(n-tvL<100)return;tvL=n;const q=tvG,d=new Date();q.fillStyle='#08121c';q.fillRect(0,0,512,256);q.fillStyle='#12c4ff';q.fillRect(0,0,512,44);q.fillStyle='#04202e';q.font='bold 26px system-ui,Arial';q.textAlign='left';q.fillText('DS NEWS',14,31);q.textAlign='right';q.fillText(d.toLocaleTimeString(),498,31);
q.fillStyle='#fff';q.textAlign='left';q.font='bold 34px system-ui,Arial';q.fillText('Welcome to Digital Seba HQ',20,100);q.font='22px system-ui,Arial';q.fillStyle='#9fd3ea';q.fillText('Reception - Warehouse - Packaging',20,140);
for(let i=0;i<8;i++){q.fillStyle='#12c4ff';const h=20+(Math.sin(n/600+i)+1)*30;q.fillRect(330+i*20,230-h,14,h)}
q.fillStyle='#ff5a3c';q.fillRect(0,226,512,30);q.fillStyle='#fff';q.font='bold 20px system-ui,Arial';const s='   Office hours 9:00 - 18:00   |   Please keep the lobby clear   |   Free tea and coffee in the waiting room   ',w=q.measureText(s).width;q.fillText(s+s,-((n/25)%w),248);tvTex.needsUpdate=true;
clkM.rotation.z=-(d.getMinutes()+d.getSeconds()/60)/60*2*PI;clkH.rotation.z=-((d.getHours()%12)+d.getMinutes()/60)/12*2*PI}
function ground(g){
box(7.575,.02,4.65,mConc,-7.86,.225,-4.2,g);box(6.35,.02,4.65,mConc,-.75,.225,-4.2,g);box(4.025,.02,4.65,mTile,4.59,.225,-4.2,g);
[[-11.7,-8.1],[-6.9,-1.35],[-.15,4.05],[4.95,6.6]].forEach(s=>wl(s[0],-1.8,s[1],-1.8,g));
[[-8.1,-6.9],[-1.35,-.15],[4.05,4.95]].forEach(s=>box(s[1]-s[0],1.15,.15,mPaint,(s[0]+s[1])/2,2.775,-1.8,g));
wl(-4,-6.525,-4,-1.875,g);wl(2.5,-6.525,2.5,-1.875,g);
[[1.2,2.9],[4.3,6.7]].forEach(s=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.03,3.1,s[1]-s[0]),glass);m.position.set(-5,1.75,(s[0]+s[1])/2);g.add(m)});
const sg=new THREE.Mesh(new THREE.BoxGeometry(6.65,3.1,.03),glass);sg.position.set(-8.325,1.75,1.2);g.add(sg);box(6.65,.08,.06,mAl,-8.325,3.3,1.2,g);
[1.2,2.9,4.3,6.7].forEach(z=>box(.06,3.15,.06,mAl,-5,1.775,z,g));box(.06,.08,5.5,mAl,-5,3.3,3.95,g);
plate('EXIT',10.5,-1.715,g,0,'#0b6b2e',2.45);
// reception
box(4.2,1.05,.7,mDesk,2.8,.725,3.2,g);box(4.4,.05,.95,mTop,2.8,1.275,3.2,g);box(4,.03,.02,M(0xffe9b0,{emissive:0xffe9b0,emissiveIntensity:1}),2.8,1.0,3.56,g);
box(.5,.3,.03,mDk,2.4,1.55,2.95,g);box(.05,.15,.05,mDk,2.4,1.38,2.95,g);
box(.5,.06,.5,mDk,2.8,.72,2.2,g);box(.5,.5,.06,mDk,2.8,1.0,1.96,g);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.4,8),mMetal);ch.position.set(2.8,.45,2.2);g.add(ch);
box(5.2,2.9,.2,mDark,2.8,1.65,.8,g);box(5.2,.05,.22,mCy,2.8,3.12,.8,g);
new THREE.TextureLoader().load(document.querySelector('#bar img').src,tx=>{tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;const r=tx.image.width/tx.image.height,h=4.2/r,p=new THREE.Mesh(new THREE.PlaneGeometry(h*r,h),new THREE.MeshBasicMaterial({map:tx,transparent:true}));p.position.set(2.8,2,.91);g.add(p)});
const cf=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.03,24),mWh);cf.rotation.x=PI/2;cf.position.set(.9,2.55,.92);g.add(cf);
[[clkH,.12],[clkM,.18]].forEach(c=>{c[0].position.set(.9,2.55,.945);const hd=new THREE.Mesh(UB,mDk);hd.scale.set(.015,c[1],.01);hd.position.y=c[1]/2;c[0].add(hd);g.add(c[0])});
plant(-3,6.2,1,g);plant(3.6,6.3,1,g);plant(6.3,3.6,1.2,g);
// waiting room
sofa(-8.4,5.3,-PI/2,mFab,g);sofa(-8.4,2.3,-PI/2,mFab,g);box(1.1,.04,.6,mDk,-9.8,.62,3.8,g);box(1.0,.03,.5,glass,-9.8,.64,3.8,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(s=>box(.04,.4,.04,mDk,-9.8+s[0]*.5,.4,3.8+s[1]*.25,g));
box(.1,2.5,4.2,M(0x2b2f36,{roughness:.6}),-11.55,1.45,3.4,g);box(.06,1.0,1.8,mDk,-11.47,1.7,3.4,g);
const tv=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.9),new THREE.MeshBasicMaterial({map:tvTex}));tv.rotation.y=PI/2;tv.position.set(-11.435,1.7,3.4);g.add(tv);
box(.8,.8,.5,mDesk,-11.1,.6,6.2,g);box(.35,.4,.3,mDk,-11.1,1.2,6.2,g);plant(-5.8,6.2,1,g);plant(-11,1.8,1.1,g);
// warehouse
rack(-10.6,-4.2,4.2,.7,false,g);rack(-4.6,-4.2,4.2,.7,false,g);box(1.2,.12,.8,mDesk,-9,.26,-2.8,g);inst(UB,mCard,[[-9,.6,-2.8,.9,.55,.6],[-9,1.1,-2.8,.6,.4,.5]],g);
// packaging
rack(-.75,-6.2,5.6,.5,true,g);table(-2.5,-4,3.4,g);table(1.1,-4,3.4,g);
// washroom
box(2.6,.75,.5,mDesk,4.2,.575,-6.25,g);box(2.7,.05,.6,mTop,4.2,.975,-6.25,g);[3.6,4.8].forEach(x=>{box(.45,.08,.35,mPlast,x,1.03,-6.25,g);const f=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.22,8),mCh);f.position.set(x,1.15,-6.42);g.add(f)});
box(2.5,1.1,.02,M(0xdddddd,{metalness:1,roughness:.04}),4.2,1.9,-6.48,g);box(4.0,1.4,.02,mTile,4.59,.9,-6.5,g);
box(.05,1.9,2.0,mMetal,5.3,1.15,-3,g);box(.05,1.9,2.0,mMetal,5.3,1.15,-3,g);box(1.2,1.9,.05,mMetal,5.9,1.15,-2.0,g);
const wc=new THREE.Mesh(new THREE.CylinderGeometry(.2,.16,.35,16),mPlast);wc.position.set(5.9,.4,-3.3);g.add(wc);box(.4,.45,.2,mPlast,5.9,.6,-3.75,g);
// lights, AC, CCTV, safety
const LP=[];[-2.5,1.5,5].forEach(x=>[1,4.5].forEach(z=>LP.push([x,3.335,z,1.2,.03,.6])));[[-8.5,2.5],[-8.5,5],[-7.5,-3],[-7.5,-5.5],[-.75,-3],[-.75,-5.5],[4.5,-3.5]].forEach(p=>LP.push([p[0],3.335,p[1],1.2,.03,.6]));inst(UB,mLed,LP,g);
inst(UB,mPlast,[[-2.5,3.29,3,.7,.12,.7],[4,3.29,5.5,.7,.12,.7],[-8.5,3.29,3.5,.7,.12,.7]],g);
[[-11.4,3.05,6.4],[6.3,3.05,6.4]].forEach(p=>{box(.15,.12,.3,mDk,p[0],p[1],p[2],g);const l=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.08,10),M(0x111111,{metalness:.8,roughness:.2}));l.rotation.x=PI/2;l.position.set(p[0],p[1],p[2]-.17);g.add(l)});
const fe=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.45,12),M(0xc0392b,{roughness:.4,metalness:.3}));fe.position.set(7,.7,-1.64);g.add(fe);
[-6.2,.7,5.7].forEach(x=>box(.08,.12,.02,mPlast,x,1.2,-1.71,g));

}
ground(floors[0]);
// entrance: openable glass doors (frame, handles, locks, hinges), canopy
const f0=floors[0],leaves=[];
box(8,.2,3.4,mPave,0,.1,D/2+1.7,f0);box(7,.25,3.4,mConc,0,3.55,D/2+1.5,f0);box(6.6,.03,.05,mCy,0,3.41,D/2+3.1,f0);
box(.3,3.3,.3,mConc,-3.2,1.8,D/2+3,f0);box(.3,3.3,.3,mConc,3.2,1.8,D/2+3,f0);
function leaf(sd){const p=new THREE.Group(),d=-sd,lw=1.9,lh=2.35;p.position.set(sd*1.95,.2,D/2-.2);p.userData.door=1;f0.add(p);leaves.push([p,sd*1.75]);
const gl=new THREE.Mesh(new THREE.BoxGeometry(lw-.1,lh-.2,.02),glass);gl.position.set(d*lw/2,lh/2,0);p.add(gl);
box(.1,lh,.05,mDk,d*.05,lh/2,0,p);box(.1,lh,.05,mDk,d*(lw-.05),lh/2,0,p);box(lw,.12,.05,mDk,d*lw/2,.06,0,p);box(lw,.12,.05,mDk,d*lw/2,lh-.06,0,p);
[.09,-.09].forEach(z=>{const h=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.6,8),mCh);h.position.set(d*(lw-.2),1.05,z);p.add(h)});
box(.06,.14,.07,mCh,d*(lw-.05),.9,0,p);
[.35,lh-.35].forEach(y=>{const h=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.12,8),mCh);h.position.set(0,y,0);p.add(h)})}
leaf(-1);leaf(1);
let doorOpen=false;const toggleDoor=()=>{doorOpen=!doorOpen;document.getElementById('dr').classList.toggle('on',doorOpen)};
document.getElementById('dr').onclick=toggleDoor;addEventListener('keydown',e=>{if(e.key=='e'||e.key=='E')toggleDoor();if(e.key=='Escape'&&fm)stopFollow()});
// logo sign on roof parapet
const sign=new THREE.Group();roof.add(sign);box(14,1.7,.3,M(0x0c1722,{roughness:.3}),0,2.15,0,sign);box(14.3,.08,.4,mCy,0,3.02,0,sign);box(14.3,.08,.4,mCy,0,1.28,0,sign);sign.position.set(0,-.55,D/2+.1);
new THREE.TextureLoader().load(document.querySelector('#bar img').src,t=>{t.encoding=THREE.sRGBEncoding;t.anisotropy=8;const r=t.image.width/t.image.height,h=1.3;
const p=new THREE.Mesh(new THREE.PlaneGeometry(h*r,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(0,2.15,.17);sign.add(p)});
let navRoom=null;
/*LIFT*/
const cabin=new THREE.Group();cabin.position.set(7.85,.1,-2.95);S.add(cabin);
const cb=(w,h,d,m,x,y,z)=>box(w,h,d,m,x,y,z,cabin);
cb(1.7,.1,1.8,M(0x2a2f36,{metalness:.5,roughness:.4}),0,.05,0);cb(1.7,.06,1.8,mSt,0,2.43,0);cb(1.2,.02,1.2,M(0xffffff,{emissive:0xffffff,emissiveIntensity:1.2}),0,2.39,0);
cb(1.7,2.4,.05,mSt,0,1.2,-.875);cb(.05,2.4,1.8,mSt,-.825,1.2,0);cb(.05,2.4,1.8,mSt,.825,1.2,0);cb(.3,2.4,.08,mSt,-.7,1.2,.9);cb(.3,2.4,.08,mSt,.7,1.2,.9);cb(1.1,.3,.08,mSt,0,2.25,.9);
[-1,1].forEach(s=>cabPan.push([cb(.55,2.0,.04,mSt,s*.275,1.1,.84),s]));cb(1.2,.04,.05,mCh,0,.95,-.84);
for(let k=0;k<11;k++)cabBtn.push(cb(.02,.07,.07,M(0x222222,{emissive:0xffb040,emissiveIntensity:.1}),.79,.75+k*.1,.5));
const cd=new THREE.Mesh(new THREE.PlaneGeometry(.5,.22),dispM);cd.rotation.y=PI;cd.position.set(0,2.25,.85);cabin.add(cd);
const cL=new THREE.PointLight(0xfff0d8,.8,5);cL.position.set(0,2.1,0);cabin.add(cL);
const lift={h:0,v:0,fl:0,tgt:0,state:'closed',door:0,q:[]};
function callLift(f){const L=lift;if(f===L.fl&&L.state==='closing'){L.state='opening';return}
if(f===L.fl&&(L.state==='open'||L.state==='opening'))return;if(!L.q.includes(f)&&!(L.state==='moving'&&L.tgt===f))L.q.push(f)}
function updLift(dt){const L=lift,sp=dt/1.3;
if(L.state==='closed'&&L.q.length){L.tgt=L.q.shift();L.state=L.tgt===L.fl?'opening':'moving'}else if(L.state==='open'&&L.q.length)L.state='closing';
if(L.state==='closing'){L.door=Math.max(0,L.door-sp);if(!L.door)L.state='closed'}
else if(L.state==='opening'){L.door=Math.min(1,L.door+sp);if(L.door>=1)L.state='open'}
else if(L.state==='moving'){const d=L.tgt*FH-L.h,a=.9,vt=Math.sign(d)*Math.min(1.6,Math.sqrt(2*a*Math.abs(d))+.05);L.v+=Math.max(-a*dt,Math.min(a*dt,vt-L.v));L.h+=L.v*dt;
if(Math.abs(d)<.015){L.h=L.tgt*FH;L.v=0;L.fl=L.tgt;L.state='opening'}}
const e=L.door*L.door*(3-2*L.door);cabin.position.y=L.h*(1+ex*2.5/FH)+.1;
cabPan.forEach(p=>p[0].position.x=p[1]*(.275+e*TR));
landing.forEach((ls,i)=>ls.forEach(p=>p[0].position.x=7.85+p[1]*(.275+(L.state!=='moving'&&i===L.fl?e:0)*TR)));
const n=Math.round(L.h/FH);drawDisp((L.state==='moving'?(L.v>0?'^':'v'):' ')+(n>10?'R':n||'G')+' ');
cabBtn.forEach((b,k)=>b.material.emissiveIntensity=(L.q.includes(k)||(L.state==='moving'&&L.tgt===k))?1.5:.1)}
/*END*/
/*STAIR*/
const f1=z=>.2+Math.max(1,Math.min(11,Math.floor((-2.6-z)/.26)+1))/6,f2=z=>2.2+Math.max(1,Math.min(11,Math.floor((z+5.45)/.26)+1))/6;
const legs=[];let T=0;for(let f=0;f<10;f++)[[[10.5,-1.95],[9.7,-2.6],z=>.2],[[9.7,-2.6],[9.7,-5.9],z=>z>-2.6?.2:z<-5.45?2.2:f1(z)],[[9.7,-5.9],[10.95,-5.9],z=>2.2],[[10.95,-5.9],[10.95,-2.6],z=>z<-5.45?2.2:z>-2.6?4.2:f2(z)],[[10.95,-2.6],[10.5,-1.95],z=>4.2]].forEach(l=>{const o={a:l[0],b:l[1],y:l[2],b0:f*FH};o.d=Math.hypot(o.b[0]-o.a[0],o.b[1]-o.a[1]);o.s0=T;T+=o.d;legs.push(o)});
function sAt(s){const l=legs.find(l=>s<=l.s0+l.d)||legs[legs.length-1],t=Math.min(1,(s-l.s0)/l.d),x=l.a[0]+(l.b[0]-l.a[0])*t,z=l.a[1]+(l.b[1]-l.a[1])*t;return[x,l.b0+l.y(z),z]}
/*END*/
let fm=null;const tc=new THREE.PerspectiveCamera(),eyeP=new THREE.Vector3(),lkP=new THREE.Vector3();
function updFollow(dt){if(!fm)return;
if(fm.k==='ride'){eyeP.set(cabin.position.x,cabin.position.y+1.65,cabin.position.z-.5);lkP.set(eyeP.x,eyeP.y-.15,eyeP.z+3)}
else if(fm.k==='nav'){navStep(dt)}else{fm.s+=dt*1.1;if(fm.s>=T){stopFollow();return}const a=sAt(fm.s),b=sAt(fm.s+1.2);fm.ey+=(a[1]+1.65-fm.ey)*Math.min(1,dt*8);eyeP.set(a[0],fm.ey,a[2]);lkP.set(b[0],fm.ey-.1,b[2])}
if(!fm)return;tc.position.copy(eyeP);tc.lookAt(lkP);fm.b=Math.min(1,fm.b+dt/1.6);const e=fm.b*fm.b*(3-2*fm.b);
C.position.lerpVectors(fm.p0,eyeP,e);C.quaternion.slerpQuaternions(fm.q0,tc.quaternion,e)}
function stopFollow(){if(!fm)return;const d=lkP.clone().sub(eyeP).normalize();OC.target.copy(eyeP).addScaledVector(d,1.5);OC.enabled=true;OC.minDistance=1;fm=null;
['rl','ts'].forEach(k=>document.getElementById(k).classList.remove('on'));home()}
function toggleFollow(k){if(fm){const same=fm.k===k;stopFollow();if(same)return}
exGoal=0;setMode('ext');goal=null;OC.enabled=false;fm={k,b:0,s:0,ey:1.85,p0:C.position.clone(),q0:C.quaternion.clone()};document.getElementById(k=='ride'?'rl':'ts').classList.add('on')}
document.getElementById('rl').onclick=()=>toggleFollow('ride');document.getElementById('ts').onclick=()=>toggleFollow('stairs');
/*NAV*/
const E2=[0,5.5],NR={
reception:{n:'Reception',p:'Reception desk with the Digital Seba logo wall.',w:[[2.8,5.2]],l:[2.8,1.5,2.6]},
waiting:{n:'Waiting Room',p:'Waiting room with sofas, coffee table and a TV showing office information.',w:[[-2.5,4.6],[-4.2,3.7],[-5.6,3.6],[-6.6,3.6]],l:[-11.4,1.6,3.4]},
warehouse:{n:'Warehouse',p:'Product warehouse: racking with stored cartons and a pallet.',w:[[-2.5,4.6],[-2.5,-1],[-7.5,-1],[-7.5,-3.9]],l:[-7.5,1.5,-6.4]},
packaging:{n:'Packaging',p:'Packaging department: packing tables and supply racks.',w:[[-2.5,4.6],[-2.5,-1],[-.75,-1],[-.75,-3.9]],l:[-.75,1.5,-6.4]},
washroom:{n:'Washroom',p:'Washroom with basins, mirror and a toilet cubicle.',w:[[-2.5,4.6],[-2.5,-1],[4.5,-1],[4.5,-3.8]],l:[4.5,1.5,-6.3]},
lift:{n:'Lift Hall',p:'Lift and staircase lobby.',w:[[-2.5,4.6],[-2.5,-1],[7.85,-1]],l:[7.85,1.5,-1.8]},
roof:{n:'Roof Garden',p:'Roof garden: pond, trees, flowers, benches and a pergola with warm lights.',w:[[-2.5,4.6],[-2.5,-1],[7.85,-1]],l:[-5,1.6,3.8]},
garage:{n:'Garage',p:'Garage with a car and a motorcycle.',w:[[1.1,5.5],[1.1,9],[1.1,14],[10,14],[17,13],[20.5,9],[20.5,2]],l:[21.8,1,-2.5]}};
function navPts(a,b,wf){const V=(x,z,y=1.65)=>new THREE.Vector3(x,y,z),P=[],O=(x,y,z)=>P.push(V(x,z,y));
if(!a&&b){[[0,2.6,20],[0,1.7,12],[0,1.65,8.5]].forEach(p=>O(...p));P.push(V(...E2));b.forEach(p=>P.push(V(p[0],p[1])))}
else if(a&&b){let i=0;while(i<a.length&&i<b.length&&a[i][0]===b[i][0]&&a[i][1]===b[i][1])i++;[...a.slice(i).reverse(),i?a[i-1]:E2,...b.slice(i)].forEach(p=>P.push(V(p[0],p[1])))}
else if(a&&!b){[...a].reverse().forEach(p=>P.push(V(p[0],p[1])));P.push(V(...E2));[[0,1.65,8.5],[0,2.4,14],[22,10,30],[38,18,48]].forEach(p=>O(...p))}
return P}
/*END*/
function setDoor(v){if(doorOpen!==v)toggleDoor()}
function navTo(k){if(fm&&fm.k==='nav'||k===navRoom)return;let wf=false;if(fm){stopFollow();wf=true}exGoal=0;goal=null;setMode('ext');
const a=navRoom?NR[navRoom].w:(wf?NR.lift.w:null),b=k==='out'?null:NR[k].w;if(!a&&!b)return;if(!a)setDoor(true);
const P=[C.position.clone(),...navPts(a,b,wf)].filter((p,i,A)=>!i||p.distanceTo(A[i-1])>.05);
const cv=new THREE.CatmullRomCurve3(P,false,'centripetal'),L=k==='out'?new THREE.Vector3(0,9,0):new THREE.Vector3(...NR[k].l);
OC.enabled=false;fm={k:'nav',b:0,s:0,p0:C.position.clone(),q0:C.quaternion.clone(),cv,u:0,dur:Math.max(3,Math.min(45,cv.getLength()/2.6)),L,room:k}}
function navStep(dt){fm.u=Math.min(1,fm.u+dt/fm.dur);const e=fm.u*fm.u*(3-2*fm.u),p=fm.cv.getPointAt(e),a=fm.cv.getPointAt(Math.min(1,e+.04)),w=Math.max(0,Math.min(1,(e-.7)/.3));
eyeP.copy(p);lkP.copy(a).lerp(fm.L,w*w*(3-2*w));
if(fm.u>=1){const k=fm.room,d=fm.L.clone().sub(eyeP).normalize();navRoom=k==='out'?null:k;C.position.copy(eyeP);OC.enabled=true;
if(k==='out'){OC.minDistance=1;OC.target.copy(fm.L)}else{OC.minDistance=.1;OC.target.copy(eyeP).addScaledVector(d,.1)}
fm=null;const r=k==='out'?null:NR[k];document.getElementById('iT').textContent=r?r.n:'Digital Seba HQ';document.getElementById('iP').textContent=r?r.p:'Ten-story corporate headquarters.';
[...document.querySelectorAll('#rooms button')].forEach(b=>b.classList.toggle('on',b.dataset.r===k))}}
const rm=document.getElementById('rooms');[...Object.keys(NR),'out'].forEach(k=>{const b=document.createElement('button');b.textContent=k=='out'?'Outside':NR[k].n;b.dataset.r=k;b.onclick=()=>navTo(k);rm.appendChild(b)});
// floor panel + camera (unchanged behaviour: camera flight, real lift comes in Phase 2)
const el=document.getElementById('fll');
document.getElementById('flb').onclick=e=>{const o=document.getElementById('elev').classList.toggle('open');e.target.classList.toggle('on',o);e.target.setAttribute('aria-expanded',o)};
[11,10,9,8,7,6,5,4,3,2,1,0].forEach(i=>{const b=document.createElement('button');b.textContent=i==0?'G':i==11?'R':i;b.title=FL[i][0];b.dataset.f=i;b.onclick=()=>{callLift(i);if(!fm)goFloor(i)};el.appendChild(b)});
let goal=null,mode='ext',cur=-1,ex=0,exGoal=0;
const fly=(pos,tgt)=>{navRoom=null;OC.minDistance=1;goal={p:new THREE.Vector3(...pos),t:new THREE.Vector3(...tgt)}};
function setMode(m){mode=m;[['Ext','ext'],['Top','top'],['Ov','ov']].forEach(k=>document.getElementById('v'+k[0]).classList.toggle('on',m==k[1]))}
function select(i){cur=i;[...el.querySelectorAll('button')].forEach(b=>b.classList.toggle('on',+b.dataset.f===i));
document.getElementById('iT').textContent=i<0?'Digital Seba HQ':FL[i][0];document.getElementById('iP').textContent=i<0?'Ten-story corporate headquarters. Click the entrance door, a floor, or use the floor panel.':FL[i][1]}
function goFloor(i){select(i);const y=(i>10?roof:floors[i]).position.y+FH/2+(mode=='ov'?i*2.5:0);fly([0,y+2,D/2+20],[0,y,0])}
const home=()=>fly([58,52,64],[0,16,0]);
function reset(){setMode('ext');exGoal=0;select(-1);if(navRoom!==null){navTo('out');return}home()}
document.getElementById('vExt').onclick=reset;document.getElementById('vReset').onclick=reset;
document.getElementById('vTop').onclick=()=>{setMode('top');exGoal=0;select(-1);fly([0,125,.1],[0,0,14])};
document.getElementById('vOv').onclick=()=>{setMode('ov');exGoal=1;select(-1);fly([75,48,100],[0,32,0])};
C.position.set(70,30,80);OC.target.set(0,9,0);home();OC.addEventListener('start',()=>goal=null);
const ray=new THREE.Raycaster(),mp=new THREE.Vector2();let dn=null;
function pick(e){mp.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1);ray.setFromCamera(mp,C);
if(window.DSPeople){const ps=ray.intersectObjects(DSPeople.PEOPLE,true).filter(x=>{let o=x.object;while(o){if(!o.visible)return false;o=o.parent}return true});if(ps.length){const dp=ps[0].distance;let blocked=false;for(const x of ray.intersectObjects(S.children,true)){if(x.distance>=dp)break;const m=x.object.material;if(m&&m.visible!==false&&!(m.transparent&&m.opacity<.6)){blocked=true;break}}
if(!blocked){let o=ps[0].object;while(o){if(o.userData.person!==undefined)return'p'+o.userData.person;o=o.parent}}}}
for(const x of ray.intersectObjects(S.children,true)){let o=x.object;while(o){if(o.userData.dr)return o.userData.dr;if(o.userData.door)return'door';if(o.userData.call!==undefined)return'call'+o.userData.call;if(o.userData.i!==undefined)return o.userData.i;o=o.parent}}return -1}
R.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
R.domElement.addEventListener('pointerup',e=>{if(dn&&Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<5){const i=pick(e);if(i&&i.t!==undefined)i.t=i.t?0:1;else if(i==='door')toggleDoor();else if(typeof i==='string'&&i[0]==='p')personClick(+i.slice(1));else if(typeof i==='string'){window.LWF=+i.slice(4);callLift(window.LWF)}else if(i>=0)select(i)}});
R.domElement.addEventListener('dblclick',e=>{const i=pick(e);if(i!=='door'&&i>=0)goFloor(i)});
const qs=document.getElementById('q');qs.value=MOB?'Low':'Medium';qs.onchange=()=>applyQ(qs.value);applyQ(qs.value);
addEventListener('resize',()=>{C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setSize(innerWidth,innerHeight)});
let fr=0,ft=performance.now();
let lt=performance.now();(function loop(){if(window.CCopen||!window.DSREADY){requestAnimationFrame(loop);return}requestAnimationFrame(loop);const nw=performance.now(),dt=Math.min(.05,(nw-lt)/1000);lt=nw;updLift(dt);updFollow(dt);tvTick(nw);window.peopleTick&&peopleTick(dt,nw);
ex+=(exGoal-ex)*.07;floors.forEach((f,i)=>f.position.y=i*FH+i*ex*2.5);roof.position.y=11*FH+10*ex*2.5;
leaves.forEach(l=>l[0].rotation.y+=((doorOpen?l[1]:0)-l[0].rotation.y)*.08);
if(goal){C.position.lerp(goal.p,.06);OC.target.lerp(goal.t,.06);if(C.position.distanceTo(goal.p)<.05)goal=null}
if(OC.enabled)OC.update();R.render(S,C);fr++;const n=performance.now();if(n-ft>1000){document.getElementById('fps').textContent=Math.round(fr*1000/(n-ft))+' FPS';fr=0;ft=n}})();
