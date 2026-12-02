import * as T from 'three';
import {bells,marks} from './options.js';
import {referencePoints} from './geometry.js';
const V=(x,y,z=0)=>new T.Vector3(x,y,z);
const rad=x=>x*Math.PI/180;
const mix=(a,b,k)=>a+(b-a)*k;
const mat=(color,roughness=.48,metalness=.12)=>new T.MeshStandardMaterial({color,roughness,metalness});
function add(root,g,m,p){
 const o=new T.Mesh(g,m); if(p)o.position.copy(p); root.add(o);return o;
}
function ball(root,m,p,x,y,z){
 const o=add(root,new T.SphereGeometry(1,24,14),m,p);o.scale.set(x,y,z);return o;
}
function cyl(root,m,a,b,r,r2=r,segments=16){
 const d=b.clone().sub(a);const o=add(root,new T.CylinderGeometry(r2,r,d.length(),segments),m,a.clone().lerp(b,.5));
 o.quaternion.setFromUnitVectors(V(0,1),d.normalize());return o;
}
function box(root,m,p,x,y,z){return add(root,new T.BoxGeometry(x,y,z),m,p);}
function pipe(root,m,points,rx,rz=rx){
 const path=new T.CatmullRomCurve3(points), seg=Math.max(12,points.length*9),n=20;
 const pos=[],ix=[];
 for(let j=0;j<=seg;j++){
  const u=j/seg,p=path.getPoint(u),t=path.getTangent(u).normalize();
  const ref=Math.abs(t.z)>.96?V(0,1):V(0,0,1);
  const l=ref.clone().cross(t).normalize(),w=t.clone().cross(l).normalize();
  const val=a=>Array.isArray(a)?mix(a[0],a[1],u):a;
  for(let i=0;i<n;i++) {
   const q=p.clone().addScaledVector(l,Math.cos(2*Math.PI*i/n)*val(rx)).addScaledVector(w,Math.sin(2*Math.PI*i/n)*val(rz));
   pos.push(q.x,q.y,q.z);
   if(j<seg){const a=j*n+i,b=j*n+(i+1)%n;ix.push(a,b,a+n,b,b+n,a+n);}
  }
 }
 for(let i=1;i<n-1;i++){ix.push(0,i+1,i,seg*n,seg*n+i,seg*n+i+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
 return add(root,g,m);
}
function profileWheel(root,m,p,profile,seg=80){
 const o=add(root,new T.LatheGeometry(profile.map(([r,w])=>new T.Vector2(r,w)),seg),m,p);o.rotation.x=Math.PI/2;return o;
}
function ellipsePath(cx,cy,rx,ry){
 const sh=new T.Shape();
 for(let i=0;i<=48;i++){const u=2*Math.PI*i/48, x=cx+rx*Math.cos(u),y=cy+ry*Math.sin(u);i?sh.lineTo(x,y):sh.moveTo(x,y);}return sh;
}
function extrude(root,m,shape,depth,bevel,p){
 return add(root,new T.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:true,bevelSegments:3,bevelSize:bevel,bevelThickness:bevel,curveSegments:16}),m,p);
}
export function buildBike(d){
 const root=new T.Group();root.name=d.name;
 const frame=mat('#d45243',.31,.31),grip=mat('#353035',.78,.02),saddle=mat('#393237',.62,.02),pedal=mat('#3b3b40',.61,.05);
 const rubber=mat(0x1b1d20,.88,.02),tread=mat(0x25282a,.87,.02),alloy=mat(0xb7bec4,.29,.77),dark=mat(0x252a30,.54,.30),fork=d.style.forkPaint?frame:dark,
       shadow=mat(0x444a4e,.4,.53),guard=mat(0x292d31,.55,.18),amber=mat(0xed9c37,.33,.24), gold=mat(0xf6c664,.26,.63);
 const R=d.axleY;
 const dims=referencePoints(d);
 const {rear,front,bb,sj,hu,hl,crown,headAxis}=Object.fromEntries(Object.entries(dims).map(([k,v])=>[k,V(...v)]));
 function wheel(p,rearWheel){
  const a=d.width/2, h=d.rim;
  profileWheel(root,rubber,p,[[h,-15],[h+5,-a*.72],[h+12,-a*.96],[R-10,-a],[R-4,-a*.81],[R,-a*.53],[R,0],[R,a*.53],[R-4,a*.81],[R-10,a],[h+12,a*.96],[h+5,a*.72],[h,15],[h,-15]]);
  profileWheel(root,d.style.guard===2?dark:alloy,p,[[h-13,-12],[h-3,-15],[h+1,-14],[h+1,14],[h-3,15],[h-13,12],[h-13,-12]]);
  for(const z of [-1,1]) profileWheel(root,tread,p,[[R-4,z*a*.75],[R-3,z*a*.76],[R-2.4,z*a*.73],[R-4,z*a*.75]]);
  // Low-profile, alternating shoulder blocks; no faceted tire silhouette.
  const g=new T.BoxGeometry(d.style.guard===2?6.3:4.6,d.style.guard===2?3.1:1.7,d.width*.21);
  const blocks=new T.InstancedMesh(g,tread,128),o=new T.Object3D();
  for(let i=0;i<128;i++){let a0=2*Math.PI*Math.floor(i/2)/64+(i%2)*.035;
   o.position.set(p.x+(R-1.05)*Math.cos(a0),p.y+(R-1.05)*Math.sin(a0),(i%2?1:-1)*a*.60);
   o.rotation.z=a0-Math.PI/2;o.updateMatrix();blocks.setMatrixAt(i,o.matrix);
  }
  root.add(blocks);
  for(const z of [-1,1])profileWheel(root,shadow,p,[[h-5,z*15.1],[h-4,z*15.55],[h-3,z*15.25],[h-5,z*15.1]],80);
  const W=rearWheel?55:49;
  const q=z=>V(p.x,p.y,z);
  cyl(root,alloy,q(-W-9),q(W+9),4.8);
  cyl(root,dark,q(-W+13),q(W-13),rearWheel?17.4:14.4, rearWheel?17.4:14.4);
  for(const side of [-1,1]){
   cyl(root,alloy,q(side*(W-22)),q(side*(W-16)),rearWheel?22:19);
   cyl(root,alloy,q(side*(W+2)),q(side*(W+13)),8.2,8.2,6);
  }
  for(let i=0;i<d.spokes;i++){
   const a0=2*Math.PI*i/d.spokes, s=i%2===0?1:-1, h0=a0+(i%4<2?.34:-.34);
   cyl(root,alloy,V(p.x+17*Math.cos(h0),p.y+17*Math.sin(h0),s*(W-19)),
    V(p.x+(h-11)*Math.cos(a0),p.y+(h-11)*Math.sin(a0),s*4),.84,.84,6);
  }
 }
 wheel(rear,true);wheel(front,false);
 // Actual tube junctions, wheel axle spacing, steerer and rear stays.
 pipe(root,frame,[bb,bb.clone().lerp(sj,.4),sj],16.3,15.5);
 const downPoints=[bb,bb.clone().lerp(hl,.32).add(V(d.style.guard===3?4:0,-3)),bb.clone().lerp(hl,.71).add(V(0,-3)),hl.clone().addScaledVector(headAxis,10)];
 const downCurve=new T.CatmullRomCurve3(downPoints),downSide=d.style.guard===2?[18,17.1]:[20,18.8];
 pipe(root,frame,downPoints,d.style.down,downSide);
 const [sl,hshift,y1,y2]=d.style.top, topRear=sj.clone().add(V(3,sl)),topFront=hu.clone().addScaledVector(headAxis,-18);
 const topA=topRear.clone().lerp(topFront,.36).add(V(hshift,y1)),topB=topRear.clone().lerp(topFront,.74).add(V(0,y2));
 pipe(root,frame,[topRear,topA,topB,topFront],[15,18],[14.5,17.3]);
 cyl(root,frame,hl,hu,18,19);
 cyl(root,frame,bb.clone().add(V(0,0,-33)),bb.clone().add(V(0,0,33)),21,21,24);
 cyl(root,shadow,bb.clone().add(V(0,0,-36)),bb.clone().add(V(0,0,-33)),16,18,22);
 cyl(root,shadow,bb.clone().add(V(0,0,33)),bb.clone().add(V(0,0,36)),18,16,22);
 const brakeStays={rear:{},front:{}};
 for(const z of [-1,1]){
  const r=rear.clone().add(V(0,0,z*55)),f=front.clone().add(V(0,0,z*50));
  pipe(root,frame,[bb.clone().add(V(-6,0,z*25)),bb.clone().lerp(rear,.44).add(V(0,9,z*45)),r.clone().add(V(4,2))],[12,9],[10,7]);
  const stays=[sj.clone().add(V(-3,-7,z*11)),sj.clone().lerp(rear,.51).add(V(-2,4,z*40)),r.clone().add(V(4,4))];
  brakeStays.rear[z]=new T.CatmullRomCurve3(stays);
  pipe(root,frame,stays,[9.8,7.6],[8,7]);
  cyl(root,frame,r.clone().add(V(0,0,-5)),r.clone().add(V(0,0,5)),12,12,24);
  const blade=[crown.clone().add(V(0,1,z*18)),crown.clone().lerp(f,.27).add(V(-5,2,z*17)),crown.clone().lerp(f,.68).add(V(-5,-2,z*9)),f];
  brakeStays.front[z]=new T.CatmullRomCurve3(blade);
  pipe(root,fork,blade,[d.style.forkBlade*.64,7.5],[12,7.5]);
  ball(root,fork,f,9,13,5);
 }
 cyl(root,dark,hl,crown,13.2);
 cyl(root,dark,hu,hu.clone().addScaledVector(headAxis,10),19.4,16.5);
 const stem=d.brand==='Giant'?40:d.brand==='Specialized'?37:38;
 const stemTop=hu.clone().addScaledVector(headAxis,d.style.pad?55:42);
 const hb=stemTop.clone().add(V(stem,7));
 cyl(root,shadow,hu,stemTop,10.7,10.7,24);
 cyl(root,dark,stemTop,hb,12.5,13.5,20);
 cyl(root,dark,hb.clone().add(V(0,0,-20)),hb.clone().add(V(0,0,20)),14,14,24);
 for(const v of [-1,1]){
   const b0=hb.clone().add(V(12,v*6,0));cyl(root,alloy,b0,b0.clone().add(V(2,0)),2.1,2.1,6);
 }
 if(d.style.pad){const collar=stemTop.clone().lerp(hb,.47);cyl(root,guard,collar.clone().add(V(0,0,-31)),collar.clone().add(V(0,0,31)),16,16,28);}

 const grips=[],bars=[];
 for(const side of [-1,1]){
  const end=hb.clone().add(V(d.style.spider?-30:-19,d.rise,side*d.bar/2)), start=end.clone().add(V(14,-4,-side*90));
  const bar=[hb,hb.clone().add(V(0,2,side*48)),hb.clone().add(V(0,d.rise*.44,side*87)),start,end];
  bars.push(new T.CatmullRomCurve3(bar));pipe(root,dark,bar,9.6);
  const gripStart=end.clone().lerp(start,.95);
  cyl(root,grip,gripStart,end,14.3,15.2,24);
  for(let n=1;n<13;n++){
   const p=gripStart.clone().lerp(end,n/13);cyl(root,grip,p,p.clone().lerp(end,.015),15.5,15.5,18);
  }
  ball(root,grip,end,15.5,15.5,5);grips.push({start,end});
 }
 if(d.brand==='Specialized'){
  cyl(root,dark,bars[0].getPoint(.53),bars[1].getPoint(.53),6.4);
 }
 const bell=new T.Group();bell.name='bell';root.add(bell);
 const bellAnchor=grips[1].start.clone().add(V(2,-.5,-19));
 const bp=bellAnchor.clone().add(V(0,12));
 const bc=document.createElement('canvas');bc.width=bc.height=128;
 const bellTexture=new T.CanvasTexture(bc);bellTexture.colorSpace=T.SRGBColorSpace;
 const bellStamp=new T.MeshBasicMaterial({map:bellTexture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 const bellShell=mat('#cf9b4c',.31,.58);
 let bellLook='';
 function installBell(k){
  if(bellLook===k)return;
  bellLook=k;bell.visible=k!=='none';
  for(const child of [...bell.children]){child.geometry.dispose();bell.remove(child);}
  const spec=bells[k];if(!spec)return;
  bellShell.color.set(spec.color);bellShell.roughness=['cap','hex'].includes(spec.shape)?.5:.28;
  bellShell.metalness=['dome','cap','hex','ring'].includes(spec.shape)?.62:.35;
  cyl(bell,dark,bellAnchor.clone().add(V(0,0,-7)),bellAnchor.clone().add(V(0,0,8)),13.4,13.4,24);
  cyl(bell,dark,bp.clone().add(V(0,-6)),bp.clone().add(V(0,.6)),17,18,32);
  cyl(bell,alloy,bp.clone().add(V(0,-7)),bp.clone().add(V(0,-4)),14.6,14.6,32);
  const shape=spec.profile.slice();shape.unshift([0,0]);
  add(bell,new T.LatheGeometry(shape.map(([r,y])=>new T.Vector2(r,y)),spec.shape==='hex'?6:40),bellShell,bp);
  pipe(bell,shadow,[bp.clone().add(V(-10,-5,7)),bp.clone().add(V(-19,-5,12)),bp.clone().add(V(-26,0,17))],2.8);
  ball(bell,dark,bp.clone().add(V(-26,1,17)),5.8,4.5,5);
  const markColor=k==='silver'||k==='sun'?'#302f34':'#fff7e7';
  const c=bc.getContext('2d');c.clearRect(0,0,128,128);c.save();c.scale(128/24,128/24);c.fillStyle=markColor;c.fill(new Path2D(marks[spec.mark][1]),'evenodd');c.restore();bellTexture.needsUpdate=true;
  const stamp=add(bell,new T.PlaneGeometry(13,13),bellStamp,bp.clone().add(V(0,spec.profile.at(-1)[1]+.48)));stamp.rotation.x=-Math.PI/2;
  if(spec.shape==='spire'){const band=add(bell,new T.TorusGeometry(15.5,1.15,10,32),alloy,bp.clone().add(V(0,13)));band.rotation.x=Math.PI/2;}
 }
 const seatAngle=V(-Math.cos(rad(d.sta)),Math.sin(rad(d.sta))), seatPos=sj.clone().addScaledVector(seatAngle,104);
 cyl(root,shadow,sj,seatPos,12);
 cyl(root,dark,sj.clone().addScaledVector(seatAngle,-4),sj.clone().addScaledVector(seatAngle,15),18,17);
 const shape=new T.Shape(),w=d.seat/2;
 shape.moveTo(-90,0);shape.bezierCurveTo(-91,w*.82,-65,w,-41,w);shape.bezierCurveTo(-15,w,16,22,48,20);
 shape.bezierCurveTo(78,19,83,16,86,0);shape.bezierCurveTo(83,-16,78,-19,48,-20);
 shape.bezierCurveTo(16,-22,-15,-w,-41,-w);shape.bezierCurveTo(-65,-w,-91,-w*.82,-90,0);
 const o=extrude(root,saddle,shape,d.style.spider?13:9,6,seatPos.clone().add(V(-2,10)));o.rotation.x=-Math.PI/2;
 const shell=extrude(root,dark,shape,3,3,seatPos.clone().add(V(-2,6)));shell.rotation.x=-Math.PI/2;
 if(d.style.saddleHandle)pipe(root,dark,[seatPos.clone().add(V(-71,10,-42)),seatPos.clone().add(V(-94,1,-31)),seatPos.clone().add(V(-100,0,0)),seatPos.clone().add(V(-94,1,31)),seatPos.clone().add(V(-71,10,42))],6.7);
 for(const side of [-1,1])pipe(root,shadow,[seatPos.clone().add(V(-53,5,side*25)),seatPos.clone().add(V(-18,-3,side*19)),seatPos.clone().add(V(42,4,side*16))],3.6);
 cyl(root,shadow,bb.clone().add(V(0,0,-74)),bb.clone().add(V(0,0,81)),9.5);
 for(const s of [1,-1]){
  const a=bb.clone().add(V(0,0,s*69)), b=a.clone().add(V(s*-.72*d.crank,s*.694*d.crank,s*16));
  pipe(root,alloy,[a,a.clone().lerp(b,.55),b],[9,7],[8,6]);
  cyl(root,shadow,b,b.clone().add(V(0,0,s*73)),4.1);
  const p=b.clone().add(V(0,0,s*38));
  box(root,pedal,p,55,14,69);
  for(const dx of [-24,24]){
   box(root,amber,p.clone().add(V(dx*1.1,0,0)),4,8,41);
   for(let i=-2;i<=2;i++)box(root,pedal,p.clone().add(V(dx,9,i*12)),7,5,4.8);
  }
  for(const s1 of [-1,1])box(root,pedal,p.clone().add(V(0,9,s1*27)),42,4,5);
 }
 // Sprockets and chain on drive side only; side-specific cover mounting.
 const r1=43,r2=27,z=61;
 profileWheel(root,alloy,bb.clone().add(V(0,0,z)),[[15,-2],[r1,-2],[r1,2],[15,2],[15,-2]],32);
 profileWheel(root,alloy,rear.clone().add(V(0,0,z)),[[7,-2],[r2,-2],[r2,2],[7,2],[7,-2]],24);
 const chain=new T.Shape(), tr=rear.clone(), ang=Math.atan2(bb.y-tr.y,bb.x-tr.x);
 function chainOutline(q,a,b) {
  q.absarc(bb.x,bb.y,a,ang-Math.PI/2,ang+Math.PI/2,false);
  q.absarc(tr.x,tr.y,b,ang+Math.PI/2,ang+Math.PI*1.5,false);q.closePath();
 }
 chainOutline(chain,45,29);
 const hole=new T.Path();chainOutline(hole,40,24);chain.holes.push(hole);
 extrude(root,shadow,chain,3,.4,V(0,0,59));
 const gc=new T.Shape(), px=bb.x,py=bb.y,qx=rear.x,qy=rear.y;
 if(d.style.guard===1){
   gc.moveTo(px+56,py);gc.bezierCurveTo(px+55,py+45,px+22,py+62,px-6,py+60);
   gc.lineTo(qx+3,qy+42);gc.quadraticCurveTo(qx-38,qy+36,qx-38,qy+1);
   gc.quadraticCurveTo(qx-38,qy-27,qx-5,qy-35);gc.lineTo(px-14,py-58);
   gc.quadraticCurveTo(px+54,py-60,px+56,py);gc.closePath();
   const slot=new T.Path();
   slot.moveTo(qx+39,qy+17);slot.lineTo(px-58,py+32);slot.quadraticCurveTo(px-45,py+30,px-51,py+17);
   slot.lineTo(px-57,py-25);slot.lineTo(qx+37,qy-14);slot.quadraticCurveTo(qx+27,qy,qx+39,qy+17);slot.closePath();gc.holes.push(slot);
   extrude(root,guard,gc,12,3,V(0,0,65));
 }else if(d.style.guard===2){
   gc.moveTo(px+55,py+15);gc.quadraticCurveTo(px+44,py+65,px-26,py+54);
   gc.lineTo(qx+7,qy+38);gc.quadraticCurveTo(qx-31,qy+35,qx-29,qy+10);
   gc.lineTo(qx+23,qy-2);gc.lineTo(px-47,py+4);gc.quadraticCurveTo(px-19,py-17,px+55,py+15);gc.closePath();
   extrude(root,guard,gc,11,3,V(0,0,65));
   const cover=ellipsePath(px,py,52,50);extrude(root,guard,cover,13,3,V(0,0,67));
   profileWheel(root,frame,V(px,py,82),[[44,0],[50,0],[50,2.4],[44,2.4],[44,0]],60);
   cyl(root,shadow,V(px,py,79),V(px,py,83),33,33,32);
 }else{
   gc.moveTo(px+56,py+6);gc.bezierCurveTo(px+56,py+53,px+19,py+57,px-11,py+58);
   gc.lineTo(qx-6,qy+38);gc.quadraticCurveTo(qx-38,qy+31,qx-36,qy);
   gc.quadraticCurveTo(qx-34,qy-28,qx+5,qy-34);
   gc.lineTo(px-12,py-49);gc.quadraticCurveTo(px+54,py-56,px+56,py+6);
   const slot=new T.Path();
   slot.moveTo(qx+27,qy+9);slot.lineTo(px-58,py+22);slot.quadraticCurveTo(px-40,py+17,px-53,py+6);
   slot.lineTo(qx+28,qy-10);slot.quadraticCurveTo(qx+12,qy-5,qx+27,qy+9);slot.closePath();gc.holes.push(slot);
   extrude(root,guard,gc,12,3.5,V(0,0,66));
   cyl(root,shadow,V(px,py,79),V(px,py,83),33,33,36);
 }
 for(const v of [V(px,py,84),V(qx,qy+7,80)])cyl(root,alloy,v,v.clone().add(V(0,0,2.5)),3,3,6);
 if(d.brake){
  const cable=mat(0x242628,.65,.08);
  function vBrake(p,fwd){
   const offset=fwd?-74:101, rimContact=d.rim-5;
   const padY=p.y+Math.sqrt(rimContact*rimContact-offset*offset);
   for(const side of [-1,1]){
    const a=V(p.x+offset,padY-31,side*32),b=V(p.x+offset,padY+40,side*34);
    const support=brakeStays[fwd?'front':'rear'][side].getPoints(36).sort((left,right)=>Math.abs(left.y-a.y)-Math.abs(right.y-a.y))[0];
    cyl(root,fwd?fork:frame,support,a,6.4);
    cyl(root,alloy,a.clone().add(V(0,0,-side*4)),a.clone().add(V(0,0,side*7)),4.2);
    pipe(root,dark,[a,a.clone().lerp(b,.5).add(V(2,0,side*8)),b],4.7);
    box(root,rubber,V(p.x+offset,padY,side*16),23,9,6);
    cyl(root,alloy,V(p.x+offset,padY,side*17),V(p.x+offset,padY,side*39),2.6);
   }
   const origin=grips[fwd?1:0].start.clone().add(V(0,6));
   pipe(root,cable,fwd?[origin,hb.clone().add(V(41,33,78)),crown.clone().add(V(21,33,19)),V(p.x+offset,padY+40,31)]:
    [origin,hb.clone().add(V(11,31,-110)),topFront.clone().add(V(9,-12,-16)),
     topB.clone().add(V(0,-13,-15)),topA.clone().add(V(0,-13,-15)),V(p.x+offset,padY+40,-31)],2);
   pipe(root,alloy,[V(p.x+offset,padY+41,-34),V(p.x+offset,padY+45,0),V(p.x+offset,padY+40,34)],1.4);
  }
  vBrake(front,true);vBrake(rear,false);
  for(const s of [-1,1]){
   const p=grips[s<0?0:1].start;
   pipe(root,alloy,[p,p.clone().add(V(24,0,s*15)),p.clone().add(V(23,-4,s*55))],4.5,3.8);
  }
 }
 const training=new T.Group();training.name='training-wheels';root.add(training);
 for(const s of [-1,1]){
  const wt=V(rear.x-15,56,s*177), a=V(rear.x,R,s*65);
  pipe(training,d.style.guard===3?alloy:dark,[a,a.clone().add(V(0,-42,s*35)),wt.clone().add(V(4,45,-s*30)),wt.clone().add(V(0,0,-s*12))],8,7);
  cyl(training,alloy,wt.clone().add(V(0,0,-s*20)),wt.clone().add(V(0,0,s*20)),5.6);
  profileWheel(training,rubber,wt,[[36,-13],[48,-13],[52,-8],[52,8],[48,13],[36,13],[36,-13]],40);
  for(const z of [-1,1])cyl(training,d.style.guard===3?shadow:guard,wt.clone().add(V(0,0,z*7)),wt.clone().add(V(0,0,z*12)),d.style.spider?26:38);
  if(d.style.spider)for(let j=0;j<5;j++){const al=j*Math.PI*.4;const out=wt.clone().add(V(35*Math.cos(al),35*Math.sin(al),s*11));pipe(training,dark,[wt.clone().add(V(0,0,s*11)),out],4.6);}

  cyl(training,alloy,wt.clone().add(V(0,0,-16)),wt.clone().add(V(0,0,16)),8,8,6);
 }
 const decalMesh=[];
 const canv=document.createElement('canvas');canv.width=768;canv.height=144;
 const map=new T.CanvasTexture(canv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 const decalMat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:T.DoubleSide});
 for(const sign of [-1,1]){
  const n=35,h=12, pos=[],uv=[],idx=[];
  for(let j=0;j<=n;j++)for(let i=0;i<=h;i++){
    const u=j/n,v=i/h,t=.20+.59*u,theta=(v-.5)*1.55,p=downCurve.getPoint(t),vert=V(0,0,1).cross(downCurve.getTangent(t)).normalize();
    p.addScaledVector(vert,Math.sin(theta)*(mix(...d.style.down,t)+.62)).add(V(0,0,sign*Math.cos(theta)*(mix(...downSide,t)+.75)));
    pos.push(...p);uv.push(sign>0?u:1-u,v);
    if(i<h&&j<n){const a=j*(h+1)+i,b=a+h+1;idx.push(a,b,a+1,b,b+1,a+1);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  decalMesh.push(add(root,g,decalMat));
 }
 let key='';
 function configure(cfg){
  for(const [m,k] of [[frame,'frame'],[grip,'grip'],[saddle,'saddle'],[pedal,'pedal']])m.color.set(cfg[k]);
  installBell(cfg.bell);training.visible=cfg.training;
  const code=[cfg.decal,cfg.custom,cfg.frame].join('|');
  if(key!==code){key=code;
   const ctx=canv.getContext('2d');
   ctx.clearRect(0,0,768,152);
   const tone=new T.Color(cfg.frame);const l=.2126*tone.r+.7152*tone.g+.0722*tone.b;
   ctx.fillStyle=l>.42?'#322c2a':'#fff5dd';
   ctx.font=cfg.decal==='custom'?'bold 57px system-ui, sans-serif':'900 italic 94px system-ui, sans-serif';
   ctx.textAlign='center';ctx.textBaseline='middle';
   if(marks[cfg.decal]){
    const graphic=new Path2D(marks[cfg.decal][1]);
    for(const [x,z] of [[159,3.2],[325,5.2],[545,3.2]]){
      ctx.save();ctx.translate(x,72-12*z);ctx.scale(z,z);ctx.fill(graphic,'evenodd');ctx.restore();
    }
   }else if(cfg.decal==='custom'){ctx.fillText(cfg.custom.trim()||'kidsBike',384,76,728);}
   map.needsUpdate=true;
  }
  for(const mesh of decalMesh)mesh.visible=cfg.decal!=='none';
 }
 return {root,configure,geometry:{front,rear,bb,headTop:hu,headBottom:hl,bell:bp},extras:[bellStamp,bellShell,bellTexture],parts:{frame,grip,saddle,pedal,training,bell,decalMesh}};
}
