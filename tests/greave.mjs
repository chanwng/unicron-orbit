// Run the production pose solver without allocating a WebGL context.
// This checks surface crossings, not containment or contact between coplanar faces.
import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {sweep,parts,separate,openingSweep} from './leg-rules.mjs'
import * as three from 'three'

const stub = new Proxy(function(){}, {
  get(_, key) {
    if (key === Symbol.iterator) return function*(){}
    if (key === Symbol.toPrimitive) return () => 1
    return stub
  },
  apply: () => stub
})
const THREE = {...three, WebGLRenderer: class { constructor(){ return stub } }}
const window = stub, document = stub, devicePixelRatio = 1
const innerWidth = 1200, innerHeight = 900, location = {search:''}
const source = readFileSync(new URL('../src/orbit.js',import.meta.url),'utf8')
const stop = source.indexOf('if(redrawing<0)transform(current)')
assert(stop > 0, 'Update the headless entry point when the render loop changes')
const {pose,model,legs,waist,cinemaFrame,cameraTakes} = eval(source.slice(0,stop) +
  'transform(current)}; ({pose:show,model:root,legs:rigs,waist:waist16,cinemaFrame,cameraTakes})')

function triangles(mesh,matrix=mesh.matrixWorld) {
  const {attributes:{position},index} = mesh.geometry
  const vertices = Array.from({length:position.count},(_,i) =>
    new three.Vector3().fromBufferAttribute(position,i).applyMatrix4(matrix))
  const at = i => vertices[index ? index.getX(i) : i]
  const result = []
  for (let i=0; i<(index || position).count; i+=3) {
    const tri = new three.Triangle(at(i),at(i+1),at(i+2))
    tri.bounds = new three.Box3().setFromPoints([tri.a,tri.b,tri.c])
    result.push(tri)
  }
  return result
}

const ray = new three.Ray(), point = new three.Vector3()
function pierces(a,b,t) {
  ray.origin.copy(a)
  ray.direction.subVectors(b,a)
  const length = ray.direction.length()
  ray.direction.normalize()
  // A parallel ray can acquire a tiny nonzero determinant after a world
  // rotation. Reject such hits before dividing by the determinant.
  if (Math.abs(ray.direction.dot(t.getNormal(point)))<1e-10) return false
  if (!ray.intersectTriangle(t.a,t.b,t.c,false,point)) return false
  // Tiny seam triangles on extruded rings can yield a hit outside the face.
  if(t.bounds && t.bounds.distanceToPoint(point)>1e-8)return false
  const distance = point.distanceTo(a)
  return distance > 1e-7 && distance < length-1e-7
}
function crosses(a,b) {
  return pierces(a.a,a.b,b) || pierces(a.b,a.c,b) || pierces(a.c,a.a,b)
}

// A positive control prevents a disabled triangle test from silently passing.
const control = new three.Triangle(new three.Vector3(-1,-1,0),
  new three.Vector3(1,-1,0),new three.Vector3(0,1,0))
assert(pierces(new three.Vector3(0,0,-1),new three.Vector3(0,0,1),control))
assert(!pierces(new three.Vector3(2,0,-1),new three.Vector3(2,0,1),control))

const foot = JSON.parse(readFileSync(new URL('./foot-b881a2a.json',import.meta.url)))
assert.equal(foot.length,310)
const quick = process.argv[2] === '--quick'
const first = quick ? 261 : Number(process.argv[2] ?? 261)
const last = quick ? 1700 : Number(process.argv[3] ?? 438)
const target = process.argv[4], against = process.argv[5]
// A scrub in either direction must land on the same camera. Allow cuts
// between takes only. Run this cheap check even in the sparse build test.
if(first===261){
  const cuts=new Set(cameraTakes.map(take=>take[0][0]))
  const path=[]
  for(let n=261;n<=1700;n++){
    const p=cinemaFrame(n)
    assert(p.length===7 && p.every(Number.isFinite) && p[3]>0,'Invalid camera F'+n)
    if(!cuts.has(n)){
      const prev=path.at(-1)
      const limits=[.1,.1,.12,.30,.02,.02,.01]
      assert(p.every((v,k)=>Math.abs(v-prev[k])<limits[k]),'Camera jump F'+n)
    }
    path.push(p)
  }
  for(let n=1700;n>=261;n--)assert.deepEqual(cinemaFrame(n),path[n-261])
}

function named(name) {
  const found = []
  model.traverse(node=>{if(node.name === name)found.push(node)})
  assert(found.length,'No assembly named '+name)
  return found
}
const targets = target ? named(target) : []
const others = against ? named(against) : [model]
assert(!target || target !== against,'Choose two different assemblies')

assert(Number.isInteger(first) && Number.isInteger(last) && first >= 261 && first <= last && last <= 1700)
const pairs = target ? [] : separate.map(([a,b])=>[named(a),named(b)])
const tracked = target ? [] : sweep.flatMap(named)
const opening = target ? [] : openingSweep.flatMap(named)
const feet = named('Calf standoff')
assert.equal(feet.length,4)
const rearPistons=named('back slide')
assert.equal(rearPistons.length,2)
const joints = []
for (const leg of legs) {
  const half = leg.slide.parent
  const find = name => {
    if (name === 'body mount') return [half]
    const list = []
    half.traverse(o=>{if(o.name===name)list.push(o)})
    return list
  }
  for(const [name,[base,rule,copies=1]] of Object.entries(parts)){
    const nodes=find(name), parents=find(base)
    assert.equal(nodes.length,copies,name)
    assert(parents.length===1 || parents.length===copies,base)
    nodes.forEach((o,i)=>joints.push({o,base:parents[i]||parents[0],rule}))
  }
}
const saddles=named('Wrist tooth saddle')
const gauntlets=named('wrist 1'), mounts=named('Gauntlet seat')
assert.deepEqual([gauntlets.length,mounts.length],[2,2])
const gauntletFrames=[]
const planetSkins=['wrist','chest','shoulder','flank','shin','hip','calf','back','collar','sole']
  .flatMap(k=>named(k+' • guided hinge')).flatMap(g=>g.children.filter(o=>o.isMesh))
assert.equal(planetSkins.length,74)
function checkShell(frame){
  // Only the rigid skins here. Thrusters, mounts and links are checked separately.
  const skins=planetSkins.map(mesh=>({mesh,matrix:mesh.matrixWorld,
    box:new three.Box3().setFromBufferAttribute(mesh.geometry.attributes.position).applyMatrix4(mesh.matrixWorld)}))
  for(const [i,a] of skins.entries())for(let j=0;j<i;j++){
    const b=skins[j]
    if(a.box.intersectsBox(b.box))assert(!intersects(a,b),a.mesh.name+' crossed '+b.mesh.name+' F'+frame)
  }
  if(frame!==261)return
  for(const plate of planetSkins){
    const wrist=plate.name==='wrist 1',nx=wrist?25:21,ny=wrist?21:15
    for(let j=0;j<nx*ny;j++){
      // The flank return pivots on its own recessed pin.
      if(plate.name==='flank 5' && j%nx>=17)continue
      const v=new three.Vector3().fromBufferAttribute(plate.geometry.attributes.position,j).applyMatrix4(plate.matrixWorld)
      v.y-=.62
      assert(Math.abs(v.length()-4.48)<1e-5,plate.name+' outside shell')
      if(/^(sole|collar|calf|back) /.test(plate.name) && (j%nx===0 || j%nx===20)){
        const width=Math.abs(v.x)
        if(width<.15 && Math.hypot(v.x,v.z)>.3)assert(width<.0072,'Meridian gap '+plate.name)
      }
    }
  }
}
const foldedEdges=['chest 1','shin 1'].flatMap(named)
const yokes=named('Outer yoke')
assert.equal(yokes.length,2)
const drives=named('Wrist drive')
assert.equal(drives.length,2)
const lights=named('Patella backlight')
assert.equal(lights.length,2)
for(const lamp of lights){
  const m=lamp.material, map=m.emissiveMap
  assert(m.emissiveIntensity>=1 && map.generateMipmaps,'Dim shin grille')
  for(let j=-2;j<=2;j++){
    const k=4*(16*128+64+j*18)
    assert(map.image.data[k+2]>=240 && map.image.data[k]<125 && map.image.data[k+1]>180,'Missing blue core')
  }
}
const arcSockets=named('Arc socket'), arcTubes=named('Arc tube')
assert.equal(arcSockets.length,12)
const sidePanels=[4,2,1,3,5].map(j=>named('flank '+j)), returns=named('Hip return')
const shoulderSkins=[1,2,3].flatMap(j=>named('shoulder '+j))
assert.equal(shoulderSkins.length,6)
assert.equal(saddles.length,8)
const shoulderFrames=named('Articulated side frame')
const trackTypes=['Sternum jack','Reactor support','Amber support']
const rails=trackTypes.flatMap(named)
const reactor=named('Sternum reactor')[0], sternum=named('Telescoping sternum')[0]
const belts=named('Side rib'), spines=named('Belt spine')
assert.equal(shoulderFrames.length,2)
assert.equal(rails.length,8)
assert.equal(belts.length,18)
assert.equal(spines.length,2)
const origin=o=>o.getWorldPosition(new three.Vector3())
const at=(o,x,y,z)=>o.localToWorld(new three.Vector3(x,y,z))
const shocks=named('Ankle damper'), insteps=named('Instep bracket')
const braces=named('Thrust pad'), races=named('Shoulder race')
const magazines=named('Pauldron magazine'), pads=named('Pauldron saddle')
const wells=named('Rotary well'), cuffs=named('Wrist bezel')
assert.deepEqual([wells.length,cuffs.length,pads.length],[2,2,2])
const catches=named('Wing catch'), hubs=named('Ring bearing'), seats=named('Ring saddle')
const wingArms=named('Ring main arm'), flanges=named('Strut flange')
assert.deepEqual([wingArms.length,flanges.length],[6,6])
const yaw=named('Waist pivot')[0], deck=[named('Service floor')[0].children[0],named('Waist bolster')[0].children[0]]
const sectors=named('Sector')
const spindles=named('Door spindle'), guides=named('Spindle guide')
const stays=named('Clavicle stay'), balls=named('Clavicle ball')
assert.deepEqual([spindles.length,guides.length,stays.length,balls.length],[2,4,2,2])
const doors=named('Chest slide'), crest=named('Sliding crest')[0]
const cylinders=named('Apron cylinder'), shield=named('Waist shield')[0]
assert.equal(doors.length,6)
assert.equal(cylinders.length,2)
assert.deepEqual([shocks.length,braces.length,magazines.length,catches.length,sectors.length],[4,4,2,6,8])
const flankFeet=named('Thigh plinth')
const flankPanels=[1,2,3,4,5].map(j=>named('flank '+j))
const thighs=named('Femoral shell')
assert.deepEqual([flankFeet.length,named('Flank spacer').length],[2,8])
function checkFlankMount(frame,tag){
  for(const [i,foot] of flankFeet.entries()){
    const frameBase=foot.parent
    const saddle=frameBase.getObjectByName('Load saddle').children.find(o=>o.isMesh)
    const down=new three.Vector3(0,0,-1).transformDirection(frameBase.matrixWorld)
    for(const x of [-.14,.03,.15])for(const y of [-.105,.102]){
      const ray=new three.Raycaster(at(frameBase,x,y,-.63),down,0,.19)
      const [start,end]=ray.intersectObject(foot.children[0],false)
      const back=ray.intersectObject(saddle,false)[0]
      const skin=ray.intersectObject(thighs[i].children[0],false)[0]
      assert(start && end && back && skin && start.distance>=back.distance &&
        start.distance-back.distance<.0002 && skin.distance>=end.distance &&
        skin.distance-end.distance<.0002,'Unseated thigh support'+tag)
    }
    if(frame<504)continue
    for(let j=0;j<4;j++){
      const panel=flankPanels[j][i]
      const pads=panel.getObjectByName('Flank spacer')
      const axis=new three.Vector3(0,0,-1).transformDirection(panel.matrixWorld)
      for(const y of [-.283,.283]){
        const ray=new three.Raycaster(at(panel,.031,y,4.49),axis,0,.5)
        const back=ray.intersectObject(panel,false)[1]
        const [a,b]=ray.intersectObjects(pads.children,false)
        const face=ray.intersectObject(flankPanels[j+1][i],false)[0]
        assert(a && b && back && face && a.distance>=back.distance && a.distance-back.distance<.0003 &&
          face.distance>=b.distance && face.distance-b.distance<.0003,'Loose flank layer '+j+tag)
      }
    }
  }
}
function checkSupports(frame,tag){
  checkFlankMount(frame,tag)
  for(const [i,stay] of stays.entries()){
    const head=stay.getObjectByName('Clavicle head')
    const guides=stay.getObjectsByProperty('name','Socket guide')
    const cup=head.getObjectByName('Open shoulder cup')
    assert.equal(guides.length,1)
    assert(cup && !stay.getObjectByName('Clavicle trunnion'),'Expected open cup'+tag)
    const pivot=head.getObjectByName('Auxiliary rocker')
    assert(cup.parent===pivot && origin(pivot).distanceTo(origin(head))<1e-6,'Unpinned rocker'+tag)
    const cant=26*Math.PI/180
    assert(pivot.rotation.x===0 && pivot.rotation.y===0 && pivot.rotation.z>=-cant-1e-6 && pivot.rotation.z<=0,'Rocker stop'+tag)
    if(frame>=1193)assert(Math.abs(pivot.rotation.z+cant)<1e-8,'Shoulder seat not canted'+tag)
    const keeper=cup.getObjectByName('Shoulder keeper')
    const bed=cup.getObjectByName('Shoulder bearing bed')
    const angle=-keeper.rotation.z
    const limit=74*Math.PI/180
    assert(keeper.parent===cup && keeper.position.length()===0 && keeper.rotation.x===0 &&
      keeper.rotation.y===0 && angle>=0 && angle<=limit+1e-8,'Off keeper guide'+tag)
    if(frame<=1193)assert(angle===0,'Keeper across entry'+tag)
    const locked=frame>=1209
    if(locked)assert(Math.abs(angle-limit)<1e-8,'Unlatched shoulder'+tag)
    // Both flanges stay behind the radial lips throughout the stroke.
    for(const sign of [-1,1]){
      const dir=new three.Vector3(-Math.sin(.65),-Math.cos(.65),0).transformDirection(cup.matrixWorld)
      const guide=new three.Raycaster(at(cup,0,0,sign*.079),dir,.23,.242)
      const foot=guide.intersectObject(keeper,true).find(h=>h.object.isMesh)
      const rail=guide.intersectObject(bed,true).find(h=>h.object.isMesh)
      assert(rail && foot && rail.distance>=foot.distance && rail.distance-foot.distance<.0006,'Loose keeper'+tag)
    }
    // Offset centre rays from shared triangle edges when the socket rotates.
    if(locked)for(const z of [-.046,.00001,.046]){
      const t=128*Math.PI/180
      const dir=new three.Vector3(-Math.sin(t),-Math.cos(t),0).transformDirection(cup.matrixWorld)
      const ray=new three.Raycaster(at(cup,0,0,z),dir,0,.22)
      const sphere=ray.intersectObject(balls[i].children[0],false)[0]
      const top=ray.intersectObject(keeper,true).find(h=>h.object.isMesh)
      assert(top && sphere && top.distance>=sphere.distance && top.distance-sphere.distance<.0013,'Missing upper contact '+z+' '+sphere?.distance+' '+top?.distance+tag)
    }
    const heel=head.getObjectByName('Shoulder heel stop')
    assert(heel && Math.abs(heel.rotation.z+cant)<1e-8 && heel.parent===head,'Missing fixed stop'+tag)
    if(frame===261)for(const side of [-1,1]){
      const across=new three.Vector3(0,0,side).transformDirection(heel.matrixWorld)
      const ray=new three.Raycaster(at(heel,.05,.02,0),across,0,.069)
      const cap=ray.intersectObject(heel.children[0],false)[0]
      const cheek=ray.intersectObjects(head.children,false).find(h=>h.object.isMesh)
      assert(cheek && cap && cheek.distance>=cap.distance && cheek.distance-cap.distance<.00002,'Loose crosspiece'+tag)
    }
    const x=head.position.x
    // Check that the slider stays captured even while tipping out.
    const overlap=Math.min(.118,x-.048)-Math.max(0,x-.154)
    assert(x>=.16 && x<=.224001 && overlap>=.04799 && head.position.y===0 && head.position.z===0,'Detached shelf'+tag)
    if(frame>=1193){
      const p=cup.worldToLocal(origin(balls[i]))
      assert(p.length()<1e-6,'Ball off tee'+tag)
      // Check actual support under the ball and along the inboard wall,
      // independently of the rocker angle. Both shoulders are mirrored.
      for(const tilt of [0,70*Math.PI/180]){
        const dir=new three.Vector3(-Math.sin(tilt),-Math.cos(tilt),.00003).transformDirection(stay.matrixWorld)
        const ray=new three.Raycaster(origin(balls[i]),dir,0,.22)
        const sphere=ray.intersectObject(balls[i].children[0],false)[0]
        const support=ray.intersectObject(bed,true).find(h=>h.object.isMesh)
        assert(sphere && support && support.distance>=sphere.distance && support.distance-sphere.distance<.0012,'Missing shoulder support at '+tilt+tag)
      }
      // The fixed crosspiece must reach the underside of the cup, on
      // both sides of the journal and at the centre of the bearing land.
      const upStop=new three.Vector3(0,1,0).transformDirection(heel.matrixWorld)
      for(const z of [-.026,0,.026]){
        const probe=new three.Raycaster(at(heel,.05,.039,z),upStop,0,.002)
        const bar=probe.intersectObject(heel.children[0],false)[0]
        const base=probe.intersectObject(bed,true).find(h=>h.object.isMesh)
        assert(bar && base && base.distance>=bar.distance && base.distance-bar.distance<.0002,'Unsupported heel'+tag)
      }
      // Nine additional rays follow the tilted seat.
      const down=new three.Vector3(0,-1,0).transformDirection(cup.matrixWorld)
      for(let j=0;j<9;j++){
        const r=j?.106:0,theta=j*Math.PI/4
        const ray=new three.Raycaster(at(cup,r*Math.cos(theta)+.00001,0,r*Math.sin(theta)+.00001),down,0,.22)
        const sphere=ray.intersectObject(balls[i].children[0],false)[0]
        const seat=ray.intersectObject(bed,true).find(h=>h.object.isMesh)
        assert(sphere && seat && seat.distance>=sphere.distance && seat.distance-sphere.distance<.0012,'Unsupported ball'+tag)
      }
    }
    const brace=stay.parent.getObjectByName('Clavicle brace')
    const ram=brace.getObjectByName('Brace ram')
    const tubes=ram.getObjectsByProperty('name','Brace stage')
    const anchor=brace.getObjectByName('Brace anchor')
    const journal=stay.getObjectByName('Brace journal')
    assert.equal(tubes.length,6)
    assert(origin(anchor).distanceTo(at(ram,0,0,-.0461))<1e-6,'Detached anchor'+tag)
    for(const [j,tube] of tubes.entries()){
      const z=tube.position.z
      const step=j?z-tubes[j-1].position.z:0
      assert(tube.scale.z===1 && tube.position.x===0 && tube.position.y===0 &&
        (j?step>.004 && step<.429:z===0),'Brace stroke '+step+tag)
    }
    if(frame>=1193){
      const tip=at(ram,0,0,tubes[5].position.z+.452+.0381)
      assert(tip.distanceTo(origin(journal))<1e-6,'Detached brace journal'+tag)
    }
  }
  for(const [i,guide] of guides.entries()){
    const spindle=spindles[Math.floor(i/2)]
    const last=guide.children.at(-1)
    const dz=spindle.position.z-guide.position.z-last.position.z
    assert(Math.abs(dz-.2162)<1e-6 && last.position.z/4<.188,'Spindle support'+tag)
  }
  for(const door of doors){
    if(frame<=1167)assert(Math.abs(door.rotation.y)>1.33,'Early chest closure'+tag)
    const pin=origin(door.getObjectByName('Chest knuckle'))
    assert(pin.distanceTo(at(waist.parent,door.userData.side*.472,door.position.y,spindles[door.userData.side>0?1:0].position.z))<1e-6,'Chest pin'+tag)
    if(frame>=1194)assert(door.rotation.y===0 && reactor.position.z<=1.01601,'Chest open'+tag)
  }
  if(frame>=1147)assert(crest.position.y+.2845<1.25,'Crest too high'+tag)
  if(frame>=1218)assert(Math.abs(crest.position.y-.362)<1e-6,'Crest unlatched'+tag)
  for(const guide of cylinders){
    assert.equal(guide.children.length,5)
    let z=0
    for(const tube of guide.children){
      assert(tube.position.z>=z && tube.position.z-z<.104,'Apron guide stroke'+tag)
      z=tube.position.z
    }
    const end=at(guide,0,0,z+.104)
    const normal=new three.Vector3(0,0,1).transformDirection(guide.matrixWorld)
    const seat=new three.Raycaster(end,normal,0,.0004)
    assert(seat.intersectObject(shield.children[0],false).length,'Apron shoe detached'+tag)
  }
  for(const [i,shock] of shocks.entries()){
    const piston=shock.getObjectByName('Damper piston')
    assert(origin(piston).distanceTo(origin(insteps[i]))<1e-6,'Damper pin separated'+tag)
    const stroke=piston.position.z
    assert(stroke>1.76 && stroke<2.806,'Damper outside bore'+tag)
    const wire=shock.getObjectByName('Compression spring').geometry.boundingBox
    assert(Math.abs(wire.min.z-.3472)<1e-6 && Math.abs(wire.max.z-stroke+.3672)<1e-6,'Spring seat'+tag)
  }
  for(const [i,rack] of magazines.entries()){
    assert.equal(rack.parent.parent.name,'shoulder 3')
    const contacts=rack.getObjectsByProperty('name','Pauldron contact')
    const jets=rack.getObjectsByProperty('name','Pauldron exhaust')
    const tubes=rack.getObjectsByProperty('name','Launch tube')
    assert.deepEqual([contacts.length,jets.length,tubes.length],[2,4,4])
    for(const tube of tubes){
      const dart=tube.getObjectByName('Rocket')
      assert(dart.position.x===0 && dart.position.y===0 && dart.position.z===.1002,'Rocket off axis'+tag)
    }
    const axle=pads[i].getObjectByName('Acromion axle')
    const pivot=pads[i].getObjectByName('Pauldron pivot')
    assert(origin(axle).distanceTo(origin(pivot))<1e-6,'Acromion axle'+tag)
    assert(pivot.rotation.x===0 && pivot.rotation.y===0 && pivot.rotation.z>=-.86001 && pivot.rotation.z<=0,'Acromion travel'+tag)
    if(frame>=1490)assert(Math.abs(pivot.rotation.z+.86)<1e-6,'Flight stop'+tag)
    const pins=rack.getObjectsByProperty('name','Magazine spindle')
    const banks=rack.getObjectsByProperty('name','Twin cradle')
    assert.deepEqual([pins.length,banks.length],[2,2])
    for(const [j,bank] of banks.entries()){
      assert(origin(pins[j]).distanceTo(origin(bank))<1e-6 && bank.rotation.x===0 && bank.rotation.y===0,'Magazine pivot'+tag)
      const turn=bank.rotation.z*(j?1:-1)
      assert(turn>=0 && turn<=.28001,'Pod stop'+tag)
      if(frame>=701 && frame<=1450)assert(Math.abs(turn-.28)<1e-6,'Pod not deployed'+tag)
    }
    if(frame>=659){
      assert(jets.every(j=>!j.visible),'Hot dock'+tag)
      const normal=new three.Vector3(0,0,-1).transformDirection(rack.matrixWorld)
      for(const shoe of contacts)for(const y of [-.17,0,.17]){
        const ray=new three.Raycaster(at(shoe,0,y,0),normal,0,.0004)
        assert(ray.intersectObject(pads[i].getObjectByName('Landing rail').children[0],false).length,'Pauldron contact'+tag)
      }
    }
    if(frame===575)
      assert(jets.every(j=>j.visible && j.scale.y>0),'Unpowered pauldron'+tag)
  }
  for(const [i,cuff] of cuffs.entries()){
    const mouths=cuff.getObjectsByProperty('name','Wrist vernier')
    const jaws=cuff.getObjectsByProperty('name','Wrist collar')
    assert.equal(jaws.length,2)
    assert.equal(mouths.length,4)
    assert.equal(new Set(mouths.map(({position:p})=>p.x+','+p.y)).size,4)
    for(const {position:p} of mouths)
      assert(Math.abs(p.x)===.748 && Math.abs(p.y)===.728 && p.z===.0001,'Displaced wrist nozzle'+tag)
    const stroke=jaws[0].position.x*jaws[0].scale.x
    const leaves=cuff.getObjectsByProperty('name','Wrist leaf')
    assert.equal(leaves.length,6)
    for(const [k,leaf] of leaves.entries()){
      assert(Math.abs(leaf.position.y-[.311,.167,.024][k%3]*stroke/.339)<1e-6,'Wrist leaf travel'+tag)
    }
    for(const j of jaws)assert(j.position.y===0 && j.position.z===.0721 && stroke===j.scale.x*j.position.x && stroke>=0 && stroke<=.339,'Wrist slide'+tag)
    if(frame<=(i?798:706))assert.equal(stroke,.339,'Early wrist clamp'+tag)
    if(frame>=(i?808:714)){
      assert.equal(stroke,0,'Open wrist clamp'+tag)
      const hand=cuff.worldToLocal(origin(legs[i].hand))
      assert(Math.hypot(hand.x,hand.y)<1e-6,'Off-axis wrist'+tag)
    }
  }
  for(const [i,pad] of braces.entries()){
    const race=races[Math.floor(i/2)]
    const p=race.worldToLocal(at(pad,.865,0,0))
    assert(Math.abs(Math.hypot(p.x,p.z)-.865)<1e-6 && Math.abs(p.y-(i%2?1:-1)*.0552)<1e-6,'Shoulder thrust pad'+tag)
    const dir=new three.Vector3(0,i%2?-1:1,0).transformDirection(race.matrixWorld)
    const contact=new three.Raycaster(at(pad,.865,0,0),dir,0,.0004)
    assert(contact.intersectObject(race.getObjectByName('Shoulder T rail'),true).some(h=>h.object.isMesh),'Thrust clearance'+tag)
  }
  for(const [i,hook] of catches.entries()){
    const arm=wingArms[i], collar=flanges[i], tubes=arm.children
    assert.equal(tubes.length,16)
    assert(at(arm,0,0,-.3541).distanceTo(origin(hubs[i]))<1e-6,'Detached wing journal'+tag)
    assert(at(collar,0,0,.8795).distanceTo(origin(hook))<1e-6,'Off-axis wing catch'+tag)
    assert(at(tubes.at(-1),0,0,.746).distanceTo(at(collar,0,0,.549))<1e-6,'Flange end stop'+tag)
    assert(at(arm,0,0,tubes.at(-1).position.z+.197).distanceTo(origin(collar))<1e-6,'Flange alignment'+tag)
    let lastZ=0
    for(const tube of tubes){
      assert(tube.position.z>=lastZ && tube.position.z-lastZ<.746 && tube.scale.z===1,'Wing stage stroke'+tag)
      lastZ=tube.position.z
    }
    const j=i%3, engage=j===0?969:985
    if(j===2 || frame<=686 || frame>=engage+27)
      assert(origin(hook).distanceTo(origin(seats[i]))<1e-6,'Wing unseated'+tag)
    else if(frame>=737 && frame<=engage)
      assert(origin(hook).distanceTo(origin(hubs[i]))<=1.54001,'Premature wing extension'+tag)
  }
  for(const [i,socket] of arcSockets.entries()){
    const branch=socket.parent
    const {count,seat,length,stop}=branch.userData.socket
    const tubes=branch.getObjectsByProperty('name','Arc tube')
    assert.equal(tubes.length,count)
    assert(origin(socket).distanceTo(origin(seats[i>>1]))<1e-6,'Displaced arc socket'+tag)
    let prev=seat
    for(const tube of tubes){
      const d=tube.position.z-prev
      assert(d>=-1e-6 && d<length && tube.scale.z===1,'Arc sleeve overrun '+d+tag)
      prev=tube.position.z
    }
    if(branch.userData.pin)assert(at(branch,0,0,prev+length+stop).distanceTo(origin(branch.userData.pin))<1e-6,'Arc pin'+tag)
  }
  if(frame===261)for(const side of [0,1])for(let i=0;i<5;i++){
    const edge=(panel,k)=>panel.localToWorld(new three.Vector3().fromBufferAttribute(panel.geometry.attributes.position,k))
    // Compare at the equator, halfway along each rim.
    const a=edge(sidePanels[i][side],167)
    const b=i<4?edge(sidePanels[i+1][side],147):edge(returns[side].children[1],66)
    assert(a.distanceTo(b)<.034,'Open flank seam '+i+' '+a.distanceTo(b)+tag)
  }
  for(const {position:p} of sectors)
    assert(Math.abs(p.z-.1072)<1e-6 && p.x===p.y && p.x>=0 && p.x<=.32301,'Iris travel'+tag)
  // Check the actual closed aperture. The old sectors reached the stops
  // with a chord across each arc and still exposed the centre gears.
  if(frame<=355 || frame>=912)for(const well of wells){
    const blades=well.getObjectsByProperty('name','Sector')
    assert.equal(blades.length,4)
    assert(blades.every(b=>b.position.x===0),'Iris not seated'+tag)
    const metal=blades.map(b=>b.children[0])
    const normal=new three.Vector3(0,0,-1).transformDirection(well.matrixWorld)
    for(let j=0;j<12;j++)for(const r of [.001,.22,.452]){
      const a=(j+.35)*Math.PI/6
      const ray=new three.Raycaster(at(well,r*Math.cos(a),r*Math.sin(a),.15),normal,0,.046)
      assert(ray.intersectObjects(metal,false).length,'Uncovered aperture'+tag)
    }
  }
  const up=new three.Vector3(0,1,0).transformDirection(yaw.matrixWorld)
  for(let i=0;i<24;i++){
    const a=(i+.25)*Math.PI/12,x=.438*Math.cos(a),z=.438*Math.sin(a)
    const top=new three.Raycaster(at(yaw,x,1.2709,z),up,0,.0004)
    const bottom=new three.Raycaster(at(yaw,x,1.0461+waist.position.y,z),up.clone().negate(),0,.0004)
    assert(top.intersectObjects(deck,false).length && bottom.intersectObject(waist,false).length,'Waist flange '+i+tag)
  }
}
function connections(frame){
  const tag=' at F'+frame
  checkSupports(frame,tag)
  for(const yoke of yokes){
    const links=yoke.parent.getObjectsByProperty('name','Yoke link')
    const seats=yoke.parent.getObjectsByProperty('name','Yoke seat')
    const ends=yoke.getObjectsByProperty('name','Yoke pedestal')
    assert.deepEqual([links.length,seats.length,ends.length],[2,2,2])
    for(const [j,link] of links.entries()){
      assert.equal(link.children.length,14)
      const tip=link.children.at(-1)
      assert(at(link,0,0,-.0821).distanceTo(origin(seats[j]))<1e-6,'Back plate pivot'+tag)
      assert(at(tip,0,0,.211+.0821).distanceTo(origin(ends[j]))<1e-6,'Wing bracket pivot'+tag)
      let prev=0
      for(const tube of link.children){
        const step=tube.position.z-prev
        assert(step>=0 && step<.2 && tube.scale.z===1,'Unseated yoke sleeve'+tag)
        prev=tube.position.z
      }
    }
  }
  for(const feed of drives){
    const motor=feed.getObjectByName('Flexor carriage')
    const hand=feed.parent.getObjectByName('Fist')
    const p=at(hand,0,.114,0)
    const gap=origin(motor).distanceTo(p)
    assert(gap<.00011 && gap>.00009 && motor.rotation.y===0,'Disconnected wrist drive'+tag)
    assert(motor.position.y+.192>-2 && motor.position.y<-.52,'Wrist way overrun'+tag)
    assert.equal(motor.getObjectsByProperty('name','Tendon drive').length,5)
  }
  if(frame<=289)for(const plate of [...shoulderSkins,...foldedEdges]){
    const p=plate.geometry.attributes.position
    for(let j=0;j<21*15;j++){
      const v=new three.Vector3().fromBufferAttribute(p,j).applyMatrix4(plate.matrixWorld)
      v.y-=.62
      assert(Math.abs(v.length()-4.48)<1e-5,'Raised shoulder skin'+tag)
    }
  }
  for(const [i,skin] of gauntlets.entries()){
    // A rigid exterior panel must keep all 6 DOFs relative to the forearm.
    const relative=mounts[i].parent.matrixWorld.clone().invert().multiply(skin.matrixWorld)
    if(frame===261)gauntletFrames[i]=relative
    if([261,401,1280].includes(frame)){
      const cast=mounts[i].parent.children.filter(o=>o.isMesh)
      const axis=new three.Vector3(0,0,-1).transformDirection(skin.matrixWorld)
      // The original rounded barrel starts behind the free wrist end.
      // Check the contour at the bearing lands and between the ribs.
      for(const [x,profile] of [[10,[.093,.088,.089]],[14,[.075,.057,.055]],
          [18,[.065,.042,.038]],[22,[.076,.048,.041]]])for(const y of [6,8,10,12,14]){
        const p=new three.Vector3().fromBufferAttribute(skin.geometry.attributes.position,525+y*25+x)
        const ray=new three.Raycaster(skin.localToWorld(p),axis,0,.1)
        const hit=ray.intersectObjects(cast,false)[0]
        assert(hit && Math.abs(hit.distance-profile[2-Math.abs(10-y)/2])<.002,'Gauntlet stand-off'+tag)
      }
    }
    assert(relative.elements.every((v,j)=>Math.abs(v-gauntletFrames[i].elements[j])<1e-6),'Loose forearm armour'+tag)
    if(frame<=289){
      const p=skin.geometry.attributes.position
      for(let j=0;j<25*21;j++){
        const front=new three.Vector3().fromBufferAttribute(p,j)
        const back=new three.Vector3().fromBufferAttribute(p,j+25*21)
        assert(Math.abs(front.distanceTo(back)-.045)<1e-5,'Gauntlet thickness'+tag)
        const v=new three.Vector3().fromBufferAttribute(p,j).applyMatrix4(skin.matrixWorld)
        v.y-=.62
        assert(Math.abs(v.length()-4.48)<1e-5,'Equatorial radius'+tag)
        assert(Math.abs(v.x)>.014,'Crossed centre seam'+tag)
        if(j%25===0)assert(Math.abs(v.x)<.0145,'Open centre seam'+tag)
        if(j<25 || j>=500){
          const adjacent=j<25?.187407:.18765
          const gap=(adjacent-Math.abs(Math.asin(v.y/4.48)))*4.48
          assert(gap>.013 && gap<.0151,'Gauntlet latitude seam'+tag)
        }
      }
    }
  }
  for(const saddle of saddles){
    const pin=saddle.getObjectByName('Wrist tooth hinge')
    const tooth=pin.getObjectByName('Planet tooth')
    assert(origin(tooth).distanceTo(origin(pin))<1e-6 && tooth.rotation.x===0 && tooth.rotation.z===0,'Wrist pivot'+tag)
    assert(tooth.rotation.y>=-.16901 && tooth.rotation.y<=.45501,'Wrist stop'+tag)
    if(frame===261){
      const axis=new three.Vector3(0,0,1).transformDirection(tooth.matrixWorld)
      assert(Math.abs(axis.x)<.1,'Wrist teeth obscure adjacent tips'+tag)
    }
  }
  for(const [i,base] of shoulderFrames.entries()){
    const clevis=base.getObjectByName('Shoulder clevis')
    const links=clevis.children.filter(o=>o.name==='Folding web')
    const journal=origin(clevis.getObjectByName('Elbow bearing'))
    for(const web of links)assert(at(web,.98,0,0).distanceTo(journal)<1e-6,'Shoulder journal'+tag)
    const socket=legs[i].swing.getObjectByName('Race carriage')
    assert(at(socket,1.335,0,0).distanceTo(origin(links[1]))<1e-6,'Shoulder ball'+tag)
    assert(origin(links[0]).distanceTo(origin(base.getObjectByName('Gearbox roll fork')))<1e-6,'Shoulder fork'+tag)
    if(frame>=676)assert(at(base.getObjectByName('Docking collar'),-.078,0,0)
      .distanceTo(origin(base.getObjectByName('Dorsal port')))<1e-6,'Shoulder dock'+tag)
  }
  for(const rail of rails){
    const jack=rail.name==='Sternum jack', upper=rail.name==='Amber support'
    const length=jack?.154:.178
    const target=jack?sternum.position.z-.233:upper?rail.parent.getObjectByName('Amber cover').position.z-.06656:reactor.position.z-.051
    const sleeves=rail.children
    assert.equal(sleeves.length,jack?8:7)
    let z=0
    for(const [i,sleeve] of sleeves.entries()){
      const step=sleeve.position.z-z
      assert(sleeve.position.x===0 && sleeve.position.y===0 && step>=0 && step<length && (i||step===0),'Chest sleeve disengaged'+tag)
      z=sleeve.position.z
    }
    const gap=target-(rail.position.z+z+length)
    assert(gap>=0 && gap<.0004,'Sternum support gap'+tag)
  }
  for(const spine of spines){
    for(const y of [.18,.78]){
      const normal=new three.Vector3(0,0,-1).transformDirection(spine.matrixWorld)
      const ray=new three.Raycaster(at(spine,.031,y,.9962),normal,0,.0004)
      assert(ray.intersectObject(waist,false).length,'Belt spine detached'+tag)
    }
  }
  for(const belt of belts){
    const leaf=belt.parent
    assert(leaf.name==='Retracting amber plate' && belt.children.length===2,'Belt mounting'+tag)
    const runner=leaf.parent.getObjectByName('Belt runner')
    assert(Math.abs(leaf.rotation.y-2*runner.rotation.y)<1e-6 && runner.rotation.y<=.27001,'Belt off rail'+tag)
    for(const link of belt.children){
      const shoe=link.children[0]
      const dir=new three.Vector3(0,0,-1).transformDirection(link.matrixWorld)
      const probe=new three.Raycaster(origin(shoe),dir,0,.0006)
      assert(probe.intersectObject(leaf.children[0],false).length,'Loose belt link'+tag)
    }
  }
}
// The curved panels close at different angles. Each equatorial centre
// can reverse once on its way back to the leg, never during breakout.
const flankTravel=new Map()
function checkFlankTravel(frame){
  if(frame<310 || frame>417)return
  for(const panel of sidePanels.flat()){
    const v=new three.Vector3().fromBufferAttribute(panel.geometry.attributes.position,157)
    const x=Math.abs(panel.localToWorld(v).x)
    const last=flankTravel.get(panel)
    const dx=last?x-last.x:0
    if(last){
      const tag=panel.name+' at F'+frame
      assert(Math.abs(dx)<.095*(frame-last.frame),'Flank speed '+tag)
      assert(dx>=-1e-6 || frame>359,'Early return '+tag)
      assert(dx<=1e-6 || !last.returning,'Repeated reversal '+tag)
    }
    flankTravel.set(panel,{x,frame,returning:last?.returning || dx< -1e-6})
  }
}
function checkHipAndDial(leg,frame,tag){
  const pitch=leg.pitch, fork=pitch.getObjectByName('Femoral load fork')
  const dial=leg.crown.getObjectByName('Shoulder inclinometer')
  const pointer=dial.getObjectByName('Elevation pointer')
  const axis=new three.Vector3(0,-1,0)
  const angle=axis.clone().transformDirection(leg.arm.matrixWorld)
    .angleTo(axis.clone().transformDirection(leg.socket.matrixWorld))
  assert(Math.abs(pointer.rotation.z-angle)<1e-6 && pointer.rotation.x===0 && pointer.rotation.y===0,'Incorrect elevation'+tag)
  assert.equal(dial.getObjectsByProperty('name','Elevation tick').length,13)
  assert.equal(pointer.getObjectByName('Shoulder seat lamp').material.emissiveIntensity>0,
    frame>=1193,'Seat indicator'+tag)
  // Trace the load path on actual mesh faces in fork coordinates.
  const station=pitch.getObjectByName('Femoral swivel housing')
  const rotor=leg.leg.getObjectByName('Femoral swivel')
  const block=pitch.getObjectByName('Hip cross bearing')
  const axle=leg.lift.getObjectByName('Hip axle')
  const down=axis.clone().transformDirection(fork.matrixWorld)
  const hit=(point,dir,mesh,max)=>new three.Raycaster(point,dir,0,max)
    .intersectObject(mesh,true).find(h=>h.object.isMesh)?.distance
  const faceGap=(point,dir,a,b,max,limit)=>{
    const d=hit(point,dir,b,max)-hit(point,dir,a,max)
    assert(d>=0 && d<limit,a.name+' to '+b.name+' clearance '+d+tag)
  }
  const across=axis.clone().transformDirection(pitch.matrixWorld)
  faceGap(origin(pitch),across,axle,block,.18,.0006)
  for(const sign of [-1,1]){
    const p=at(fork,0,0,.245*sign)
    faceGap(p,down,block,fork,.14,.0006)
    for(const x of [-.095,.095])
      faceGap(at(fork,x,-.37,.245*sign),down,fork,station,.02,.0003)
  }
  for(let j=0;j<8;j++){
    const a=(j+.5)*Math.PI/4
    const p=at(fork,.275*Math.sin(a),-.42,.275*Math.cos(a))
    faceGap(p,down,station,rotor,.012,.0005)
    const q=at(fork,.275*Math.sin(a),-.485,.275*Math.cos(a))
    faceGap(q,down,rotor,leg.leg.getObjectByName('Femoral core'),.012,.0003)
  }
}
function checkJoints(frame){
  connections(frame)
  for(const joint of joints){
    const {o,base,rule}=joint
    joint.scale ??= o.scale.clone()
    assert(o.scale.equals(joint.scale),'Part resized '+o.name+' at F'+frame)
    const m=base.matrixWorld.clone().invert().multiply(o.matrixWorld)
    joint.initial ??= m.clone()
    const [mode,axis]=rule.split(' '), i='XYZ'.indexOf(axis)
    const msg=o.name+' violated '+rule+' at F'+frame
    if(mode==='rotate'){
      const delta=m.clone().multiply(joint.initial.clone().invert())
      const q=new three.Quaternion().setFromRotationMatrix(delta)
      assert(Math.abs(q.length()-1)<1e-6 && q.toArray().slice(0,3).every((v,j)=>i===j||Math.abs(v)<1e-6),msg)
      assert(m.elements.slice(12,15).every((v,j)=>Math.abs(v-joint.initial.elements[12+j])<1e-6),msg)
    } else assert(m.elements.every((v,j)=> (mode==='slide'&&j===12+i) || Math.abs(v-joint.initial.elements[j])<1e-6),msg)
  }
  for(const rail of rearPistons){
    const mount=rail.parent.getObjectByName('Dorsal bearing')
    const end=mount.getWorldPosition(new three.Vector3())
    const start=rail.parent.getObjectByName('Dorsal fork').getWorldPosition(new three.Vector3())
    const pins=rail.parent.children.filter(o=>o.name==='Pivot back slide')
    assert.equal(pins.length,2)
    const length=rail.worldToLocal(end.clone()).y
    assert(length>=.58 && length<=20*.58,'Dorsal piston stroke at F'+frame)
    assert(rail.localToWorld(new three.Vector3(0,length,0)).distanceTo(end)<1e-6 &&
      rail.getWorldPosition(new three.Vector3()).distanceTo(start)<1e-6 &&
      pins[0].getWorldPosition(new three.Vector3()).distanceTo(start)<1e-6 &&
      pins[1].getWorldPosition(new three.Vector3()).distanceTo(end)<1e-6,'Dorsal pivot separated at F'+frame)
  }
  if(frame>=909){
    const available = new Set(feet)
    for(const panel of shields){
      const seat=panel.localToWorld(new three.Vector3(0,-.247,-.037))
      const pad=[...available].find(o=>o.getWorldPosition(new three.Vector3()).distanceTo(seat)<.0004)
      assert(pad,'Calf plate detached at F'+frame)
      const normal=new three.Vector3(0,0,1).transformDirection(panel.matrixWorld)
      assert(normal.dot(new three.Vector3(0,0,1).transformDirection(pad.matrixWorld)) < -.999999,'Calf pad tilted at F'+frame)
      // Probe the real landing face, including the four corners of the footprint.
      // A matching transform alone would miss a missing or recessed contact plate.
      const direction=new three.Vector3(0,0,-1).transformDirection(pad.matrixWorld)
      for(const [x,y] of [[0,0],[-.09,-.07],[-.09,.07],[.09,-.07],[.09,.07]]){
        const origin=pad.localToWorld(new three.Vector3(x,y,0))
        const intoPanel=new three.Raycaster(origin.clone().addScaledVector(direction,-.02),direction,0,.04)
        const intoPad=new three.Raycaster(origin.clone().addScaledVector(direction,.02),direction.clone().negate(),0,.04)
        const land=intoPanel.intersectObject(panel.parent,true).find(hit=>hit.object.isMesh)
        const contact=intoPad.intersectObject(pad,true).find(hit=>hit.object.isMesh)
        assert(land && contact,'Missing contact face at F'+frame)
        const gap=land.distance+contact.distance-.04
        assert(gap>=-1e-7 && gap<=.0004,'Calf pad gap '+gap+' at F'+frame)
      }
      for(const jaw of panel.getObjectsByProperty('name','Calf latch')){
        const offset=Math.abs(jaw.position.x)
        assert(offset>=.15699 && offset<=.22101,'Keeper travel at F'+frame)
        if(frame>=924){
          const toe=at(jaw,-Math.sign(jaw.position.x)*.05,0,-.1256)
          const beam=new three.Raycaster(toe,direction,0,.0004)
          assert(beam.intersectObject(pad.children[0],false).length,'Calf keeper loose at F'+frame)
        }
      }
      available.delete(pad)
    }
  }
}
const shields=named('Calf landing')
assert.equal(shields.length,4)
let count = 0
function inspect(leg,frame) {
  const side = legs.indexOf(leg)
  const tag = ' at F'+frame+' '+leg.slide.parent.name
  const maxAngle = frame >= 458 ? 140 : 176
  assert(leg.shin.rotation.x <= maxAngle*Math.PI/180+1e-7, 'Excess knee fold'+tag)
  if (frame <= 570) {
    const reference = foot[frame-261]
    assert(leg.foot.matrixWorld.elements.every((x,i)=>Math.abs(x-reference[16*side+i]) < 1e-5),
      'Foot moved from b881a2a'+tag)
  }
  const ring = leg.pitch.getObjectByName('Pitch race')
  const bearing = leg.lift.getObjectByName('Outer bearing')
  assert(ring.getWorldPosition(new three.Vector3()).distanceTo(
    bearing.getWorldPosition(new three.Vector3())) < 1e-6, 'Bearing separated'+tag)
  const fork = leg.leg.getObjectByName('Knee guide')
  const slide = fork.getObjectByName('Knee slide')
  assert(fork.getWorldPosition(new three.Vector3()).distanceTo(
    leg.leg.getObjectByName('Upper knee axle').getWorldPosition(new three.Vector3()))<1e-6,'Upper pin separated'+tag)
  const pin = leg.shin.getWorldPosition(new three.Vector3())
  assert(slide.getWorldPosition(new three.Vector3()).distanceTo(pin)<1e-6,'Knee pin disconnected'+tag)
  assert(slide.position.x===0 && slide.position.y===0 && -slide.position.z>=.88 && -slide.position.z<=1.31501,'Knee slide out of range'+tag)
  const ankle=leg.foot.getObjectByName('Ankle pin')
  assert(ankle.getWorldPosition(new three.Vector3()).distanceTo(
    leg.shin.localToWorld(new three.Vector3(0,-3.26,.81)))<1e-6,'Ankle separated'+tag)
  checkHipAndDial(leg,frame,tag)
  const twist=leg.leg.rotation.y*180/Math.PI
  assert(Math.abs(twist)<=8.0001 && (frame<997||frame>1475||Math.abs(twist-8)<1e-6),'Hip twist'+tag)
  for(const pad of leg.shin.getObjectsByProperty('name','Ankle brake')){
    const gap=1.105+pad.position.z-.006-(.9876+.04)
    const hold=frame>=926&&frame<=1301||frame>=1399&&frame<=1469||frame>=1510
    assert(gap>0 && gap<.0143 && (!hold || gap<.0003),'Brake clearance'+tag)
  }
  const guide=leg.slide.getObjectByName('Hip guide')
  const channel=guide.getObjectByName('Telescopic channel')
  assert(Math.abs(leg.lift.position.y-guide.position.y-channel.position.y)<.44,'Shoe left guide'+tag)
  const housing = leg.shin.getObjectByName('Greave housing')
  const back=housing.getObjectByName('Greave back')
  assert(back.position.equals(new three.Vector3(0,-1.68,-.395)), 'Calf depth'+tag)
  housing.traverse(part=>assert(part.scale.equals(new three.Vector3(1,1,1)),'Nonrigid greave'+tag))
  const spars=housing.children.filter(o=>o.name==='Greave spar')
  assert.equal(spars.length,2)
  for(const spar of spars){
    assert(Math.abs(spar.position.z-back.position.z-1.026)<1e-8,'Calf flattened'+tag)
  }
  // A single casting spans the former centre seam and both spring mounts.
  const normal=new three.Vector3(0,0,1).transformDirection(back.matrixWorld)
  for(const x of [-.303,0,.303]){
    const ray=new three.Raycaster(at(back,x,0,-.018),normal,0,.002)
    assert(ray.intersectObject(back.children[0],false).length,'Split calf back'+tag)
  }
  if (!target) scan(housing,leg.shin,frame,leg.slide.parent.name)
}

// Cache world bounds per pose. Only expand an instance batch or transform
// triangles when the two individual mesh bounds still overlap.
let boundsCache,groupCache
function members(group){
  if(groupCache.has(group))return groupCache.get(group)
  const bounds=new three.Box3(), meshes=[]
  group.traverseVisible(mesh=>{
    if(!mesh.isMesh || mesh.material.blending===three.AdditiveBlending)return
    if(!boundsCache.has(mesh)){
      const obj=mesh.isInstancedMesh ? mesh : mesh.geometry
      if(!obj.boundingBox)obj.computeBoundingBox()
      boundsCache.set(mesh,{mesh,box:obj.boundingBox.clone().applyMatrix4(mesh.matrixWorld),matrix:mesh.matrixWorld})
    }
    const item=boundsCache.get(mesh)
    meshes.push(item)
    bounds.union(item.box)
  })
  const result={bounds,meshes}
  groupCache.set(group,result)
  return result
}
function instances(item){
  const {mesh}=item
  if(!mesh.isInstancedMesh)return [item]
  if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox()
  return item.instances??=Array.from({length:mesh.count},(_,i)=>{
    const matrix=new three.Matrix4()
    mesh.getMatrixAt(i,matrix)
    matrix.premultiply(mesh.matrixWorld)
    return {mesh,matrix,box:mesh.geometry.boundingBox.clone().applyMatrix4(matrix)}
  })
}
function faceBlocks(tris){
  const blocks=[]
  for(let i=0;i<tris.length;i+=12){
    const faces=tris.slice(i,i+12),bounds=new three.Box3()
    for(const face of faces)bounds.union(face.bounds)
    blocks.push({faces,bounds})
  }
  return blocks
}
function intersects(a,b){
  if(!a.box.intersectsBox(b.box))return false
  a.faces??=triangles(a.mesh,a.matrix)
  b.faces??=triangles(b.mesh,b.matrix)
  // Adjacent triangles in the castings share vertices. Cull whole runs
  // before testing individual faces. This also handles instanced trim.
  const blocks=item=>item.blocks??=faceBlocks(item.faces)
  for(const left of blocks(a)){
    if(!left.bounds.intersectsBox(b.box))continue
    for(const right of blocks(b)){
      if(!left.bounds.intersectsBox(right.bounds))continue
      for(const u of left.faces){
        if(!u.bounds.intersectsBox(right.bounds))continue
        for(const v of right.faces){
          if(u.bounds.intersectsBox(v.bounds) && (crosses(u,v)||crosses(v,u)))return true
        }
      }
    }
  }
  return false
}
function scan(group,exclude,frame,label,compare=others){
  const {bounds,meshes}=members(group)
  const own=new Set()
  exclude.traverse(o=>own.add(o))
  if(group!==exclude)exclude.getObjectByName('Split toe').traverse(o=>own.delete(o))
  for(const other of compare){
    const out=members(other)
    if(!bounds.intersectsBox(out.bounds))continue
    const candidate=meshes.filter(a=>a.box.intersectsBox(out.bounds))
    for(const b of out.meshes){
      if(own.has(b.mesh)||!b.box.intersectsBox(bounds))continue
      for(const dst of instances(b)){
        if(!dst.box.intersectsBox(bounds))continue
        for(const a of candidate){
          if(!a.box.intersectsBox(dst.box))continue
          if(instances(a).some(src=>intersects(src,dst))){
            if(count++<12)console.error(frame,label,group.name,b.mesh.parent.name,
              b.mesh.parent.parent?.name,point.toArray())
            break
          }
        }
      }
    }
  }
}
assert.equal(legs.length,2)
const frames = quick ? [261,317,331,341,351,365,370,391,438,461,491,517,518,550,570,676,710,762,842,888,909,960,997,1111,1116,1154,1168,1190,1399,1510,1700]
  : Array.from({length:last-first+1},(_,i)=>first+i)
if(first!==261){
  pose(261)
  model.updateMatrixWorld(true)
  checkJoints(261)
}
for(const n of frames){
  pose(n)
  model.updateMatrixWorld(true)
  boundsCache=new Map()
  groupCache=new Map()
  checkJoints(n)
  checkFlankTravel(n)
  if(!target && n<=530)checkShell(n)
  for (const leg of legs) inspect(leg,n)
  for(const [groups,other] of pairs)for(const group of groups)scan(group,group,n,other[0].name,other)
  if(!target){
    if(n===261 || n===808 || n===809 || n===883 || n===1012 || n===1490)
      for(const arm of wingArms)scan(arm,arm,n,'Wing joint')
    if([261,808,809].includes(n))for(const tube of arcTubes)scan(tube,tube,n,'Arc sleeve')
    if(n<=417)for(const unit of opening)
      if(n<=336 || unit.name==='flank • guided hinge')scan(unit,unit,n,unit.parent.name)
    for(const unit of tracked)scan(unit,unit,n,unit.parent.name)
    for(const pad of feet)scan(pad,pad,n,'Calf support')
    for(const saddle of saddles)scan(saddle,saddle,n,'Wrist teeth')
  }
  for (const group of targets) scan(group,group,n,group.parent.name)
}
console.log(frames.length,'frames checked.',target || 'Greave housing, calf pads, wrist teeth, '+sweep.length+' swept groups and '+pairs.length+' assembly pairs','crossings',against || '',count)
if (count) process.exitCode = 1
