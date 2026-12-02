import * as T from 'three';
import { OrbitControls } from './assets/vendor/OrbitControls.js';
import { buildBike } from './bike.js?v=20261202-kit';
export function createStudio(host){
 const scene=new T.Scene();
 const camera=new T.PerspectiveCamera(31,1,15,10000);
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
 renderer.outputColorSpace=T.SRGBColorSpace;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.23;
 host.append(renderer.domElement);
 scene.add(new T.HemisphereLight(0xfffbeb,0xa2a6a5,2.05));
 for(const [x,y,z,color,power] of [[380,1000,680,0xfff2df,3.05],[-680,480,270,0xe0edff,1.63],[0,650,-650,0xffffff,2.15]]){
  const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l);
 }
 const cvs=document.createElement('canvas');cvs.width=cvs.height=128;
 const ctx=cvs.getContext('2d');const g=ctx.createRadialGradient(64,64,1,64,64,63);
 g.addColorStop(0,'rgba(45,58,55,0.46)');g.addColorStop(.45,'rgba(45,58,55,0.22)');g.addColorStop(1,'rgba(45,58,55,0)');
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
 const tx=new T.CanvasTexture(cvs);tx.colorSpace=T.SRGBColorSpace;
 const shadowMat=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});
 const shade=new T.Group();scene.add(shade);
 function floor(x,w,d,y){
  const o=new T.Mesh(new T.PlaneGeometry(w,d),shadowMat);o.rotation.x=-Math.PI/2;o.position.set(x,y,0);shade.add(o);return o;
 }
 floor(0,1380,640,.2);
 const a=floor(-350,218,86,.4),b=floor(350,218,86,.4);
 const grid=new T.GridHelper(1720,28,0x899788,0x9caa9e);grid.material.transparent=true;grid.material.opacity=.24;grid.material.depthWrite=false;grid.position.y=-2;scene.add(grid);
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enablePan=false;controls.minPolarAngle=.51;controls.maxPolarAngle=Math.PI/2-.002;
 controls.autoRotateSpeed=1;controls.enableDamping=false;controls.rotateSpeed=.74;
 controls.enableZoom=true; controls.zoomSpeed=.82;
 let bike, distance=2000, pending=0, active='',detail=false;
 const dir=new T.Vector3(.68,.28,1).normalize();
 function draw(){renderer.render(scene,camera);host.dataset.renderedModel=active;host.dataset.view=detail?'bell':'bike';}
 function frame(){
  pending=0;
  if(controls.autoRotate){controls.update();if(!pending)pending=requestAnimationFrame(frame);}
  draw();
 }
 function invalidate(){if(!pending)pending=requestAnimationFrame(frame);}
 controls.addEventListener('change',invalidate);
 function setCamera(v,scale=1){
  detail=false;camera.zoom=1;camera.updateProjectionMatrix();
  controls.target.set(0,340,0);
  camera.position.copy(controls.target).addScaledVector(v,distance*scale);
  controls.update();invalidate();
 }
 function resize(){
  const width=Math.max(1,host.clientWidth),height=Math.max(1,host.clientHeight);
  const prior=distance, ratio=width/height;
  camera.aspect=ratio;camera.updateProjectionMatrix();
  renderer.setSize(width,height,false);
  const dim=Math.max(945,1370/ratio);
  distance=dim/2/Math.tan(T.MathUtils.degToRad(camera.fov*.5));
  controls.minDistance=distance*.58;controls.maxDistance=distance*2;
  const q=camera.position.clone().sub(controls.target).normalize();
  if(q.lengthSq()>.5){
   const zoom=T.MathUtils.clamp(camera.position.distanceTo(controls.target)/prior,.58,2);
   camera.position.copy(controls.target).addScaledVector(q,distance*zoom);controls.update();
  }else setCamera(dir);
  invalidate();
 }
 new ResizeObserver(resize).observe(host);
 resize();setCamera(dir);
 function dispose(root){
  const geometries=new Set(),materials=new Set();
  root.traverse(n=>{if(n.geometry)geometries.add(n.geometry);if(n.material)materials.add(n.material);if(n.isInstancedMesh)n.dispose();});
  geometries.forEach(g=>g.dispose());materials.forEach(m=>{if(m.map)m.map.dispose();m.dispose();});
 }
 return {
  get detail(){return detail;},
  select(spec,id){
   const replacement=buildBike(spec);
   if(bike){scene.remove(bike.root);dispose(bike.root);bike.extras.forEach(x=>x.dispose());}
   bike=replacement;active=id;
   scene.add(bike.root);a.position.x=bike.geometry.rear.x;b.position.x=bike.geometry.front.x;
   controls.autoRotate=false;setCamera(dir);invalidate();
  },
  configure(cfg){bike?.configure(cfg);invalidate();},
  spin(){controls.autoRotate=!controls.autoRotate;invalidate();return controls.autoRotate;},
  view(action){
   if(action==='bell'&&bike){
    controls.autoRotate=false;detail=true;
    controls.target.copy(bike.geometry.bell).add(new T.Vector3(0,6,0));
    camera.position.copy(controls.target).addScaledVector(new T.Vector3(.62,.70,1).normalize(),distance);
    camera.zoom=6;camera.updateProjectionMatrix();controls.update();invalidate();return;
   }
   if(action==='home'||action==='side'){
    controls.autoRotate=false;
    setCamera(action==='home'?dir:new T.Vector3(0,.007,1).normalize(),action==='side'?1.16:1);return;
   }
   const p=camera.position.clone().sub(controls.target),dist=p.length();
   if(action==='plus'||action==='minus')p.setLength(T.MathUtils.clamp(dist*(action==='plus'?.82:1.22),controls.minDistance,controls.maxDistance));
   if(action==='left'||action==='right')p.applyAxisAngle(new T.Vector3(0,1,0),action==='left'?-.21:.21);
   camera.position.copy(controls.target).add(p);controls.update();invalidate();
  }
 };
}
