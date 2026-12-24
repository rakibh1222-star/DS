
/*P7-BEGIN*/
(()=>{
const LQ=MOB||document.getElementById('q').value==='Low',RB=11*FH,SCc=DSX.SC;
const rc=(x0,z0,x1,z1,h)=>SCc.push([x0,z0,x1,z1,RB,RB+(h||1.5)]),rcc=(x,z,r,h)=>rc(x-r,z-r,x+r,z+r,h),gc=(x0,z0,x1,z1,h)=>SCc.push([x0,z0,x1,z1,0,h||3.4]);
const tm=(m,rx,rz)=>{const c=m.clone();c.map=m.map.clone();c.map.needsUpdate=true;c.map.repeat.set(rx,rz);return c};
const lamp=(m,k)=>{DSEnv.reg(m,k);m.emissiveIntensity*= k==='lo'?.1+1.9*DSEnv.E.cur.lo:.35+.9*DSEnv.E.cur.li};
function merge(gs){const P=[],N=[],U=[],I=[];let o=0;gs.forEach(g=>{const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array;for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}for(let i=0;i<u.length;i++)U.push(u[i]);g.index.array.forEach(i=>I.push(i+o));o+=p.length/3});
const m=new THREE.BufferGeometry();m.setAttribute('position',new THREE.Float32BufferAttribute(P,3));m.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));m.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));m.setIndex(I);return m}
// ================= ROOF GARDEN (roof-local coordinates, floor top y=.205) =================
const WT={value:0};
function windify(m,amp,off){m.onBeforeCompile=sh=>{sh.uniforms.uT=WT;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=vec3(position);float ph=uT*1.6+instanceMatrix[3].x*.9+instanceMatrix[3].z*.7;float k=(position.y+float('+off+'))*'+amp+';transformed.x+=sin(ph+position.y*2.5)*k;transformed.z+=cos(ph*.85+position.y*2.)*k*.7;')}}
const leafT=CT(256,(g,s)=>{for(let i=0;i<46;i++){const r=10+rnd()*14;g.save();g.translate(rnd()*s,rnd()*s);g.rotate(rnd()*6.28);g.fillStyle='hsl('+(90+rnd()*40)+',55%,'+(26+rnd()*20)+'%)';g.beginPath();g.ellipse(0,0,r,r*.45,0,0,6.28);g.fill();g.strokeStyle='rgba(20,50,10,.6)';g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.stroke();g.restore()}},[1,1]);
const grassT=CT(128,(g,s)=>{for(let i=0;i<22;i++){const x=6+rnd()*(s-12),h=50+rnd()*70,w=3+rnd()*3;g.fillStyle='hsl('+(85+rnd()*35)+',55%,'+(28+rnd()*22)+'%)';g.beginPath();g.moveTo(x-w,s);g.quadraticCurveTo(x,s-h*.5,x+(rnd()-.5)*20,s-h);g.quadraticCurveTo(x+w*.2,s-h*.5,x+w,s);g.fill()}},[1,1]);
const mLeaf=new THREE.MeshStandardMaterial({map:leafT,alphaTest:.45,side:THREE.DoubleSide,roughness:.75});windify(mLeaf,.05,.6);
const mGB=new THREE.MeshStandardMaterial({map:grassT,alphaTest:.4,side:THREE.DoubleSide,roughness:.9});windify(mGB,.09,0);
const crownG=merge([0,PI/3,2*PI/3].map(a=>new THREE.PlaneGeometry(1,1).rotateY(a))),tuftG=merge([0,PI/2].map(a=>new THREE.PlaneGeometry(.5,.45).translate(0,.225,0).rotateY(a)));
const mLawn=(w,d)=>tm(mGrass,w/1.2,d/1.2),mStone=(w,d)=>tm(mPave,w/1.2,d/1.2),mWood2=M(0x6b4a30,{roughness:.8,bumpMap:bNoise,bumpScale:1.5}),dummy=new THREE.Object3D();
const tile=(bg,line,deco,n)=>CT(256,(g,s)=>{g.fillStyle=bg;g.fillRect(0,0,s,s);for(let i=0;i<900;i++){g.fillStyle=`rgba(${rnd()<.5?'255,255,255':'0,0,0'},.07)`;g.fillRect(rnd()*s,rnd()*s,2,2)}g.strokeStyle=line;g.lineWidth=3;const c=s/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.strokeRect(i*c,j*c,c,c);if(deco){g.save();g.translate(i*c+c/2,j*c+c/2);g.rotate(PI/4);g.strokeStyle=deco;g.strokeRect(-c/5,-c/5,c*.4,c*.4);g.restore()}}},[1,1]);
const stoneT=tile('#8d9095','#5d6066',null,2),decoT=tile('#d9d4ca','#8a857c','#2f5d73',4);
const deckT=CT(256,(g,s)=>{for(let i=0;i<8;i++){g.fillStyle=`hsl(26,45%,${28+rnd()*12}%)`;g.fillRect(0,i*32,s,31);for(let k=0;k<14;k++){g.fillStyle='rgba(40,18,5,.25)';g.fillRect(rnd()*s,i*32+rnd()*30,20+rnd()*60,1)}}},[1,1]);
function slab(t,x0,x1,z0,z1,y,sc,r){const m=t.clone();m.needsUpdate=true;m.repeat.set((x1-x0)/sc,(z1-z0)/sc);box(x1-x0,.03,z1-z0,M(0xffffff,{map:m,roughness:r}),(x0+x1)/2,y,(z0+z1)/2,roof).castShadow=false}
slab(stoneT,-11.9,6.7,-6.9,6.9,.205,2,.55);slab(stoneT,6.7,11.9,-1.7,6.9,.205,2,.55);
function lawn(x0,x1,z0,z1){box(x1-x0,.03,z1-z0,mLawn(x1-x0,z1-z0),(x0+x1)/2,.222,(z0+z1)/2,roof).castShadow=false}
lawn(-11.2,-6.4,2.3,6.4);lawn(-.4,5.8,2.3,6.4);lawn(-5.8,.2,-6,-3);
slab(decoT,-11.2,11.7,.4,2,.226,1.6,.35);slab(decoT,6.9,11.7,-1.7,.4,.226,1.6,.35);
slab(deckT,-11.2,-5.6,-5.4,.1,.228,2,.6);slab(deckT,.6,5.8,-6.6,-2.4,.228,2,.6);slab(deckT,7,11.6,2.3,6.5,.228,2,.6);
// pond: stone basin, dark pit, animated rippling water reflecting the sky
const PX=-3.2,PZ=4.3,stone=M(0xffffff,{map:tConc,bumpMap:bNoise,bumpScale:1.5,roughness:.8});
{const w=new THREE.Mesh(new THREE.CylinderGeometry(2,2,.35,40,1,true),stone);w.position.set(PX,.375,PZ);w.castShadow=true;roof.add(w);
const iw=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,.35,40,1,true),M(0x6d7b80,{roughness:.9,side:THREE.BackSide}));iw.position.set(PX,.375,PZ);roof.add(iw);
const cp=new THREE.Mesh(new THREE.RingGeometry(1.8,2.3,40).rotateX(-PI/2),stone);cp.position.set(PX,.55,PZ);cp.receiveShadow=true;roof.add(cp);
const pit=new THREE.Mesh(new THREE.CircleGeometry(1.8,32).rotateX(-PI/2),M(0x1b3b46,{roughness:.9}));pit.position.set(PX,.23,PZ);roof.add(pit)}
const waterT=CT(256,(g,s)=>{g.fillStyle='#888';g.fillRect(0,0,s,s);for(let i=0;i<40;i++){g.strokeStyle='rgba(255,255,255,'+(.15+rnd()*.25)+')';g.lineWidth=1+rnd()*2;g.beginPath();g.arc(rnd()*s,rnd()*s,6+rnd()*26,0,6.28);g.stroke()}},[3,3],false);
{const w=new THREE.Mesh(new THREE.CircleGeometry(1.8,40).rotateX(-PI/2),M(0x2a6f86,{roughness:.03,metalness:.15,transparent:true,opacity:.88,bumpMap:waterT,bumpScale:.5,envMapIntensity:1.6}));w.position.set(PX,.5,PZ);roof.add(w)}
// trees: trunk + branches + instanced leaf clumps (different heights), wind-animated
const clumps=[],trunkM=M(0x5a4030,{roughness:.95,bumpMap:bNoise,bumpScale:2});
function tree(x,z,h,cr){const t=new THREE.Mesh(new THREE.CylinderGeometry(.06*h/4+.02,.12*h/4+.04,h*.62,10),trunkM);t.position.set(x,.205+h*.31,z);t.castShadow=true;roof.add(t);rcc(x,z,.22,2.2);
for(let k=0;k<3;k++){const a=k*2.1+rnd(),b=new THREE.Mesh(new THREE.CylinderGeometry(.025,.05,h*.35,6),trunkM);b.position.set(x+Math.cos(a)*h*.07,.205+h*.62,z+Math.sin(a)*h*.07);b.rotation.set(Math.sin(a)*.7,0,-Math.cos(a)*.7);roof.add(b)}
for(let k=0,n=LQ?9:15;k<n;k++){const a=rnd()*6.28,rr=cr*Math.sqrt(rnd());clumps.push([x+Math.cos(a)*rr,.205+h*.62+(rnd()-.3)*cr*1.1,z+Math.sin(a)*rr,cr*(.9+rnd()*.7),rnd()*6.28])}}
[[-9.4,5,4.2,1.3],[-1.5,-3.8,4.4,1.4],[-4.8,-5,3.4,1.1]].forEach(a=>tree(...a));
{const im=new THREE.InstancedMesh(crownG,mLeaf,clumps.length);clumps.forEach((c,k)=>{dummy.position.set(c[0],c[1],c[2]);dummy.rotation.set(0,c[4],0);dummy.scale.setScalar(c[3]);dummy.updateMatrix();im.setMatrixAt(k,dummy.matrix);im.setColorAt(k,new THREE.Color(.8+rnd()*.35,.9+rnd()*.25,.75+rnd()*.3))});im.frustumCulled=false;roof.add(im)}
// planters + pots with several kinds of flowers
const PL=[[-11.2,2.9,-6.65,-6.05],[-11.85,-11.25,-5.6,6]],FC=[0xe0334a,0xffc83d,0xf27ab0,0x8e5bd6,0xff8a2b,0xffffff,0xff5b5b],fl=[],tf=[];
PL.forEach(p=>{box(p[1]-p[0],.4,p[3]-p[2],M(0x25282d,{roughness:.45,metalness:.4}),(p[0]+p[1])/2,.405,(p[2]+p[3])/2,roof);rc(p[0],p[2],p[1],p[3],.5);const n=Math.round((p[1]-p[0])*(p[3]-p[2])*(LQ?14:26));
for(let k=0;k<n;k++){fl.push([p[0]+.08+rnd()*(p[1]-p[0]-.16),.585,p[2]+.08+rnd()*(p[3]-p[2]-.16)]);if(k%3==0)tf.push([p[0]+rnd()*(p[1]-p[0]),.585,p[2]+rnd()*(p[3]-p[2]),1+rnd()*.5])}});
const POTS=[[-11,6.3],[-9.9,6.5],[-6.6,6.4],[1.8,6.4],[2.7,6.5],[5,6.4],[7.4,2.7],[11.2,2.7],[7.4,6.3],[11.2,6.3]];
{const pg=new THREE.CylinderGeometry(.2,.15,.38,14),pm=M(0x2b2e33,{metalness:.35,roughness:.45,bumpMap:bNoise,bumpScale:2}),im=new THREE.InstancedMesh(pg,pm,POTS.length);
POTS.forEach((p,k)=>{dummy.position.set(p[0],.395,p[1]);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();im.setMatrixAt(k,dummy.matrix);rcc(p[0],p[1],.22,.5);for(let j=0;j<(LQ?5:9);j++){const a=rnd()*6.28,r=rnd()*.14;fl.push([p[0]+Math.cos(a)*r,.585,p[1]+Math.sin(a)*r]);if(j%3==0)tf.push([p[0]+Math.cos(a)*r,.585,p[1]+Math.sin(a)*r,.9])}});im.frustumCulled=false;im.castShadow=true;roof.add(im)}
{const n=fl.length,H=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.055,1),M(0xffffff,{roughness:.6}),n),St=new THREE.InstancedMesh(new THREE.CylinderGeometry(.008,.008,1,5),M(0x3f7a35),n),D2=new THREE.InstancedMesh(new THREE.CylinderGeometry(.07,.07,.01,8),M(0xffffff,{roughness:.6}),Math.floor(n/4));
fl.forEach((p,k)=>{const h=.22+rnd()*.3;dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.position.set(p[0],p[1]+h,p[2]);dummy.updateMatrix();H.setMatrixAt(k,dummy.matrix);H.setColorAt(k,new THREE.Color(FC[(rnd()*FC.length)|0]));
if(k<D2.count){dummy.position.set(p[0]+.12,p[1]+h*.7,p[2]);dummy.rotation.set(.5,0,.3);dummy.updateMatrix();D2.setMatrixAt(k,dummy.matrix)}dummy.rotation.set(0,0,0);dummy.position.set(p[0],p[1]+h/2,p[2]);dummy.scale.set(1,h,1);dummy.updateMatrix();St.setMatrixAt(k,dummy.matrix)});[H,St,D2].forEach(m=>{m.frustumCulled=false;roof.add(m)})}
// grass tufts on the lawns (wind-animated)
for(let k=0,n=LQ?140:300;k<n;k++){const z=rnd()<.5?-6+rnd()*6.4:2+rnd()*4.4,x=-11.2+rnd()*17;if(!((x<-6.4&&z>2.3)||(x>-.4&&z>2.3)))continue;tf.push([x,.235,z,.8+rnd()*.8])}
{const im=new THREE.InstancedMesh(tuftG,mGB,tf.length);tf.forEach((p,k)=>{dummy.position.set(p[0],p[1],p[2]);dummy.rotation.set(0,rnd()*6.28,0);dummy.scale.setScalar(p[3]);dummy.updateMatrix();im.setMatrixAt(k,dummy.matrix);im.setColorAt(k,new THREE.Color(.8+rnd()*.35,.9+rnd()*.2,.75+rnd()*.3))});im.frustumCulled=false;roof.add(im)}
// ---- premium rooftop: furniture, pergola, palms, photo spot, light fixtures ----
{const P=(c,o)=>M(c,Object.assign({roughness:.6},o)),
fab=P(0xe9e2d4,{roughness:.95,bumpMap:bNoise,bumpScale:1}),navy=P(0x1f3a56,{roughness:.9}),teak=P(0x8a5a34,{map:deckT}),metal=P(0x20242a,{metalness:.85,roughness:.3}),gold=P(0xc9a45c,{metalness:1,roughness:.25}),marble=P(0xf1eee8,{roughness:.12,metalness:.1});
const glow=(c,e,i)=>{const m=M(c,{emissive:e,emissiveIntensity:i});lamp(m,'lo');return m},warm=glow(0xf5e6c4,0xffc56e,1.1),blue=glow(0xbfd9ee,0x3d9bff,1);
const rbg=(w,h,d,r)=>{const sh=new THREE.Shape(),a=w/2-r,b=h/2-r;sh.absarc(a,b,r,0,PI/2);sh.absarc(-a,b,r,PI/2,PI);sh.absarc(-a,-b,r,PI,PI*1.5);sh.absarc(a,-b,r,PI*1.5,PI*2);return new THREE.ExtrudeGeometry(sh,{depth:d-2*r,bevelEnabled:true,bevelSize:r*.4,bevelThickness:r,bevelSegments:2,curveSegments:3}).translate(0,0,-d/2+r)};
const rb=(w,h,d,m,x,y,z,g)=>{const o=new THREE.Mesh(rbg(w,h,d,Math.min(.07,h/3,d/3)),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
const cyl=(a,b,h,m,x,y,z,g=roof,n=16)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,n),m);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o};
const grp=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,.24,z);g.rotation.y=ry||0;roof.add(g);return g};
function sofa(x,z,ry,w,cu){const g=grp(x,z,ry),n=Math.max(1,Math.round(w/.75)),s=(w-.3)/n;rb(w,.18,.82,teak,0,.18,0,g);for(let i=0;i<n;i++){const px=-w/2+.15+s*(i+.5);rb(s-.03,.18,.66,fab,px,.36,.06,g);rb(s-.05,.44,.18,fab,px,.66,-.28,g).rotation.x=-.14;if(i%2==0)rb(.32,.3,.12,cu,px,.6,-.12,g).rotation.x=-.25}for(const k of[-1,1]){rb(.16,.42,.82,fab,k*(w/2-.08),.45,0,g);box(.06,.1,.7,metal,k*(w/2-.12),.05,0,g)}}
function table(x,z,r,h){cyl(r,r,.05,marble,x,.24+h,z,roof,28);cyl(.04,.04,h,gold,x,.24+h/2,z);cyl(r*.6,r*.65,.03,gold,x,.26,z);cyl(.06,.045,.12,blue,x+.12,.33+h,z)}
// lounge
sofa(-8.4,-3.4,0,2.6,navy);sofa(-10.3,-2,PI/2,1.1,gold);sofa(-6.5,-2,-PI/2,1.1,gold);table(-8.4,-2,.55,.36);
rc(-9.7,-3.85,-7.1,-2.95,.9);rc(-10.75,-2.55,-9.85,-1.45,.9);rc(-6.95,-2.55,-6.05,-1.45,.9);rcc(-8.4,-2,.55,.5);
// geometric pergola
{const cx=-8.4,cz=-2.4;for(const x of[-2.6,2.6])for(const z of[-2,2]){box(.14,2.7,.14,metal,cx+x,1.57,cz+z,roof);box(.04,2.2,.02,warm,cx+x,1.55,cz+z+.08,roof);rc(cx+x-.07,cz+z-.07,cx+x+.07,cz+z+.07,2.7)}
for(const z of[-2,2]){box(5.5,.2,.16,metal,cx,2.95,cz+z,roof);box(5,.025,.04,warm,cx,2.84,cz+z,roof)}for(const x of[-2.6,2.6])box(.16,.2,4.2,metal,cx+x,2.95,cz,roof);
for(let i=0;i<15;i++)box(.07,.14,4.3,teak,cx-2.45+i*.35,3.08,cz,roof);
for(const[x,z,y]of[[-1,0,2.35],[0,.4,2.2],[1,-.1,2.4]]){box(.012,3-y,.012,metal,cx+x,(3+y)/2,cz+z,roof);cyl(.07,.2,.2,gold,cx+x,y,cz+z);const b=new THREE.Mesh(new THREE.SphereGeometry(.085,12,8),warm);b.position.set(cx+x,y-.1,cz+z);roof.add(b)}}
// garden dining and sun loungers
table(2.3,4.2,.6,.68);for(let k=0;k<4;k++){const a=k*PI/2+PI/4;sofa(2.3+Math.sin(a)*1.05,4.2+Math.cos(a)*1.05,a+PI,.8,navy)}rcc(2.3,4.2,1.35,.9);
for(const x of[8.2,10.2]){const g=grp(x,4.2);rb(.8,.12,1.7,teak,0,.28,.1,g);rb(.7,.1,1.2,fab,0,.4,.3,g);rb(.7,.1,.75,fab,0,.62,-.62,g).rotation.x=.6;for(const a of[-.3,.3])for(const b of[-.6,.8])box(.06,.24,.06,metal,a,.12,b,g);rc(x-.4,3.3,x+.4,5.2,.8)}
table(9.2,3.6,.25,.42);
// palms
const frT=CT(256,(g,s)=>{g.strokeStyle='#3f7d2c';for(let x=8;x<250;x+=9){const l=58*Math.sin(x/s*PI*.85+.25);g.lineWidth=5;for(const k of[-1,1]){g.beginPath();g.moveTo(x,128);g.quadraticCurveTo(x+20,128+k*l*.6,x+34,128+k*l);g.stroke()}}g.fillStyle='#6b7f33';g.fillRect(0,125,s,6)},[1,1]);
const frM=new THREE.MeshStandardMaterial({map:frT,alphaTest:.4,side:THREE.DoubleSide,roughness:.7}),frG=new THREE.PlaneGeometry(1.8,.7,8,1).rotateX(-PI/2).translate(.9,0,0),pa=frG.attributes.position;
for(let i=0;i<pa.count;i++){const x=pa.getX(i);pa.setY(i,x*.55-x*x*.38)}frG.computeVertexNormals();
for(const[x,z,h]of[[5.1,3.3,2.6],[5,5.7,2],[-11,3,2.3],[.2,-5.6,2.2],[11.2,.0-.9+1.1*0,1.9],[-5.2,-.4,1.6]]){cyl(.34,.26,.5,metal,x,.49,z);cyl(.355,.355,.04,gold,x,.74,z);for(let i=0;i<8;i++)cyl(.075,.095,h/8,teak,x,.72+h*(i+.5)/8,z,roof,8);for(let k=0;k<9;k++){const f=new THREE.Mesh(frG,frM);f.position.set(x,.72+h,z);f.rotation.set(0,k*.7,k%2*.25);f.castShadow=true;roof.add(f)}rcc(x,z,.36,1.5);
cyl(.07,.05,.1,metal,x+.45,.29,z+.2);cyl(.045,.045,.012,warm,x+.45,.346,z+.2)}
// photo spot: green wall, brand sign, spotlights
box(3.8,2.6,.16,P(0x1f4a28,{map:leafT,roughness:.9}),3,1.54,-6.45,roof);for(const x of[1.04,4.96])box(.12,2.75,.24,gold,x,1.6,-6.45,roof);box(4.04,.12,.3,gold,3,2.92,-6.45,roof);rc(1,-6.7,5,-6.3,2.8);
const sT=CT(512,(g,s)=>{g.fillStyle='#fff';g.textAlign='center';g.font='bold 76px Arial';g.fillText('DIGITAL SEBA',s/2,270);g.font='30px Arial';g.fillText('HEADQUARTERS',s/2,320)},[1,1]);
const sm=new THREE.MeshStandardMaterial({color:0xffffff,map:sT,emissive:0x8fdcff,emissiveMap:sT,emissiveIntensity:1.3,transparent:true});lamp(sm,'lo');
const sp=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.4),sm);sp.position.set(3,1.7,-6.35);roof.add(sp);
for(const x of[1.6,3,4.4]){box(.05,.05,.5,metal,x,2.9,-6.1,roof);cyl(.06,.09,.14,metal,x,2.84,-5.85).rotation.x=.6;cyl(.065,.065,.01,warm,x,2.77,-5.9).rotation.x=.6}
// parapet: teak fins, LED strips; wall lamps on lift house
const F=[];for(let x=-11.4;x<=11.5;x+=.6)F.push([x,.45,6.97,.1,.42,.04],[x,.45,-6.97,.1,.42,.04]);inst(UB,teak,F,roof);
for(const z of[-6.93,6.93])box(23.8,.025,.025,warm,0,.69,z,roof);for(const x of[-11.97,11.97])box(.025,.025,13.8,warm,x,.69,0,roof);
for(const x of[7,8.25,10.1,11.4]){box(.14,.34,.08,metal,x,2.1,-1.66,roof);box(.1,.03,.07,warm,x,2.29,-1.66,roof);box(.1,.03,.07,warm,x,1.91,-1.66,roof)}
// floor path lights, garden bollards, blue water ring
const FL=[];for(let x=-11;x<=11.6;x+=1.13)FL.push([x,.25,.42],[x,.25,1.98]);inst(new THREE.CylinderGeometry(.065,.075,.025,12),metal,FL,roof);inst(new THREE.CylinderGeometry(.04,.04,.012,12),warm,FL.map(p=>[p[0],.267,p[2]]),roof);
const B=[[-11,2.4],[-6.6,2.4],[-6.6,6.3],[-.3,2.4],[5.6,2.4],[-5.6,-3.1],[0,-3.1]];for(const[x,z]of B){cyl(.04,.05,.5,metal,x,.49,z);cyl(.065,.065,.09,warm,x,.78,z);cyl(.1,.1,.025,metal,x,.84,z)}
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.76,.025,6,48).rotateX(PI/2),blue);ring.position.set(PX,.52,PZ);roof.add(ring);
for(let k=0;k<3;k++)cyl(.5-.14*k,.55-.14*k,.12,marble,PX,.5+.22*k,PZ,roof,28);cyl(.03,.06,.55,blue,PX,1.3,PZ);
// soft light pools (night only) and a few real lights
const L=[...B.map(p=>[p[0],p[1],2.2]),[-8.4,-2.2,5.5],[2.3,4.2,3.5],[3,-5.4,3.5],[-3.2,4.3,5],[9.2,4.2,4]],im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),DSEnv.poolM,L.length);
L.forEach((a,k)=>{dummy.position.set(a[0],.248,a[1]);dummy.rotation.set(0,0,0);dummy.scale.set(a[2],1,a[2]);dummy.updateMatrix();im.setMatrixAt(k,dummy.matrix)});im.frustumCulled=false;roof.add(im);
for(const[c,p,x,y,z]of[[0xffc37a,1.1,-8.4,2.3,-2.2],[0x8fcaff,.8,3,2.2,-5],[0x4aa8ff,.8,PX,1.5,PZ]].slice(0,LQ?2:3)){const l=new THREE.PointLight(c,0,8);l.position.set(x,y,z);l.userData.p=p;roof.add(l);DSEnv.RL.push(l);l.intensity=p*DSEnv.E.cur.lo}}
// safety railing (posts, handrail, glass) on top of the lower parapet + copings
{const P=[];for(let x=-11.95;x<=11.96;x+=1.2){P.push([x,1.07,6.95],[x,1.07,-6.95])}for(let z=-5.75;z<6.8;z+=1.2){P.push([12.05-.1,1.07,z],[-12.05+.1,1.07,z])}
inst(new THREE.CylinderGeometry(.02,.02,.56,8),mCh,P,roof);box(23.9,.05,.05,mCh,0,1.34,6.95,roof);box(23.9,.05,.05,mCh,0,1.34,-6.95,roof);box(.05,.05,13.9,mCh,11.95,1.34,0,roof);box(.05,.05,13.9,mCh,-11.95,1.34,0,roof);
[[23.9,.015,0,6.95],[23.9,.015,0,-6.95]].forEach(a=>{const g=new THREE.Mesh(new THREE.BoxGeometry(a[0],.5,a[1]),glass);g.position.set(a[2],1.06,a[3]);roof.add(g)});[11.95,-11.95].forEach(x=>{const g=new THREE.Mesh(new THREE.BoxGeometry(.015,.5,13.9),glass);g.position.set(x,1.06,0);roof.add(g)});
box(W+.8,.08,.4,mDk,0,.75,-D/2-.175,roof);box(.4,.08,D+.8,mDk,W/2+.175,.75,0,roof);box(.4,.08,D+.8,mDk,-W/2-.175,.75,0,roof)}
// entrance canopy signboard
{const g=new THREE.Group();g.position.set(0,3.675,D/2+3);floors[0].add(g);
box(5.6,1.2,.16,M(0x0c1722,{roughness:.35,metalness:.4}),0,.72,0,g);for(const x of[-2.2,2.2])box(.12,.14,.12,mDk,x,.07,0,g);
const led=M(0xbfefff,{emissive:0x12c4ff,emissiveIntensity:1});lamp(led,'lo');for(const y of[.14,1.3])box(5.5,.035,.02,led,0,y,.09,g);for(const x of[-2.74,2.74])box(.035,1.16,.02,led,x,.72,.09,g);
const c=document.createElement('canvas');c.width=1024;c.height=200;const q=c.getContext('2d'),t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
const sm=new THREE.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.8,transparent:true,roughness:.6});lamp(sm,'lo');
const pl=new THREE.Mesh(new THREE.PlaneGeometry(5.2,1.016),sm);pl.position.set(0,.72,.095);g.add(pl);
const im=new Image();im.onload=()=>{const k=Math.min(1000/im.width,188/im.height),w=im.width*k,h=im.height*k;q.clearRect(0,0,1024,200);q.drawImage(im,(1024-w)/2,(200-h)/2,w,h);t.needsUpdate=true};im.src=document.querySelector('#bar img').src;
const warm=M(0xfff0cc,{emissive:0xffc56e,emissiveIntensity:1});lamp(warm,'lo');for(const x of[-1.8,0,1.8]){box(.04,.04,.42,mDk,x,1.42,.2,g);box(.22,.09,.14,mDk,x,1.4,.42,g);box(.18,.015,.1,warm,x,1.35,.42,g)}}
// roof colliders (world coords)
SCc.push([-12.4,6.95,12.4,7.4,RB,RB+1.4],[-12.4,-7.4,12.4,-6.95,RB,RB+1.4],[11.95,-7.4,12.4,7.4,RB,RB+1.4],[-12.4,-7.4,-11.95,7.4,RB,RB+1.4]);
[[6.675,-6.675,6.825,-1.725],[8.9,-6.675,9.1,-1.725],[11.575,-6.675,11.725,-1.725],[6.675,-6.675,11.725,-6.525],[6.7,-1.875,7.3,-1.725],[8.4,-1.875,9.9,-1.725],[11.1,-1.875,11.7,-1.725]].forEach(c=>SCc.push([...c,RB,RB+3.9]));
for(let k=0;k<4;k++){const a=PI/4*k;rc(PX-Math.abs(Math.cos(a))*1.4-.8*(k%2?1:0),PZ-.9,PX+Math.abs(Math.cos(a))*1.4+.8*(k%2?1:0),PZ+.9,.6)}rc(PX-2.3,PZ-1,PX+2.3,PZ+1,.6);rc(PX-1,PZ-2.3,PX+1,PZ+2.3,.6);rc(PX-1.65,PZ-1.65,PX+1.65,PZ+1.65,.6);
// ================= GARAGE (world coords, floor top y=.2) =================
const garage=new THREE.Group();S.add(garage);const gcx=21.5,gcz=1.25,mG=tm(mConc,6,5),mYel=M(0xe8c21a,{roughness:.7}),paintW=M(0xe8e8e6,{roughness:.9});
box(12.4,.2,10.9,mG,gcx,.1,gcz,garage);box(12,3.2,.2,mConc,gcx,1.8,-4,garage);box(.2,3.2,10.4,mConc,15.4,1.8,gcz,garage);box(.2,3.2,10.4,mConc,27.6,1.8,gcz,garage);
box(2.7,3.2,.2,mConc,16.65,1.8,6.4,garage);box(4.7,3.2,.2,mConc,25.35,1.8,6.4,garage);box(5,.7,.2,mConc,20.5,3.05,6.4,garage);box(5.2,.18,.3,mAl,20.5,2.55,6.25,garage);box(12.8,.25,11.2,mConc,gcx,3.525,gcz,garage);box(12,.1,10.4,paintW,gcx,3.35,gcz,garage);
[[17.8,.3],[20.1,.3]].forEach(a=>box(.1,.012,4.8,mYel,a[0],.205,a[1],garage));
plate('GARAGE',20.5,6.52,garage,0,'#0c1722',2.95);garage.children[garage.children.length-1].scale.set(3,3,1);
rack(gcx,-3.55,8,.5,true,garage);box(.7,.9,2.6,mDesk,27.05,.65,1.6,garage);
for(let k=0;k<3;k++){const t=new THREE.Mesh(new THREE.CylinderGeometry(.33,.33,.24,20),M(0x151515,{roughness:.95}));t.position.set(16.5,.32+k*.24,-3.1);garage.add(t)}
const gt=M(0xffffff,{emissive:0xffffff,emissiveIntensity:1.2}),TB=[];[18.5,24.5].forEach(x=>[-2,1.2,4.4].forEach(z=>TB.push([x,3.28,z,1.8,.05,.14])));inst(UB,gt,TB,garage);lamp(gt,'lo');
const GL=new THREE.PointLight(0xfff2e0,.8,10);GL.position.set(gcx,3,1.2);garage.add(GL);
gc(15.3,-4.1,27.7,-3.9);gc(15.3,-4.1,15.5,6.5);gc(27.5,-4.1,27.7,6.5);gc(15.3,6.3,18,6.5);gc(23,6.3,27.7,6.5);gc(17.4,-3.85,25.6,-3.25,2.6);gc(26.7,.3,27.4,2.9,1.1);gc(16.1,-3.4,16.9,-2.8,1);
function extr(pts,depth,b){const sh=new THREE.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));sh.closePath();const g=new THREE.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:4});g.translate(0,0,-depth/2);return g}
const rub=M(0x151515,{roughness:.95}),blk=M(0x111111,{roughness:.7});
function car(x,z){const g=new THREE.Group();g.position.set(x,.2,z);g.rotation.y=PI/2;garage.add(g);
const paint=new THREE.MeshPhysicalMaterial({color:0x8e1b1b,metalness:.55,roughness:.28,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.2}),tint=new THREE.MeshPhysicalMaterial({color:0x0b1118,metalness:.9,roughness:.05,transparent:true,opacity:.88,envMapIntensity:1.5});
const add=(geo,m)=>{const o=new THREE.Mesh(geo,m);o.castShadow=true;g.add(o);return o};
add(extr([[-2.2,.3],[2.2,.3],[2.28,.52],[2.2,.74],[1.45,.86],[.62,.9],[-.9,.92],[-1.8,.9],[-2.2,.78],[-2.28,.52]],1.7,.09),paint);add(extr([[-1.25,.9],[.75,.9],[.2,1.42],[-.85,1.42]],1.5,.05),tint);add(extr([[-.87,1.41],[.22,1.41],[.2,1.47],[-.85,1.47]],1.46,.03),paint);
box(.08,.5,1.52,paint,-.3,1.16,0,g);box(4.2,.12,1.5,blk,0,.3,0,g);
const tG=new THREE.CylinderGeometry(.33,.33,.24,24).rotateX(PI/2),rG=new THREE.CylinderGeometry(.22,.22,.25,20).rotateX(PI/2),hG=new THREE.CylinderGeometry(.06,.06,.27,10).rotateX(PI/2);
[[1.35,.82],[1.35,-.82],[-1.35,.82],[-1.35,-.82]].forEach(w=>{const wg=new THREE.Group();wg.position.set(w[0],.33,w[1]);g.add(wg);[[tG,rub],[rG,mCh],[hG,mMetal]].forEach(a=>{const m=new THREE.Mesh(a[0],a[1]);m.castShadow=true;wg.add(m)});for(let k=0;k<5;k++)box(.05,.4,.03,mCh,0,0,Math.sign(w[1])*.13,wg).rotation.z=k*PI*2/5});
const hl=M(0xffffff,{emissive:0xfff4d0,emissiveIntensity:.5,roughness:.1}),tl=M(0xaa0000,{emissive:0xff1a1a,emissiveIntensity:.5,roughness:.3});lamp(hl,'lo');lamp(tl,'lo');
[.6,-.6].forEach(s=>{const h=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),hl);h.scale.set(.08,.1,.2);h.position.set(2.22,.68,s);g.add(h);box(.04,.12,.28,tl,-2.27,.7,s,g);box(.12,.1,.2,paint,.7,1.0,s*1.55,g)});
box(.05,.16,.7,blk,2.27,.5,0,g);box(.15,.14,1.65,blk,2.25,.38,0,g);box(.15,.14,1.65,blk,-2.25,.38,0,g);box(.02,.14,.4,mWh,2.33,.45,0,g);box(.02,.14,.4,mWh,-2.33,.45,0,g);
[.945,-.945].forEach(s=>{[.2,-.9].forEach(hx=>box(.18,.03,.03,mCh,hx,.82,s,g));[.75,-.35,-1.35].forEach(sx=>box(.01,.5,.01,blk,sx,.62,s,g))});gc(x-.95,z-2.3,x+.95,z+2.3,1.6);return g}
function bike(x,z){const g=new THREE.Group();g.position.set(x,.2,z);g.rotation.y=PI/2;garage.add(g);
const paint=new THREE.MeshPhysicalMaterial({color:0x123a8c,metalness:.6,roughness:.25,clearcoat:1,envMapIntensity:1.2}),hl=M(0xffffff,{emissive:0xfff4d0,emissiveIntensity:.5,roughness:.1});lamp(hl,'lo');
const wheel=(px,tw)=>{const w=new THREE.Group();w.position.set(px,.3,0);g.add(w);const t=new THREE.Mesh(new THREE.TorusGeometry(.26,tw,12,28),rub);t.castShadow=true;w.add(t);w.add(new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.1,10).rotateX(PI/2),mCh));w.add(new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.02,16).rotateX(PI/2),mMetal));for(let k=0;k<6;k++)box(.012,.46,.012,mCh,0,0,0,w).rotation.z=k*PI/6};
wheel(.78,.065);wheel(-.78,.085);
const S1=(geo,m,px,py,pz,rz)=>{const o=new THREE.Mesh(geo,m);o.position.set(px,py,pz);if(rz)o.rotation.z=rz;o.castShadow=true;g.add(o);return o};
const sp=new THREE.SphereGeometry(1,18,12);S1(sp,paint,.12,.93,0).scale.set(.34,.17,.16);S1(sp,blk,-.34,.86,0).scale.set(.32,.06,.11);S1(sp,paint,-.7,.9,0,.15).scale.set(.2,.06,.08);S1(UB,mMetal,0,.52,0).scale.set(.4,.3,.24);
S1(new THREE.CylinderGeometry(.07,.07,.2,12),mMetal,.1,.7,.0);S1(new THREE.CylinderGeometry(.045,.06,1.1,12),mCh,-.4,.33,.19,PI/2);[.1,-.1].forEach(s=>{S1(new THREE.CylinderGeometry(.022,.022,.75,8),mCh,.65,.65,s,.356);box(.85,.05,.04,blk,-.4,.32,s*1.2,g);box(.04,.45,.04,blk,0,.22,s*1.2,g)});
S1(new THREE.CylinderGeometry(.014,.014,.7,8).rotateX(PI/2),blk,.5,1.02,0);S1(sp,hl,.62,.93,0).scale.set(.1,.12,.12);box(.5,.025,.13,paint,.82,.66,0,g);box(.3,.03,.14,blk,-.9,.72,0,g);box(.03,.05,.1,M(0xaa0000,{emissive:0xff1a1a,emissiveIntensity:.5}),-1.05,.76,0,g);
S1(new THREE.CylinderGeometry(.01,.01,.22,6),mCh,.45,1.15,.33).rotation.x=.4;gc(x-.4,z-1.1,x+.4,z+1.1,1.2);return g}
const CAR=car(18.9,.3),CC=SCc[SCc.length-1],BIKE=bike(25.2,.8),BC=SCc[SCc.length-1];
// floor heights: roof deck and garage slab
window.DSFLOOR=(x,z,y,c)=>{if(Math.abs(x)<12.2&&Math.abs(z)<7.2&&!HL.some(h=>x>h[0]&&x<h[1]&&z>h[2]&&z<h[3]))c(RB+.2,0);if(x>15.5&&x<27.5&&z>-3.9&&z<6.3)c(.2,3);else if(x>18&&x<23&&z>=6.3&&z<7.4)c(.12,3)};
// per-frame: wind, water, garage light
const _pt=window.peopleTick;window.peopleTick=(dt,n)=>{WT.value+=dt;waterT.offset.x+=dt*.012;waterT.offset.y+=dt*.008;const o=DSEnv.E.cur;GL.intensity=.35+.9*Math.max(o.li,o.lo);_pt&&_pt(dt,n)};
// ================= DRIVE + GYM =================
P7UI:{const G=floors[5],GY=5*FH+.2,mk=M(0x1b1e22,{roughness:.7}),ms=M(0xc9ced3,{metalness:.8,roughness:.3}),mr=M(0xc0392b),mb=M(0x1f6fd1),mm=M(0xbfd8e6,{metalness:1,roughness:.05});
const grp=(x,z)=>{const g=new THREE.Group();g.position.set(x,.2,z);G.add(g);return g},col=(x,z,w,d)=>SCc.push([x-w/2,z-d/2,x+w/2,z+d/2,GY-.2,GY+1.4]),ST=[];
const vs=[{g:CAR,c:CC,n:'গাড়ি',l:2.1,w:.85,top:14,eye:[-.05,1.3,.35],v:0},{g:BIKE,c:BC,n:'বাইক',l:1.05,w:.35,top:18,eye:[-.2,1.45,0],v:0}];
document.body.insertAdjacentHTML('beforeend','<div id="dg" style="position:fixed;left:50%;transform:translateX(-50%);bottom:calc(170px + env(safe-area-inset-bottom,0px));z-index:60;display:none;flex-direction:column;gap:6px;align-items:center;font:600 14px system-ui;color:#fff;text-shadow:0 1px 3px #000"><span></span><div style="display:flex;gap:8px"><button></button><button></button></div></div>');
if(typeof $!=='function')break P7UI;const hud=$('dg'),info=hud.querySelector('span'),[b1,b2]=hud.querySelectorAll('button');[b1,b2].forEach(b=>b.style.cssText='padding:12px 18px;border:0;border-radius:8px;background:#12c4ff;font:600 15px system-ui;white-space:nowrap');
let drive=null,use=null,near=null;
const hit=(v,x,z,r)=>[[v.l,v.w],[v.l,-v.w],[-v.l,v.w],[-v.l,-v.w],[v.l,0],[-v.l,0],[0,v.w],[0,-v.w]].some(q=>{const px=x+q[0]*Math.cos(r)+q[1]*Math.sin(r),pz=z-q[0]*Math.sin(r)+q[1]*Math.cos(r);return Math.abs(px)>45||pz>40||pz<-25||SCc.some(c=>c!==v.c&&c[4]<1.4&&c[5]>.4&&px>c[0]&&px<c[2]&&pz>c[1]&&pz<c[3])});
function park(v){const p=v.g.position,r=v.g.rotation.y,a=Math.abs(Math.cos(r)),b=Math.abs(Math.sin(r)),ex=a*v.l+b*v.w,ez=b*v.l+a*v.w;Object.assign(v.c,{0:p.x-ex,1:p.z-ez,2:p.x+ex,3:p.z+ez,4:0,5:1.6})}
function main(){if(drive)return;if(use){if(use.mv&&use.lv!==undefined)use.lv=(use.lv+1)%6;else if(use.t>=1){use.t=0;use.reps++}return}
 if(!near)return;F.yaw=0;F.pitch=0;if(near.g){drive=near;drive.v=0;drive.c[4]=drive.c[5]=-99}else{use=near;F.yaw=use.yaw;F.pitch=use.pit}}
function quit(){if(drive){const v=drive,p=v.g.position,r=v.g.rotation.y;park(v);F.yaw=r-PI/2;
 const side=[-1,1].map(s=>[p.x+s*(v.w+.6)*Math.sin(r),p.z+s*(v.w+.6)*Math.cos(r)]),q=side.find(q=>!SCc.some(c=>c[4]<1.4&&c[5]>.4&&q[0]>c[0]-.3&&q[0]<c[2]+.3&&q[1]>c[1]-.3&&q[1]<c[3]+.3))||side[0];F.x=q[0];F.z=q[1];drive=null}
 if(use){F.x=use.x+(use.type==='p'?0:.9);F.z=use.z+(use.type==='p'?1:0);F.y=GY;use=null}}
b1.onclick=main;b2.onclick=quit;addEventListener('keydown',e=>{if(F.m==='fp'){if(e.code==='KeyF')main();if(e.code==='KeyX')quit()}});
const k=c=>keys[c]?1:0,prev=window.peopleTick;
window.peopleTick=(dt,n)=>{prev&&prev(dt,n);if(F.m!=='fp'){if(drive||use)quit();hud.style.display='none';return}
 near=null;if(!drive&&!use){near=vs.find(v=>F.y<1&&Math.hypot(F.x-v.g.position.x,F.z-v.g.position.z)<v.l+1.2)||(Math.abs(F.y-GY)<1&&ST.find(s=>Math.hypot(F.x-s.x,F.z-s.z)<1.7))||null}
 let txt='',a='',c='';
 if(drive){const v=drive,p=v.g.position,fw=k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown')-(F.jy||0),st=k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft')+(F.jx||0),d=Math.min(dt,.05);
  v.v+=Math.max(-1,Math.min(1,fw))*9*d;v.v*=Math.pow(Math.abs(fw)>.1?.8:.25,d);v.v=Math.max(-4,Math.min(v.top,v.v));
  const r=v.g.rotation.y-Math.max(-1,Math.min(1,st))*Math.max(-1,Math.min(1,v.v/4))*1.5*d,x=p.x+Math.cos(r)*v.v*d,z=p.z-Math.sin(r)*v.v*d;
  if(hit(v,x,z,r))v.v=0;else{p.x=x;p.z=z;v.g.rotation.y=r}
  p.y=p.x>15.5&&p.x<27.5&&p.z>-3.9&&p.z<6.4?.2:.1;
  v.g.updateMatrixWorld();C.position.set(...v.eye);v.g.localToWorld(C.position);C.rotation.set(F.pitch-.08,v.g.rotation.y-PI/2+F.yaw,0,'YXZ');
  F.x=p.x;F.z=p.z;F.y=p.y;F.vx=F.vz=F.vy=0;txt=v.n+' • '+Math.round(Math.abs(v.v)*3.6)+' km/h • জয়স্টিক/WASD';c='নামুন'}
 else if(use){const s=use;F.x=s.x;F.z=s.z;F.y=GY;F.vx=F.vz=F.vy=0;
  if(s.lv!==undefined){s.p+=dt*s.lv*.7;s.d+=dt*s.lv*1.5/1000;s.mv(s.p);txt=s.n+' • গতি '+s.lv+' • '+s.d.toFixed(2)+' km';a='গতি বাড়ান'}
  else{s.t=Math.min(1,s.t+dt*.9);s.mv(Math.sin(s.t*PI));txt=s.n+' • '+s.reps+' বার';a=s.type==='p'?'ঘুষি মারুন':'একবার তুলুন'}
  C.position.set(s.eye[0],GY-.2+s.eye[1]+(s.lv?Math.abs(Math.sin(s.p*5))*.04:0),s.eye[2]);C.rotation.set(F.pitch,F.yaw,0,'YXZ');c='ছাড়ুন'}
 else if(near)a=near.g?(near.g===BIKE?'🏍️ Bike Ride':'🚗 Drive'):near.n+' ব্যবহার করুন';
 hud.style.display=a||c?'flex':'none';info.textContent=txt;b1.textContent=a;b2.textContent=c;b1.style.display=a?'':'none';b2.style.display=c?'':'none'}}

{
// ---- engine sound ----
let AC=null,eng=null;
const audio=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}};
addEventListener('pointerdown',audio);addEventListener('keydown',audio);
function engStart(bike){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),lf=AC.createOscillator(),lg=AC.createGain(),am=AC.createGain(),f=AC.createBiquadFilter(),g=AC.createGain();
 o.type='sawtooth';o2.type='square';lf.type='square';f.type='lowpass';f.frequency.value=bike?900:420;am.gain.value=1;lg.gain.value=bike?.6:.25;lf.frequency.value=bike?22:30;lf.connect(lg);lg.connect(am.gain);
 o.connect(f);o2.connect(f);f.connect(am);am.connect(g);g.connect(AC.destination);
 const base=bike?75:42;o.frequency.setValueAtTime(base*.4,t);o.frequency.linearRampToValueAtTime(base*2,t+.6);o.frequency.linearRampToValueAtTime(base,t+1.1);o2.frequency.value=base/2;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.3);[o,o2,lf].forEach(n=>n.start());eng={o,o2,lf,g,base,bike,t0:t+1.1}}
function engTick(){if(!drive){if(eng){const e=eng;eng=null;e.g.gain.setTargetAtTime(0,AC.currentTime,.1);[e.o,e.o2,e.lf].forEach(n=>n.stop(AC.currentTime+.5))}return}
 if(!eng){engStart(drive.g===BIKE);return}const t=AC.currentTime,r=Math.abs(drive.v)/drive.top;if(t<eng.t0)return;const q=eng.base*(1+r*(eng.bike?3:2));eng.o.frequency.setTargetAtTime(q,t,.08);eng.o2.frequency.setTargetAtTime(q/2,t,.08);eng.lf.frequency.setTargetAtTime((eng.bike?22:30)+r*40,t,.1)}
}
window.DSGarden={clumps:clumps.length,flowers:fl.length,tufts:tf.length};
})();

/*P7-END*/
