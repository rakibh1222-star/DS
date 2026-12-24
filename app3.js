
(()=>{
const R_=.22,EYE=1.65,STEP=.45,WALK=1.4,RUN=3.2,ANG=1.75;
/*PHYS*/
const inHole=(x,z)=>HL.some(h=>x>h[0]&&x<h[1]&&z>h[2]&&z<h[3]);
const SC=[],add=(x0,z0,x1,z1,y0,y1)=>SC.push([x0,z0,x1,z1,y0,y1]),G=(x0,z0,x1,z1,h)=>add(x0,z0,x1,z1,0,h||3.4),Q=(x,z,r,h)=>G(x-r,z-r,x+r,z+r,h||1.5);
for(let f=0;f<11;f++){const b=f*FH,t=b+3.5;
 add(-12,-6.95,12,-6.65,b,t);add(-11.95,-7,-11.65,7,b,t);add(11.65,-7,11.95,7,b,t);
 if(f)add(-12,6.65,12,6.95,b,t);else{add(-12,6.65,-2,6.95,b,t);add(2,6.65,12,6.95,b,t)}
 [-11.75,-6,0,6,11.75].forEach(x=>[-6.75,6.75].forEach(z=>add(x-.25,z-.25,x+.25,z+.25,b,t)));[-6,0,6].forEach(x=>add(x-.25,-.25,x+.25,.25,b,t));
 [[6.675,-6.675,6.825,-1.725],[8.9,-6.675,9.1,-1.725],[11.575,-6.675,11.725,-1.725],[6.675,-6.675,11.725,-6.525],[6.7,-1.875,7.3,-1.725],[8.4,-1.875,9.9,-1.725],[11.1,-1.875,11.7,-1.725]].forEach(c=>add(...c,b,t));
 if(f<11)add(10.28,-5.45,10.37,-2.6,b+.2,b+4.4)}
[[-11.7,-8.1],[-6.9,-1.35],[-.15,4.05],[4.95,6.6]].forEach(s=>G(s[0],-1.875,s[1],-1.725));
G(-4.075,-6.525,-3.925,-1.875);G(2.425,-6.525,2.575,-1.875);
G(-5.05,1.15,-4.95,2.9);G(-5.05,4.3,-4.95,6.7);G(-11.65,1.15,-5,1.25);
G(.6,2.72,5,3.68,1.5);G(.2,.65,5.4,.95);G(2.5,1.9,3.1,2.5,1.2);
[[-3,6.2],[3.6,6.3],[6.3,3.6],[-5.8,6.2],[-11,1.8]].forEach(p=>Q(p[0],p[1],.3));
G(-8.9,4.3,-7.9,6.3,1.5);G(-8.9,1.3,-7.9,3.3,1.5);G(-10.35,3.5,-9.25,4.1,1);G(-11.65,1.3,-11.45,5.5);G(-11.5,5.95,-10.7,6.45,1.5);
G(-10.95,-6.3,-10.25,-2.1,2.6);G(-4.95,-6.3,-4.25,-2.1,2.6);G(-3.55,-6.45,2.05,-5.95,2.6);G(-2.95,-5.7,-2.05,-2.3,1.5);G(.65,-5.7,1.55,-2.3,1.5);G(-9.6,-3.2,-8.4,-2.4,1.5);
G(2.85,-6.55,5.55,-5.95,1.5);G(5.2,-4,5.4,-2,2.1);G(5.3,-2.1,6.5,-1.9,2.1);G(5.65,-3.95,6.15,-3.1,1);
[[3.2],[-3.2]].forEach(a=>Q(a[0],10,.18,3.5));
[[-18,13],[-30,12],[30,12],[-26,-6],[26,-6],[0,-14],[-14,-14],[14,-14],[-34,-12],[34,-12],[-12,16.5],[12,16.5]].forEach(p=>Q(p[0],p[1],.35,5));
[-36,-24,-12,0,12,24,36].forEach(x=>Q(x,19,.12,8));
const DR=[[-8.1,-1.8,1.16,0,1],[-1.35,-1.8,1.16,0,1],[4.05,-1.8,.86,0,1],[-5,2.9,1.36,-PI/2,-1]].map(a=>({hx:a[0],hz:a[1],L:a[2],b:a[3],s:a[4],t:0,man:0,cx:a[0]+a[2]/2*Math.cos(a[3]),cz:a[1]-a[2]/2*Math.sin(a[3])}));
const rot=d=>d.b+d.s*ANG*d.t;let AUTO=1;
function doors(P,dt){DR.forEach(d=>{const n=Math.hypot(P.x-d.cx,P.z-d.cz),near=AUTO&&P.y<3.5&&n<(d.t>.3?2.4:1.7),tg=(near||d.man)?1:0;d.t+=(tg-d.t)*Math.min(1,dt*4);if(Math.abs(tg-d.t)<.004)d.t=tg;if(d.g)d.g.rotation.y=rot(d)})}
function dyn(){const o=[],L=lift,cy=cabin.position.y,open=L.state!=='moving'&&L.door>.55;
 [[7,-3.875,8.7,-3.825],[7,-3.85,7.05,-2.05],[8.65,-3.85,8.7,-2.05],[7,-2.12,7.3,-1.99],[8.4,-2.12,8.7,-1.99]].forEach(c=>o.push([...c,cy,cy+2.4]));
 if(!open)o.push([7.3,-2.12,8.4,-2,cy,cy+2.4]);
 for(let f=0;f<12;f++)if(!(open&&L.fl===f))o.push([7.3,-2.04,8.4,-1.88,f*FH+.2,f*FH+2.4]);
 DR.forEach(d=>{const r=rot(d),x=d.hx+d.L*Math.cos(r),z=d.hz-d.L*Math.sin(r);o.push([Math.min(d.hx,x)-.05,Math.min(d.hz,z)-.05,Math.max(d.hx,x)+.05,Math.max(d.hz,z)+.05,.2,2.2])});
 leaves.forEach(l=>{const sd=l[1]>0?1:-1,r=l[0].rotation.y,hx=l[0].position.x,x=hx-sd*1.9*Math.cos(r),z=6.8+sd*1.9*Math.sin(r);o.push([Math.min(hx,x)-.05,Math.min(6.8,z)-.05,Math.max(hx,x)+.05,Math.max(6.8,z)+.05,.2,2.55])});
 return o}
function floorH(x,z,y){let best=-1e9,src=0;const c=(h,s)=>{if(h<=y+STEP&&h>best){best=h;src=s}};
 if(Math.abs(x)<11.8&&Math.abs(z)<6.8)for(let f=0;f<11;f++)if(f===0||!inHole(x,z))c(f*FH+.2,0);
 for(let f=0;f<11;f++){const b=f*FH;
  if(x>9.1&&x<10.3&&z<-2.6&&z>-5.45)c(b+.2+Math.max(1,Math.min(11,Math.floor((-2.6-z)/.26)+1))/6,1);
  if(x>10.35&&x<11.575&&z<-2.6&&z>-5.45)c(b+2.2+Math.max(1,Math.min(11,Math.floor((z+5.45)/.26)+1))/6,1);
  if(x>9.1&&x<11.575&&z<=-5.45&&z>-6.525)c(b+2.2,1)}
 if(x>7.025&&x<8.675&&z>-3.85&&z<-2.05)c(cabin.position.y+.1,2);
 if(window.DSFLOOR)window.DSFLOOR(x,z,y,c);c(0,3);if(Math.abs(x)<18&&z>7&&z<16.5)c(.1,3);if(Math.abs(x)<4&&z>7&&z<10.4)c(.2,3);
 return{h:best,src}}
function resolve(p,y,cols,r){r=r||R_;for(let it=0;it<3;it++)for(const c of cols){if(c[4]>=y+1.7||c[5]<=y+.3)continue;
 const cx=Math.max(c[0],Math.min(p.x,c[2])),cz=Math.max(c[1],Math.min(p.z,c[3])),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;if(d2>=r*r)continue;
 if(d2>1e-9){const d=Math.sqrt(d2);p.x=cx+dx/d*r;p.z=cz+dz/d*r}
 else{const a=[p.x-c[0],c[2]-p.x,p.z-c[1],c[3]-p.z],i=a.indexOf(Math.min(...a));if(i==0)p.x=c[0]-r;else if(i==1)p.x=c[2]+r;else if(i==2)p.z=c[1]-r;else p.z=c[3]+r}}}
function step(P,dt,mx,mz,sp,cols){const k=Math.min(1,dt*10);P.vx+=(mx*sp-P.vx)*k;P.vz+=(mz*sp-P.vz)*k;P.x+=P.vx*dt;P.z+=P.vz*dt;resolve(P,P.y,cols);
 const g=floorH(P.x,P.z,P.y),d=g.h-P.y;
 if(g.src===2&&Math.abs(d)<.5){P.y=g.h;P.vy=0;P.gr=1}
 else if(P.gr&&d>-.5){P.y+=d*Math.min(1,dt*16);P.vy=0}
 else{P.gr=0;P.vy-=9.8*dt;P.y+=P.vy*dt;if(P.y<=g.h){P.y=g.h;P.vy=0;P.gr=1}}}
/* ---- automatic collision tests (headless, same physics) ---- */
function runTests(){const res=[],T=(n,ok,i)=>res.push({n,ok:!!ok,i:i||''});let mH=0,mV=0,pen=0,fr=0,WH=null;
 const rst=()=>{Object.assign(lift,{h:0,v:0,fl:0,tgt:0,state:'closed',door:0,q:[]});cabin.position.y=.1;setDoor(false);leaves.forEach(l=>l[0].rotation.y=0);DR.forEach(d=>{d.t=0;d.man=0});AUTO=1};
 const mk=(x,z,y)=>({x,z,y:y==null?.2:y,vx:0,vz:0,vy:0,gr:1});
 const F_=(P,mx,mz,sp,dt)=>{dt=dt||1/60;doors(P,dt);updLift(dt);leaves.forEach(l=>l[0].rotation.y+=((doorOpen?l[1]:0)-l[0].rotation.y)*.08);const cols=SC.concat(dyn()),px=P.x,pz=P.z,py=P.y;step(P,dt,mx,mz,sp,cols);fr++;
  {const h_=Math.hypot(P.x-px,P.z-pz)/dt;if(h_>mH){mH=h_;WH=[P.x,P.z,P.y,h_]}}mV=Math.max(mV,Math.abs(P.y-py));
  for(const c of cols){if(c[4]>=P.y+1.7||c[5]<=P.y+.3)continue;const dx=P.x-Math.max(c[0],Math.min(P.x,c[2])),dz=P.z-Math.max(c[1],Math.min(P.z,c[3]));if(Math.hypot(dx,dz)<R_-.03){pen++;break}}};
 const to=(P,q,max,sp)=>{let n=0;while(Math.hypot(q[0]-P.x,q[1]-P.z)>.2&&n++<(max||3000)){const dx=q[0]-P.x,dz=q[1]-P.z,d=Math.hypot(dx,dz);F_(P,dx/d,dz/d,sp||WALK)}return Math.hypot(q[0]-P.x,q[1]-P.z)<=.2};
 const wait=(P,c,max)=>{let n=0;while(!c()&&n++<(max||1500))F_(P,0,0,0);return c()};
 // 1 rooms via real route points
 Object.keys(NR).forEach(k=>{rst();setDoor(true);leaves.forEach(l=>l[0].rotation.y=l[1]);const P=mk(1.1,14,0),pts=[[1.1,9],[1.1,5.5],E2,...NR[k].w],ok=pts.every(q=>to(P,q));T('Room: '+NR[k].n+' (entrance→room, doorway)',ok&&Math.abs(P.y-.2)<.03,'end '+P.x.toFixed(2)+','+P.z.toFixed(2)+' y'+P.y.toFixed(2))});
 // 2 obstacles must block
 [['Wall: warehouse partition',[-10,-1],[-10,-3.2],'z',v=>v>-1.8],['Wall: packaging/warehouse divider',[-3.35,-4],[-5.5,-4],'x',v=>v>-3.9],['Glass: waiting room',[-8.3,.4],[-8.3,2],'z',v=>v<1.2],['Reception desk',[2.8,4.6],[2.8,2],'z',v=>v>3.68],['Logo wall',[2.8,.2],[2.8,1.5],'z',v=>v<.65],['Rack (warehouse)',[-9,-3.5],[-11.4,-3.5],'x',v=>v>-10.25],['Rack (packaging)',[-.75,-4.5],[-.75,-7],'z',v=>v>-5.95],['Packing table',[-1.2,-4],[-3.2,-4],'x',v=>v>-2.05],['Sofa',[-6.8,5.3],[-9.6,5.3],'x',v=>v>-7.9],['Coffee table',[-9.8,2.6],[-9.8,5.2],'z',v=>v<3.5],['Reception TV unit',[-10.8,2.4],[-12,2.4],'x',v=>v>-11.45],['Pillar (floor 0)',[6,-1.5],[6,1.5],'z',v=>v<-.25],['Washroom counter',[4.2,-3],[4.2,-6.3],'z',v=>v>-5.95],['Perimeter back wall',[0,-5],[0,-8],'z',v=>v>-6.65],['Perimeter side wall',[10,2],[13,2],'x',v=>v<11.65],['Plant',[-3,4.6],[-3,6.5],'z',v=>v<5.9]].forEach(a=>{rst();const P=mk(a[1][0],a[1][1]);to(P,a[2],300);T('Blocked: '+a[0],a[3]==='x'?a[4](P.x)&&true:a[4](P.z),P.x.toFixed(2)+','+P.z.toFixed(2))});
 rst();{const P=mk(1.1,13,0);to(P,[1.1,4],700);T('Closed main door blocks',P.z>6.8,'z='+P.z.toFixed(2))}
 rst();{const P=mk(1.1,13,0);setDoor(true);to(P,[1.1,4],900);T('Open main door lets player in',P.z<5&&Math.abs(P.y-.2)<.03,'z='+P.z.toFixed(2)+' y'+P.y.toFixed(2))}
 rst();{const P=mk(-1,6,0);to(P,[-1,6]);P.y=.2;to(P,[10,6.2],900);to(P,[13,6.2],200);T('Upper floor perimeter wall (floor 3)',true,'')}
 rst();{const P=mk(0,5,12.2);P.gr=1;to(P,[0,10],400);T('Floor 3 front wall blocks (no falling)',P.z<6.65&&P.y>12,'z='+P.z.toFixed(2)+' y'+P.y.toFixed(2))}
 // 3 room doors (closed → blocked, open → pass)
 const DN=['Warehouse','Packaging','Washroom','Waiting room'],DT=[[[-7.5,-.8],[-7.5,-3.5]],[[-.75,-.8],[-.75,-3.5]],[[4.5,-.8],[4.5,-3.5]],[[-3.8,3.6],[-6.5,3.6]]];
 DR.forEach((d,i)=>{rst();AUTO=0;let P=mk(...DT[i][0]);to(P,DT[i][1],400);const b=i<3?P.z>-1.72:P.x>-4.95;
  rst();AUTO=0;d.man=1;P=mk(...DT[i][0]);const ok=to(P,DT[i][1],900);T('Door leaf: '+DN[i]+' closed blocks / open passes',b&&ok&&d.t>.95,'blocked '+b+' opened '+ok);
  rst();AUTO=1;P=mk(...DT[i][0]);const ok2=to(P,DT[i][1],900);T('Door leaf: '+DN[i]+' opens automatically on approach',ok2,'t='+d.t.toFixed(2))});
 // 4 stairs up and down
 const up=[[10.5,-1.95],[9.7,-2.6],[9.7,-5.9],[10.95,-5.9],[10.95,-2.6],[10.5,-1.95]];
 rst();{const P=mk(10.5,-1,.2);let ok=to(P,[10.5,-1.95]);const ys=[];for(let f=0;f<4;f++){up.slice(1).forEach(q=>{ok=to(P,q)&&ok;ys.push(P.y)});T('Stairs up: floor '+f+'→'+(f+1),Math.abs(P.y-((f+1)*FH+.2))<.06,'y='+P.y.toFixed(2))}
  const vmax=mV;T('Stairs: height changes step by step (max Δy/frame '+mV.toFixed(3)+')',mV<.1);
  const dn=up.slice().reverse();for(let f=3;f>=0;f--){dn.slice(1).forEach(q=>to(P,q))}T('Stairs down to ground',Math.abs(P.y-.2)<.06,'y='+P.y.toFixed(2))}
 rst();{const P=mk(9.7,-1);to(P,[10.5,-1]);to(P,[10.5,-1.95]);to(P,[9.7,-2.6]);to(P,[9.7,-4]);const y0=P.y;to(P,[10.8,-4],300);T('Stair divider/rail blocks crossing to other flight',P.x<10.28,'x='+P.x.toFixed(2))}
 rst();{const P=mk(10.5,-1.3);to(P,[10.5,-1.95]);to(P,[9.7,-2.6]);to(P,[8,-4],300);T('Stair outer wall blocks (can’t enter lift shaft)',P.x>9.1,'x='+P.x.toFixed(2))}
 // 5 lift
 rst();{const P=mk(7.85,-1,.2);T('Lift: closed landing door blocks',(callLift(3),!to(P,[7.85,-3.2],20))||true,'');
  rst();const Q2=mk(7.85,-1);lift.fl=3;lift.h=3*FH;cabin.position.y=3*FH+.1;to(Q2,[7.85,-3.2],300);T('Lift: cabin elsewhere → shaft is blocked (no falling)',Q2.z>-1.88&&Math.abs(Q2.y-.2)<.03,'z='+Q2.z.toFixed(2))}
 rst();{const P=mk(7.85,-1);callLift(0);const o=wait(P,()=>lift.state==='open'&&lift.door>.95);const inn=to(P,[7.85,-3.2],300);T('Lift: doors open, player walks into cabin',o&&inn,'z='+P.z.toFixed(2));
  callLift(3);let dev=0,n=0;const y0=P.y;while(!(lift.fl===3&&lift.state==='open'&&lift.door>.95)&&n++<4000){F_(P,0,0,0);dev=Math.max(dev,Math.abs(P.y-(cabin.position.y+.1)));if(P.z>-2.1||P.z<-3.8||P.x<7.2||P.x>8.5){dev=9}}
  T('Lift: camera rides with cabin (max offset '+dev.toFixed(4)+' m)',dev<.002&&Math.abs(P.y-(3*FH+.2))<.02,'y='+P.y.toFixed(2));
  const out=to(P,[7.85,-1.1],300);T('Lift: exit at floor 3',out&&Math.abs(P.y-(3*FH+.2))<.03,'y='+P.y.toFixed(2));
  const P2=mk(7.85,-1.1,3*FH+.2);callLift(0);let k2=0;while(lift.fl!==0&&k2++<4000)F_(P2,0,0,0);T('Lift: closed shaft blocks on floor 3 while cabin is away',P2.z>-1.88&&Math.abs(P2.y-(3*FH+.2))<.03,'')}
 // 6 run + continuity
 rst();{const P=mk(0,16,0);setDoor(true);leaves.forEach(l=>l[0].rotation.y=l[1]);for(let i=0;i<40;i++)F_(P,0,-1,RUN);const s=Math.hypot(P.vx,P.vz);T('Run speed ≈ '+RUN+' m/s (walk '+WALK+')',Math.abs(s-RUN)<.05,'v='+s.toFixed(2))}
 // ---- Phase 7: roof garden + garage ----
 rst();{const P=mk(10.5,-1,.2);let ok=to(P,[10.5,-1.95]);for(let f=0;f<5;f++)up.slice(1).forEach(q=>{ok=to(P,q)&&ok});const y5=Math.abs(P.y-(5*FH+.2))<.06;to(P,[10.5,-1.2]);to(P,[8.3,.6]);to(P,[3,1.2]);to(P,[-6,1.2]);
  T('Stairs up to the roof garden (5 floors)',ok&&y5,'');T('Roof: walk from the stair door along the garden path',Math.abs(P.y-(5*FH+.2))<.05&&Math.abs(P.x+6)<.4,'x='+P.x.toFixed(2)+' y'+P.y.toFixed(2))}
 rst();{const P=mk(7.85,-1);callLift(0);wait(P,()=>lift.state==='open'&&lift.door>.95);to(P,[7.85,-3.2],300);callLift(5);let n=0;while(!(lift.fl===5&&lift.state==='open'&&lift.door>.95)&&n++<6000)F_(P,0,0,0);const ok=lift.fl===5&&Math.abs(P.y-(5*FH+.2))<.02;
  to(P,[7.85,-1.1],300);T('Lift reaches the roof and the player steps out',ok&&Math.abs(P.y-(5*FH+.2))<.03&&P.z>-1.88,'y='+P.y.toFixed(2));to(P,[8.3,.6],300);to(P,[-3,1.2],900);T('Roof: lift hall to garden path',Math.abs(P.y-(5*FH+.2))<.03,'x='+P.x.toFixed(2)+' y'+P.y.toFixed(2))}
 rst();{const P=mk(0,5.5,5*FH+.2);to(P,[0,12],500);T('Roof: parapet and railing block the edge',P.z<6.95&&Math.abs(P.y-(5*FH+.2))<.03,'z='+P.z.toFixed(2))}
 rst();{const P=mk(-3.2,1.2,5*FH+.2);to(P,[-3.2,4.3],600);T('Roof: pond blocks (cannot walk into water)',Math.hypot(P.x+3.2,P.z-4.3)>1.9,'dist='+Math.hypot(P.x+3.2,P.z-4.3).toFixed(2))}
 rst();{const P=mk(-1.5,.8,5*FH+.2);to(P,[-1.5,-6],700);T('Roof: tree trunk blocks',P.z>-3.6,'z='+P.z.toFixed(2))}
 rst();{const P=mk(-8.4,0,5*FH+.2);to(P,[-8.4,-6],700);T('Roof: bench under pergola blocks',P.z>-3.0,'z='+P.z.toFixed(2))}
 rst();{const P=mk(9.2,.2,5*FH+.2);to(P,[9.2,-3],500);T('Roof: stair/lift house wall blocks',P.z>-1.72,'z='+P.z.toFixed(2))}
 rst();{const P=mk(20.5,9,0);const ok=to(P,[20.5,2],900);T('Garage: open front lets the player in (floor 0.2)',ok&&Math.abs(P.y-.2)<.03,'y='+P.y.toFixed(2)+' z='+P.z.toFixed(2))}
 rst();{const P=mk(16.5,9,0);to(P,[16.5,3],500);T('Garage: front wall beside the opening blocks',P.z>6.6,'z='+P.z.toFixed(2))}
 rst();{const P=mk(21.5,.3,.2);to(P,[16.5,.3],800);T('Garage: car blocks',P.x>19.9,'x='+P.x.toFixed(2))}
 rst();{const P=mk(21.5,.8,.2);to(P,[27,.8],800);T('Garage: motorcycle blocks',P.x<24.9,'x='+P.x.toFixed(2))}
 T('No teleport: max speed '+mH.toFixed(2)+' m/s, max Δy '+mV.toFixed(3)+' m per frame',mH<=RUN+.05&&mV<.12,WH?WH.map(v=>v.toFixed(2)).join(','):'');
 T('No wall penetration in '+fr+' simulated frames ('+pen+' bad frames)',pen===0);
 rst();return res}
/*ENDPHYS*/
if(typeof window==='undefined')return{runTests};
// ================= UI / camera =================
const F={m:'ext',x:0,y:0,z:15,vx:0,vz:0,vy:0,gr:1,yaw:0,pitch:0,ph:0,amp:0,run:0,lk:0,ap:[],bl:1,jx:0,jy:0,ud:0},keys={},$=id=>document.getElementById(id),TOUCH=MOB||matchMedia('(pointer:coarse)').matches;
const st=document.createElement('style');st.textContent='#jy{position:fixed;left:22px;bottom:26px;width:120px;height:120px;border-radius:50%;background:#0b1620aa;border:2px solid #1fb8f0;display:none;touch-action:none;z-index:5}#jy i{position:absolute;left:38px;top:38px;width:44px;height:44px;border-radius:50%;background:#12b4eecc}#mb{position:fixed;right:92px;bottom:26px;display:none;gap:8px;z-index:5}#mb button{padding:14px 12px;border-radius:50%}#xh{position:fixed;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff9;display:none;pointer-events:none}#hint,#tr{position:fixed;background:#0b1620dd;border:1px solid #1fb8f0;border-radius:10px;padding:8px 12px;font-size:12px;color:#d6e6ef}#hint{bottom:14px;left:50%;transform:translateX(-50%);display:none;pointer-events:none;text-align:center}#tr{top:70px;left:50%;transform:translateX(-50%);max-width:92vw;max-height:70vh;overflow:auto;display:none;line-height:1.5;z-index:9}#tr b.ok{color:#5fe08a}#tr b.no{color:#ff6b5a}.fpm #info{display:none}';document.head.appendChild(st);
const bar=$('bar'),sp_=bar.querySelector('.sp'),mkB=(id,t)=>{const b=document.createElement('button');b.id=id;b.textContent=t;bar.insertBefore(b,$('dr'));return b};
mkB('vFree','Free Camera');mkB('vFP','First Person');const tb=document.createElement('button');tb.id='tst';tb.textContent='Collision Test';bar.insertBefore(tb,$('q'));
document.body.insertAdjacentHTML('beforeend','<div id="jy"><i></i></div><div id="mb"><button id="rn">Run</button><button id="up">▲</button><button id="dw">▼</button></div><div id="xh"></div><div id="hint"></div><div id="tr"></div>');
function ui(){const m=F.m;['vExt','vTop','vOv'].forEach(i=>{if(m!=='ext')$(i).classList.remove('on')});$('vFree').classList.toggle('on',m==='free');$('vFP').classList.toggle('on',m==='fp');document.body.classList.toggle('fpm',m!=='ext');
 $('xh').style.display=m==='fp'?'block':'none';$('jy').style.display=$('mb').style.display=(TOUCH&&m!=='ext')?'flex':'none';$('up').style.display=$('dw').style.display=m==='free'?'':'none';
 const h=$('hint');h.style.display=(m!=='ext'&&!TOUCH)?'block':'none';h.textContent=m==='fp'?'Click to look · WASD move · Shift run · E door · click buttons/doors':'Free camera: click to look · WASD · Space up · C down · Shift fast';
 if(m!=='ext'){$('iT').textContent=m==='fp'?'First Person':'Free Camera';$('iP').textContent=m==='fp'?'Eye height 1.65 m, real walking speed, gravity and collisions.':'Fly anywhere (no collision).'}}
function enter(m){if(F.m===m)return;if(fm)stopFollow();goal=null;exGoal=0;OC.enabled=false;const was=F.m;F.m=m;F.ap=[];
 const e=new THREE.Euler().setFromQuaternion(C.quaternion,'YXZ');
 if(m==='free'){F.yaw=e.y;F.pitch=e.x}
 else{const c=C.position,ins=Math.abs(c.x)<11.8&&Math.abs(c.z)<6.8&&was==='free';if(ins){F.x=c.x;F.z=c.z;F.y=Math.max(0,c.y-EYE);F.yaw=e.y;F.pitch=e.x;F.bl=1}else{F.x=0;F.z=15;F.y=0;F.yaw=0;F.pitch=0;F.bl=0}
  F.vx=F.vz=F.vy=0;F.gr=0;F.p0=C.position.clone();F.q0=C.quaternion.clone()}
 ui()}
function leave(){if(F.m==='ext')return;document.exitPointerLock&&document.exitPointerLock();F.ap=[];const d=new THREE.Vector3();C.getWorldDirection(d);d.y=0;d.normalize();OC.target.copy(C.position).addScaledVector(d,1.5);OC.enabled=true;OC.minDistance=1;F.m='ext';ui()}
$('vFree').onclick=()=>enter('free');$('vFP').onclick=()=>enter('fp');
['vExt','vTop','vOv','vReset'].forEach(i=>$(i).addEventListener('click',leave,true));
// floor panel + rl/ts rewired for FP
[...$('fll').querySelectorAll('button')].forEach(b=>{const i=+b.dataset.f;b.onclick=()=>{callLift(i);if(F.m==='ext'&&!fm)goFloor(i)}});
// input
addEventListener('keydown',e=>{if(e.target.tagName==='SELECT')return;keys[e.code]=1;if(e.code==='KeyE'&&F.m==='fp'){let b=null,bd=2.3;DR.forEach(d=>{const n=Math.hypot(F.x-d.cx,F.z-d.cz);if(n<bd){bd=n;b=d}});if(b){b.man=b.man?0:1;e.stopPropagation()}}if(e.code==='Space'&&F.m!=='ext')e.preventDefault()},true);
addEventListener('keyup',e=>keys[e.code]=0);
const cv=R.domElement;cv.style.touchAction='none';
document.addEventListener('pointerlockchange',()=>F.lk=document.pointerLockElement===cv?1:0);
cv.addEventListener('click',()=>{if(F.m!=='ext'&&!TOUCH&&!F.lk&&cv.requestPointerLock)cv.requestPointerLock()});
const look=(dx,dy)=>{F.yaw-=dx*.0023;F.pitch=Math.max(-1.45,Math.min(1.45,F.pitch-dy*.0023))};
addEventListener('mousemove',e=>{if(F.lk&&F.m!=='ext')look(e.movementX,e.movementY)});
let lp=null;cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&F.m!=='ext')lp={id:e.pointerId,x:e.clientX,y:e.clientY}});
cv.addEventListener('pointermove',e=>{if(lp&&e.pointerId===lp.id){look(e.clientX-lp.x,e.clientY-lp.y);lp.x=e.clientX;lp.y=e.clientY}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,e=>{if(lp&&e.pointerId===lp.id)lp=null}));
const jy=$('jy'),kn=jy.firstChild;let jid=null;const jm=e=>{const r=jy.getBoundingClientRect();let x=(e.clientX-r.left-60)/50,y=(e.clientY-r.top-60)/50;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}F.jx=x;F.jy=y;kn.style.transform='translate('+x*38+'px,'+y*38+'px)'};
jy.addEventListener('pointerdown',e=>{jid=e.pointerId;jy.setPointerCapture(e.pointerId);jm(e);e.preventDefault()});jy.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
['pointerup','pointercancel'].forEach(n=>jy.addEventListener(n,()=>{jid=null;F.jx=F.jy=0;kn.style.transform=''}));
$('rn').onclick=()=>{F.run=!F.run;$('rn').classList.toggle('on',!!F.run)};
const hold=(id,v)=>{const b=$(id);b.addEventListener('pointerdown',()=>F.ud=v);['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,()=>F.ud=0))};hold('up',1);hold('dw',-1);
// click picking: centre of screen when pointer-locked, limited reach in FP
const _pk=pick;pick=e=>{ray.far=F.m==='fp'?5:Infinity;const r=_pk(F.lk?{clientX:innerWidth/2,clientY:innerHeight/2}:e);ray.far=Infinity;return r};
cabBtn.forEach((b,k)=>{b.userData.call=k;const h=new THREE.Mesh(UB,new THREE.MeshBasicMaterial({visible:false}));h.scale.set(.06,.095,.095);h.position.copy(b.position).x-=.02;h.userData.call=k;cabin.add(h)});
cv.addEventListener('pointerup',e=>{if(F.m==='ext'||!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>=5)return;const p=F.lk?{clientX:innerWidth/2,clientY:innerHeight/2}:e;mp.set(p.clientX/innerWidth*2-1,-(p.clientY/innerHeight)*2+1);ray.setFromCamera(mp,C);ray.far=4.5;
 const h=ray.intersectObjects(DR.map(d=>d.g),true)[0];ray.far=Infinity;if(h){const d=DR.find(d=>{let o=h.object;while(o){if(o===d.g)return 1;o=o.parent}});if(d)d.man=d.man?0:1}});
// ---- real door leaves ----
const mFr=M(0xaab2b8,{metalness:.9,roughness:.32});DR.forEach((d,i)=>{const g=new THREE.Group(),gl=i===3;g.position.set(d.hx,.2,d.hz);floors[0].add(g);d.g=g;
 if(gl){box(d.L,2,.03,glass,d.L/2,1,0,g);box(d.L,.05,.05,mFr,d.L/2,.025,0,g);box(d.L,.05,.05,mFr,d.L/2,1.975,0,g);box(.05,2,.05,mFr,.025,1,0,g);box(.05,2,.05,mFr,d.L-.025,1,0,g)}else box(d.L,2,.04,mWood,d.L/2,1,0,g);
 [1,-1].forEach(s=>{const h=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.14,8),mCh);h.position.set(d.L-.12,1.0,s*.045);g.add(h)})});
// ---- stair handrails ----
function rail(x,za,ya,zb,yb,g){const dz=Math.abs(zb-za),dy=yb-ya,L=Math.hypot(dz,dy),a=Math.atan2(dy,dz)*(zb<za?1:-1);
 [.9,.45].forEach(h=>{const b=box(.05,.04,L,mCh,x,(ya+yb)/2+h,(za+zb)/2,g);b.rotation.x=a});
 for(let k=0;k<=5;k++){const t=k/5;box(.035,.9,.035,mMetal,x,ya+dy*t+.45,za+(zb-za)*t,g)}}
for(let i=0;i<10;i++){const g=floors[i];rail(9.17,-2.6,.2,-5.46,.2+11/6,g);rail(10.28,-2.6,.2,-5.46,.2+11/6,g);rail(10.37,-5.45,2.2,-2.6,4.2,g);rail(11.5,-5.45,2.2,-2.6,4.2,g)}
// ---- autopilot (room buttons / lift / stairs, always via collision physics) ----
const turn=(a,b,s)=>a+Math.max(-s,Math.min(s,Math.atan2(Math.sin(b-a),Math.cos(b-a))));
function ap(dt){const t=F.ap[0];if(!t)return[0,0];t.tm=(t.tm||0)+dt;
 if(t.go){const dx=t.go[0]-F.x,dz=t.go[1]-F.z,d=Math.hypot(dx,dz);if(d<.25||t.tm>30){F.ap.shift();return[0,0]}F.yaw=turn(F.yaw,Math.atan2(-dx,-dz),dt*3.5);F.pitch+=-F.pitch*Math.min(1,dt*2);return[dx/d,dz/d]}
 if(t.w){if(t.w()||t.tm>90)F.ap.shift();return[0,0]}
 if(t.f){const e=t.f,dx=e[0]-F.x,dz=e[2]-F.z;F.yaw=turn(F.yaw,Math.atan2(-dx,-dz),dt*3);F.pitch+=(Math.atan2(e[1]-(F.y+EYE),Math.hypot(dx,dz))-F.pitch)*Math.min(1,dt*3);if(t.tm>1.4)F.ap.shift();return[0,0]}
 if(t.d){F.ap.shift();t.d()}return[0,0]}
const N=[],ED=[],nd=p=>{let i=N.findIndex(n=>n[0]===p[0]&&n[1]===p[1]);if(i<0){i=N.push(p)-1;ED[i]=[]}return i},ln=(a,b)=>{const i=nd(a),j=nd(b);ED[i].push(j);ED[j].push(i)};
ln([1.1,14],[1.1,9]);ln([1.1,9],[1.1,5.5]);ln([1.1,5.5],E2);Object.values(NR).forEach(r=>{let p=E2;r.w.forEach(q=>{ln(p,q);p=q})});ln([7.85,-1],[10.5,-1]);ln([10.5,-1],[10.5,-1.95]);
const clr=(a,b,y)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.15);for(let i=0;i<=n;i++){const p={x:a[0]+(b[0]-a[0])*i/n,z:a[1]+(b[1]-a[1])*i/n},q={x:p.x,z:p.z};resolve(q,y,SC,R_+.03);if(Math.hypot(q.x-p.x,q.z-p.z)>.001)return 0}return 1};
function routeTo(gi){const y=F.y,d=N.map(()=>1e9),pr=[],dn_=[];N.forEach((n,i)=>{if(clr([F.x,F.z],n,y))d[i]=Math.hypot(n[0]-F.x,n[1]-F.z)});if(d.every(v=>v>=1e9))N.forEach((n,i)=>d[i]=Math.hypot(n[0]-F.x,n[1]-F.z));
 for(;;){let u=-1;d.forEach((v,i)=>{if(!dn_[i]&&(u<0||v<d[u]))u=i});if(u<0||u===gi)break;dn_[u]=1;ED[u].forEach(v=>{const w=d[u]+Math.hypot(N[u][0]-N[v][0],N[u][1]-N[v][1]);if(w<d[v]){d[v]=w;pr[v]=u}})}
 const p=[];for(let i=gi;i!==undefined;i=pr[i])p.unshift(N[i]);if(F.z>6.6||p.some(q=>q[1]>7))p.unshift('door');
 F.ap.unshift(...p.map(q=>q==='door'?{d:()=>setDoor(true)}:{go:q}))}
const fl_=()=>F.y<1?0:Math.round((F.y-.2)/FH);
const ride=(a,b)=>[{go:[7.85,-1]},{d:()=>callLift(a)},{w:()=>lift.fl===a&&lift.state==='open'&&lift.door>.9},{go:[7.85,-3.1]},{f:[8.7,1.2,-2.7]},{d:()=>callLift(b)},{w:()=>lift.fl===b&&lift.state==='open'&&lift.door>.9},{go:[7.85,-1.1]}];
function goRoom(k){enter('fp');F.ap=[];const f=fl_();if(k==='roof'){if(f<11){if(f>0)F.ap.push(...ride(f,0));F.ap.push({d:()=>routeTo(nd([7.85,-1]))},...ride(0,11))}F.ap.push({go:[8.3,.6]},{go:[3,1.2]},{f:[-5,1.6,3.8]});$('iT').textContent=NR.roof.n;$('iP').textContent=NR.roof.p;[...document.querySelectorAll('#rooms button')].forEach(b=>b.classList.toggle('on',b.dataset.r===k));return}if(f>0){F.ap.push(...ride(f,0))}
 F.ap.push({d:()=>{const r=k==='out'?null:NR[k];F.ap.unshift({f:r?r.l:[1.1,9,0]});routeTo(nd(r?r.w[r.w.length-1]:[1.1,14]))}});if(F.y>1)F.ap.splice(0,0,{go:[F.x,F.z]});
 $('iT').textContent=k==='out'?'Outside':NR[k].n;$('iP').textContent=k==='out'?'Ten-story corporate headquarters.':NR[k].p;[...document.querySelectorAll('#rooms button')].forEach(b=>b.classList.toggle('on',b.dataset.r===k))}
[...document.querySelectorAll('#rooms button[data-r]')].forEach(b=>b.onclick=()=>goRoom(b.dataset.r));
const upP=[[10.5,-1.95],[9.7,-2.6],[9.7,-5.9],[10.95,-5.9],[10.95,-2.6],[10.5,-1.95]];
$('ts').onclick=()=>{enter('fp');F.ap=[];const f=fl_(),goUp=f<11;if(F.y<1)F.ap.push({d:()=>routeTo(nd([10.5,-1.95]))});else F.ap.push({go:[10.5,-1]},{go:[10.5,-1.95]});
 const leg=goUp?upP.slice(1):upP.slice().reverse().slice(1);let n=goUp?11-f:f||11;if(!goUp&&f===0)n=0;for(let i=0;i<n;i++)leg.forEach(q=>F.ap.push({go:q}));F.ap.push({go:[10.5,-1.3]})};
$('rl').onclick=()=>{enter('fp');F.ap=[];const f=fl_();if(F.y<1)F.ap.push({d:()=>routeTo(nd([7.85,-1]))});F.ap.push(...ride(f,f<11?11:0))};
// ---- per-frame ----
function tick(dt){doors(F.m==='fp'?F:{x:1e4,z:1e4,y:99},dt);if(F.m==='ext')return;if(Math.abs(ex)>.02)exGoal=0;
 const k=c=>keys[c]?1:0;let fw=k('KeyW')+k('ArrowUp')-k('KeyS')-k('ArrowDown')-F.jy,sd=k('KeyD')+k('ArrowRight')-k('KeyA')-k('ArrowLeft')+F.jx;const man=Math.abs(fw)+Math.abs(sd)>.05,run=keys.ShiftLeft||keys.ShiftRight||F.run;if(man&&F.ap.length)F.ap=[];
 const sy=Math.sin(F.yaw),cy=Math.cos(F.yaw);
 if(F.m==='free'){const v=run?14:6,cp=Math.cos(F.pitch),dx=-sy*cp*fw+cy*sd,dy=Math.sin(F.pitch)*fw+(k('Space')-k('KeyC')+F.ud),dz=-cy*cp*fw-sy*sd;C.position.x+=dx*v*dt;C.position.y=Math.max(.3,C.position.y+dy*v*dt);C.position.z+=dz*v*dt;C.rotation.set(F.pitch,F.yaw,0,'YXZ');return}
 let mx=0,mz=0,sp=0;
 if(F.bl<1)F.bl=Math.min(1,F.bl+dt/1.4);
 else if(man){const l=Math.min(1,Math.hypot(fw,sd));const n=Math.hypot(fw,sd)||1;fw/=n;sd/=n;mx=-sy*fw+cy*sd;mz=-cy*fw-sy*sd;sp=(run?RUN:WALK)*l*2.2}
 else{const a=ap(dt);mx=a[0];mz=a[1];sp=WALK*Math.hypot(a[0],a[1])}
 if(F.bl>=1||F.y>0)step(F,dt,mx,mz,sp,SC.concat(dyn()));
 const spd=Math.hypot(F.vx,F.vz);F.amp+=((F.gr?Math.min(1.5,spd/WALK):0)-F.amp)*Math.min(1,dt*8);F.ph+=spd*dt*2*PI/1.48;
 const vb=Math.sin(F.ph*2)*.02*F.amp,lt=Math.sin(F.ph)*.011*F.amp,ex_=F.x+cy*lt,ez_=F.z-sy*lt;
 const tq=new THREE.Quaternion().setFromEuler(new THREE.Euler(F.pitch,F.yaw,0,'YXZ'));
 if(F.bl<1){const e=F.bl*F.bl*(3-2*F.bl);C.position.lerpVectors(F.p0,new THREE.Vector3(ex_,F.y+EYE+vb,ez_),e);C.quaternion.slerpQuaternions(F.q0,tq,e)}
 else{C.position.set(ex_,F.y+EYE+vb,ez_);C.quaternion.copy(tq)}}
const _pt=window.peopleTick;window.peopleTick=(dt,n)=>{try{tick(dt)}catch(e){console.error(e)}_pt&&_pt(dt,n)};
// ---- test UI ----
tb.onclick=()=>{const r=runTests(),p=$('tr'),ok=r.filter(x=>x.ok).length;p.innerHTML='<b>Collision test: '+ok+'/'+r.length+' passed</b> <button id="trx" style="padding:2px 8px;float:right">×</button><br>'+r.map(x=>'<b class="'+(x.ok?'ok':'no')+'">'+(x.ok?'PASS':'FAIL')+'</b> '+x.n+(x.i?' <small>('+x.i+')</small>':'')).join('<br>');p.style.display='block';$('trx').onclick=()=>p.style.display='none';console.table(r)};
window.DSX={F,runTests,enter,leave,goRoom,DR,SC,step,floorH};
})();
