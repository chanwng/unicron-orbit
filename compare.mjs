import {execFileSync} from 'node:child_process'
import {mkdir,readFile,writeFile} from 'node:fs/promises'

const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024})
const tags=git('tag','--sort=version:refname').split('\n').filter(t=>/^v\d+\.\d+(\.\d+)?$/.test(t))
if(tags.length<2) throw Error('Two local version tags are required')
const three=await readFile('node_modules/three/build/three.min.js','utf8')
const versions=[]
for(const tag of tags){
  const rev=git('rev-parse','--short',tag+'^{commit}').trim()
  const file=name=>git('show',rev+':'+name)
  if(JSON.parse(file('package.json')).dependencies.three!=='0.160.0')throw Error('Check Three.js compatibility for '+tag)
  const dir='dist/versions/'+rev
  await mkdir(dir,{recursive:true})
  const player=file('src/orbit.js').replace("'data:audio/mp4;base64,__ORBIT_MIX__'",'')
  const bridge=`
  const closeCamera=C.clone()
  const detailShin=rigs[1].shin
  rigs[1].leg.traverse(o=>{o.layers.enable(12);o.layers.enable(16)})
  for(const a of stacks){
    if(a.kind==='flank' && a.carriage.parent.scale.x>0){
      a.carriage.traverse(o=>o.layers.enable(16))
      a.dock35?.base.traverse(o=>o.layers.enable(16))
    }
    if(a.kind==='calf' && a.carriage.parent.scale.x>0){
      a.carriage.traverse(o=>o.layers.enable(12))
      a.dock35?.base.traverse(o=>o.layers.enable(12))
    }
  }
  // Isolate the actual moving wrist hardware without modifying the player.
  for(const name of ['Wrist drive','Wrist bezel','Fist','Cuff shutter leaf']){
    rigs[0].elbow.getObjectsByProperty('name',name).forEach(group=>group.traverse(o=>o.layers.enable(13)))
  }
  // Retain the previous guides in older versions at the same review stations.
  const seatParts=['Clavicle stay','Clavicle brace','Clavicle carriage','Shoulder T rail','Captured saddle']
  const broadSeat=S.getObjectByName('Glenoid support')
  if(broadSeat){
    seatParts.push('Glenoid support','Shoulder bowl','Shoulder race','Shoulder clevis','Shoulder gearbox','Brachial shield')
    // Keep the actual torso mounting surface visible behind the slider.
    S.getObjectsByProperty('name','Throat frame').forEach(frame=>frame.children[0].traverse(o=>o.layers.enable(14)))
  }
  for(const name of ['Glenoid support','Clavicle stay','Clavicle brace'])
    S.getObjectsByProperty('name',name).slice(1).forEach(group=>group.traverse(o=>o.layers.enable(17)))
  const hasSeat=broadSeat || S.getObjectByName('Clavicle stay') && S.getObjectByName('Clavicle carriage')
  if(hasSeat)for(const name of seatParts){
    S.getObjectsByProperty('name',name).forEach(group=>group.traverse(o=>o.layers.enable(14)))
  }
  // Leave out the pointer and outer cover to expose the two journals.
  const hipParts=['Hip axle','Hip cross bearing','Femoral load fork','Femoral swivel housing','Femoral swivel','Femoral core']
  const hasHip=S.getObjectByName('Femoral swivel')
  if(hasHip)for(const name of hipParts){
    S.getObjectsByProperty('name',name).forEach(group=>group.traverse(o=>o.layers.enable(15)))
  }
  if(hasHip && !S.getObjectByName('Femoral core')){
    for(const rig of rigs)for(const m of rig.leg.children)
      if(m.isMesh && m.geometry.type==='CylinderGeometry')m.layers.enable(15)
  }
  S.traverse(o=>{if(o.isLight)for(const layer of [12,13,14,15,16,17])o.layers.enable(layer)})
  closeCamera.layers.set(12)
  const reviewCamera=C.clone()
  const stations={
    damper:[0,-1.73,.24,3.92,1.57,0],
    backplate:[0,-1.68,-.3,4.3,3.03,-.15],
    launch:[2.75,3.2,3.71,4.9,-.7,.35],
    wrist:[0,-2.18,.05,4.27,.66,1.02],
    sealed:[1.73,2.06,1.95,2.82,.1,0],
    pauldron:[4.18,3.43,.45,5.26,.62,-.04],
    south:[0,-2.9,2.78,4.9,.03,.87],
    planet:[0,.62,0,16.9,-.23,.06],
    unfold:[0,.65,4.2,9.8,0,-.12],
    lid:[0,-1.53,-1,4.7,3.09,.42],
    yoke:[2.17,1.67,-3.98,4.07,3.21,-.02],
    elevation:[3.04,2.72,.86,2.04,-.13,-.07],
    bearing:[1.04,-1.19,.21,2.18,.54,-.14],
    fork:[1.04,-1.19,.02,1.95,.52,-.23],
    glenoid:[2.69,2.72,.08,4.66,-.17,-.39],
    concave:[2.12,2.74,-.02,1.88,.93,-.19],
    rearGuide:[2.76,2.87,-.34,4.52,3.57,-.46],
    reach:[-2.77,2.48,.4,5.05,.73,-.2],
    flankMount:[.86,-.915,.096,4.74,2.91,-.055],
    retainer:[1.95,2.65,.659,1.56,-.81,-.5],
    seat:[2.005,2.595,.659,1.45,.07,-.065],
    bridge:[2.01,2.58,.66,1.44,.76,-.096],
    drive:[0,-1.94,.04,4.22,.45,-.86],
    lights:[0,-4.45,1.27,9.5,0,-.1],
    contacts:[2.8,3.39,3.62,3,.5,-.04],
    receiver:[7.47,-.1,-6.38,3.3,3.72,-.31],
    breakout:[5.4,.35,1.73,8.35,.44,-.08],
    flank:[4.45,.62,-.16,4.16,1.57,-.04],
    glow:[0,-.31,.84,2.94,.12,-.045],
    keeper:[0,-1.92,-.45,3.18,2.15,.12],
    flight:[4.11,3.58,.15,7.3,1.12,-.09],
    link:[3.14,2.04,3.38,6.23,-.95,0],
    socket:[2.05,1.8,-2.018,1.82,1.8,-.05],
    rim:[1.81,-1.24,.04,2.86,1.11,-.17],
    iris:[1.67,2.1,1.97,3.5,.23,0],
    abdomen:[0,.54,1.85,3.6,0,0],
    waist:[0,1.16,.02,2.68,1.49,.05],
    apron:[0,-.82,1.49,2.68,.16,-.06],
    latch:[0,2.33,1.65,4.46,.14,-.03],
    intro:[0,.65,4.47,3.72,0,-.32],
    belt:[1.12,.22,.76,4.3,.70,-.12],
    hip:[1.34,-1.11,.18,4.6,.44,-.15],
    core:[0,2.14,1.61,4.06,.16,-.06],
    shoulder:[2.7,2.06,-.65,7.6,2.52,-.39]
  }
  window.renderComparison=(n,x,y,z,detail,station)=>{
    delta=x; tilt=y; magnify=z; show(n)
    if(stations[station]){
      const updated=broadSeat && ({
        seat:[2.36,2.77,0,2.93,.08,-.11],
        retainer:[2.28,2.78,0,2.55,-.38,-.36],
        bridge:[2.41,2.69,.18,4.05,.22,-.91],
        elevation:[3.43,2.76,.64,2.64,.35,.04],
        reach:[-3.1,2.8,.03,5.63,.36,-.16]
      })[station]
      const [u,v,w,range,az,alt]=updated||stations[station]
      const anchor=station==='flankMount'?rigs[1].leg:['damper','backplate','keeper','glow'].includes(station)?detailShin:
        ['wrist','drive'].includes(station)?rigs[0].elbow:station==='lid'?rigs[1].elbow:trunk
      reviewCamera.layers.set(station==='flankMount'?16:station==='fork' && hasHip?15:station==='concave' && hasSeat?17:['seat','retainer','reach','glenoid','rearGuide'].includes(station) && hasSeat?14:station==='drive'?13:anchor===detailShin?12:0)
      const focus=anchor.localToWorld(new V(u,v,w))
      const rotation=anchor.getWorldQuaternion(new Q())
      reviewCamera.aspect=C.aspect
      reviewCamera.fov=36
      reviewCamera.updateProjectionMatrix()
      reviewCamera.position.set(0,0,range*z*Math.max(1,1.6/C.aspect))
        .applyEuler(new T.Euler(alt+y,az+x,0,'YXZ')).applyQuaternion(rotation).add(focus)
      reviewCamera.up.set(0,1,0).applyQuaternion(rotation)
      reviewCamera.lookAt(focus)
      print38(S,reviewCamera)
    }else if(detail){
      const focus=detailShin.localToWorld(new V(0,-1.67,.12))
      const orientation=detailShin.getWorldQuaternion(new Q())
      const distance=6.8*z*Math.max(1,1.12/C.aspect)
      closeCamera.aspect=C.aspect
      closeCamera.fov=36
      closeCamera.updateProjectionMatrix()
      closeCamera.position.set(0,0,-distance).applyEuler(new T.Euler(y+.18,x-.42,0,'YXZ')).applyQuaternion(orientation).add(focus)
      closeCamera.up.set(0,1,0).applyQuaternion(orientation)
      closeCamera.lookAt(focus)
      print38(S,closeCamera)
    }
    return current
  }
  `
  const html=file('src/index.html').replace('</html>',
    '<style>header,footer,#multi,#views{display:none!important}#splash{background:#050920}</style></html>')
    .replaceAll('orbit.svg','../../orbit.svg')
  await writeFile(dir+'/index.html',html)
  await writeFile(dir+'/orbit.js',three+'\n;\n'+player+'\n;'+bridge)
  versions.push({tag,rev,hasSockets:player.includes("'Glenoid liner'")})
}
await writeFile('dist/compare.html',(await readFile('src/compare.html','utf8'))
 .replace('__VERSIONS__',JSON.stringify(versions)))
console.log('compare.html',versions)
