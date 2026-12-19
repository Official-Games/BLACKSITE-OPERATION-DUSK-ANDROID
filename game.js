import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $ = (id) => document.getElementById(id);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x7d8992);
scene.fog = new THREE.FogExp2(0x87929a, 0.0095);
const isPortrait = () => innerHeight > innerWidth;
const gameWidth = () => isPortrait() ? innerHeight : innerWidth;
const gameHeight = () => isPortrait() ? innerWidth : innerHeight;
const camera = new THREE.PerspectiveCamera(70, gameWidth() / gameHeight(), 0.1, 500);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(gameWidth(), gameHeight());
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xb9c9d5, 0x3d463c, 2.0));
const sun = new THREE.DirectionalLight(0xffd9a6, 2.1);
sun.position.set(-35, 55, 22); sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -65; sun.shadow.camera.right = 65; sun.shadow.camera.top = 65; sun.shadow.camera.bottom = -65;
scene.add(sun);

const mats = {
  ground: new THREE.MeshStandardMaterial({ color: 0x55584b, roughness: 1 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0x77776d, roughness: .95 }),
  wall: new THREE.MeshStandardMaterial({ color: 0x77746a, roughness: .95 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x263039, roughness: .8 }),
  metal: new THREE.MeshStandardMaterial({ color: 0x46545b, metalness: .45, roughness: .7 }),
  container: new THREE.MeshStandardMaterial({ color: 0x38515a, roughness: .85 }),
  tan: new THREE.MeshStandardMaterial({ color: 0x9a8c70, roughness: 1 }),
  green: new THREE.MeshStandardMaterial({ color: 0x35483a, roughness: 1 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x24343c, roughness: .35, metalness: .2 }),
  player: new THREE.MeshStandardMaterial({ color: 0x263b35, roughness: .92 }),
  cloth: new THREE.MeshStandardMaterial({ color: 0x3d4a3b, roughness: 1 }),
  boot: new THREE.MeshStandardMaterial({ color: 0x211f1a, roughness: 1 }),
  skin: new THREE.MeshStandardMaterial({ color: 0x8b7762, roughness: 1 }),
  enemy: new THREE.MeshStandardMaterial({ color: 0x675d4a, roughness: .9 }),
  gold: new THREE.MeshStandardMaterial({ color: 0xd4a85b, emissive: 0x53340c, emissiveIntensity: .7 })
};
function box(x,y,z,w,h,d,mat,cast=true){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;scene.add(m);return m;}
function cylinder(x,y,z,r1,r2,h,mat){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,10),mat);m.position.set(x,y,z);m.castShadow=true;scene.add(m);return m;}
function building(x,z,w,d,h,mat=mats.wall){box(x,h/2,z,w,h,d,mat);for(let i=-1;i<=1;i++){box(x+i*w*.27,h*.62,z-d/2-.015,w*.12,h*.18,.04,mats.glass,false);}}
function tower(x,z){box(x,3.8,z,4.5,.35,4.5,mats.dark);for(const dx of [-1.9,1.9])for(const dz of [-1.9,1.9]){cylinder(x+dx,2,z+dz,.09,.12,4,mats.metal);box(x+dx,4.1,z+dz,.12,4,.12,mats.metal);}box(x,5.95,z,4.4,.18,4.4,mats.metal);box(x,7,z,3.2,2,3.2,mats.tan);box(x,8.05,z,3.7,.2,3.7,mats.dark);const lamp=new THREE.SpotLight(0xffe2ad,65,28,Math.PI/5,.5,1.5);lamp.position.set(x,7.3,z);lamp.target.position.set(x-5,0,z+14);scene.add(lamp,lamp.target);}
function tree(x,z,s=1){cylinder(x,1*s,z,.18*s,.28*s,2*s,new THREE.MeshStandardMaterial({color:0x514638}));const crown=new THREE.Mesh(new THREE.ConeGeometry(1.5*s,4*s,7),new THREE.MeshStandardMaterial({color:0x344b3b}));crown.position.set(x,3*s,z);crown.castShadow=true;scene.add(crown);}
function truck(x,z){box(x,.85,z,5.8,1.35,2.4,mats.green);box(x,1.75,z-.2,2,1.2,2.25,mats.green);box(x,1.75,z+1.35,3.4,1.4,.12,mats.tan);for(const dx of [-1.8,1.8])for(const dz of [-1.35,1.35]){const wheel=cylinder(x+dx,.55,z+dz,.48,.48,.28,mats.dark);wheel.rotation.z=Math.PI/2;}}
function container(x,z,color){const m=new THREE.MeshStandardMaterial({color,roughness:.85});box(x,1.4,z,9,2.8,3,m);for(let i=-4;i<=4;i+=.65)box(x+i,1.4,z+1.53,.045,2.65,.05,mats.metal,false);}

box(0,-.35,0,180,.6,180,mats.ground,false);
for(let x=-43;x<=43;x+=4){box(x,1.5,-42,3,.22,.22,mats.metal);box(x,1.5,42,3,.22,.22,mats.metal);}
for(let z=-42;z<=42;z+=4){box(-43,1.5,z,.22,.22,3,mats.metal);box(43,1.5,z,.22,.22,3,mats.metal);}
box(0,1.1,-42,86,2.2,.6,mats.wall);box(-43,1.1,0,.6,2.2,84,mats.wall);box(43,1.1,0,.6,2.2,84,mats.wall);box(-21,1.1,42,44,2.2,.6,mats.wall);box(25,1.1,42,36,2.2,.6,mats.wall);
building(-25,-25,20,13,8);building(18,-27,25,14,7,mats.concrete);building(29,7,18,12,6);building(-27,14,15,11,5,mats.concrete);
container(-4,-27,0x43525a);container(8,-21,0x74483a);container(30,-12,0x3b5661);
tower(-37,-34);tower(37,-34);tower(-37,34);tower(37,34);
truck(-9,8);truck(21,20);
box(0,.01,0,7,.03,82,new THREE.MeshStandardMaterial({color:0x343a39}),false);
for(let z=-37;z<40;z+=8)box(0,.04,z, .16,.02,3,new THREE.MeshStandardMaterial({color:0xc0b99d}),false);
for(let i=0;i<28;i++){const x=(Math.random()-.5)*110,z=(Math.random()-.5)*110;if(Math.abs(x)<46&&Math.abs(z)<46)continue;tree(x,z,.7+Math.random()*.7);}
for(let i=0;i<8;i++){box(-4+i*2.5,.65,13,2,.9,.7,mats.concrete);}
for(let i=0;i<5;i++){cylinder(12+i*2,.7,8,.55,.55,1.4,i%2?mats.dark:mats.tan);}
for(let i=0;i<7;i++)box(-34+i*2,.65,2,1.8,1.3,1.8,mats.tan);

const intel=box(24,1.0,-4,1.4,1.2,1.4,mats.dark);box(24,1.65,-4,1.1,.12,1.1,mats.gold);
const intelLight=new THREE.PointLight(0xd4a85b,2,9);intelLight.position.set(24,2.4,-4);scene.add(intelLight);
const extractRing=new THREE.Mesh(new THREE.TorusGeometry(3,.12,8,32),mats.gold);extractRing.rotation.x=Math.PI/2;extractRing.position.set(-31,.15,30);scene.add(extractRing);
const beacon=new THREE.PointLight(0x69b8dc,2.2,12);beacon.position.set(-31,2,30);scene.add(beacon);

const player=new THREE.Group();scene.add(player);player.position.set(-31,0,30);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.39,.78,5,10),mats.player);body.position.y=1.12;body.castShadow=true;player.add(body);
const vest=new THREE.Mesh(new THREE.BoxGeometry(.72,.78,.43),mats.cloth);vest.position.set(0,1.18,-.02);player.add(vest);
for(let y=0;y<3;y++)for(let x of [-.2,.2]){const pouch=new THREE.Mesh(new THREE.BoxGeometry(.16,.17,.12),mats.tan);pouch.position.set(x,.92+y*.2,-.25);player.add(pouch);}
const head=new THREE.Mesh(new THREE.SphereGeometry(.27,14,12),mats.skin);head.position.y=1.92;player.add(head);
const helmet=new THREE.Mesh(new THREE.SphereGeometry(.3,14,8,0,Math.PI*2,0,Math.PI*.58),mats.dark);helmet.position.y=2.02;player.add(helmet);
const pack=new THREE.Mesh(new THREE.BoxGeometry(.58,.76,.3),mats.green);pack.position.set(0,1.25,.38);player.add(pack);
const legParts=[];for(const x of [-.2,.2]){const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.58,4,8),mats.player);leg.position.set(x,.48,0);player.add(leg);legParts.push(leg);const boot=new THREE.Mesh(new THREE.BoxGeometry(.25,.16,.4),mats.boot);boot.position.set(x,.13,-.08);player.add(boot);}
const armParts=[];for(const x of [-.48,.48]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.55,4,8),mats.player);arm.position.set(x,1.28,-.16);arm.rotation.z=x<0?-.2:.2;player.add(arm);armParts.push(arm);}
const rifle=new THREE.Group();const receiver=new THREE.Mesh(new THREE.BoxGeometry(.19,.19,.62),mats.dark);receiver.position.z=-.18;rifle.add(receiver);const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.85,10),mats.metal);barrel.rotation.x=Math.PI/2;barrel.position.z=-.83;rifle.add(barrel);const stock=new THREE.Mesh(new THREE.BoxGeometry(.16,.16,.38),mats.green);stock.position.z=.3;rifle.add(stock);const scope=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.22,12),mats.dark);scope.rotation.x=Math.PI/2;scope.position.set(0,.14,-.18);rifle.add(scope);rifle.position.set(.28,1.35,-.45);player.add(rifle);
const pistol=new THREE.Group();const pbody=new THREE.Mesh(new THREE.BoxGeometry(.15,.18,.38),mats.dark);pistol.add(pbody);const grip=new THREE.Mesh(new THREE.BoxGeometry(.13,.3,.15),mats.green);grip.position.set(0,-.2,.06);pistol.add(grip);pistol.position.set(.4,.9,.1);player.add(pistol);pistol.visible=false;
const knife=new THREE.Mesh(new THREE.BoxGeometry(.06,.05,.55),new THREE.MeshStandardMaterial({color:0xb5bec0,metalness:.8,roughness:.25}));knife.position.set(-.4,.9,.1);knife.visible=false;player.add(knife);

const guards=[];
function makeGuard(x,z,points){const g=new THREE.Group();const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.72,4,8),mats.enemy);torso.position.y=1.05;g.add(torso);const head=new THREE.Mesh(new THREE.SphereGeometry(.25,10,8),mats.tan);head.position.y=1.75;g.add(head);g.position.set(x,0,z);scene.add(g);guards.push({mesh:g,points,index:0,speed:1.15,seen:0});}
makeGuard(2,-7,[new THREE.Vector3(2,0,-7),new THREE.Vector3(16,0,-7),new THREE.Vector3(16,0,8),new THREE.Vector3(2,0,8)]);
makeGuard(-18,5,[new THREE.Vector3(-18,0,5),new THREE.Vector3(-7,0,5),new THREE.Vector3(-7,0,20),new THREE.Vector3(-18,0,20)]);
makeGuard(28,-17,[new THREE.Vector3(28,0,-17),new THREE.Vector3(35,0,-17),new THREE.Vector3(35,0,-5),new THREE.Vector3(28,0,-5)]);

const state={started:false,paused:false,view:3,health:100,ammo:30,reserve:120,weapon:0,hasIntel:false,complete:false,crouch:false,prone:false,jumping:0,aim:false,alert:0,moveX:0,moveY:0,yaw:0,pitch:0,keys:{},lastShot:0};
const cameraTarget=new THREE.Vector3();
let toastTimer;
function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2100);}
function updateHud(){ $('ammo-number').textContent=state.ammo;$('reserve-number').textContent=state.reserve;$('weapon-name').textContent=['بندقية تكتيكية','مسدس ميداني','سكين تكتيكي'][state.weapon];$('health-number').textContent=state.health;$('health-fill').style.width=state.health+'%';$('status-text').textContent=state.alert>0?'مكشوف':state.crouch?'منخفض':'متخفٍ';$('status-text').style.color=state.alert>0?'#e17a62':'#8dc39c';$('alert').classList.toggle('hidden',state.alert<=0);$('objective-text').textContent=state.hasIntel?'توجه إلى نقطة الاستخراج':'اعثر على ملف الاستخبارات';$('objective-progress').style.width=state.hasIntel?'65%':'20%';$('view-btn').textContent=state.view===3?'منظور ثالث':'منظور أول';}
function setView(){state.view=state.view===3?1:3;updateHud();toast(state.view===3?'منظور الشخص الثالث':'منظور الشخص الأول');}
function startGame(){state.started=true;state.paused=false;$('menu').classList.add('hidden');$('pause-menu').classList.add('hidden');$('result-menu').classList.add('hidden');$('hud').classList.remove('hidden');$('loading').classList.add('hidden');if(screen.orientation?.lock){screen.orientation.lock('landscape').catch(()=>{});}player.position.set(-31,0,30);state.yaw=0;state.pitch=0;state.health=100;state.ammo=12;state.hasIntel=false;state.complete=false;state.alert=0;updateHud();toast('العملية بدأت — تحرك نحو المنشأة');}
function pauseGame(){if(!state.started||state.complete)return;state.paused=true;$('pause-menu').classList.remove('hidden');}
function resumeGame(){state.paused=false;$('pause-menu').classList.add('hidden');}
$('start-btn').addEventListener('click',startGame);$('pause-btn').addEventListener('click',pauseGame);$('resume-btn').addEventListener('click',resumeGame);$('restart-btn').addEventListener('click',startGame);$('again-btn').addEventListener('click',startGame);$('view-btn').addEventListener('click',setView);
function setPosture(mode){state.crouch=mode==='crouch';state.prone=mode==='prone';body.scale.y=state.prone?.42:state.crouch?.72:1;player.position.y=state.prone?-.0:0;toast(mode==='prone'?'انبطاح':mode==='crouch'?'انحناء':'وقوف');updateHud();}
$('crouch-btn').addEventListener('click',()=>setPosture(state.crouch?'stand':'crouch'));$('prone-btn').addEventListener('click',()=>setPosture(state.prone?'stand':'prone'));$('stand-btn').addEventListener('click',()=>setPosture('stand'));$('jump-btn').addEventListener('click',()=>{if(state.jumping<=0){state.jumping=.55;toast('قفز');}});$('aim-btn').addEventListener('pointerdown',()=>{state.aim=true;camera.fov=48;camera.updateProjectionMatrix();});$('aim-btn').addEventListener('pointerup',()=>{state.aim=false;camera.fov=state.view===1?62:70;camera.updateProjectionMatrix();});$('aim-btn').addEventListener('pointercancel',()=>{state.aim=false;camera.fov=70;camera.updateProjectionMatrix();});
$('reload-btn').addEventListener('click',reload);$('weapon-btn').addEventListener('click',()=>{state.weapon=(state.weapon+1)%3;rifle.visible=state.weapon===0;pistol.visible=state.weapon===1;knife.visible=state.weapon===2;toast(['بندقية تكتيكية','مسدس ميداني','سكين تكتيكي'][state.weapon]);updateHud();});
function interact(){if(!state.started||state.paused)return;if(!state.hasIntel&&player.position.distanceTo(intel.position)<4){state.hasIntel=true;intel.material=mats.green;intelLight.color.setHex(0x477f9d);toast('تم استرجاع ملف الاستخبارات');updateHud();}else if(state.hasIntel&&player.position.distanceTo(extractRing.position)<5){state.complete=true;$('result-title').textContent='اكتملت المهمة';$('result-text').textContent='تم استرجاع الملف والوصول إلى نقطة الاستخراج.';$('result-menu').classList.remove('hidden');}else toast('لا يوجد عنصر تفاعل قريب');}
$('interact-btn').addEventListener('click',interact);
function reload(){if(state.weapon===2||state.ammo>=30||state.reserve<=0){toast('لا حاجة لإعادة التلقيم');return;}const amount=Math.min(30-state.ammo,state.reserve);state.ammo+=amount;state.reserve-=amount;updateHud();toast('تم تلقيم المخزن');}
function fire(){if(!state.started||state.paused||Date.now()-state.lastShot<320)return;state.lastShot=Date.now();if(state.weapon===2){toast('وضع السكين');return;}if(state.ammo<=0){toast('الذخيرة فارغة — أعد التلقيم');return;}state.ammo--;updateHud();const origin=player.position.clone();origin.y=1.45;const dir=new THREE.Vector3(Math.sin(state.yaw),0,-Math.cos(state.yaw));let hit=null,best=22;for(const guard of guards){const p=guard.mesh.position.clone().sub(origin);const dist=p.length();p.y=0;if(dist<best&&p.normalize().dot(dir)>.965){best=dist;hit=guard;}}if(hit){hit.mesh.visible=false;toast('تم تحييد حارس داخل اللعبة');}else toast('إطلاق');}
$('fire-btn').addEventListener('pointerdown',(e)=>{e.preventDefault();fire();});
window.addEventListener('keydown',e=>{state.keys[e.code]=true;if(e.code==='KeyF')setView();if(e.code==='KeyE')interact();if(e.code==='KeyR')reload();if(e.code==='Space')state.jumping=.55;if(e.code==='KeyC')setPosture('crouch');if(e.code==='KeyZ')setPosture('prone');if(e.code==='Escape')state.paused?resumeGame():pauseGame();if(e.code==='ControlLeft'){state.crouch=true;body.scale.y=.72;updateHud();}});
window.addEventListener('keyup',e=>{state.keys[e.code]=false;if(e.code==='ControlLeft'){setPosture('stand');}if(e.code==='KeyC'||e.code==='KeyZ'){setPosture('stand');}});
window.addEventListener('mousedown',e=>{if(e.button===0&&state.started&&innerWidth>700)fire();});
let dragging=false,lastX=0,lastY=0;
renderer.domElement.addEventListener('pointerdown',e=>{if(!state.started||state.paused)return;dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;state.yaw-=dx*.004;state.pitch=THREE.MathUtils.clamp(state.pitch-dy*.003,-.5,.45);});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);renderer.domElement.addEventListener('pointercancel',()=>dragging=false);

const joy=$('joystick'),stick=$('stick');let joyActive=false;
function joyMove(e){const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const max=35,len=Math.hypot(dx,dy);if(len>max){dx=dx/len*max;dy=dy/len*max;}stick.style.transform=`translate(${dx}px,${dy}px)`;state.moveX=dx/max;state.moveY=dy/max;}
joy.addEventListener('pointerdown',e=>{joyActive=true;joy.setPointerCapture(e.pointerId);joyMove(e);});joy.addEventListener('pointermove',e=>{if(joyActive)joyMove(e);});function joyEnd(){joyActive=false;state.moveX=0;state.moveY=0;stick.style.transform='';}joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);

function updateCamera(dt){const forward=new THREE.Vector3(Math.sin(state.yaw),0,-Math.cos(state.yaw));const right=new THREE.Vector3(Math.cos(state.yaw),0,Math.sin(state.yaw));let desired;if(state.view===3){desired=player.position.clone().add(new THREE.Vector3(0,state.crouch?2.5:3.1,0)).addScaledVector(forward,-6.5);desired.addScaledVector(right,1.2);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(player.position.x,player.position.y+(state.prone?.35:state.crouch?1.0:1.65),player.position.z);}else{camera.position.set(player.position.x,player.position.y+(state.prone?.55:state.crouch?1.05:1.7),player.position.z);const look=new THREE.Vector3(Math.sin(state.yaw)*Math.cos(state.pitch),Math.sin(state.pitch),-Math.cos(state.yaw)*Math.cos(state.pitch));camera.lookAt(camera.position.clone().add(look));}}
function updatePlayer(dt){let f=0,s=0;if(state.keys.KeyW||state.keys.ArrowUp)f+=1;if(state.keys.KeyS||state.keys.ArrowDown)f-=1;if(state.keys.KeyA||state.keys.ArrowLeft)s-=1;if(state.keys.KeyD||state.keys.ArrowRight)s+=1;f+=-state.moveY;s+=state.moveX;const len=Math.hypot(f,s);if(len>1){f/=len;s/=len;}const forward=new THREE.Vector3(Math.sin(state.yaw),0,-Math.cos(state.yaw));const right=new THREE.Vector3(Math.cos(state.yaw),0,Math.sin(state.yaw));const speed=state.prone?1.0:state.crouch?2.0:(state.keys.ShiftLeft?7.2:4.2);player.position.addScaledVector(forward,f*speed*dt);if(state.jumping>0){state.jumping-=dt;player.position.y=Math.sin((.55-state.jumping)/.55*Math.PI)*.85;}else player.position.y=0;legParts.forEach((leg,i)=>{leg.rotation.x=len>.08?Math.sin(performance.now()*.012+i*Math.PI)*.55:0;});player.position.addScaledVector(right,s*speed*dt);player.position.x=THREE.MathUtils.clamp(player.position.x,-40,40);player.position.z=THREE.MathUtils.clamp(player.position.z,-39,39);if(len>.08)player.rotation.y=state.yaw;}
function updateGuards(dt){let detected=false;for(const g of guards){if(!g.mesh.visible)continue;const target=g.points[g.index],delta=target.clone().sub(g.mesh.position);if(delta.length()<.7)g.index=(g.index+1)%g.points.length;else{delta.normalize();g.mesh.position.addScaledVector(delta,g.speed*dt);g.mesh.rotation.y=Math.atan2(delta.x,-delta.z);}const toPlayer=player.position.clone().sub(g.mesh.position);const dist=toPlayer.length();const facing=new THREE.Vector3(Math.sin(g.mesh.rotation.y),0,-Math.cos(g.mesh.rotation.y));const dot=facing.dot(toPlayer.clone().setY(0).normalize());if(dist<13&&dot>.45&&!state.crouch)detected=true;}if(detected)state.alert=Math.min(1,state.alert+dt*.7);else state.alert=Math.max(0,state.alert-dt*.35);if(state.alert>.95&&Math.random()<dt*.18){state.health=Math.max(0,state.health-5);if(state.health===0){$('result-title').textContent='فشلت المهمة';$('result-text').textContent='تم كشف موقعك. أعد المحاولة مع استخدام الانحناء والغطاء.';$('result-menu').classList.remove('hidden');state.paused=true;}}updateHud();}
const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);if(state.started&&!state.paused&&!state.complete){updatePlayer(dt);updateGuards(dt);updateCamera(dt);}else if(!state.started){camera.position.set(-48,20,48);camera.lookAt(0,0,0);}renderer.render(scene,camera);}animate();
window.addEventListener('resize',()=>{camera.aspect=gameWidth()/gameHeight();camera.updateProjectionMatrix();renderer.setSize(gameWidth(),gameHeight());renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});
$('loading').classList.add('hidden');
if(screen.orientation?.lock){screen.orientation.lock('landscape').catch(()=>{});}
