// Run the production pose solver without allocating a WebGL context.
// This checks surface crossings, not containment or contact between coplanar faces.
import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import {parts,separate} from './leg-rules.mjs'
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
const {pose,model,legs} = eval(source.slice(0,stop) +
  'transform(current)}; ({pose:show,model:root,legs:rigs})')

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
  if (!ray.intersectTriangle(t.a,t.b,t.c,false,point)) return false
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
function checkJoints(frame){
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
        const land=intoPanel.intersectObject(panel,true).find(hit=>hit.object.isMesh)
        const contact=intoPad.intersectObject(pad,true).find(hit=>hit.object.isMesh)
        assert(land && contact,'Missing contact face at F'+frame)
        const gap=land.distance+contact.distance-.04
        assert(gap>=-1e-7 && gap<=.0004,'Calf pad gap '+gap+' at F'+frame)
      }
      available.delete(pad)
    }
  }
}
const shields=named('Rear half shield')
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
  const guide=leg.slide.getObjectByName('Hip guide')
  const channel=guide.getObjectByName('Telescopic channel')
  assert(Math.abs(leg.lift.position.y-guide.position.y-channel.position.y)<.44,'Shoe left guide'+tag)
  const housing = leg.shin.getObjectByName('Greave housing')
  const wings=housing.children.filter(o=>o.name==='Greave wing')
  assert.equal(wings.length,2)
  housing.traverse(part=>assert(part.scale.equals(new three.Vector3(1,1,1)),'Nonrigid greave'+tag))
  for(const wing of wings){
    const s=Math.sign(wing.position.x),leaf=wing.getObjectByName('Greave leaf')
    assert(wing.position.equals(new three.Vector3(s*.682,-1.68,.631)), 'Wing pin moved'+tag)
    assert(leaf.position.x===0 && leaf.position.y===0 && -leaf.position.z>=.638 && -leaf.position.z<=1.091, 'Rear hinge left guide'+tag)
    for(const joint of [wing,leaf]) assert(joint.rotation.x===0 && joint.rotation.z===0,'Hinge axis'+tag)
    const tooth=leaf.localToWorld(new three.Vector3(-s*.691,0,0))
    assert(s*housing.worldToLocal(tooth).x>-.0101, 'Locking tooth overtravel'+tag)
    const edge=leaf.localToWorld(new three.Vector3(-s*.671,0,0))
    const gap=s*housing.worldToLocal(edge).x
    assert(gap>.009 && (frame<553 || gap<.012),'Rear seam'+tag)
  }
  if (!target) scan(housing,leg.shin,frame,leg.slide.parent.name)
}

function scan(group,exclude,frame,label,compare=others) {
  if(compare!==others){
    const box=new three.Box3().setFromObject(group)
    if(!compare.some(o=>box.intersectsBox(new three.Box3().setFromObject(o))))return
  }
  const own = new Set()
  exclude.traverse(node=>own.add(node))
  if (group!==exclude) exclude.getObjectByName("Split toe").traverse(node=>own.delete(node))
  const panels = [], bounds = new three.Box3()
  const instanceMatrix = new three.Matrix4()
  group.traverseVisible(mesh=>{
    if (!mesh.isMesh || mesh.material.blending === three.AdditiveBlending) return
    if (mesh.isInstancedMesh) {
      for(let i=0;i<mesh.count;i++){
        mesh.getMatrixAt(i,instanceMatrix)
        for(const t of triangles(mesh,instanceMatrix.premultiply(mesh.matrixWorld))) panels.push(t)
      }
    } else for(const t of triangles(mesh)) panels.push(t)
  })
  if (!panels.length) return
  for(const t of panels) bounds.union(t.bounds)
  const other = new three.Box3()
  for (const assembly of compare) assembly.traverseVisible(mesh => {
    if (!mesh.isMesh || mesh.material.blending === three.AdditiveBlending) return
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
    if (own.has(mesh)) return
    if (mesh.isInstancedMesh) {
      if (!mesh.boundingBox) mesh.computeBoundingBox()
      if (!bounds.intersectsBox(other.copy(mesh.boundingBox).applyMatrix4(mesh.matrixWorld))) return
      const instance = new three.Matrix4()
      for (let i=0;i<mesh.count;i++) {
        mesh.getMatrixAt(i,instance)
        check(mesh,instance.premultiply(mesh.matrixWorld))
      }
    } else check(mesh,mesh.matrixWorld)
  })
  function check(mesh,matrix) {
    if (!bounds.intersectsBox(other.copy(mesh.geometry.boundingBox).applyMatrix4(matrix))) return
    for (const a of triangles(mesh,matrix)) {
      if (!bounds.intersectsBox(a.bounds)) continue
      for (const b of panels) {
        if (!a.bounds.intersectsBox(b.bounds)) continue
        if (crosses(a,b) || crosses(b,a)) {
          if (count++ < 12) console.error(frame,label,group.name,mesh.parent.name,
            mesh.parent.parent?.name,point.toArray())
          return
        }
      }
    }
  }
}
assert.equal(legs.length,2)
const frames = quick ? [261,317,331,351,365,391,438,461,517,518,550,570,710,888,909,960,1700]
  : Array.from({length:last-first+1},(_,i)=>first+i)
for(const n of frames){
  pose(n)
  model.updateMatrixWorld(true)
  checkJoints(n)
  for (const leg of legs) inspect(leg,n)
  for(const [groups,other] of pairs)for(const group of groups)scan(group,group,n,other[0].name,other)
  if(!target)for(const pad of feet)scan(pad,pad,n,'Calf support')
  for (const group of targets) scan(group,group,n,group.parent.name)
}
console.log(frames.length,'frames checked.',target || 'Greave housing, calf pads and '+pairs.length+' assembly pairs','crossings',against || '',count)
if (count) process.exitCode = 1
