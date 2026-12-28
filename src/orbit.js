function notifyFailure52(){const msg=document.querySelector('#splash span');if(msg)msg.textContent='Unable to load 3D. Please use a browser with WebGL enabled.'}
window.addEventListener('error',notifyFailure52)

const T=THREE,V=T.Vector3,pi=Math.PI,S=new T.Scene,root=new T.Group;S.add(root)

let K=0x171725,N=0x29394c,D=0x3f5263,B=0x667990,W=0xd0d4d1,H=0xded7e0,M=0xa59db0,A=0xa13921,O=0xe27024,G=0xeeae52,R=0x912521,steel=0x776e82

let materials=new Map(),inkmat=new Map()

function put(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}

function group(p,n,...args){let m=put(p,new T.Group,...args);m.name=n;return m}

function obj(p,g,c,x=0,y=0,z=0,edge=34){

 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,metalness:.29,roughness:.56,side:T.DoubleSide}))

 let m=put(p,new T.Mesh(g,materials.get(c)),x,y,z)

 if(edge){let lines=new T.EdgesGeometry(g,edge);if(lines.attributes.position.count)put(m,new T.LineSegments(lines,outline(K)))}

 return m}

function outline(c){if(!inkmat.has(c))inkmat.set(c,new T.LineBasicMaterial({color:c}));return inkmat.get(c)}

function line(p,c,...v){return put(p,new T.Line(new T.BufferGeometry().setFromPoints(v.map(a=>new V(...a))),outline(c)))}

function geo(v,idx){let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setIndex(idx);g.computeVertexNormals();return g}

function face(p,c,...v){let idx=[];for(let i=1;i<v.length-1;i++)idx.push(0,i,i+1);return obj(p,geo(v,idx),c,0,0,0,0)}

function box(p,c,x,y,z,w,h,d,e=35){return obj(p,new T.BoxGeometry(w,h,d),c,x,y,z,e)}

function rod(p,c,a,b,r,t=r,n=16,e=34){let u=new V(...a),v=new V(...b),m=obj(p,new T.CylinderGeometry(t,r,v.distanceTo(u),n),c,...u.clone().lerp(v,.5).toArray(),e);m.quaternion.setFromUnitVectors(new V(0,1,0),v.sub(u).normalize());return m}

function disc(p,c,x,y,z,r,h,n=40){return rod(p,c,[x,y,z-h/2],[x,y,z+h/2],r,r,n)}

function plate(p,c,x,y,z,w,h,d,b=.04){

 let a=w/2,l=h/2;b=Math.min(a*.82,l*.81,b)

 let sh=new T.Shape([[-a+b,-l],[a-b,-l],[a,-l+b],[a,l-b],[a-b,l],[-a+b,l],[-a,l-b],[-a,-l+b]].map(v=>new T.Vector2(...v)))

 return obj(p,new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}),c,x,y,z-d/2,24)}

function loft(p,c,rows,n=12,k=.7,edge=28){

 let v=[],idx=[]

 for(let [j,[y,w,d,z=0,x=0]] of rows.entries())for(let i=0;i<n;i++){

 let a=(i+.5)*2*pi/n,f=t=>Math.sign(t)*Math.pow(Math.abs(t),k),h=j*n+i,b=j*n+(i+1)%n

 v.push([x+w*f(Math.sin(a)),y,z+d*f(Math.cos(a))])

 if(j)idx.push(h-n,b-n,h,b-n,b,h)}

 let t=v.length-n;if(p.name!="Forearm"||rows[0][0]>-1)for(let i=1;i<n-1;i++)idx.push(0,i+1,i,t,t+i,t+i+1)

 let g=geo(v,idx);if(n<=16){g=g.toNonIndexed();g.computeVertexNormals()}return obj(p,g,c,0,0,0,edge)}

function trace(p,c,pts,rs,n=12){

 let vs=[],idx=[],axis=new V(0,0,1)

 for(let j=0;j<pts.length;j++){

 let dir=new V(...pts[Math.min(j+1,pts.length-1)]).sub(new V(...pts[Math.max(j-1,0)])).normalize()

 let u=axis.clone().cross(dir).normalize();axis=dir.clone().cross(u).normalize()

 for(let i=0;i<n;i++){let a=i*2*pi/n,b=n*j+i,h=j*n+(i+1)%n

 vs.push(new V(...pts[j]).addScaledVector(axis,rs[j]*Math.cos(a)).addScaledVector(u,rs[j]*Math.sin(a)).toArray())

 if(j)idx.push(b-n,h-n,b,h-n,h,b)}}

 let g=geo(vs,idx);return obj(p,g,c,0,0,0,29)}

function hatch14(g,warm,seed=0){

 let dark=warm?'#693515':'#182937',light=warm?'#ffe299':'#d7dfec'

 function route(p,weight=3){

 for(let pass=1;pass>=0;pass--){

 g.beginPath()

 for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i]+pass*3,p[i+1]+pass*4)

 g.lineWidth=weight;g.strokeStyle=pass?light:dark;g.globalAlpha=pass?.42:.9;g.stroke()

 }g.globalAlpha=1}

 function slot(x,y,w,h){

 g.fillStyle=dark;g.fillRect(x,y,w,h)

 g.fillStyle=light;g.globalAlpha=.64;g.fillRect(x+3,y+3,w-6,h-6);g.globalAlpha=1}

 g.save()

 if(seed%2){g.translate(1024,0);g.scale(-1,1)}

 route([0,317,161,317,161,281,221,281,221,103,265,103,265,0])

 route([0,329,171,329,171,294,231,294,231,115,279,115,279,0],2)

 route([140,1024,140,856,275,856,275,813,367,813,367,631,424,585,424,355,354,302,354,0])

 route([1024,732,773,732,773,818,662,818,662,974,636,974,636,1024])

 route([1024,207,827,207,827,251,702,251,702,427,655,471,655,579,916,579,916,530,1024,530])

 route([426,423,561,423,561,392,599,392,599,259,701,259])

 route([366,635,599,635,621,652,621,787,365,787])

 route([140,857,140,705,0,705])

 slot(723,277,58,137);slot(730,388,43,12);slot(469,666,116,74)

 for(let [x,y] of [[174,157],[825,611],[276,475],[120,898],[398,91],[795,854]]){

 slot(x,y,10,61);slot(x+17,y,9,42)

 }

 for(let [x,y] of [[270,716],[704,754],[548,210]]){

 g.fillStyle=dark;g.fillRect(x,y,89,41)

 for(let j=0;j<7;j++){g.fillStyle=warm?'#e7a443':'#75899a';g.fillRect(x+3+j*12,y+3,9,31)}

 }

 g.setLineDash([7,12]);route([402,411,402,571,343,616,343,704],4);g.setLineDash([])

 for(let [x,y] of [[372,32],[569,413],[150,835],[577,751],[440,559],[758,752],[690,557],[806,228],[285,840],[603,651]]){

 g.strokeStyle=dark;g.lineWidth=3;g.beginPath();g.arc(x,y,5.2,0,7);g.stroke()}

 g.restore()

}

const skins14=new Map()

function enamel14(col,k){

 let key=col+'-'+k

 if(skins14.has(key))return skins14.get(key)

 let can=document.createElement('canvas');can.width=can.height=1024

 let ctx=can.getContext('2d')

 ctx.fillStyle='#'+col.toString(16).padStart(6,'0');ctx.fillRect(0,0,1024,1024)

 hatch14(ctx,col>0x976020,k)

 let map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8

 let mat=new T.MeshStandardMaterial({map,roughness:.69,metalness:.17,side:T.DoubleSide})

 skins14.set(key,mat);return mat

}



const head=group(root,'Helmet & mask',0,3.765,.292)

loft(head,D,[[-.44,.56,.284,-.002],[-.33,.799,.421,.032],[.035,.785,.632,.011],[.18,.78,.718,-.08],[.47,.658,.666,-.07],[.677,.406,.457,-.079],[.736,.16,.207,-.08]],32,.87)

// The helmet pitches above the level docking flange.
rod(head,N,[-.315,0,0],[.315,0,0],.53,.53,40,0)

const crest=group(head,'Crown')

let crestRows=[[.158,.838,.056],[.413,.771,.129],[.61,.562,.173],[.726,.275,.19],[.765,-.13,.18],[.689,-.426,.126],[.57,-.537,.052]]

for(let i=1;i<crestRows.length;i++){

 let [a,b,c]=crestRows[i-1],[d,e,f]=crestRows[i]

 face(crest,i==1?0xd59243:G,[-c,a,b],[c,a,b],[f,d,e],[-f,d,e]);for(let s of [-1,1]){

 face(crest,O,[s*c,a,b],[s*f,d,e],[s*f,d-.085,e-.112],[s*c,a-.085,b-.112])

 line(crest,K,[s*c,a,b],[s*f,d,e])}}

line(crest,A,[-.129,.414,.772],[.129,.414,.772])

for(let s of [-1,1]){

 let side=group(head,'Mask');side.scale.x=s

 let f=(c,...pts)=>face(side,c,...pts),l=(...pts)=>line(side,K,...pts)

 let temple=[.52,.044,.564],nose=[0,.1,.797],tip=[.089,-.18,.881],jaw=[.32,-.477,.679],cheek=[.41,-.209,.689],brow=[.284,.364,.69],outer=[.486,.108,.591],inner=[.061,.098,.797],bottom=[.158,.026,.778],corner=[.366,.05,.69]

 f(H,nose,[.14,.086,.784],cheek,jaw,[0,-.533,.699])

 f(0xc0baca,[.135,.105,.78],outer,temple,cheek,[.146,-.083,.773])

 f(0x9c96a7,temple,[.557,-.192,.486],[.433,-.444,.515],jaw,cheek)

 f(M,jaw,[.433,-.444,.515],[.213,-.59,.49],[0,-.528,.663])

 f(D,[.011,.118,.802],[.107,.328,.757],[.236,.468,.703],[.365,.44,.661],[.531,.237,.56],[.539,.166,.544],outer)

 f(0x535c74,[.026,.134,.799],[.12,.348,.721],[.324,.47,.608],[.542,.321,.512],outer,brow)

 f(H,[.031,.111,.803],brow,outer,[.385,.164,.713],[.174,.162,.793])

 f(0xb7acbc,[.031,.111,.803],[.211,.181,.772],brow)

 f(K,[.018,.104,.814],[.174,.171,.795],[.356,.176,.704],[.492,.112,.61],[.376,.034,.689],[.141,.016,.789])

 f(0x83972c,[.062,.086,.818],[.191,.132,.808],[.365,.155,.728],[.431,.115,.683],[.339,.073,.726],[.16,.048,.801])

 l([.013,.102,.824],[.185,.164,.809],[.356,.173,.71],outer)

 l([.175,.161,.796],brow,outer,temple,cheek,jaw)

 l([.179,.03,.793],[.157,-.089,.791],[.269,-.16,.765],[.354,-.314,.711])

 f(s>0?0xbab3bd:0xe3dce2,[0,.1,.815],[.046,.088,.818],tip,[0,-.167,.917])

 f(0x988da0,[.046,.088,.818],[.098,.058,.785],[.128,-.14,.798],tip)

 f(steel,[0,-.167,.917],tip,[.128,-.14,.798],[.055,-.212,.81],[0,-.211,.823])

 l([.046,.095,.832],tip,[0,-.167,.917])

 f(0xcac3cf,[0,-.199,.823],[.151,-.203,.791],[.236,-.285,.763],[.205,-.493,.755],[0,-.526,.782])

 f(0xb5b0c4,[.205,-.493,.755],[.236,-.285,.763],[.32,-.371,.683],[.308,-.482,.675],[.184,-.626,.682])

 f(0xd3cdd8,[0,-.475,.795],[.201,-.451,.76],[.205,-.493,.755],[.184,-.626,.682],[0,-.626,.707])

 f(0x85869e,[0,-.626,.707],[.184,-.626,.682],[.308,-.482,.675],[.213,-.59,.49],[0,-.642,.508])

 l([0,-.626,.71],[.184,-.626,.684],[.308,-.482,.68],[.32,-.371,.686],[.23,-.284,.77])

 f(K,[0,-.298,.827],[.116,-.302,.81],[.172,-.336,.798],[.12,-.326,.807],[0,-.326,.825])

 f(0x9c97ac,[0,-.353,.819],[.096,-.355,.803],[.142,-.375,.796],[0,-.373,.82])

 line(side,steel,[0,-.414,.81],[.079,-.417,.8])

 f(B,[.468,.158,.614],[.622,.366,.404],[.734,.134,.21],[.862,-.469,.061],[.444,-.532,.481],[.411,-.207,.691])

 f(D,[.734,.134,.21],[.765,.027,-.382],[.826,-.498,-.392],[.862,-.469,.061])

 f(N,[.862,-.469,.061],[.826,-.498,-.392],[.47,-.613,-.206],[.444,-.532,.481])

 l([.468,.158,.615],[.41,-.209,.694],[.444,-.532,.484],[.862,-.469,.065],[.734,.134,.215])

 for(let j=0;j<4;j++)line(side,N,[.62+j*.014,-.18-j*.054,.405],[.77+j*.015,-.188-j*.054,.168])

 let pts=[[.61,.19,.015],[.798,.228,.017],[1.133,.378,.038],[1.446,.615,.092],[1.644,.889,.14],[1.688,1.204,.193],[1.523,1.516,.276]]

 let rad=[.224,.193,.168,.139,.108,.069,.001]

 trace(side,0xe17d33,pts,rad,16)

 rod(side,A,[.588,.19,.013],[.773,.231,.014],.261,.245,24)

 for(let i=0;i<6;i++){

 let a=pts[i],b=pts[i+1],u=new V(...a),v=new V(...b)

 let tangent=new V(...pts[Math.min(i+1,6)]).sub(new V(...pts[Math.max(i-1,0)])).normalize()

 let ax=new V(0,0,1).cross(tangent).normalize(),ay=tangent.clone().cross(ax)

 let ring=d=>Array.from({length:25},(_,j)=>new V(...a).addScaledVector(ax,Math.sin(j*pi/12)*d).addScaledVector(ay,Math.cos(j*pi/12)*d).toArray())

 rod(side,0xb14a22,u.clone().addScaledVector(tangent,-.009).toArray(),u.clone().addScaledVector(tangent,.009).toArray(),rad[i]+.003,rad[i]+.003,20,0);line(side,A,...ring(rad[i]+.006));line(side,0x6d2916,...ring(rad[i]+.003))

 

 line(side,A,[a[0],a[1],a[2]+rad[i]],[b[0],b[1],b[2]+rad[i+1]])}

}

const trunk=group(root,'Torso')

let waist16=loft(trunk,A,[[-.225,.91,.49,.21],[.11,1.052,.526,.21],[.905,1.052,.526,.21],[1.046,.93,.618,.162]],20,.33)
const neck15=group(trunk,'Neck well'),doors15=[]

plate(neck15,N,0,2.03,-1.608,3.22,1.866,.092,.12)

// Through-bores in the red front wall leave the four cylinders seated
// directly on the dark structural bulkhead behind it.
const chestWall=new T.Shape()
const hw=1.59,hh=.7055
chestWall.moveTo(-hw+.076,-hh)
for(const [x,y] of [[hw-.076,-hh],[hw,-hh+.076],[hw,hh-.076],[hw-.076,hh],[-hw+.076,hh],[-hw,hh-.076],[-hw,-hh+.076]])chestWall.lineTo(x,y)
chestWall.closePath()
for(const s of [-1,1])for(const [x,y] of [[.18,2.012],[.185,2.495]]){
 const hole=new T.Path()
 hole.absarc(x*s,y-1.99,.079,0,2*pi,true)
 chestWall.holes.push(hole)
}
obj(neck15,new T.ExtrudeGeometry(chestWall,{depth:.132,curveSegments:16,bevelEnabled:false}),A,0,1.99,.797,24).name='Sternum wall'


// Stationary yaw bearing below the flight deck. The mast never enters the waist.
const yaw51=group(trunk,'Waist pivot',0,0,.025)
for(let [a,b,r,c] of [[1.046,1.1,.446,N],[1.1,1.119,.425,O],[1.119,1.218,.391,D],[1.218,1.24,.408,G],[1.24,1.271,.454,N]])
 rod(yaw51,c,[0,a,0],[0,b,0],r,r,32)
for(let j=0;j<12;j++){let k=group(yaw51,'Index mark');k.rotation.y=j*pi/6;box(k,j%3?B:G,0,1.17,.39,.052,.039,.009)}
// The head carries its own short propulsion pack. Both seats are open at the centre.
const cradle58=group(neck15,'Lower neck cradle',0,1.271,-.196)
const carrier58=group(neck15,'Head flight pack')
const shoe58=group(carrier58,'Docking flange')
function band58(parent,y0,y1,inner,outer,c){
 const profile=[[inner,y0],[outer,y0],[outer,y1],[inner,y1],[inner,y0]]
 obj(parent,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),40),c,0,0,0,0)
}
band58(cradle58,.0645,.078,.223,.331,N)
band58(cradle58,.078,.19,.259,.301,D)
band58(cradle58,.19,.207,.259,.316,O)
band58(cradle58,.207,.2369,.259,.325,N)
for(let i=0;i<8;i++){
 const shoe=group(cradle58,'Seat rib');shoe.rotation.y=i*pi/4
 plate(shoe,i%2?D:B,0,.127,.316,.077,.109,.04,.015)
}
// The inner plug stays engaged when the helmet lifts slightly for the flight pose.
band58(shoe58,-.5629,-.534,.224,.316,D)
band58(shoe58,-.534,-.521,.224,.31,G)
band58(shoe58,-.521,-.496,.224,.299,N)
band58(shoe58,-.636,-.563,.224,.245,N)
band58(shoe58,-.651,-.636,.224,.239,O)
rod(shoe58,N,[0,-.651,0],[0,-.643,0],.224,.224,32,0)
rod(carrier58,D,[0,-.641,0],[0,-.478,0],.217,.217,32,0)
rod(carrier58,N,[0,-.493,0],[0,-.44891,0],.268,.267,32,0)
for(let j=0;j<12;j++){
 const key=group(carrier58,'Pitch housing');key.rotation.y=j*pi/6
 box(key,j%3?B:O,0,-.472,.265,.066,.027,.009,0)
}
const jets58=[]
for(const sx of [-1,1])for(const sz of [-1,1]){
 const bell=group(shoe58,'Lift nozzle',sx*.114,-.651,sz*.094)
 for(const [a,b,r,t,c] of [[0,.021,.049,.042,N],[.021,.033,.046,.046,O],[.033,.065,.041,.061,B],[.065,.071,.062,.062,N],[.071,.072,.051,.051,K]]){
  rod(bell,c,[0,-a,0],[0,-b,0],r,t,16,0)
 }
 const jet=group(bell,'Lift exhaust',0,-.073,0)
 for(const [r,h,c,opacity] of [[.063,.65,0x1674ff,.36],[.045,.54,0x43d5ff,.78],[.028,.413,0xf2ffff,1]]){
  const mat=new T.MeshBasicMaterial({color:c,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})
  put(jet,new T.Mesh(new T.ConeGeometry(r,h,12),mat),0,h/2,0)
 }
 jets58.push({jet,sx,sz})
}
for(let s of [-1,1]){

 let jamb=group(neck15,'Throat frame');jamb.scale.x=s*.91

 plate(jamb,D,1.719,2.587,-.204,.314,.491,2.356,.082)
 plate(jamb,D,1.719,1.798,-1.276,.314,1.1,.204,.056)
 plate(jamb,B,1.719,2.303,-.25,.233,.076,1.879,.023)

 for(let z of [-1.34,-1.136]){

 rod(jamb,N,[1.655,1.229,z],[1.655,2.82,z],.071)

 rod(jamb,G,[1.655,2.46,z],[1.655,2.76,z],.08)

 }

 for(let j=0;j<3;j++){

 let door=group(jamb,'Sliding neck cover',.269+j*.522,3.153-.073*j,-.36)

 let surface=group(door,'Slat');surface.rotation.x=-pi/2

 plate(surface,j==0?B:D,0,0,0,.532,2.264,.058,.04)

 plate(surface,N,0,-.994,.035,.391,.121,.011,.02)

 for(let k=0;k<4;k++)box(surface,k==0?G:B,-.128+.086*k,-.995,.044,.049,.084,.006,0)

 line(surface,K,[-.265,-.55,.031],[.053,-.55,.031],[.053,.172,.031],[.261,.264,.031])

 doors15.push({door,j})

 }

}

const abRig=group(trunk,'Abdominal assembly'),ribs10=[],redCells=[]

abRig.scale.setScalar(.795);abRig.position.y=.071

const apron=group(abRig,'Waist carriage')

const retract42=[],shutters=[],flares=[]

function keyed(n,pts){

 if(n<=pts[0][0])return pts[0][1]

 for(let j=1;j<pts.length;j++)if(n<=pts[j][0]){

 let [a,x]=pts[j-1],[b,y]=pts[j];return x+(y-x)*(n-a)/(b-a)}

 return pts.at(-1)[1]

}

const lensGlass=new T.ShaderMaterial({

side:T.DoubleSide,uniforms:{ignite:{value:0}},

vertexShader:`varying vec2 st; varying vec3 eye,norm;

void main(){st=uv;vec4 p=modelViewMatrix*vec4(position,1.);eye=-p.xyz;norm=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,

fragmentShader:`varying vec2 st;varying vec3 eye,norm;uniform float ignite;

float tri(vec2 p){

 vec2 f=fract(p);vec2 id=floor(p);

 return fract(sin(dot(id,vec2(12.31,71.73))+step(1.,f.x+f.y)*9.7)*147.23);

}

void main(){

 vec3 e=normalize(eye),n=normalize(norm);

 if(dot(e,n)<0.)n=-n;

 vec3 r=reflect(-e,n);

 vec2 q=st+vec2(.046*r.x,.033*r.y);

 vec2 cut=vec2(5.1*q.x+1.83*q.y,2.4*q.y-1.06*q.x);

 float facets=tri(cut)*.7+tri(vec2(cut.x*.8-cut.y*.75,cut.y+.28*cut.x))*.3;

 float edge=smoothstep(.0,.105,min(st.y,1.-st.y))*smoothstep(.0,.045,min(st.x,1.-st.x));

 float pool=exp(-pow(abs(q.y-.295)*4.,2.)-pow(abs(q.x-.47)*1.84,2.));

 vec3 ruby=mix(vec3(.038,.0003,.005),vec3(.51,.001,.018),.26+.66*facets);

 ruby*=.44+.57*pow(abs(dot(n,e)),2.);

 ruby+=vec3(.62,.006,.021)*pool*(.32+facets);

 ruby+=vec3(.34,.006,.018)*smoothstep(.63,.86,facets)*smoothstep(.19,.46,1.-q.y);

 ruby*=.19+.81*edge;

 ruby*=vec3(1.,.53,.84)*(.74+.36*facets);

 ruby+=vec3(.64,.008,.038)*pow(max(.0,facets),4.)*edge;

 ruby+=vec3(.89,.245,.281)*(1.-smoothstep(.001,.034,abs(q.y-.64+.28*q.x)))*smoothstep(.41,.76,facets)*edge;

 float spec=pow(max(0.,dot(r,normalize(vec3(-.36,.7,.7)))),42.);

 float flash=pow(max(0.,dot(r,normalize(vec3(.59,.25,.86)))),118.);

 ruby+=vec3(1.,.62,.56)*spec*.82+vec3(.62,.111,.136)*flash;

 ruby+=vec3(.84,.062,.076)*exp(-abs(st.y-.82)*93.)*(.18+.62*facets);

 ruby+=ignite*vec3(.68,.025,.043)*edge*(.35+facets);

 gl_FragColor=vec4(ruby,1.);

 #include <colorspace_fragment>

}`})



let gleam=document.createElement('canvas');gleam.width=gleam.height=128

let ctx=gleam.getContext('2d'),flare=ctx.createRadialGradient(64,64,0,64,64,64)

for(let [t,c] of [[0,'#fff4ff'],[.23,'#ff91ffe6'],[.54,'#ff1be27a'],[1,'#ec00ff00']])flare.addColorStop(t,c)

ctx.fillStyle=flare;ctx.fillRect(0,0,128,128);let glow11=new T.CanvasTexture(gleam)

function fire(parent,x,y,z,w,h){

 let m=new T.Sprite(new T.SpriteMaterial({map:glow11,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))

 put(parent,m,x,y,z);m.scale.set(w,h,1);return m}

function arc11(p,r,y,h,a,b,col,th=.041){

 let verts=[],uv=[],idx=[],side=[]

 let N1=Math.ceil(44*(b-a))+1

 for(let j=0;j<4;j++)for(let i=0;i<=N1;i++){

 let u=i/N1,t=a+(b-a)*u,R1=r-(j>1?th:0)

 verts.push(R1*Math.sin(t),y+(j%2-.5)*h,R1*Math.cos(t));uv.push(u,j%2)

 if(i&&j==1){let k=i+N1+1;idx.push(i-1,i,k,i-1,k,k-1)}

 }

 let len=N1+1

 for(let i=0;i<N1;i++)for(let [j,k] of [[0,2],[2,3],[3,1]]){let a=i+j*len,b=i+k*len;side.push(a,a+1,b,a+1,b+1,b)}

 for(let i of [0,N1])side.push(i,i+len,i+len*2,i+len,i+len*2,i+len*3)

 let g=new T.BufferGeometry()

 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex([...idx,...side]);g.addGroup(0,idx.length,0);g.addGroup(idx.length,side.length,1);g.computeVertexNormals()

 let front=typeof col=='number'?new T.MeshStandardMaterial({color:col,metalness:.26,roughness:.42,side:T.DoubleSide}):col

 return put(p,new T.Mesh(g,[front,materials.get(A)]))

}

let yoke=group(apron,'Waist shield')

plate(yoke,0x364a68,0,-.843,-.106,1.66,1.678,.204,.072)

plate(yoke,0x445976,0,-.186,-.049,.981,.358,.116,.053)

plate(yoke,N,0,-.627,-.07,1.08,.338,.073,.055)

plate(yoke,B,0,-.631,-.024,.847,.183,.036,.022)

for(let s of [-1,1]){

 let side=group(yoke,'Trapezoidal casing');side.scale.x=s

 face(side,0x435777,[0,-.153,.063],[.491,-.153,.063],[.989,-.973,.065],[0,-.973,.065])

 line(side,N,[.351,-.157,.07],[.423,-.351,.07],[.273,-.578,.07],[.306,-.968,.07])

 plate(side,D,.488,-.267,.091,.117,.148,.064,.014)

 for(let j=0;j<11;j++){

 rod(side,B,[.586,-.083-j*.074,-.144],[1.058,-.083-j*.074,-.144],.034,.034,10,0)

 }

 let bank=group(abRig,'Folding rib bank');bank.scale.x=s

 let deck=group(bank,'Curved rib rail',0,0,-.222)

 let apronSide=group(apron,'Waist skirt');apronSide.scale.x=s

 plate(apronSide,B,.868,-.371,-.162,.286,.609,.132,.075).rotation.y=.363

 for(let j=0;j<3;j++){

 let y=0,r=[1.67,1.702,1.685][j]

 let tier=group(deck,'Ruby tier '+j,0,[.077,.491,.89][j],0)

 tier.scale.y=[.827,.827,.77][j]

 {

 let glass=group(tier,'Convex ruby lens')

 let verts=[],uv=[],idx=[],nu=64,nv=20

 for(let v=0;v<=nv;v++)for(let u=0;u<=nu;u++){

 let t=u/nu,q=v/nv,a=.044+.526*t,cy=2*q-1

 let radius=r+.084*Math.sqrt(Math.max(0,1-cy*cy))-.087*t*t

 verts.push(radius*Math.sin(a),y+cy*.195,radius*Math.cos(a)+.108*(1-t*t))

 uv.push(t+(j-1)*.061*Math.sin(pi*t),.5+.5*Math.asin(cy)/(pi*.5))

 let k=v*(nu+1)+u

 if(u&&v)idx.push(k-nu-2,k-nu-1,k,k-nu-2,k,k-1)

 }

 let g=new T.BufferGeometry()

 g.setAttribute('position',new T.Float32BufferAttribute(verts,3))

 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals()

 put(glass,new T.Mesh(g,lensGlass))

 for(let side of [-1,1]){

 let path=[]

 for(let i=0;i<=48;i++){

 let t=i/48,a=.041+.534*t,rr=r+.108-.087*t*t

 path.push(new V(rr*Math.sin(a),y+side*.221,rr*Math.cos(a)+.108*(1-t*t)))}

 obj(tier,new T.TubeGeometry(new T.CatmullRomCurve3(path),48,.024,8,false),G,0,0,0,0)

 }

 }

 for(let k=0;k<3;k++){

 let leaf=group(tier,'Retracting amber plate')

 let a=.039+.178*k

 arc11(leaf,r+.237,y,.391,a,a+.1778,k%2?0xe3822a:0xeb9138,.042)

 arc11(leaf,r+.24,y+.154,.011,a,a+.171,0xfabc65,.003)

 for(let h of [-1,1]){

 let x=(r+.241)*Math.sin(a+.014),z=(r+.241)*Math.cos(a+.014)

 box(leaf,A,x,y+.137*h,z,.01,.019,.01,0)}

 // Each belt cassette is keyed to a curved shutter. The shutter and
 // both guide shoes share one angular coordinate about the ruby tier.
 const cassette=group(leaf,'Side rib')
 for(let lane=0;lane<2;lane++){
   const theta=a+.04445+lane*.0889
   const link=group(cassette,'Side shutter')
   link.rotation.y=theta
   const radius=r+.237
   plate(link,0x532919,0,-.003,radius+.0082,.157,.229,.016,.008)
   const id=2*k+lane
   const z=radius+.0163
   // Upper intake, broad centre locking dogs, lower armoured returns.
   // The trim stays inside the width of its individual travelling shoe.
   if(j===2){
     plate(link,N,0,-.003,z+.008,.148,.212,.016,.021)
     for(let h=-1;h<=1;h++){
       const slat=box(link,id===0?G:B,0,.054*h,z+.027,.125,.025,.018)
       slat.rotation.x=-.27
     }
     box(link,O,0,-.098,z+.020,.085,.012,.008)
   }else if(j===1){
     const main=id===0||id===3
     plate(link,main?N:A,0,-.003,z+.012,.151,.232,.024,.022)
     if(main){
       disc(link,B,0,0,z+.031,.073,.014,12)
       disc(link,N,0,0,z+.046,.057,.016,12)
       disc(link,G,0,0,z+.059,.035,.010,6)
       for(const h of [-1,1])box(link,W,0,.092*h,z+.029,.061,.013,.01)
     }else{
       plate(link,id===1||id===4?O:0xf3932a,0,-.003,z+.032,.148,.189,.016,.02)
       box(link,N,0,-.006,z+.046,.147,.046,.012)
       box(link,G,0,-.006,z+.056,.146,.009,.008)
     }
   }else{
     plate(link,D,0,-.003,z+.009,.152,.209,.018,.017)
     plate(link,id%3===0?A:O,0,.016,z+.026,.145,.149,.016,.024)
     box(link,B,0,-.08,z+.026,.105,.016,.016)
     if(id%3===0){
       for(let h of [-1,0,1])box(link,K,h*.036,.016,z+.038,.014,.084,.008)
     }else{
       box(link,0xffba50,0,.055,z+.039,.094,.011,.01)
       disc(link,N,0,-.017,z+.04,.021,.012,8)
     }
   }

 }
 // The two lips engage a captive travelling rail behind the slats.
 for(const h of [-1,1])arc11(leaf,r+.1948,h*.181,.026,a,a+.1778,N,.015)
 shutters.push({leaf,j,k})

 }

 for(let z of [-1,1]){

 arc11(tier,r+.106,y+z*.221,.053,.043,.606,0xfaaa4b,.144)

 arc11(tier,r+.109,y+z*.242,.009,.046,.606,0x9b4626,.008)}

 const runner=group(tier,'Belt runner')
 for(const h of [-1,1]){
   arc11(tier,r+.161,h*.189,.032,.043,.606,D,.055)
   arc11(runner,r+.1795,h*.185,.026,.043,.604,B,.018)
 }
 shutters.push({leaf:runner,j,runner:true})
 arc11(tier,r+.151,y,.493,.574,.621,G,.063)

 let hub=group(tier,'Lens reflection',0,y,0)

 let sprite=fire(hub,0,0,r+.226,.781,.714)

 flares.push({sprite,hub,j,s})

 }

 // Clamped centre post and two returns from the abdominal frame.
 const post=group(deck,'Belt spine')
 plate(post,G,.031,.475,1.748,.060,1.213,.222,.018)
 for(const y of [.18,.78]){
   plate(post,N,.031,y,1.31665,.060,.11,.6409,.014)
 }
 for(const [i,y] of [.077,.491,.89].entries()){
   const radius=[1.67,1.702,1.685][i]+.035
   const edge=(radius-.023)*Math.tan(.043)-.0001
   for(const h of [-1,1])box(post,N,(.061+edge)/2,y+h*.221*(i===2?.77:.827),radius,edge-.061,.03,.046)
 }

 for(let j=0;j<3;j++){

 let block=group(bank,'Chest slide',.243,1.27+j*.341,1.59);abRig.parent.add(block);block.scale.x=s;block.position.y=1.27+j*.341;block.userData.side=s

 plate(block,0x622e24,-.0185,0,-.023,.433,.313,.088,.041)
 // A hollow knuckle captures the vertical hinge pin on each row.
 const knuckle=group(block,'Chest knuckle',.223,0,0)
 knuckle.rotation.x=-pi/2
 bearingRing(knuckle,D,-.096,.017,.025,.192,20)

 function vane31(cl,pts,z,t){

 let sh=new T.Shape(pts.map(v=>new T.Vector2(...v)))

 return obj(block,new T.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false}),cl,0,0,z,0)

 }

 vane31([0xe36310,0xfd8c16,0xffb233][j],[[-.226,-.133],[-.14,-.147],[.196,-.047],[.196,.092],[.174,.146],[-.22,.084]],.021,.057)

 vane31(0xffb444,[[-.214,.078],[.17,.144],[.208,.114],[.134,.105],[-.214,.052]],.078,.016)

 vane31(0x182333,[[-.09,-.097],[.191,-.024],[.191,.077],[-.09,.022]],.078,.01)

 for(let k=0;k<3+j;k++){

 let x=-.071+k*.235/(2+j)

 plate(block,0x796353,x,-.021+x*.201,.096,.019,.088,.016,.003)

 }

 vane31(0xe99733,[[-.222,-.116],[-.14,-.102],[-.112,-.045],[-.112,.027],[-.222,.046]],.078,.033)

 plate(block,N,-.182,-.021,.115,.052,.113,.012,.012)

 box(block,0xfec35c,-.182,-.011,.124,.025,.064,.009)

 disc(block,D,.168,-.095,.034,.025,.016,8)

  ribs10.push({block,j})

 }

 ribs10.push({bank,s})

}

function chestPivot(n){
 return 1.242+.532*clampAt(364,430,n)
}
function abdomen10(n){

 for(let part of neck15.children)if(part.name==='Throat frame')part.position.z=-.96*(1-clampAt(331,365))



 const store49=1-clampAt(526,570)
 const lift50=store49*.023
 abRig.position.y=.071+lift50
 waist16.position.y=lift50
 for(let c of trunk.children){
  if(c.name==='Hip armor'){
   let b=c.getObjectByName('Abdominal servo bank')
   b.position.set(1.289,.538+lift50,.011)
  }
 }
 let wide=clampAt(953,1014),exit=clampAt(1124,1168)

 let drift=keyed(n,[[1008,-.226],[1014,-.167],[1020,-.108],[1026,0],[1032,.068],[1035,.115],[1041,.212],[1047,.351],[1050,.432],[1056,.587],[1059,.664],[1094,.664],[1108,.676]])

 // Mechanical stop at the back of the shield. Both guides stay engaged.
 apron.position.z=1.625+.014*store49+.426*(wide-exit)
 const extension=(apron.position.z-.208)*abRig.scale.z-1.015-.1042
 for(const [tube,i] of apronTubes)tube.position.z=i*extension/4

 apron.rotation.x=0
 apron.position.y=-.151-(.035+drift*.115)*wide-.016*exit

 let open=keyed(n,[[1095,0],[1096,.072],[1098,.188],[1100,.348],[1102,.54],[1104,.78],[1105,.873],[1106,.943],[1108,1],[1137,1],[1669,1]])

 for(let {leaf,j,runner} of shutters)leaf.rotation.y=(runner?.27:.54)*clampAt(1095+j*1.5,1108+j*1.5,n)

 lensGlass.uniforms.ignite.value=clampAt(1097,1102)-clampAt(1103,1112)

 for(let {sprite,hub,j,s} of flares){

 hub.rotation.y=.086+.324*open

 sprite.material.opacity=keyed(n-j*1.5-(s<0?1:0),[[1095,0],[1096,.22],[1098,.62],[1101,1.214],[1104,1.05],[1106,.508],[1108,0]])*(j?.28:.42)}

 for(let {bank,s,block,j} of ribs10){

 if(bank){bank.position.set(0,0,.149);bank.rotation.y=0}

 if(block){

 let door21=1-clampAt(1167+j*2,1190+j*2)

 let angle21=door21*(j?1.56:1.34)

 block.rotation.y=block.userData.side*angle21

 block.position.x=block.userData.side*(.472-.223*Math.cos(angle21))

 block.position.z=chestPivot(n)+.223*Math.sin(angle21)

 }}

}

// Front bulkhead stops on the upper frame, clear of the turntable.
const bulk52=plate(trunk,N,0,2.154,.71,1.15,1.678,.134,.084)
bulk52.name='Upper bulkhead'

let pelvis15=group(trunk,"Pelvis");pelvis15.scale.set(.84,1,.86)

loft(pelvis15,B,[[-1.36,.37,.761],[-1.018,.37,.832],[-.617,.37,1.028],[-.046,.37,1.006]],20,.68)
loft(pelvis15,W,[[-.686,.354,.092,.67],[-.182,.36,.106,.70],[-.053,.37,.11,.735]],20,.64)
loft(trunk,D,[[-1.614,.288,.473,.459],[-1.258,.468,.545,.427],[-.193,.538,.575,.400],[-.013,.554,.676,.46]],10,.39)

// Match the sloping front facet of the pelvis with a flat-ended mounting block.
const apronBase=group(trunk,'Apron guide')
const apronTubes=[]
const facet=Math.cos(pi/10)**.39
const faceZ=y=>.400+.575*facet+((-.193-y)/1.065)*(.027-.030*facet)
const foot13=new T.Shape()
foot13.moveTo(-faceZ(-1.02)-.0001,-1.02)
foot13.lineTo(-faceZ(-.79)-.0001,-.79)
foot13.lineTo(-1.0149,-.79);foot13.lineTo(-1.0149,-1.02);foot13.closePath()
obj(apronBase,new T.ExtrudeGeometry(foot13,{depth:.28,bevelEnabled:false}),N,-.14,0,0,24).rotation.y=pi/2
for(const sign of [-1,1]){
 const guide=group(apronBase,'Apron cylinder',sign*.071,-.905,1.015)
 for(let i=0;i<5;i++){
   const tube=group(guide,'Apron barrel')
   const r=.067-.009*i
   bearingRing(tube,i===4?G:i%2?B:D,0,r-.007,r,.104,16)
   apronTubes.push([tube,i])
 }
}

for(let s of [-1,1]){

 let p=group(trunk,'Breastplate');p.scale.x=s

 function at(u,v,delta=0){

 let sy=Math.sin(v*pi),x=.511+u*(1.588+.268*sy)+.103*v+.097*Math.sin(u*pi)*v

 let y=.869+v*2.343+.118*u+.211*Math.sin(pi*u)*v-.267*v**5

 let z=1.414+.212*Math.sin(v*pi*.91)-.63*u**2.64-.751*v**4+.054*Math.sin(u*pi)+delta

 return [x,y,z]}

 p.userData.at=at

 let crest=group(trunk,'Collar fin');crest.scale.x=s

 // Stow the yoke aft while the upper deck slides past, then rotate to its stop.
 const mount=group(crest,'Pod trunnion',.58,2.996,-1.608)
 box(crest,N,.58,2.968,-1.608,.432,.01,.092)
 rod(mount,N,[-.217,0,0],[.217,0,0],.033,.033,16)
 for(let sg of [-1,1]){
  let a=sg*.217
  rod(mount,O,[a,0,0],[a+sg*.017,0,0],.03,.03)
  rod(mount,B,[a+sg*.017,0,0],[a+sg*.03,0,0],.019,.019,6)
 }
 plate(mount,D,0,.3165,0,.314,.567,.101,.035)
 for(let sg of [-1,1]){
  let g=group(mount,'Pod fork');g.scale.x=sg
  box(g,N,.17,.328,0,.033,.515,.101)
  box(g,B,.198,.304,0,.023,.318,.088)
  box(g,G,.211,.299,0,.007,.207,.026)
 }
 box(mount,N,0,.585,0,.346,.092,.32)
 box(mount,0xc87326,0,.636,0,.324,.01,.292)
 box(mount,B,0,.656109,0,.326,.03022,.313)
 const axle=group(mount,'Latch barrel',0,.585,0)
 rod(axle,D,[-.216,0,0],[.216,0,0],.077,.077)
 for(let sg of [-1,1]){
  rod(axle,O,[sg*.216,0,0],[sg*.232,0,0],.061,.061)
  rod(axle,N,[sg*.232,0,0],[sg*.243,0,0],.043,.043,8)
  rod(axle,G,[sg*.243,0,0],[sg*.251,0,0],.027,.027,6)
 }
 crest.userData.mount52=mount

 let hip=group(trunk,'Hip armor');hip.scale.x=s;hip.position.x=-s*.188

 plate(hip,B,1.052,-.408,.897,.051,.461,.12)

 let rear=group(hip,'Back armor',1.554,1.767,-1.679);rear.scale.set(.57,.89,.6)

 loft(rear,D,[[-.967,.62,.396],[-.51,.991,.51],[.796,1.052,.618],[1.238,.623,.276]],16,.67)

 for(let k=0;k<7;k++)plate(rear,N,0,-.411+k*.139,-.546,1.089,.093,.135)

}

for(let sign of [-1,1]){

 let half=group(root,sign==1?'Left':'Right');half.scale.x=sign

 let arm=group(half,'Shoulder',2.338,2.588,-.05);arm.rotation.z=.314;arm.rotation.x=-.025

 rod(arm,N,[-.51,0,0],[.51,0,0],.584,.589)



 loft(arm,O,[[-.548,.735,.705],[-.364,.867,.816],[.065,.897,.832],[.129,.9,.836]],20,.57,26)

 loft(arm,A,[[.129,.9,.836],[.151,.9,.836]],20,.57,28)

 // The two lips stop short of the travelling shoe. Heights are in cap space.
 loft(arm,G,[[.151,.9,.836],[.191,.893,.831],[.219,.848,.794]],20,.57,24)
 loft(arm,G,[[.475,.795,.756],[.502,.816,.775],[.589,.751,.683],[.773,.47,.512]],20,.57,24)
 const shoulderLip=group(arm,'Race shoulders')
 // Transition to a circular seat inside the armour on both cut faces.
 for(const [y,end] of [[.219,.227],[.475,.467]]){
  rod(shoulderLip,A,[0,y,0],[0,end,0],.769,.762,64,0)
 }

 loft(arm,A,[[-.897,.721,.639],[-.849,.717,.646],[-.813,.623,.589]],12,.49)

 rod(arm,N,[0,-.67,0],[0,-2.126,0],.541,.512)

 

 loft(arm,O,[[-1.625,.547,.533],[-1.46,.651,.603],[-1.04,.733,.686],[-.865,.688,.631]],24,.69,32)

 for(let side17 of [-1,1]){

 let b=group(arm,'Brachial shield',0,-1.027,0);b.rotation.y=side17<0?pi:0

 plate(b,A,0,0,.63,.893,.533,.152,.153)

 plate(b,0xe87a26,0,.025,.719,.831,.488,.051,.134)

 line(b,A,[-.41,.12,.746],[-.21,.12,.746],[-.11,.211,.746],[.35,.211,.746])

 plate(b,N,0,-.173,.751,.501,.12,.02,.035)

 box(b,G,.09,-.173,.765,.222,.048,.012)

 for(let x of [-.309,.309])disc(b,0x69351f,x,.03,.75,.035,.014,8)
 box(b,N,0,.011,.749,.508,.184,.006)
 for(let j=-1;j<=1;j++)flat42(b,j*.168,.011,.752,.168,.181,j?O:G,j?.116:.17,704+7*j,1+j)

 let cap=group(arm,'Elbow socket',side17*.606,-1.203,0);cap.rotation.y=side17*pi/2

 plate(cap,A,0,.169,0,.676,.601,.132,.142)

 plate(cap,O,0,.183,.071,.593,.568,.046,.115)

 disc(cap,N,0,0,.105,.244,.065,12);disc(cap,B,0,0,.15,.163,.031,12);disc(cap,G,0,0,.174,.088,.021,6)

 }

 let el=group(arm,'Forearm',0,-1.916,0);el.rotation.x=-.39;el.scale.set(.935,.919,.935)

 rod(el,A,[-.616,0,0],[.619,0,0],.514)

 rod(el,O,[.613,0,0],[.759,0,0],.389)

 // Cast forearm shells share one sampled surface of revolution

 let barrel=[[-2.142,.849,.833,.47],[-2.006,.948,.908,.62],[-1.872,1.018,.947,.732],[-1.654,1.071,.994,.817],[-1.383,1.084,1.014,.864],[-1.072,1.049,.981,.895],[-.788,.978,.936,.898],[-.63,.934,.886,.838],[-.458,.816,.774,.822],[-.253,.655,.61,.77]]

 function cast(j,t,a,extra=0){

 let row=barrel[j].map((u,i)=>{

 let v=barrel[j+1][i],prev=barrel[Math.max(0,j-1)][i],next=barrel[Math.min(9,j+2)][i]

 return .5*(2*u+(v-prev)*t+(2*prev-5*u+4*v-next)*t*t+(3*u-prev-3*v+next)*t*t*t)}),[y,w,d,p]=row

 let f=t=>Math.sign(t)*Math.pow(Math.abs(t),p)

 return [(w+extra)*f(Math.sin(a)),y,(d+extra)*f(Math.cos(a))]}

 for(let k=0;k<8;k++)for(let [lo,hi,col] of [[0,1,A],[1,3,O],[3,6,O],[6,7,A],[7,9,G]]){

 let vs=[],is=[]

 let xy=[]

 for(let j=lo*4;j<=hi*4;j++)for(let i=0;i<=12;i++){

 let a=pi*(k-.5+i/12)/4,l=vs.length

 vs.push(cast(Math.min(Math.floor(j/4),8),j===36?1:j%4/4,a))

 xy.push(((k%3)+i/12)/3,j/36)

 let slot16=j>=4&&j<=11&&Math.abs(Math.cos(pi*(k-.5+(i-.5)/12)/4))<.63

 let pocket42=lo===3&&[0,1,2,6,7].includes(k)&&i>2&&i<=10&&j>13&&j<=23
 if(i&&j>lo*4&&!slot16&&!pocket42)is.push(l-14,l-1,l,l-14,l,l-13)

 }

 let geom=geo(vs,is)

 geom.setAttribute('uv',new T.Float32BufferAttribute(xy,2))

 if(lo===3&&[0,1,2,6,7].includes(k)){
 let a=k*pi/4,dir=[Math.sin(a),0,Math.cos(a)]
 let at=(x,y)=>vs[(y-12)*13+x]
 for(let [j,y] of [13,16,20].entries())for(let h=0;h<2;h++){
 let split=[5,7,6][j],x=h?split:2,mw=h?10-split:split-2,z=[16,20,23][j],cell=[at(x,y),at(x+mw,y),at(x+mw,z),at(x,z)]
 let surface=(u,v)=>{let b=(y+v*(z-y))/4;return cast(Math.floor(b),b%1,pi*(k-.5+(x+mw*u)/12)/4)}
 for(let yy=y;yy<z;yy++)for(let xx=x;xx<x+mw;xx++)face(el,0x9f4923,at(xx,yy),at(xx+1,yy),at(xx+1,yy+1),at(xx,yy+1))
 sink42(el,cell,dir,[0xe48032,0xd87025,0xe78028][j],.16+.05*((j+h)%3),646+j*6+h*3+Math.min(k,8-k)*6,12,j+2*h,surface)
 }
 }
 let castMesh=obj(el,geom,col,0,0,0,36)

 castMesh.material=enamel14(col,k<4?0:1)

 if(lo==3||lo==7)line(el,A,...vs.slice(0,13))

 if(k%2)line(el,0x713521,...vs.filter((_,i)=>i%13==0))

 }

  for(let s of [-1,1])for(let j of [2,4,5]){

 let strip=group(el,'Forearm service louver')

 for(let k=0;k<4;k++)line(strip,A,cast(j,.11+.2*k,s*1.87,.004),cast(j,.11+.2*k,s*2.05,.004))

 }

 el.userData.cast15=cast

 for(let i=0;i<3;i++){

 let a=group(el,'Cuff trim',.553,-1.437-i*.129,.739);a.rotation.y=.592;box(a,A,0,0,0,.187,.033,.015)}

 let fist=group(el,'Fist',0,-2.118,0);fist.rotation.y=.87;fist.scale.setScalar(1.088)

 // Machined palm, opposed thumb and articulated phalanges

 rod(fist,D,[0,.006,0],[0,-.194,0],.435,.369,24)

 const pearl21=0xd7cddd,steel21=0x918ba6,edge21=0x45445c

 plate(fist,edge21,0,-.48,.012,1.063,.679,.513,.116)

 plate(fist,M,0,-.453,.236,1.094,.596,.13,.099)

 plate(fist,pearl21,0,-.338,.316,.992,.365,.069,.086)

 line(fist,steel,[-.452,-.301,.352],[-.19,-.301,.352],[-.122,-.38,.352],[.122,-.38,.352],[.19,-.301,.352],[.452,-.301,.352])

 plate(fist,edge21,0,-.262,.355,.27,.079,.014,.022)

 for(let k=-1;k<=1;k++)box(fist,k===0?O:G,k*.071,-.262,.365,.051,.029,.007)

 for(let side of [-1,1]){

 plate(fist,steel21,side*.284,-.475,-.242,.473,.576,.101,.08)

 plate(fist,M,side*.31,-.446,-.303,.352,.419,.043,.069)

 line(fist,edge21,[side*.15,-.393,-.327],[side*.366,-.49,-.327],[side*.436,-.476,-.327])

 disc(fist,edge21,side*.363,-.303,-.327,.031,.014,8)

 }

 plate(fist,N,0,-.48,-.262,.092,.381,.024,.026)

 for(let j=0;j<3;j++)box(fist,B,0,-.394-j*.078,-.279,.076,.025,.012)

 for(let side of [-1,1]){

 let panel=group(fist,'Thenar guard',.534*side,-.46,.07);panel.rotation.y=side*pi/2

 plate(panel,steel21,0,0,0,.344,.481,.03,.044)

 plate(panel,M,0,.029,.02,.279,.34,.02,.04)

 for(let k=0;k<3;k++)box(panel,edge21,0,.08-.047*k,.035,.156,.019,.008)

 disc(panel,edge21,0,-.132,.034,.044,.011,10)

 disc(panel,G,0,-.132,.043,.024,.008,6)

 }

 function pin21(g,width,r,thumb=false){

 let axle=group(g,'Bearing')

 if(thumb)axle.rotation.y=pi/2

 rod(axle,edge21,[-width*.48,0,0],[width*.48,0,0],r,r,16)

 for(let d of [-1,1]){

 let cap=group(axle,'Socket',d*width*.45,0,0);cap.rotation.y=d*pi/2

 disc(cap,steel21,0,0,.003,r*.88,.011,12)

 disc(cap,N,0,0,.012,r*.58,.008,10)

 disc(cap,0xb3a9bc,0,0,.018,r*.356,.004,6)

 }}

 function segment21(g,len,width,j){

 let end=j===2,mid=-len*.5

 let depth=[.251,.223,.196][j]

 plate(g,steel21,0,mid,0,width*.89,len-.094,depth,.046)

 plate(g,j===0?0xbcb3ce:0xc7bfd5,0,mid,.049,width,len-.068,depth*.76,.049)

 let z=.05+.38*depth

 plate(g,pearl21,0,mid,z+.009,width*.82,len-.124,.018,.036)

 line(g,steel,[-width*.36,mid+.026,z+.019],[-width*.2,mid+.004,z+.019],[width*.28,mid+.004,z+.019])

 plate(g,edge21,0,mid,-depth*.5-.004,width*.73,len-.157,.021,.026)

 for(let k of [-1,1])box(g,0x766f86,0,mid+k*(len-.157)*.215,-depth*.5-.017,width*.53,.014,.008)

 if(end)plate(g,M,0,-len+.036,.008,width*.81,.072,depth*.94,.027)

 pin21(g,width*.899,[.127,.105,.088][j])

 }

 for(let i=0;i<4;i++){

 let x=(i-1.5)*.286,L=[.462,.498,.47,.406][i],u=[.407,.435,.409,.354][i],v=[.306,.33,.31,.269][i],width=[.262,.268,.26,.233][i]

 let y=[-.804,-.83,-.812,-.756][i]

 plate(fist,steel21,x,-.601,.265,width+.009,.36,.157,.047)

 plate(fist,pearl21,x,-.599,.354,width-.014,.316,.05,.046)

 plate(fist,edge21,x,-.655,.385,width*.681,.111,.019,.022)

 plate(fist,G,x,-.65,.397,width*.491,.064,.01,.013)

 line(fist,steel,[x-.084,-.527,.382],[x-.062,-.501,.382],[x+.076,-.501,.382])

 let a=group(fist,'Digit '+i,x,y,.194),b=group(a,'Middle',0,-L,0),c=group(b,'Tip',0,-u,0)

 segment21(a,L,width,0);segment21(b,u,width*.954,1);segment21(c,v,width*.899,2)

 }

 let thumb=group(fist,'Thumb',-.422,-.346,-.239)

 pin21(thumb,.257,.139,true)

 plate(thumb,M,0,-.217,0,.282,.343,.259,.069)

 plate(thumb,pearl21,0,-.225,-.132,.229,.266,.048,.048)

 let t=group(thumb,'Thumb tip',0,-.422,0)

 pin21(t,.251,.117,true)

 plate(t,0xb6adc9,0,-.195,0,.256,.313,.233,.058)

 plate(t,pearl21,0,-.215,-.123,.216,.285,.047,.043)

 line(t,steel,[-.088,-.171,-.149],[-.051,-.198,-.149],[.085,-.198,-.149])

 plate(t,edge21,0,-.22,.118,.174,.202,.022,.031)

 let thigh=group(half,'Upper leg',.962,-1.073,-.015);thigh.scale.set(1.052,1.052,1.052);thigh.rotation.z=.223;thigh.rotation.x=-.23


 rod(thigh,N,[0,-.47,0],[0,-2.481,0],.356).name='Femoral core'

 let guard17=group(thigh,'Femoral shell')

 guard17.scale.set(.847,1,.852)

 loft(guard17,O,[[-2.043,.64,.665],[-1.864,.747,.816],[-.89,.764,.822],[-.664,.628,.627],[-.48,.427,.45]],14,.68,18)

 loft(guard17,A,[[-2.089,.652,.68],[-2.022,.683,.714],[-1.969,.701,.751]],14,.69)

 let top=[.035,-.669,.766],l=[-.51,-.911,.875],r=[.553,-.777,.833],mid=[.125,-1.014,.959],tip=[.085,-1.945,.888],p=[-.522,-1.661,.839],p2=[.583,-1.434,.855]

 let sides=[top,l,p,tip,p2,r,top]

 for(let j=0;j<6;j++){let a=sides[j],b=sides[j+1];face(guard17,O,a,b,[b[0],b[1],b[2]-.32],[a[0],a[1],a[2]-.32])}

 face(guard17,G,top,l,mid,r);for(let [h,quad] of [[0,[p,tip,mid,l]],[1,[tip,p2,r,mid]]]){
 let at=(x,y)=>new V(...quad[0]).lerp(new V(...quad[1]),x).lerp(new V(...quad[3]).lerp(new V(...quad[2]),x),y).toArray()
 let cuts=h?[0,.24,.71,1]:[0,.18,.54,.79,1]
 for(let j=0;j<cuts.length-1;j++){
 let a=cuts[j],b=cuts[j+1],cell=[at(0,a),at(1,a),at(1,b),at(0,b)]
 face(guard17,0x823a1c,...cell)
 sink42(guard17,cell,[0,0,1],h?G:0xe48b3c,.18+.058*((j+1)%3),839+j*6+9*h,14,j+h)
 }
 }

 line(guard17,A,l,top,r,p2,tip,p,l);line(guard17,A,l,mid,tip);line(guard17,A,mid,r)

 const pivot=group(thigh,'Upper knee axle',0,-2.409,0)
 rod(pivot,A,[-.72,0,0],[.72,0,0],.51)
 rod(pivot,N,[-.898,0,0],[.898,0,0],.093)
 rod(pivot,O,[.898,0,0],[.923,0,0],.428)
 rod(pivot,O,[-.938,0,0],[-.898,0,0],.221)

 rod(pivot,R,[.923,0,0],[.938,0,0],.314)

 rod(pivot,O,[.938,0,0],[.944,0,0],.215)

 let shin=group(thigh,'Greave',0,-2.409,0);shin.scale.set(.992,.992,.992);shin.rotation.x=.326

 // One fixed back casting with two lands for the planet shell.
 const casing=group(shin,'Greave housing')
 const front=group(casing,'Greave front')
 plate(front,D,0,-1.665,.86,1.446,2.15,.145,.135)
 plate(front,N,0,-1.72,.782,.64,1.93,.011,.08)
 const back=group(casing,'Greave back',0,-1.68,-.395)
 plate(back,D,0,0,.034,1.214,1.964,.102,.061)
 plate(back,N,0,0,-.022,1.094,1.71,.01,.052)
 plate(back,B,0,.206,-.032,1.024,1.116,.01,.047)
 // A recessed inspection grille and exposed transverse locking ways.
 const faceplate=group(back,'Calf service panel')
 plate(faceplate,D,0,.378,-.045, .966,.706,.0156,.061)
 plate(faceplate,K,0,.424,-.058,.827,.484,.01,.055)
 for(let j=-3;j<=3;j++){
   const x=j*.11
   plate(faceplate,j%2?N:B,x,.424,-.074,.069,.416-.014*Math.abs(j),.021,.026)
   plate(faceplate,j%3?D:O,x,.518,-.087,.036,.128,.005,.008)
 }
 plate(faceplate,B,0,.099,-.061,.84,.076,.016,.014)
 for(const k of [-1,1]){
   for(const x of [.31,.38])disc(faceplate,G,k*x,.099,-.074,.021,.01,8)
   box(faceplate,O,k*.16,.099,-.072,.18,.025,.006)
 }
 const latches=[]
 shin.userData.latch=()=>{
   for(const [jaw,k] of latches)jaw.position.x=k*(.221-.064*clampAt(909,924))
 }
 for(let j=0;j<4;j++)plate(back,K,0,-.449-j*.092,-.032,.894,.039,.01,.012)
 for(const s of [-1,1]){
  const land=group(back,'Calf landing',s*.303,0,0)
  // The toe slides across the lip of the standoff after landing.
  for(const k of [-1,1]){
    const stop=group(land,'Calf keeper',0,-.247,0)
    plate(stop,N,k*.184,0,-.049,.089,.202,.0236,.013)
    for(const y of [-.094,.094]){
      box(stop,B,k*.184,y,-.069,.089,.014,.016)
      box(stop,G,k*.213,y,-.081,.041,.014,.008)
    }
    const jaw=group(stop,'Calf latch')
    plate(jaw,D,0,0,-.09325,.053,.165,.0645,.009)
    plate(jaw,O,-k*.017,0,-.1446,.088,.151,.038,.014)
    disc(jaw,N,0,0,-.17,.024,.012,12)
    disc(jaw,G,0,0,-.18,.014,.008,6)
    latches.push([jaw,k])
  }
  for(const y of [-.119,-.363]){
    plate(land,0xcd6223,0,y,-.045,.26,.026,.0156,.011)
    box(land,G,0,y,-.056,.102,.015,.006)
  }

  for(const y of [-.772,.772])disc(back,G,s*.481,y,-.032,.023,.01,8)
  const wing=group(casing,'Greave spar',s*.682,-1.68,.631)
  // Box sections bridge the inspection frame to the front and rear walls.
  plate(wing,D,-s*.018,0,.05375,.049,1.86,.2053,.025)
  box(wing,N,-s*.111,0,-.93025,.061,1.79,.0213)
  for(const y of [-.38,.38])box(wing,N,-s*.06225,y,-.559,.0323,.169,.046)
  const cheek=group(wing,'Calf side shell',-s*.111,0,-.700)
  cheek.rotation.y=-s*pi/2
  plate(cheek,D,0,0,0,.439,1.93,.065,.05)
  plate(cheek,N,-s*.016,0,.039,.388,1.71,.013,.032)
  plate(cheek,B,0,.308,.056,.36,.95,.022,.064)
  for(let y of [-.37,-.52,-.67])
   plate(cheek,K,0,y,.054,.234,.084,.019,.022)
  for(let y of [-.83,.83]){
   plate(cheek,D,0,y,.038,.417,.128,.024,.03)
   box(cheek,O,0,y,.056,.313,.026,.012)
  }
  const web=group(wing,'Greave side plate',0,0,-.319)
  web.rotation.y=s*pi/2
  // Flanged inspection opening between the two uncut transverse spars.
  function rim(color,z,depth,w,h,u,v){
   const shape=new T.Shape(),hole=new T.Path()
   for(const [path,a,b] of [[shape,w/2,h/2],[hole,u/2,v/2]]){
     const c=.046
     path.moveTo(-a+c,-b);path.lineTo(a-c,-b);path.lineTo(a,-b+c)
     path.lineTo(a,b-c);path.lineTo(a-c,b);path.lineTo(-a+c,b)
     path.lineTo(-a,b-c);path.lineTo(-a,-b+c);path.closePath()
   }
   shape.holes.push(hole)
   obj(web,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),color,0,0,z,25)
  }
  rim(D,-.046,.064,.54,1.976,.432,1.156)
  rim(N,.018,.018,.501,1.524,.419,1.134)
  for(const k of [-1,1]){
    plate(web,B,0,k*.658,.041,.366,.112,.01,.016)
    for(const i of [-1,1])disc(web,G,.136*i,k*.658,.05,.022,.008,8)
    box(web,O,k*.228,0,.041,.016,.897,.01)
  }
  for(const h of [-.65,.65]){
    box(web,B,0,h,-.061,.555,.093,.03)
    box(web,N,0,h,-.0768,.534,.043,.0016)
  }
 }
 let kneecap=group(shin,'Knee vent',0,-.193,.677)

 loft(kneecap,N,[[-.384,.692,.268],[.257,.734,.301],[.374,.537,.186]],10,.49)

 // Recessed blue light on the back of the vent. The ribs stay opaque.
 const grille=plate(kneecap,K,0,.267,.29,.852,.213,.084,.077)
 grille.name='Patella backlight'
 const pixels=new Uint8Array(128*32*4)
 for(let j=0;j<32;j++)for(let i=0;i<128;i++){
   const x=(i+.5)/128-.5,y=(j+.5)/32-.5
   // Five ice-blue cores, with a broad falloff visible at full figure scale.
   const lobe=Math.cos(pi*x*.852/.12)**2
   const edge=Math.exp(-((x/.365)**10))
   const spill=edge*Math.exp(-((y/.32)**2))*(.6+.4*lobe)
   const core=edge*Math.exp(-((y/.205)**4))*lobe**.6
   const byte=v=>Math.round(255*Math.min(1,v))
   pixels.set([byte(.03*spill+.38*core),byte(.31*spill+.59*core),byte(spill+.88*core),255],4*(j*128+i))
 }
 const map=new T.DataTexture(pixels,128,32)
 map.magFilter=T.LinearFilter
 map.generateMipmaps=true
 map.minFilter=T.LinearMipmapLinearFilter
 map.needsUpdate=true
 const uv=grille.geometry.attributes.uv,pts=grille.geometry.attributes.position
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+pts.getX(i)/.852,.5+pts.getY(i)/.213)
 grille.material=grille.material.clone()
 grille.material.emissive.setHex(0xffffff)
 grille.material.emissiveIntensity=1.45
 grille.material.emissiveMap=map
 for(let j=0;j<6;j++)box(kneecap,D,-.3+.12*j,.268,.34275,.027,.148,.0215)

 face(shin,0x4d6074,[-.672,-.595,.934],[.672,-.595,.934],[.32,-1.236,.932],[0,-1.441,.979],[-.32,-1.236,.932])

 for(let s of [-1,1]){

 line(shin,N,[s*.67,-.584,.948],[s*.36,-1.277,.958],[s*.11,-1.449,.963],[s*.14,-2.69,.972])

 plate(shin,B,s*.51,-2.576,.886,.29,.146,.079)

 rod(shin,N,[s*.77,-1.12,.779],[s*.797,-2.421,.802],.066)}

 for(let sign of [-1,1]){

 line(shin,N,[sign*.253,-1.396,.967],[sign*.287,-2.43,.984],[sign*.427,-2.597,.988],[sign*.632,-2.597,.946])

 for(let j=0;j<5;j++)box(shin,N,sign*.448,-1.98-j*.077,.954+j*.006,.205,.035,.044,0)}

 plate(shin,B,0,-2.682,.954,1.255,.085,.071,.018)

 let boot=group(shin,'Split toe',0,-3.26,0);boot.rotation.x=-.096

 const ankle=group(shin,'Ankle fork')
 const anklePin=group(boot,'Ankle pin',0,0,.81)
 // Separate journals on the side walls leave the moving toe mechanism clear.
 for(const s of [-1,1]){
  const hub=group(anklePin,'Foot trunnion',s*.9876,0,0)
  hub.rotation.y=s*pi/2
  plate(hub,N,0,-.337,-.005,.298,.562,.01,.004)
  disc(hub,D,0,0,.014,.19,.028,32)
  disc(hub,G,0,0,.034,.178,.012,32)
  disc(hub,N,0,0,.103,.103,.126,32)
  const lug=group(ankle,'Ankle bearing',s*1.105,-3.26,.81)
  lug.rotation.y=s*pi/2
  const cheek=new T.Shape()
  cheek.absarc(0,0,.204,pi,2*pi,false)
  cheek.lineTo(.12,.41);cheek.lineTo(.11,.58)
  cheek.lineTo(-.11,.58);cheek.lineTo(-.12,.41);cheek.closePath()
  const hole=new T.Path()
  hole.absarc(0,0,.1055,0,2*pi,true);cheek.holes.push(hole)
  for(const y of [-.141,.141]){
    const socket=new T.Path()
    socket.absarc(0,y,.022,0,2*pi,true)
    cheek.holes.push(socket)
  }
  obj(lug,new T.ExtrudeGeometry(cheek,{depth:.102,bevelEnabled:false,curveSegments:24}),D,0,0,-.051,24)
  // Non-rotating pressure ring slides axially onto the foot rotor at rest.
  const brake=group(lug,'Ankle brake',0,0,-.059)
  const band=new T.Shape()
  band.absarc(0,0,.175,0,2*pi,false)
  const bore=new T.Path()
  bore.absarc(0,0,.109,0,2*pi,true);band.holes.push(bore)
  obj(brake,new T.ExtrudeGeometry(band,{depth:.012,bevelEnabled:false,curveSegments:20}),B,0,0,-.006,24)
  for(const y of [-.141,.141])disc(brake,G,0,y,.031,.02,.05,16)
  disc(lug,O,0,0,.061,.165,.02,24)
  disc(lug,B,0,0,.081,.115,.02,24)
  disc(lug,G,0,0,.098,.068,.014,8)
  plate(lug,N,0,.34,.064,.172,.25,.026,.026)
  disc(lug,O,0,.39,.087,.051,.02,12)
  // Box-section shoulders carry each cheek into the front spar.
  plate(ankle,D,s*.9395,-2.586,.832,.4328,.188,.205,.035)
  plate(ankle,B,s*.932,-2.588,.949,.352,.105,.029,.026)
 }
 let housing=group(boot,'Toe housing')

 plate(housing,N,0,-.332,-.701,1.953,.808,.577,.069)

 plate(housing,D,0,-.677,.45,1.98,.117,1.858,.044)

 plate(housing,N,0,.011,.469,1.975,.102,1.813,.042)

 for(let wall of [-.965,-.307,.307,.965])plate(housing,D,wall,-.338,.47,.025,.579,1.768,.011)

 for(let j of [-1,0,1]){

 plate(housing,B,j*.614,.087,1.001,.597,.097,.774,.046)

 box(housing,K,j*.614,.142,1.202,.434,.014,.062)

 for(let lane of [-1,1])box(housing,B,j*.614+lane*.11,-.603,.479,.072,.031,1.766)

 }

 rod(boot,D,[-.811,.048,-.665],[.811,.048,-.665],.232,.232,18)

 for(let i=-1;i<=1;i++){

 let q=group(boot,'Claw',i*.614,-.365,1.02);q.rotation.y=0

 loft(q,0xc0bbcb,[[-.21,.266,.588,.621],[-.134,.272,.596,.623],[.211,.27,.426,.464],[.289,.223,.268,.309]],10,.474)

 box(q,N,0,-.21625,.144,.328,.0125,.144)

 line(q,steel,[-.291,-.061,1.082],[0,.062,.963],[.291,-.061,1.082])}

 plate(boot,B,0,.1,.32,1.66,.082,.599,.036)

 for(let j=0;j<3;j++)box(boot,D,0,.181,.316+j*.223,1.352,.064,.064)

 let rack=group(half,'Orbital ribs',2.2,2.982,-.704)

 // Single carried spar and short, parallel clevis ears.
 let cradle47=group(rack,'Orbital cradle',.196,0,-.10)
 let pivot47=new V(.52,1.05,-.084),len47=pivot47.length()
 cradle47.quaternion.setFromUnitVectors(new V(0,1,0),pivot47.normalize())
 plate(cradle47,N,0,.44,0,.23,.953,.306,.068)
 for(let j of [-1,1]){
 plate(cradle47,0xb75425,0,.49,.156*j,.175,.748,.028,.035)
 box(cradle47,G,0,.50,.173*j,.046,.45,.009)
 plate(cradle47,D,0,len47-.201,.147*j,.168,.412,.086,.037)
 }
 disc(cradle47,N,0,0,0,.153,.412,18)
 for(let j of [-1,1])disc(cradle47,G,0,0,j*.217,.085,.022,8)
 

 rod(rack,G,[.72,1.07,-.483],[.72,1.07,.143],.118)

 for(let k=0;k<3;k++){

 let x=.137*k

 rod(rack,O,[x,.017,-.181],[x+.206,.781,-.273],.102,.007,9)

 }

 



 for(let j=0;j<3;j++){

 let path=new T.CatmullRomCurve3([[.72,1.07,-.32+j*.15],[1.89,1.01-.31*j,-.572],[3.077,.474-j*.96,-.993],[4.693-j*.317,-.93-1.748*j,-1.753],[5.691-j*.575,-2.52-2.05*j,-2.31]].map(v=>new V(...v)))

 for(let i=0;i<15;i++){

 let a=path.getPoint(i/15),b=path.getPoint((i+1)/15),radius=.052-.024*i/15

 rod(rack,i%2?0xb94b27:O,a.toArray(),b.toArray(),radius,i==14?.003:radius*.977,8,0)

 rod(rack,0x692b24,a.toArray(),a.clone().lerp(b,.134).toArray(),radius*1.35,radius*1.221,8,0)}

 }

}

for(let s of [-1,1]){

 let cradle=trunk.children.filter(t=>t.name=='Breastplate')[s<0?0:1]

 let pad=group(cradle,'Breastplate support',1.33,2.244,1.097)

 pad.rotation.y=.232;(root.userData.pad33??=[]).push(()=>{pad.position.y=2.244-.52*(1-clampAt(352,392))})

 // Two telescoping guides lock into the backing frame on lift-off.
 // Relief above the outer piston leaves a bay for the clavicle hinge.
 const pocket=new T.Shape([[-.64,-.601],[-.526,-.715],[.526,-.715],[.64,-.601],[.64,.069],[.299,.069],[.26,.108],[.26,.659],[.204,.715],[-.526,.715],[-.64,.601]].map(v=>new T.Vector2(...v)))
 obj(pad,new T.ExtrudeGeometry(pocket,{depth:.215,bevelEnabled:false}),D,0,0,-.6585,24)
 const shoe50=group(pad,'Chest crosshead')
 plate(shoe50,N,.05,-.022,.017,1.297,1.23,.104,.085)
 disc(shoe50,D,.069,-.194,.129,.227,.056,24)
 disc(shoe50,G,.069,-.194,.161,.166,.008,24)
 plate(shoe50,B,.05,-.022,.085,1.26,1.184,.032,.065)
 const rods50=[]
 for(let x of [-.361,.361]){
   const collar=group(pad,'Chest socket',x+.05,-.14,0)
   disc(collar,D,0,0,-.410,.228,.067,16)
   disc(collar,O,0,0,-.364,.199,.025,16)
   const beam=group(collar,'Chest piston',0,0,-.3515)
   for(let i=0;i<5;i++){
    const sleeve=group(beam,'Chest barrel')
    const r=.184-.027*i
    const path=new T.Shape()
    path.absarc(0,0,r,0,pi*2,false)
    const hole=new T.Path();hole.absarc(0,0,r-.021,0,pi*2,true);path.holes.push(hole)
    obj(sleeve,new T.ExtrudeGeometry(path,{depth:.274,bevelEnabled:false,curveSegments:9}),i==1?0xad5222:i%2?B:D,0,0,-.274,0)
    rods50.push([sleeve,i])
   }
   disc(shoe50,N,x+.05,-.14,-.053,.149,.036,16)
   for(let y of [-.358,.51]){
    plate(shoe50,D,x+.05,y-.14,.127,.247,.177,.052,.038)
    disc(shoe50,G,x+.05,y-.14,.159,.081,.012,12)
   }
 }
 root.userData.pad33.push(()=>{
  const fly50=clampAt(1482,1512)-clampAt(1534,1574)
  shoe50.position.z=fly50*.94
  for(let [sleeve,i]of rods50)sleeve.position.z=.274+(.2805+fly50*.94-.274)*i/4
 })

}



const detail16=[]

function decorate16(mesh,color,k){

 let g=mesh.geometry,pts=g.attributes.position,uv=[]

 for(let i=0;i<pts.count;i++){

 let x=pts.getX(i),y=pts.getY(i),z=pts.getZ(i)

 uv.push(.5+(x+z*.67)*.217,.4+y*.434)

 }

 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))

 mesh.material=enamel14(color,k)

}

decorate16(waist16,0xae4825,1)

for(let {door,j} of doors15){

 let panel=door.children[0]

 decorate16(panel.children[0],j==0?B:D,j%2)

 plate(panel,N,0,.763,.034,.406,.431,.008,.031)

 for(let b=0;b<5;b++)plate(panel,B,0,.614+b*.073,.044,.338,.041,.012,.012)

 for(let i of [-1,1])disc(panel,K,i*.202,j===0&&i<0?-.485:-.779,.034,.026,.009,8)

}

const vault16=group(neck15,'Dorsal return')

let deck16=group(vault16,'Service floor',0,1.303,-.729);deck16.rotation.x=-pi/2

decorate16(plate(deck16,D,0,0,0,2.924,1.572,.064,.133),0x465c71,0)

// The old deck ended 0.032 past the pivot centre. Carry the full
// front half of the upper flange on a keyed extension of that deck.
const toe13=group(vault16,'Waist bolster',0,1.303,.0571)
toe13.rotation.x=-pi/2
const apron13=new T.Shape()
apron13.moveTo(-.607,0);apron13.lineTo(-.501,-.221)
apron13.lineTo(-.32,-.397);apron13.lineTo(-.15,-.454)
apron13.lineTo(.15,-.454);apron13.lineTo(.32,-.397)
apron13.lineTo(.501,-.221);apron13.lineTo(.607,0);apron13.closePath()
obj(toe13,new T.ExtrudeGeometry(apron13,{depth:.0638,bevelEnabled:false}),D,0,0,-.0319,24)
for(const s of [-1,1]){
 disc(toe13,B,s*.402,-.152,.041,.052,.018,16)
 disc(toe13,G,s*.402,-.152,.058,.033,.016,6)
}
for(let s of [-1,1]){

 let rail=group(deck16,'Reel bed');rail.scale.x=s

 plate(rail,N,.802,.173,.065,.548,1.037,.055,.099)

 for(let i=0;i<3;i++){

 let x=.663+i*.143

 rod(rail,i==1?0xad4d29:B,[x,-.242,.168],[x,.652,.168],.055,.055,12)

 for(let v of [-.185,.513])rod(rail,D,[x,v,.168],[x,v+.084,.168],.069,.069,12)

 }

 plate(rail,0x182637,1.222,-.185,.036,.193,.777,.061,.033)

 for(let j=0;j<6;j++)box(rail,B,1.222,-.481+.114*j,.082,.139,.042,.035)

}

let reel16=group(vault16,'Return drum',0,2.569,-1.156)

rod(reel16,N,[-.517,0,0],[.517,0,0],.221,.221,24)

for(let i of [-1,1]){

 let x=i*.494

 rod(reel16,O,[x-.036,0,0],[x+.036,0,0],.251,.251,24)

 for(let j=0;j<6;j++){

 let a=j*pi/3

 rod(reel16,K,[x,.163*Math.sin(a),.163*Math.cos(a)],[i*.54,.163*Math.sin(a),.163*Math.cos(a)],.026)

 }

}

let leaves16=[]

for(let j=0;j<11;j++){

 let slat=group(vault16,'Rolling collar '+j)

 plate(slat,j==0?O:N,0,0,0,1.157,.119,.049,.022)

 plate(slat,j%3?0x526579:0x60728a,0,0,.031,.828,.095,.016,.014)

 for(let b of [-1,1]){

 box(slat,j==0?G:B,b*.5,0,.032,.085,.066,.015)

 rod(slat,K,[.426*b,.059,0],[.564*b,.059,0],.021,.021,10)

 }

 if(j%3==1)plate(slat,K,0,0,.042,.389,.032,.006,.009)

 leaves16.push(slat)

}

detail16.push(n=>{

 let rollout=clampAt(1142,1175),radius=.338,arc=pi*radius/2

 reel16.rotation.x=-rollout*4.47

 for(let [j,part] of leaves16.entries()){

 let t=.005+rollout*1.412-j*.132

 let turn=Math.min(pi/2,Math.max(0,t/radius))

 part.position.set(0,2.569+radius*Math.sin(turn)+Math.min(t,0),-1.156-radius*Math.cos(turn)+Math.max(0,t-arc))

 part.rotation.set(turn,pi,0)

 }

})

for(let [i,hip] of trunk.children.filter(m=>m.name=='Hip armor').entries()){

 let side=group(hip,'Abdominal servo bank',1.363,.552,-.276)

 side.rotation.y=pi/2;side.rotation.x=-.112;side.scale.set(.64,.699,.86)

 let mount=group(side,'Socket')

 decorate16(plate(mount,0x783320,0,0,0,1.04,1.113,.117,.112),0xa04426,0)

 plate(mount,N,.061,.008,.079,.657,.931,.061,.095)

 for(let j=0;j<3;j++){

 let x=-.123+.176*j

 rod(mount,j==1?0xc4672c:B,[x,-.367,.179],[x,.377,.179],.071,.071,16)

 for(let y of [-.376,.19])rod(mount,j==1?A:D,[x,y,.179],[x,y+.159,.179],.083,.083,12)

 }

 for(let k of [-1,1]){

 plate(mount,0xd3762a,-.376,k*.246,.088,.138,.458,.051,.028)

 for(let y of [-.132,.132])disc(mount,N,-.377,k*.246+y,.122,.036,.025,8)

 }

 // The torque ring is now on the moving pitch journal.
}
const hipMask16=group(yoke,'Pelvic carriage',0,-.996,.092)

const hipInk=0x172936,hipAlloy=0xb9c9db,hipTrim=0x547184

for(let s of [-1,1]){

 const side=group(hipMask16,'Pelvic side door')

 side.scale.x=s

 let frame=group(side,'Stepped cheek',.574,0,0)

 const contour=[[-.313,-.584],[.22,-.584],[.386,-.372],[.386,.41],[.23,.556],[-.26,.556],[-.318,.419]]

 let profile=new T.Shape(contour.map(p=>new T.Vector2(...p))),hole=new T.Path

 hole.absarc(-.052,-.183,.225,0,2*pi,true);profile.holes.push(hole)

 let mask=obj(frame,new T.ExtrudeGeometry(profile,{depth:.034,curveSegments:40,bevelEnabled:false}),hipAlloy,0,0,.124,27)

 decorate16(mask,hipAlloy,0)

 for(let j of [-1,1]){

 plate(frame,D,.032,j*.538,.061,.51,.028,.108,.012)

 for(let i of [-1,1])disc(frame,N,i*.207,j*.48,.163,.014,.008,10)

}

plate(frame,D,-.298,.183,.068,.023,.584,.104,.01)

plate(frame,D,.348,.034,.068,.046,.711,.103,.009)

line(frame,N,[-.307,.154,.16],[-.195,.154,.16],[-.164,.118,.16],[.222,.118,.16],[.262,.072,.16],[.335,.072,.16])

line(frame,N,[-.227,-.545,.16],[-.227,-.48,.16],[.14,-.48,.16],[.162,-.448,.16],[.288,-.448,.16])

for(let j=0;j<4;j++)box(frame,N,.153+j*.025,.016,.162,.013,.065,.006)

for(let j=0;j<3;j++)plate(frame,B,.203,-.314+j*.047,.167,.061,.024,.014,.003)

let pod=group(frame,'Planetary seat',-.052,-.183,.012)

 disc(pod,hipInk,0,0,.007,.283,.014,48)

disc(pod,D,0,0,.021,.093,.011,12)

disc(pod,N,0,0,.031,.074,.008,8)

disc(pod,hipTrim,0,0,.04,.037,.008,6)



 let rotor=group(pod,'Segmented cam ring')

 for(let j=0;j<6;j++){

 let part=group(rotor,'Cam follower')

 part.rotation.z=j*pi/3

 plate(part,j%2?hipTrim:D,.16,0,.037,.071,.122,.034,.019)

 box(part,hipInk,.162,0,.056,.029,.071,.005)

 }

 let leaves=[]

 for(let j=0;j<4;j++){

 let g=group(pod,'Quadrant')

 g.rotation.z=j*pi/2

 let f=group(g,'Centring shoe')

 let sh=new T.Shape([[.006,.006],[.197,.006],[.18,.078],[.133,.144],[.079,.183],[.006,.197]].map(p=>new T.Vector2(...p)))

 obj(f,new T.ExtrudeGeometry(sh,{depth:.005,bevelEnabled:false}),j%2?0x6f8495:0x7794a6,0,0,.075+j*.006)

 line(f,hipInk,[.026,.139,.081+j*.006],[.086,.116,.081+j*.006],[.126,.066,.081+j*.006],[.146,.026,.081+j*.006])

 leaves.push(f)

 }

 plate(frame,hipInk,.199,.358,.169,.279,.143,.04,.014)

 for(let j=0;j<4;j++)plate(frame,hipTrim,.101+j*.063,.354,.198,.019,.109,.021,.006)

 let hood=plate(frame,hipAlloy,.195,.434,.221,.305,.104,.125,.017)

 hood.rotation.x=-.22

 let jack=group(frame,'Amber return',-.137,.308,.163)

 plate(jack,0x874623,0,0,0,.137,.371,.017,.014)

 plate(jack,G,0,.061,.035,.106,.249,.061,.008)

 plate(jack,O,0,-.064,.046,.121,.044,.088,.006)

 for(let j of [-1,1])rod(jack,B,[.034*j,-.108,.028],[.034*j,-.169,.028],.012)

 for(let j of [0,1])box(frame,hipInk,-.26+j*.038,.038,.162,.014,.097,.009)

 let latch=group(frame,'Pivoted rim',.33,.014,.161)

 plate(latch,hipTrim,0,-.159,0,.092,.305,.043,.017)

 for(let k=0;k<3;k++)box(latch,K,0,-.091-k*.059,.025,.062,.015,.008)

 detail16.push(n=>{

 let index=s>0?2:0

 let roll=clampAt(946+index,977+index),seat=clampAt(971+index,998+index)

 rotor.rotation.z=roll*2.736

 for(let [j,part] of leaves.entries()){

 let u=clampAt(963+j*2+index,985+j*2+index)

 part.position.set(.148*(1-u),.15*(1-u),0)

 }

 jack.position.y=.308+.176*(1-seat)

 latch.rotation.x=.83*(1-seat)

 side.position.x=s*(.094*(1-seat))

 })

}

plate(hipMask16,0x324c60,0,0,.042,.498,1.245,.083,.056)

plate(hipMask16,hipInk,0,.072,.096,.318,.73,.055,.034)

let piston16=group(hipMask16,'Pelvic lift')

for(let y of [-.229,.367]){

 disc(piston16,N,0,y,.194,.104,.166,18)

 disc(piston16,B,0,y,.291,.078,.028,16)

 disc(piston16,G,0,y,.315,.043,.02,6)

}

rod(piston16,W,[0,-.229,.194],[0,.367,.194],.081,.08,20)

for(let y of [-.168,.087,.244])rod(piston16,hipTrim,[0,y,.194],[0,y+.027,.194],.089,.089,20)

for(let s of [-1,1])disc(piston16,R,s*.078,.183,.224,.028,.026,14)

let pelvicRoll=[]

for(let j=0;j<8;j++){

 let panel=group(hipMask16,'Pelvic return louvre')

 plate(panel,j%3===2?0x526a7c:0x435970,0,0,0,.461,.078,.034,.012)

 box(panel,N,0,-.028,.019,.382,.009,.006)

 for(let h of [-1,1])box(panel,hipTrim,h*.167,.008,.02,.061,.013,.006)

 pelvicRoll.push(panel)

}

let gate16=group(hipMask16,'Folding centre cover',0,-.19,.394)

plate(gate16,hipAlloy,0,.129,0,.442,.251,.047,.026)

plate(gate16,hipTrim,0,.163,.028,.286,.166,.012,.013)

for(let h of [-1,1])disc(gate16,N,h*.183,.048,.029,.013,.009,8)

rod(gate16,N,[-.236,0,0],[.236,0,0],.023,.023,16)

for(let h of [-1,1]){

 plate(gate16,D,.206*h,.002,-.023,.042,.062,.065,.008)

 box(gate16,hipInk,0,.072+h*.016,.028,.215,.009,.006)

}

detail16.push(n=>{

 piston16.position.y=-.194*clampAt(964,994)

 gate16.position.y=.147-.332*clampAt(954,985)

 gate16.rotation.x=1.46*(1-clampAt(979,1004))

 for(let [j,p] of pelvicRoll.entries()){

 let t=.048+.091*j+.332*clampAt(954,985)-.658

 let angle=Math.min(pi/2,Math.max(0,t/.151))

 p.position.set(0,-.493-.151*Math.sin(angle)+Math.max(0,-t),.195+.151*Math.cos(angle)-Math.max(0,t-.151*pi/2))

 p.rotation.x=angle

 }

})


let el=t=>document.querySelector(t),C=new T.PerspectiveCamera(27,1,.05,240),renderer=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true})
const hand38=el('#draw38'), paper38=new T.Scene(), ortho38=new T.OrthographicCamera(-1,1,1,-1,0,1)
const source38=new T.WebGLRenderTarget(1,1,{samples:4,colorSpace:T.SRGBColorSpace,depthBuffer:true})
source38.texture.colorSpace=T.SRGBColorSpace
let state38=3748
const fibers38=new T.DataTexture(Uint8Array.from({length:256*256*4},()=>((state38=Math.imul(state38,1664525)+1013904223)>>>24)),256,256)
fibers38.wrapS=fibers38.wrapT=T.RepeatWrapping
fibers38.magFilter=fibers38.minFilter=T.LinearFilter
fibers38.needsUpdate=true
const pen38=new T.ShaderMaterial({
depthTest:false,depthWrite:false,
uniforms:{scene38:{value:source38.texture},grain38:{value:fibers38},res38:{value:new T.Vector2()}},
vertexShader:`varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}`,
fragmentShader:`varying vec2 tex;
uniform vec2 res38;
uniform sampler2D scene38,grain38;
vec3 getPaint(vec2 p){return texture2D(scene38,p).rgb;}
float val(vec3 c){return dot(c,vec3(.29,.57,.14));}
void main(){
 vec2 px=1./res38;
 float size=clamp(res38.y/1000.,.63,1.9);
 vec2 page=tex*res38/size;
 vec4 fiber=texture2D(grain38,page/256.)-.5;
 vec4 tooth=texture2D(grain38,page/vec2(1310.,870.))-.5;
 vec4 drag=texture2D(grain38,page/vec2(4400.,3210.))-.5;
 vec2 uv=tex+px*size*(drag.rg*.96+tooth.rg*.43+fiber.rg*.16);
 vec2 d=px*size*(1.18+drag.b*.72+tooth.a*.26);
 vec3 c=getPaint(uv);
 vec3 l=getPaint(uv-vec2(d.x,0.)),r=getPaint(uv+vec2(d.x,0.));
 vec3 t=getPaint(uv+vec2(0.,d.y)),b=getPaint(uv-vec2(0.,d.y));
 vec3 least=min(min(l,r),min(t,b)),most=max(max(l,r),max(t,b));
 vec3 avg=(l+r+t+b)*.25;
 float y=val(c);
 float contour=smoothstep(.028,.23,(y-val(least))+.13*length(c-least));
 float crease=smoothstep(.03,.32,val(most)-y);
 float density=clamp(1.-val(least)*3.5,.12,1.);
 float ink=contour*density*(.82+tooth.b*.2)+crease*.43;
 vec3 color=mix(c,avg,.073);
 float amber=smoothstep(.04,.4,c.r-c.b);
 vec3 line=mix(vec3(.004,.006,.016),vec3(.033,.007,.011),amber);
 color=mix(color,min(color,line),min(.90,ink)*mix(.72,1.,smoothstep(.56,1.1,size)));
 vec3 paint=pow(max(color,vec3(0.)),vec3(.465));
 float lit=smoothstep(.007,.11,val(most));
 paint=mix(paint,paint*vec3(1.035,1.005,.936)+vec3(.01,.001,.01),lit);
 float grain=fiber.b*.042+tooth.b*.02+drag.a*.024;
 paint+=grain*(.22+.78*lit);
 paint=mix(paint*.72+vec3(.006,.004,.011),paint,lit);
 gl_FragColor=vec4(paint,1.);
}`})
const sheet38=new T.Mesh(new T.PlaneGeometry(2,2),pen38)
sheet38.frustumCulled=false
paper38.add(sheet38)
function print38(scene,camera){
 if(hand38.getAttribute('aria-pressed')==='false')return renderer.render(scene,camera)
 let v=pen38.uniforms.res38.value
 renderer.getDrawingBufferSize(v)
 source38.setSize(v.x,v.y)
 renderer.setRenderTarget(source38);renderer.render(scene,camera)
 renderer.setRenderTarget(null);renderer.render(paper38,ortho38)
}
hand38.onclick=()=>{
 let on=hand38.getAttribute('aria-pressed')==='false'
 hand38.setAttribute('aria-pressed',String(on));hand38.classList.toggle('on',on)
 hand38.textContent=on?'Ink on':'Ink off';show(current)
}

document.body.append(renderer.domElement);renderer.setPixelRatio(Math.min(devicePixelRatio,2))
put(S,new T.HemisphereLight(0xfff6fd,0xad9eb8,1.61));put(S,new T.DirectionalLight(0xffedd2,2.45),5,7,7);put(S,new T.DirectionalLight(0x92beff,2.21),-6,3,-5)
S.background=new T.Color(0x090e19)
let bg=document.createElement('canvas');bg.width=1536;bg.height=960
let g=bg.getContext('2d'),gr=g.createRadialGradient(704,418,1,703,418,880)
gr.addColorStop(0,'#25354b');gr.addColorStop(.6,'#101723');gr.addColorStop(1,'#060711');g.fillStyle=gr;g.fillRect(0,0,bg.width,bg.height)
for(let j=0;j<1000;j++){let r=Math.random()**7*1.22+.31;g.fillStyle='rgba(208,218,255,'+(.07+.48*Math.random())+')';g.fillRect(1536*Math.random(),960*Math.random(),r,r)}
S.background=new T.CanvasTexture(bg);S.background.colorSpace=T.SRGBColorSpace


const Q=T.Quaternion,up=new V(0,1,0),origin=new V(0,.62,0)



// The outer skin is the head of each plunger. Only its stroke changes.
function sink42(parent,points,axis,paint,stroke,start,duration,mark,surface){

 const v=points.map(p=>new V(...p)),dir=new V(...axis).normalize()
 const leg=parent.name==='Femoral shell',upper=parent.name==='Brachial shield'
 const edge=surface?[0,2,3,1,2][mark]:leg?[0,2,0,2][mark]:[0,1,2,3][mark]
 let rotor=upper?mark===1:surface?mark===3:leg?mark===2:mark===2
 let blue=!surface&&!leg&&!upper
 let brass=blue?0x91abc4:0xffac44
 function sample(x,y){
 return surface?new V(...surface(x,y)):v[0].clone().lerp(v[1],x).lerp(v[3].clone().lerp(v[2],x),y)
 }
 let form=mark%3===0?[[.02,.02],[.77,.02],[.98,.28],[.98,.98],[.02,.98]]:
 mark%3===1?[[.02,.19],[.17,.02],[.98,.02],[.98,.8],[.8,.98],[.02,.98]]:
 [[.02,.02],[.98,.02],[.98,.98],[.21,.98],[.02,.76]]
 const pivot=v[edge].clone().lerp(v[(edge+1)%4],.5),ax=v[(edge+1)%4].clone().sub(v[edge]).normalize()
 let mid=sample(.5,.5),norm=new V().crossVectors(v[1].clone().sub(v[0]),v[3].clone().sub(v[0])).normalize()
 if(norm.dot(dir)<0)norm.negate()
 let sign=new V().crossVectors(ax,mid.clone().sub(pivot)).dot(dir)>0?1:-1
 let body=group(parent,'Inset rocker '+start,...pivot.toArray())
 let P=(x,y,z=0)=>sample(x,y).sub(pivot).addScaledVector(norm,z).toArray()
 let outline=[],back=[]
 for(let a=0;a<form.length;a++){
 let [x,y]=form[a],[u,w]=form[(a+1)%form.length]
 for(let l=0;l<(surface?4:1);l++){
 let h=x+(u-x)*l/4,k=y+(w-y)*l/4
 outline.push(P(h,k,.016));back.push(P(h,k,-.042))
 }}
 let tris=[]
 for(let a=0;a<outline.length;a++){
 let b=(a+1)%outline.length
 tris.push(outline.length,a,b)
 face(body,blue?0x29384f:0x95401d,outline[a],outline[b],back[b],back[a])
 }
 obj(body,geo([...outline,P(.5,.5,.016)],tris),paint,0,0,0,0)
 obj(body,geo([...back,P(.5,.5,-.042)],tris),0x36455c,0,0,0,0)
 line(body,0x392631,...outline,outline[0])
 const dist=Math.min(v[0].distanceTo(v[1]),v[1].distanceTo(v[2]),v[2].distanceTo(v[3]),v[3].distanceTo(v[0]))
 let len=v[edge].distanceTo(v[(edge+1)%4])
 function shaft(a,b,r,c){rod(parent,c,pivot.clone().addScaledVector(ax,a*len).toArray(),pivot.clone().addScaledVector(ax,b*len).toArray(),r,r,10,0)}
 shaft(-.28,.28,.013,0x29374e);shaft(-.19,.09,.014,brass)
 let spin
 if(rotor){
 let rr=Math.min(.111,dist*.32)
 spin=group(body,'Quarter turn cam',...P(.5,.5,.018))
 let hub=group(spin,'Bearing');hub.quaternion.setFromUnitVectors(new V(0,0,1),norm)
 disc(hub,N,0,0,.001,rr,.008,12)
 disc(hub,brass,0,0,.007,rr*.78,.006,8)
 box(hub,D,0,0,.012,rr*1.17,rr*.3,.005,0)
 }else{
 line(body,blue?0x1d2b45:0x813e23,P(.02,.39,.020),P(.36,.39,.020),P(.48,.55,.020),P(.86,.55,.020))
 if(mark%2)for(let x of [.24,.33,.42])face(body,N,P(x,.67,.021),P(x+.05,.67,.021),P(x+.05,.85,.021),P(x,.85,.021))
 }
 // Hinged cheek plates fold into the recess along with the cap.
 let foot=mid.clone().sub(pivot),run=foot.clone().addScaledVector(ax,-foot.dot(ax))
 let d=run.length()
 for(let side of [-1,1]){
 let half=side*Math.min(len*.17,dist*.22)
 let xyz=(a,z)=>run.clone().multiplyScalar(a).addScaledVector(ax,half).addScaledVector(norm,z).toArray()
 face(body,0x34445b,xyz(.24,-.024),xyz(1.35,-.024),xyz(1.32,-d*.49),xyz(.39,-d*.21))
 rod(body,brass,xyz(.4,-d*.159),xyz(1.21,-d*.31),.009,.009,8,0)
 }
 let delay=mark%2?2:0
 let angle=Math.min(.77,Math.atan2(stroke*1.03,mid.distanceTo(pivot)*1.55))*(leg&&mark<=1?.16:1)
 retract42.push(n=>{
 let t=clampAt(start+delay,start+duration+1,n),seat=clampAt(start+duration+1,start+duration+5,n)
 let u=clampAt(start-7,start+6,n)
 if(spin)spin.quaternion.setFromAxisAngle(norm,(leg?-1:1)*2.62*u)
 // Keep the forearm flaps seated until clear of the chest shutter.
 const deploy=surface?clampAt(372,403,n):1
 body.quaternion.setFromAxisAngle(ax,deploy*sign*angle*(1-.90*t-.10*seat))
 })
}
function flat42(parent,x,y,z,w,h,paint,stroke,start,mark){
 sink42(parent,[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],[0,0,1],paint,stroke,start,11,mark)
}
const rigs=[],plates=[],rings=[],matrix=new T.Matrix4()

let F=728

function q(a,b){let u=Math.max(0,Math.min(1,(F-a)/(b-a)));return u*u*(3-2*u)}

// Constant length machined tubes, each segment translates on the same axis.

const zAxis=new V(0,0,1),xAxis=new V(1,0,0)

function telescope(parent,name,count,length,radius,color,tipColor,taper=.49,last33=false){

 if(name==='Hip motor')length=.17

 if(name==='flank slide')length=.523

 let rail=group(parent,name),sleeves=[]

 const chain=name==='Orbital spar',sole=name==='sole slide',panel=name.endsWith(' slide')

 const heavy=panel||name==='Pelvic slider'||name==='Hip motor'

 const rings25=/Wing strut|Ring |Load strut/.test(name)

 const nodes=[]

 for(let end=0;end<(chain&&name==="Orbital spar"&&!last33?1:2);end++){

 if(name==='Ring main arm'||name==='Humeral support'||name==='Return link')continue
 let base=group(parent,'Pivot '+name),rr=radius*(end?1-taper*(count-1)/count:1)

 let r=chain?radius*1.34:sole?(end?.085:.113):Math.min(name==="Hip motor"?.186:name==="flank slide"?.219:.303,rr*(heavy?1.31:1.26))

 let ball=obj(base,new T.SphereGeometry(r,14,9),chain?A:0x435673,0,0,0,0)

 if(!chain){

 let fork=group(base,'Trunnion')

 let axis=panel?new V(1,0,0):new V(0,0,1)

 if(panel)fork.rotation.y=Math.PI/2

 for(let sign of [-1,1]){

 let z=sign*r

 disc(fork,N,0,0,z*.87,r*.89,r*.36,16)

 disc(fork,rings25?A:O,0,0,z*1.135,r*.717,r*.17,16)

 disc(fork,B,0,0,z*1.27,r*.522,r*.10,12)

 disc(fork,G,0,0,z*1.38,r*.316,r*.12,6)

 if(heavy)box(fork,K,0,0,z*1.45,r*.344,r*.078,r*.024,0)

 }

 }

 let cuff=null

 if(!chain){

 cuff=group(rail,'Socket collar')

 let k=end?-1:1

 rod(cuff,N,[0,k*.52*r,0],[0,k*1.48*r,0],rr*1.17,rr*1.12,14,0)

 rod(cuff,rings25?O:B,[0,k*1.48*r,0],[0,k*1.8*r,0],rr*1.12,rr*1.04,14,0)

 rod(cuff,G,[0,k*1.14*r,0],[0,k*1.32*r,0],rr*1.2,rr*1.2,14,0)

 }

 nodes.push({base,cuff,r})

 }

 function pivot25(a,b,l,qa,qb){

 for(let i=0;i<nodes.length;i++){

 let {base,cuff,r}=nodes[i]

 base.position.copy(i?b:a)

 let q=i?qb:qa

 if(q)base.quaternion.copy(q)

 if(cuff){

 let recess=Math.max(0,1.8*r-l*r/(nodes[0].r+nodes[1].r))

 cuff.position.y=i?l+recess:-recess

 }

 }

 }



 for(let i=0;i<count;i++){

 let r=radius*(1-taper*i/count)

 let seg=rod(rail,i===0?color:tipColor,[0,0,0],[0,length,0],r,r,8,0)

 sleeves.push(seg)

 }

 return (a,b,qa,qb)=>{

 let d=b.clone().sub(a),l=d.length()

 pivot25(a,b,l,qa,qb)

 rail.position.copy(a)

 if(l>.000001)rail.quaternion.setFromUnitVectors(up,d.normalize())

 for(let i=0;i<count;i++)sleeves[i].position.y=length*.5+(l-length)*i/(count-1)

 }

}

const core=group(trunk,'Sternum reactor',0,2.012,1.016)
plate(core,K,0,0,-.031,.748,.435,.040,.044)
for(const s of [-1,1]){
 plate(core,D,s*.299,0,.002,.15,.386,.026,.036)
 for(let k=-2;k<=2;k++)plate(core,k===0?O:B,s*.302,k*.058,.023,.118,.035,.016,.008)
 for(let k of [-1,1])disc(core,G,s*.29,k*.165,.019,.012,.008,8)
}
// The inner shell carries the magazine even while the three leaves stack.
// Its bottom plate is the magnetic contact face on the shoulder crown.
// −0.0635 from shell origin to web face, then 0.4245 to the contact pads.
const rackDepth=.3611, dockTilt=1.30, dockX=1.069, dockY=-.235
function rocketRack(web,faceZ){
 const rack=group(web,'Pauldron magazine',0,0,faceZ)
 const jets=[]
 // Index the bore cyclically to avoid a duplicated seam on the inner wall.
 function barrel(tube,z,h,inner=.096,outer=.128,paint=D){
   const v=[],faces=[]
   for(let i=0;i<20;i++){
     const a=i*pi/10
     for(const [radius,t] of [[inner,0],[outer,0],[outer,h],[inner,h]])
       v.push([radius*Math.cos(a),radius*Math.sin(a),z+t])
     for(let j=0;j<4;j++){
       const l=i*4+j,r=i*4+(j+1)%4
       faces.push(l,r,(l+4)%80,r,(r+4)%80,(l+4)%80)
     }
   }
   obj(tube,geo(v,faces),paint,0,0,0,32)
 }
 plate(rack,N,0,0,-.024,1.356,1.422,.048,.072)
 // Two independent twin cradles. Each pin spans the upper and lower plates.
 const banks=[]
 for(const k of [-1,1]){
   const x=k*.323
   const pin=group(rack,'Magazine spindle',x,.528,-.193)
   disc(pin,B,0,0,0,.047,.2898,20)
   disc(pin,O,0,0,-.204,.086,.022,16)
   disc(pin,N,0,0,-.223,.061,.016,12)
   disc(pin,G,0,0,-.236,.032,.01,6)
   const bank=group(rack,'Twin cradle',x,.528,-.193)
   const block=new T.Shape(),hole=new T.Path()
   block.moveTo(-.293,-.103);block.lineTo(.293,-.103)
   block.lineTo(.293,.046);block.lineTo(.222,.103)
   block.lineTo(-.222,.103);block.lineTo(-.293,.046);block.closePath()
   hole.absarc(0,0,.048,0,2*pi,true);block.holes.push(hole)
   obj(bank,new T.ExtrudeGeometry(block,{depth:.2896,bevelEnabled:false,curveSegments:12}),D,0,0,-.1448,24)
   banks.push([bank,k])
   for(const j of [-1,1]){
     const tube=group(bank,'Launch tube',k*j*.149,-.1032,0)
     tube.rotation.x=pi/2
     const length=j>0?1.04:1.266
     disc(tube,N,0,0,.05,.139,.1,20)
     barrel(tube,.1,length-.1)
     for(const z of [.102,.45,length-.094])barrel(tube,z,.062,.1282,.141,z===.45?O:B)
     barrel(tube,length,.054,.096,.142,G)
     barrel(tube,length+.054,.038,.096,.136,N)
     const dart=group(tube,'Rocket',0,0,.1002)
     const shaft=length-.158
     disc(dart,0x923827,0,0,shaft/2,.088,shaft,20)
     disc(dart,G,0,0,shaft+.025,.089,.05,20)
     rod(dart,j>0?0xf17a23:0xd64318,[0,0,shaft+.05],[0,0,shaft+.304],.088,.022,20)
     disc(dart,B,0,0,shaft+.315,.022,.022,12)
   }
 }
 gate.push(()=>{
   for(const [bank,k] of banks){
     const sweep=clampAt(662,701)-clampAt(1450,1462)
     bank.rotation.z=k*(.28*sweep+.19*(clampAt(542,566)-clampAt(596,624)))
   }
 })
 plate(rack,D,0,0,-.362,1.276,1.342,.048,.054)
 for(const k of [-1,1]){
   for(const y of [.37,.546]){
     const pod=group(rack,'Pauldron jet',k*.748,y,-.0481)
     plate(pod,D,0,0,-.017,.169,.161,.034,.024)
     disc(pod,O,0,0,-.047,.072,.026,16)
     const bell=group(pod,'Pauldron bell',0,0,-.06)
     bell.rotation.x=pi
     bearingRing(bell,N,0,.04,.063,.043,16)
     bearingRing(bell,B,.043,.048,.069,.013,16)
     const jet=group(bell,'Pauldron exhaust',0,0,.056)
     jet.rotation.x=pi/2
     for(const [width,height,color,opacity] of [[.088,.81,0x1687ff,.47],[.067,.59,0x47e4ff,.7],[.042,.44,0xe8ffff,1]]){
       const mat=new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})
       put(jet,new T.Mesh(new T.ConeGeometry(width,height,12),mat),0,height/2,0)
     }
     jets.push(jet)
   }
   const shoe=group(rack,'Pauldron contact',k*.218,0,-.4245)
   plate(shoe,N,0,0,.02325,.312,.596,.0305,.041)
   // Keep a continuous bearing strip on the landing rail. Recess the
   // clamp screws and transverse copper contacts behind its working face.
   plate(shoe,B,0,0,.006,.284,.548,.004,.031)
   plate(shoe,O,0,0,.002,.094,.518,.004,.012)
   for(const side of [-1,1]){
     const x=side*.095
     for(const end of [-1,1]){
       disc(shoe,N,x,end*.211,.0025,.039,.003,12)
       disc(shoe,G,x,end*.211,.0005,.025,.001,6)
     }
     for(let h=-2;h<=2;h++)plate(shoe,h%2?0xb95e24:G,x,h*.065,.002,.081,.05,.004,.009)
   }
   const frame=group(rack,'Contact yoke',k*.218,0,-.386)
   for(const end of [-1,1]){
     plate(frame,N,0,end*.372,-.011,.338,.146,.022,.025)
     plate(frame,B,0,end*.37,-.026,.262,.078,.008,.016)
     for(const x of [-.087,.087])disc(frame,O,x,end*.37,-.033,.023,.006,8)
   }
 }
 return jets
}

// Two swing eyes on transverse pins. The damper runs down its local +Z.
// Only the spring wire changes shape. The piston slides inside an open bore.
function calfDamper(shin,boot,s){
 const x=s*.304
 const upper=group(shin,'Calf spring bracket',x,-.885,.212)
 const lower=group(boot,'Instep bracket',x,.391,.316)
 plate(upper,N,0,0,-.5019,.343,.234,.04,.04)
 plate(lower,N,0,-.1579,.102,.343,.04,.317,.018)
 for(const mount of [upper,lower]){
   const top=mount===upper
   const pin=group(mount,'Damper pin')
   rod(pin,B,[-.151,0,0],[.151,0,0],.044,.044,20)
   for(const k of [-1,1]){
     const cheek=group(mount,'Damper ear',k*.116,0,0)
     cheek.rotation.y=pi/2
     if(top)cheek.rotateZ(pi/2)
     const edge=top?-.4818:-.1378
     const shape=new T.Shape()
     shape.moveTo(-.09,edge);shape.lineTo(.09,edge)
     shape.lineTo(.09,0);shape.absarc(0,0,.09,0,pi,false);shape.closePath()
     const bore=new T.Path()
     bore.absarc(0,0,.046,0,2*pi,true);shape.holes.push(bore)
     obj(cheek,new T.ExtrudeGeometry(shape,{depth:.062,bevelEnabled:false,curveSegments:10}),D,0,0,-.031,25)
     rod(pin,O,[k*.151,0,0],[k*.17,0,0],.067,.067,12)
     rod(pin,G,[k*.17,0,0],[k*.177,0,0],.039,.039,6)
   }
 }
 const shock=group(upper,'Ankle damper')
 const piston=group(shock,'Damper piston')
 for(const end of [shock,piston]){
   const eye=group(end,'Damper eye')
   eye.rotation.y=pi/2
   const path=new T.Shape(),hole=new T.Path()
   const dir=end===shock?-1:1
   path.moveTo(dir*.099,-.074);path.lineTo(dir*.099,.074)
   path.lineTo(0,.074);path.absarc(0,0,.074,pi/2,3*pi/2,dir===-1)
   path.closePath()
   hole.absarc(0,0,.046,0,2*pi,dir!==-1);path.holes.push(hole)
   obj(eye,new T.ExtrudeGeometry(path,{depth:.164,curveSegments:10,bevelEnabled:false}),B,0,0,-.082,24)
 }
 disc(shock,D,0,0,.151,.073,.1036,20)
 disc(shock,A,0,0,.229,.14,.052,24)
 disc(shock,N,0,0,.29,.21,.07,28)
 disc(shock,G,0,0,.336,.207,.022,28)
 bearingRing(shock,D,.347,.062,.103,.936,24)
 bearingRing(shock,B,1.283,.062,.113,.075,24)
 bearingRing(shock,O,1.358,.062,.099,.037,24)
 disc(piston,D,0,0,-.171,.073,.1436,20)
 disc(piston,A,0,0,-.268,.137,.05,24)
 disc(piston,N,0,0,-.319,.21,.052,28)
 disc(piston,G,0,0,-.356,.207,.022,28)
 disc(piston,H,0,0,-.889,.056,1.044,20)
 const turns=10,steps=turns*20,around=8,wire=.031
 const pos=new T.BufferAttribute(new Float32Array((steps+1)*around*3),3)
 const indices=[]
 for(let i=0;i<steps;i++)for(let k=0;k<around;k++){
   const a=i*around+k,b=i*around+(k+1)%around
   indices.push(a,a+around,b,b,a+around,b+around)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',pos);geometry.setIndex(indices)
 const spring=obj(shock,geometry,0xff892c,0,0,0,0)
 spring.name='Compression spring'
 let last
 return ()=>{
   const delta=lower.position.clone().applyQuaternion(boot.quaternion).add(boot.position).sub(upper.position)
   shock.rotation.x=Math.atan2(-delta.y,delta.z)
   const span=piston.position.z=delta.length()
   if(span===last)return
   last=span
   // Keep the wire gauge and centreline length as the pitch changes.
   const travel=span-.7144-2*wire
   const radius=Math.sqrt(10.2**2-travel**2)/(2*pi*turns)
   for(let i=0;i<=steps;i++){
     const t=i/steps,theta=t*turns*2*pi
     for(let k=0;k<around;k++){
       const a=k*2*pi/around,r=radius+wire*Math.cos(a)
       pos.setXYZ(i*around+k,r*Math.cos(theta),r*Math.sin(theta),.3472+wire+travel*t+wire*Math.sin(a))
     }
   }
   pos.needsUpdate=true
   geometry.computeVertexNormals()
   geometry.computeBoundingBox();geometry.computeBoundingSphere()
 }
}

function bearingRing(parent,color,z,inner,outer,depth,segments=48){
 const hoop=new T.Shape(),bore=new T.Path()
 hoop.absarc(0,0,outer,0,2*pi,false)
 bore.absarc(0,0,inner,0,2*pi,true);hoop.holes.push(bore)
 return obj(parent,new T.ExtrudeGeometry(hoop,{depth,curveSegments:segments/2,bevelEnabled:false}),color,0,0,z,24)
}
const rotor12=group(core,'Reactor lock ring')
bearingRing(rotor12,N,-.0109,.115,.21,.022)
bearingRing(rotor12,O,.0112,.119,.202,.009)
bearingRing(rotor12,B,.0203,.121,.196,.005)
const dogs12=[]
for(let k=0;k<6;k++){
 const track=group(rotor12,'Radial keyway')
 track.rotation.z=k*pi/3
 const dog=group(track,'Reactor key',0,.16,0)
 dogs12.push(dog)
 plate(dog,D,0,0,.035,.086,.076,.019,.012)
 plate(dog,G,0,-.021,.049,.062,.019,.009,.004)
 disc(dog,N,0,.012,.048,.015,.007,8)
 for(const side of [-1,1])box(track,N,.048*side,.158,.033,.009,.074,.015)
}
disc(core,B,0,0,.0002,.113,.022,32)
disc(core,0x136ca6,0,0,.0165,.098,.010,24)
const glass11=disc(core,0x33caff,0,0,.027,.077,.011,8)
glass11.material=glass11.material.clone()
const glow=put(core,new T.PointLight(0x258cff,0,2.44),0,0,.222)
const redEyes11=[-1,1].map(s=>fire(head,s*.263,.112,.834,.837,.382))

for(let m of redEyes11)m.material.color.setHex(0xff2849)

const eyes=materials.get(0x83972c)
const flare38=[]
let spark38=true
document.querySelector('#spark38').onclick=function(){
 spark38=!spark38;this.setAttribute('aria-pressed',String(spark38));this.classList.toggle('on',spark38)
 this.textContent=spark38?'Flash on':'Flash off';show(current)
}
for(let side38 of [-1,1]){
 for(let [w,h,color,strength] of [[1.57,.84,0x98fc25,.73],[.68,.316,0xf5ff88,1.15],[2.32,.092,0xeaff76,.96],[.095,.67,0xffffff,.85]]){
 let m=fire(head,.263*side38,.112,.86,w,h);m.material.color.setHex(color)
 flare38.push({m,w,h,strength})
 }
}


const shell=group(root,'Planet armor')

let cached=new Map()

for(let [si,name] of ['Right','Left'].entries()){

 let s=si?1:-1,half=root.getObjectByName(name),get=n=>half.getObjectByName(n),arm=get('Shoulder'),elbow=get('Forearm'),hand=get('Fist'),leg=get('Upper leg'),shin=get('Greave'),foot=get('Split toe'),rack=get('Orbital ribs'),breast=trunk.children.filter(x=>x.name=='Breastplate')[si],mask=head.children.filter(x=>x.name=='Mask')[si]

 let fin=trunk.children.filter(m=>m.name=='Collar fin')[si]

 let bridge=group(root,'Chest carriage')

 let pivot=group(head,'Horn joint',s*.618,.19,0),holder=group(pivot,'Horn');holder.scale.x=s;holder.position.set(-s*.618,-.19,0)

 let last=mask.children.findIndex(x=>x.isMesh&&x.material===materials.get(0xe17d33))

 if(last>=0)for(let child of mask.children.slice(last))holder.add(child)

 

 for(let side15 of [-1]){

 let hub=group(elbow,'Trunnion bearing',.767*side15,0,0)

 hub.rotation.y=side15*pi/2

 disc(hub,A,0,0,0,.362,.028)

 disc(hub,0xc76525,0,0,.032,.312,.036)

 disc(hub,N,0,0,.06,.189,.024)

 disc(hub,0x804028,0,0,.078,.146,.018,8)

 disc(hub,G,0,0,.095,.088,.02,6)

 for(let j=0;j<6;j++)disc(hub,N,.251*Math.sin(j*pi/3),.251*Math.cos(j*pi/3),.057,.024,.014,8)

 }

 // A stationary pierced flange. Each nozzle lives in its own counterbore.
 const rail=group(elbow,'Wrist bezel',0,-2.1421,0)
 rail.rotation.x=pi/2
 const bezel=new T.Shape(),opening=new T.Path()
 for(const [outline,x,z,c] of [[bezel,.836,.825,.074],[opening,.68,.73,.032]]){
   outline.moveTo(-x+c,-z);outline.lineTo(x-c,-z);outline.lineTo(x,-z+c)
   outline.lineTo(x,z-c);outline.lineTo(x-c,z);outline.lineTo(-x+c,z)
   outline.lineTo(-x,z-c);outline.lineTo(-x,-z+c);outline.closePath()
 }
 bezel.holes.push(opening)
 const brakes54=[]
 for(const sx of [-1,1])for(const sz of [-1,1]){
  const x=sx*.748,z=sz*.728
  const port=new T.Path()
  port.absarc(x,z,.054,0,2*pi,true);bezel.holes.push(port)
  const bell=group(rail,'Wrist vernier',x,z,.0001)
  disc(bell,K,0,0,.008,.053,.016,20)
  bearingRing(bell,N,.0161,.025,.053,.0456,20)
  bearingRing(bell,B,.0618,.033,.053,.004,20)
  const jet=group(bell,'Brake plume',0,0,.066)
  jet.rotation.x=pi/2
  for(const [radius,height,color,alpha] of [[.082,.98,0x1d82ff,.34],[.059,.86,0x52ceff,.72],[.037,.63,0xf1ffff,1]]){
   const mat=new T.MeshBasicMaterial({color,transparent:true,opacity:alpha,depthWrite:false,blending:T.AdditiveBlending})
   put(jet,new T.Mesh(new T.ConeGeometry(radius,height,12),mat),0,height/2,0)
  }
  brakes54.push({jet,delay:sx*sz>0?1:0})
 }
 obj(rail,new T.ExtrudeGeometry(bezel,{depth:.066,curveSegments:12,bevelEnabled:false}),G,0,0,0,24)
 for(const sign of [-1,1]){
   plate(rail,O,0,sign*.778,.070,1.303,.061,.008,.019)
   for(let j=-4;j<=4;j++)box(rail,j%3?N:D,.141*j,sign*.778,.081,.083,.041,.014)
   for(const z of [-.393,.393]){
     // Bearing strip underneath each travelling jaw.
     plate(rail,N,sign*.751,z,.069,.135,.142,.006,.009)
   }
 }
 let cap=group(elbow,'Gauntlet seat',0,-1.83,0)

 for(let side of [-1,1]){

 plate(elbow,K,side*.697,-1.386,0,.044,.676,1.357,.014)

 plate(elbow,K,0,-1.587,side*.694,1.335,1.077,.042,.014)}

 let apron12=group(elbow,'Inner liner')

  let guides=[]

  for(let s16 of [-1,1]){

 let welt=group(elbow,'Cuff shutter housing',s16*.961,-1.787,0);welt.scale.set(.85,.84,.63)

 welt.rotation.y=s16*pi/2

 for(let k of [-1,1]){

 plate(welt,A,k*.661,0,-.052,.071,.412,.332,.029)

 plate(welt,0xc1531b,0,k*.187,-.038,1.284,.052,.281,.018)

 }

 plate(welt,O,0,0,.117,1.379,.397,.048,.059)

 plate(welt,A,0,0,.145,1.153,.201,.015,.038)

 for(let k=-3;k<=3;k++)plate(welt,k==0?G:0xe58633,k*.145,0,.161,.105,.159,.016,.014)

 }

 let blinds16=[]

 for(let side16 of [-1,1])for(let k=0;k<4;k++){

 let blind=group(elbow,'Cuff shutter leaf')

 let leaf=group(blind,'Face');leaf.rotation.x=pi*.5

 let ochre=k==0?0xb4551c:k==3?0x8f4220:0xc96e28

 plate(leaf,ochre,0,0,0,.177,1.252,.025,.014)

 for(let b of [-1,1]){

 plate(leaf,0x63301c,0,b*.513,.014,.124,.151,.003,.015)

 for(let j of [-1,0,1])box(leaf,O,0,b*.513+.04*j,.017,.096,.017,.003,0)

 }

 line(leaf,A,[-.087,.25,.013],[.023,.25,.013],[.023,.063,.013],[.087,.063,.013])

 blinds16.push({blind,side16,k})

 }

 const wedges=[]
 for(const sign of [-1,1]){
   const shoe=group(rail,'Wrist collar')
   shoe.scale.x=sign
   const race=group(shoe,'Split race')
   const path=new T.Shape()
   const limit=Math.acos(.327/.502)
   path.moveTo(.327,.491);path.lineTo(.681,.491);path.lineTo(.713,.433)
   path.lineTo(.713,-.433);path.lineTo(.681,-.491);path.lineTo(.327,-.491)
   path.lineTo(.327,-.502*Math.sin(limit))
   path.absarc(0,0,.502,-limit,limit,false);path.closePath()
   obj(race,new T.ExtrudeGeometry(path,{depth:.064,curveSegments:24,bevelEnabled:false}),D,0,0,0)
   for(const k of [-1,1]){
     plate(race,0xc36727,.552,k*.394,.067,.281,.134,.006,.024)
     plate(race,N,.507,k*.604,.032,.359,.225,.064,.018)
     plate(race,B,.506,k*.598,.066,.305,.136,.004,.023)
     for(let j=-1;j<=1;j++)box(race,D,.506+j*.084,k*.598,.071,.045,.098,.006)
     disc(race,G,.649,k*.394,.073,.036,.006,8)
   }
   plate(race,N,.607,0,.067,.151,.52,.006,.039)
   for(let k=-2;k<=2;k++)box(race,B,.607,k*.085,.072,.116,.021,.004)
   wedges.push([shoe,sign])
 }
 // Three staggered leaves at each end of the square aperture clear
 // the knuckles, then close on the round journal in front of the bezel.
 const leaves=[]
 for(const sign of [-1,1]){
   const gate=group(rail,'Wrist iris')
   gate.scale.y=sign
   for(const [i,lo,hi,rise] of [[0,.502,.514,.311],[1,.514,.659,.167],[2,.659,.797,.024]]){
     const blade=group(gate,'Wrist leaf',0,0,.09+.015*i)
     const path=new T.Shape()
     path.moveTo(-.326,hi)
     for(let j=0;j<=48;j++){
       const x=.326*(j/24-1)
       path.lineTo(x,i?lo:Math.sqrt(lo*lo-x*x))
     }
     path.lineTo(.326,hi);path.closePath()
     obj(blade,new T.ExtrudeGeometry(path,{depth:.009,bevelEnabled:false}),i===1?D:N,0,0,0)
     if(i===1)for(let j=-2;j<=2;j++){
       plate(blade,B,.12*j,.585,.01,.085,.105,.002,.009)
       box(blade,j===0?G:O,.12*j,.585,.012,.045,.062,.002)
     }
     if(i===2)for(const k of [-1,1]){
       plate(blade,B,k*.16,.727,.01,.284,.082,.002,.018)
       disc(blade,G,k*.25,.727,.012,.026,.002,8)
     }
     leaves.push({blade,rise})
   }
 }
 // Butt-jointed shoulders leave a continuous bearing journal through the jaws.
 rod(hand,A,[0,.114,0],[0,.102,0],.525,.525,32)
 rod(hand,G,[0,.102,0],[0,.083,0],.528,.528,32)
 rod(hand,N,[0,.083,0],[0,.006,0],.481,.481,40)

 // Two fixed ways in the orange casting support the wrist motor carrier.
 // The carrier travels with the wrist, but does not turn with the hand.
 const feed=group(elbow,'Wrist drive')
 const motor=group(feed,'Flexor carriage')
 const drum=group(motor,'Flexor motor')
 drum.rotation.x=pi/2
 bearingRing(drum,N,-.012,.16,.529,.012,48)
 bearingRing(drum,D,-.036,.418,.526,.024,32)
 bearingRing(drum,O,-.039,.462,.49,.003,32)
 bearingRing(drum,B,-.018,.16,.185,.006,24)
 for(let j=0;j<5;j++){
   const pod=group(drum,'Tendon drive')
   pod.rotation.z=j*2*pi/5
   plate(pod,D,0,.294,-.018,.191,.204,.012,.03)
   disc(pod,A,0,.294,-.028,.082,.008,16)
   disc(pod,G,0,.294,-.034,.056,.004,12)
   disc(pod,N,0,.294,-.038,.032,.004,6)
 }
 for(const side of [-1,1]){
   const guide=group(feed,'Wrist way',side*.655,0,0)
   box(guide,D,0,-1.26,.046,.034,1.48,.307)
   box(guide,O,-side*.021,-1.26,.046,.008,1.48,.191)
   const follower=group(motor,'Wrist shoe',side*.5795,0,0)
   box(follower,B,0,.02,0,.1,.04,.132)
   box(follower,N,side*.0455,.116,.05,.008,.152,.027)
 }

 let fingers=[0,1,2,3].map(j=>get('Digit '+j))

 rigs.push({cap,hand,arm,elbow,leg,shin,foot,rack,breast,run(){

 let spread=q(1057,1163),unlock=q(945,1105),lower=q(1670,2212),open=clampAt(si?750:658,si?774:678),turn=clampAt(si?779:682,si?797:705),fall=clampAt(593,925),stand=clampAt(501,805),rise=clampAt(1118,1171),fly=q(2464,2509)

 let press=keyed(current,[[367,0],[379,.063],[394,.204],[400,.261],[406,.303],[418,.623],[430,1]])

 let yaw=clampAt(si?413:401,si?430:419),separate=keyed(current,[[400,0],[406,.062],[412,.221],[418,.56],[424,.882],[430,1]]),mount=q(1240,1540),settle=q(1360,1680)





 let out=-2.91+.515*clampAt(232,359)+3.571*press

 let sweep=clampAt(397,430)-clampAt(439,505)

 let angle=-1.571+.306*separate+.866*mount

 arm.scale.setScalar(1.023);let baseY=.62+.182*separate+1.963*mount+.213*sweep+.344*(clampAt(391,408)-clampAt(411,423))

 let baseZ=2.194+out-.971*separate+1.092*sweep-2.417*mount

 arm.position.set(.864+1.232*separate+.603*mount+.414*fly-.079*sweep+.091*s*(clampAt(398,409)-clampAt(411,422))+.027*s*sweep,baseY+.195*fly,baseZ-.584*fly)

 let clear12=clampAt(474,518)-clampAt(667,731)

 arm.position.x+=(.48+.94*(clampAt(578,603)-clampAt(631,685)))*clear12

 arm.position.z+=2.38*(clampAt(447,479)-clampAt(588,631))

 leg.position.x=1.064+.338*(clampAt(1455,1486)-clampAt(1517,1547))+.626*(1-clampAt(609,793))

 arm.position.x+=.174*(clampAt(292,351)-clampAt(401,407))

 let aimed=new Q().setFromEuler(new T.Euler(0,angle,pi/2,'YXZ'))

 let final=new Q().setFromEuler(new T.Euler(-.025-.2*Math.sin(lower*pi)+.42*fly,-.491*(1-lower),1.57-1.302*lower+1.242*fly,'YXZ'))

 arm.quaternion.copy(aimed).slerp(final,settle)

 let forward=new Q().setFromEuler(new T.Euler(0,-1.571+(si?.271:-.061)*yaw+(si?.544:.876)*mount+(si?.454:-.064)*(clampAt(399,412)-clampAt(412,431)),pi/2,'YXZ'))

 let local=arm.quaternion.clone().invert().multiply(forward)

 elbow.quaternion.copy(local).slerp(new Q().setFromEuler(new T.Euler(-.064-1.27*q(2077,2220)+.944*q(2260,2341)+.3*fly,0,0)),settle)

 for(const {jet,delay} of brakes54){
  const time=current-delay
  const burn=clampAt(1343,1349,time)-clampAt(1352,1359,time)
  const w=Math.sqrt(Math.max(0,burn))
  jet.scale.set(w,.98*burn*(1+.045*Math.sin(time*1.9)),w)
  jet.visible=burn>0
 }
 elbow.scale.set(.755,.986,.81)

 hand.scale.setScalar(1.038)

 let blend=clampAt(345,367)-clampAt(459,494)

 if(blend>0){

 let spread15=clampAt(406,433),roll15=clampAt(382,400)

 let curl=clampAt(396,409)*(1-clampAt(409,431))

 let lift=clampAt(353,399)

 let a15=-pi/2+.72*spread15+.11*curl

 let b15=-pi/2-(si?1.245:.94)*curl-(si?.61:.09)*spread15

 let shoulder=new Q().setFromEuler(new T.Euler(0,a15,pi/2,'YXZ'))

 let wrist=new Q().setFromEuler(new T.Euler(0,b15,pi/2,'YXZ'))

 wrist.multiply(new Q().setFromAxisAngle(up,-pi/2*roll15))

 arm.position.lerp(new V(1.204+.365*clampAt(375,387)+.99*curl+.944*spread15,.62+.12*spread15,3.46*lift+.43*spread15),blend)

 let weight=clampAt(386,401)-clampAt(438,483)

 if(weight>0){

 // Centre of the wrist opening in the original 384 x 216 image, depth, forearm and upper arm yaw.

 let keys=si?[

 [386,147,87,18,-99,-88],[394,130,88,17,-120,-89],[400,107,96,16.2,-148,-92],[406,100,95,15.75,-164,-96],[409,94,96,15.6,-161,-99],[412,104,91,15.5,-159,-93],[415,113,83,15.42,-153,-85],[418,124,74,15.35,-149,-78],[421,132,67,15.25,-139,-69],[424,145,63,15.12,-129,-62],[430,161,58,15,-114,-53]

 ]:[

 [386,74,104,18.6,-110,-88],[394,79,108,18.5,-124,-92],[400,85,108,18.35,-138,-90],[406,93,102,18.12,-127,-92],[409,89,99,18,-123,-90],[412,74,99,17.65,-120,-86],[415,60,103,17.21,-116,-83],[418,48,106,16.77,-108,-79],[421,37,110,16.33,-105,-73],[424,25,115,16,-102,-68],[430,14,120,15.8,-100,-61]]

 let pose=k=>keyed(current,keys.map(a=>[a[0],a[k]])),depth=pose(3)-(si?.61*(clampAt(392,397)-clampAt(399,404)):.707*(clampAt(404,411)-clampAt(414,421)))

 let mouth=new V((pose(1)-139.584)*depth/459.16,(108-pose(2))*depth/459.16,24.81822-depth)

 mouth.applyAxisAngle(zAxis,-.247).applyEuler(new T.Euler(.046,.208,0,'YXZ')).add(origin)

 mouth.x*=s

 mouth.x+=.164*(clampAt(386,391)-clampAt(394,399))

 let aim=new Q().setFromEuler(new T.Euler(0,pose(5)*pi/180,pi/2,'YXZ'))

 if(si)aim.premultiply(new Q().setFromAxisAngle(xAxis,-.22*(clampAt(417,439)-clampAt(475,483))))

 if(!si)aim.premultiply(new Q().setFromAxisAngle(xAxis,-.101*(clampAt(399,409)-clampAt(414,422))))

 let palm=new Q().setFromEuler(new T.Euler(0,pose(4)*pi/180,pi/2,'YXZ'))

 palm.multiply(new Q().setFromAxisAngle(up,(si?.081:-.201)*(clampAt(393,407)-clampAt(413,430))))

 palm.multiply(new Q().setFromAxisAngle(up,-pi/2*roll15))

 let base=mouth.add(new V(0,2.14*1.023*.986,0).applyQuaternion(palm)).add(new V(0,1.916*1.023,0).applyQuaternion(aim))

 arm.position.lerp(base,weight)

 shoulder.slerp(aim,weight);wrist.slerp(palm,weight)

 }

 arm.quaternion.slerp(shoulder,blend)

 elbow.quaternion.slerp(shoulder.clone().invert().multiply(wrist),blend)

 }

 cap.position.set(0,-1.83,0)
 const lock=clampAt(si?798:706,si?808:714)
 for(const {blade,rise} of leaves)blade.position.y=rise*(1-lock)
 for(const [shoe,sign] of wedges)shoe.position.set(sign*.339*(1-lock),0,.0721)

 // Keep the thumb tucked and the palm square to the throat until the
 // bearing has cleared the mouth. Rotation starts after full extension.
 const ready=clampAt(401,427)
 hand.position.y=-.697-.322*ready-1.271*open
 hand.position.z=.092*(1-clampAt(si?764:669,si?772:676))
 motor.position.set(0,hand.position.y+.114*hand.scale.y+.0001,hand.position.z)
 hand.rotation.set(0,.031*clampAt(565,644)+(si?1.474:3.278)*turn-(si?.664:2.468)*q(2225,2287),0)

 for(let {blind,side16,k} of blinds16){

 let slide16=clampAt(373+k*2,390+k)

 blind.position.set(side16*(.091+.178*k+(.934-k*.178)*slide16),-2.119+.016*k+.232*clampAt(394,400),0)

 }



 let start21=si?786:694

 for(let j=0;j<4;j++){

 let a=fingers[j],d=start21+2*j,at=1281+(3-j)*2

 let lift=(l,h)=>clampAt(d+l,d+h)-clampAt(at+4-l,at+17-l)

 let k=lift(0,17),m=lift(3,20),t=lift(5,22)

 a.rotation.set((.666+j*.019)*(1-k)+(.046+j*.035)*k,0,(j-1.36)*.107*k,'ZXY')

 a.getObjectByName('Middle').rotation.x=1.28*(1-m)+(.097+j*.045)*m

 a.getObjectByName('Tip').rotation.x=(1.184-(j===3?.234:.0))*(1-t)+(.079+j*.025)*t

 }

 let v=clampAt(start21-8,start21+9)-clampAt(1290,1307)

 let clear21=clampAt(start21-15,start21-8)

 let thumb=get('Thumb')

 thumb.position.set(-.422,-.217-.093*clear21,-.334-.026*clear21)

 thumb.rotation.set(.412+.522*clear21-.476*v,.08+.13*v,-.043-.88*v,'ZXY')

 get('Thumb tip').rotation.set(.095+.14*v,0,1.56-1.22*v)

 leg.position.y=-1.185-.147*(clampAt(700,753)-clampAt(821,887))-.16*(clampAt(1455,1486)-clampAt(1517,1547))+.623*(1-fall)

 leg.rotation.y=0
 leg.rotation.x=-1.265*(1-fall)-.141*fall-(si?1.25:.32)*q(2464,2489)

 leg.rotation.z=.085-.16*(clampAt(1469,1490)-clampAt(1511,1532))+.108*fall+.22*Math.sin(fall*pi)+.21*fly

 shin.rotation.x=2.69*(1-stand)+.326*stand+.552*q(2468,2492)

 let ankle17=clampAt(718,917)

 foot.rotation.x=-.18+.085*ankle17

 let a17=foot.rotation.x,ax17=.81

 foot.position.set(0,-3.26+ax17*Math.sin(a17),ax17*(1-Math.cos(a17)))

 for(let claw of foot.children.filter(c=>c.name==='Claw')){

 let u=clampAt(830+Math.abs(claw.position.x)*23,920+Math.abs(claw.position.x)*23)

 claw.position.z=-.243+1.386*u

 }

 breast.rotation.y=0

 breast.rotation.z=0

 let extend=1-clampAt(479,703)

 breast.position.x=s*(.075*extend+.11*(1-rise))

 breast.position.z=.859*extend+.13*(1-rise)

 breast.position.y=-.224*(clampAt(1041,1125)-clampAt(1167,1201))+.69*extend+.139*(1-clampAt(1005,1075))

 pivot.rotation.order='ZXY'

 pivot.rotation.z=s*.302*(1-clampAt(1129,1158))

 pivot.rotation.x=-1.485*(1-clampAt(1125,1158))

  let launch12=clampAt(1495,1538),brake12=clampAt(1668,1719)

 let reach=launch12-.87*brake12

 rack.rotation.z=-.29*launch12+.42*brake12
 if(launch12>0){

 arm.position.x+=.82*clampAt(1496,1517);arm.position.z+=.629*clampAt(1496,1517)

 let pose=new Q().setFromUnitVectors(new V(0,-1,0),new V(si?.274:.851,si?.96:.347,si?.317:.21).normalize())

 arm.quaternion.slerp(pose,reach)

 elbow.quaternion.slerp(new Q().setFromEuler(new T.Euler(-.16,.14,.118)),reach)

 leg.rotation.x+=launch12*(si?1.312:.37)-.27*brake12

 leg.rotation.z-=launch12*.26-.48*brake12

 shin.rotation.x-=launch12*.698



 }



 rack.position.z=-.704-1.416*clampAt(507,677)-1.62*clampAt(714,1002)-1.37*(1-clampAt(360,442));rack.position.y=1.32+1.662*q(1325,1950)

 rack.rotation.x=-1.25*(1-clampAt(518,1003))

 }})

 // Each ring link follows one of the three arcs rooted on this shoulder.

 let rods=rack.children.slice(-90)
 const tip48=group(rack.parent,'Wing end carrier')
 for(let o of rack.children.slice(0,-90))tip48.add(o)
 rigs[si].tip48=tip48
 const hub48=new V(.72,1.07,-.17)
 const pick48=new V()
 const socket48=new V()
 const tipRotation48=new Q()


 for(let j=0;j<3;j++){

 let pth=new T.CatmullRomCurve3([[.72,1.07,-.32+j*.15],[1.89,1.01-.31*j,-.572],[3.077,.474-j*.96,-.993],[4.693-j*.317,-.93-1.748*j,-1.753],[5.691-j*.575,-2.52-2.05*j,-2.31]].map(v=>new V(...v)))

 let links=[],starts=[],ends=pth.getPoints(15)
 for(let k=1;k<16;k++)ends[k].z+=(j-1)*.39*clampAt(0,5,k)

 for(let k=0;k<=15;k++){

 let a=k*(pi-.434)/15,r=9.12+.098*j

 starts.push(new V(s*r*Math.sin(a),.62+r*.276*Math.cos(a),-r*.961*Math.cos(a)).sub(origin).applyAxisAngle(zAxis,-.131).add(origin))

 if(!k)continue

 let m=rods[(j*15+k-1)*2],n=rods[(j*15+k-1)*2+1]

 rack.remove(m,n)

 let L=starts[k].distanceTo(starts[k-1]),E=ends[k].distanceTo(ends[k-1])

 let stem,band=null
 // At the saddle the two arcs terminate at opposite sides of one ball.
 // Neither spar continues through the receiver or its neighbouring pin.
 if(k===8||k===9){
   const branch=group(shell,'Orbital spar')
   const nose=group(branch,'Arc socket')
   const near=k===8
   const stop=near?.0807:.0783
   const length=near?.12:.22
   const count=near?15:8
   const radius=near?.038:.055
   const seat=.252
   const socket=[]
   for(let h=0;h<=6;h++){
     const d=h*radius/6
     socket.push(new T.Vector2(d,Math.sqrt(.23145**2-d*d)))
   }
   socket.push(new T.Vector2(radius,.2519),new T.Vector2(0,.2519))
   obj(nose,new T.LatheGeometry(socket,24),D,0,0,0,0).rotation.x=pi/2
   const stages=[]
   for(let h=0;h<count;h++){
     const stage=group(branch,'Arc tube')
     const r=radius-(near?.0015:.003)*h
     // Share the seam vertices instead of leaving a zero-width triangle
     // at 2π. The telescoping tubes are coaxial, with annular end faces.
     const bore=r-(near?.0012:.0025), pts=[], indices=[]
     for(let j=0;j<16;j++){
       const theta=pi*j/8
       for(const [d,z] of [[bore,0],[r,0],[r,length],[bore,length]])
         pts.push([d*Math.cos(theta),d*Math.sin(theta),z])
       for(let k=0;k<4;k++){
         const a=j*4+k,b=j*4+(k+1)%4
         indices.push(a,(a+4)%64,b,b,(a+4)%64,(b+4)%64)
       }
     }
     obj(stage,geo(pts,indices),h===0?G:h%2?O:0xbc5122,0,0,0,0)
     if(h===count-1)disc(stage,N,0,0,length-.003,r-(near?.0013:.0026),.006,16)
     stages.push(stage)
   }
   if(near){
     const pin=group(shell,'Pivot Orbital spar')
     obj(pin,new T.SphereGeometry(.0806,24,16),D,0,0,0,0)
     branch.userData.pin=pin
   }
   branch.userData.socket={count,stop,length,seat}
   stem=(a,b)=>{
     const axis=(near?a:b).clone().sub(near?b:a)
     const run=axis.length()-seat-stop-length
     if(near)branch.userData.pin.position.copy(a)
     else{
       const across=axis.clone().normalize().cross(zAxis.clone().applyQuaternion(catch49.quaternion)).normalize()
       const tangent=axis.clone().normalize()
       boss.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(tangent,across.clone().cross(tangent),across))
     }
     branch.position.copy(near?b:a)
     branch.quaternion.setFromUnitVectors(zAxis,axis.normalize())
     for(let h=0;h<count;h++)stages[h].position.z=seat+h*run/(count-1)
   }
 }else{
   stem=telescope(shell,'Orbital spar',7,.341,.079-.031*k/15,k%2?0xb94b27:O,O,.52,k===15)
   band=rod(shell,0x6b3427,[0,0,0],[0,.147,0],.114-.032*k/15,.104-.031*k/15,9,0)
 }
 let unit=starts[k].clone().sub(starts[k-1]).normalize()

 links.push({L,E,stem,unit,band})}

 let seat47=group(tip48,'Orbital receiver',.72,1.07,-.17+(j-1)*.24)
 disc(seat47,N,0,0,0,.146,.191,16)
 disc(seat47,G,0,0,.103,.122,.012,16)
 let end47=group(shell,'Orbital end bearing')
 put(end47,new T.Mesh(new T.SphereGeometry(.092,12,8),materials.get(D)),0,0,0)

let boss=group(shell,'Ring saddle'),rootHub=group(rack,'Ring bearing',.292,.388,-.12)

// Both journals carry the strut on their axis. Each of the sixteen
// sections translates in a bore, with a minimum overlap at full span.
const fork=group(shell,'Ring main arm')
const stages=[]
for(let i=0;i<16;i++){
 const sleeve=group(fork,'Wing sleeve')
 const r=.122-.0039*i
 bearingRing(sleeve,i?0xc67831:D,0,r-.003,r,.746,24)
 stages.push(sleeve)
}
// A spherical journal between two machined flats. Its cap axis is
// perpendicular to both the outboard arc and the docking direction.
const trimAngle=Math.acos(.203/.231)
const ballProfile=[new T.Vector2(0,-.203)]
for(let h=0;h<=44;h++){
 const angle=trimAngle+(pi-2*trimAngle)*h/44
 ballProfile.push(new T.Vector2(.231*Math.sin(angle),-.231*Math.cos(angle)))
}
ballProfile.push(new T.Vector2(0,.203))
obj(boss,new T.LatheGeometry(ballProfile,48),N,0,0,0,0).rotation.x=pi/2
for(const side of [-1,1]){
 const cover=group(boss,'Pivot shoe')
 cover.rotation.y=side===1?0:pi
 disc(cover,D,0,0,.215,.11,.024,24)
 disc(cover,O,0,0,.233,.094,.012,24)
 disc(cover,B,0,0,.247,.055,.016,8)
}
const az49=group(rootHub,'Wing journal')
 const joint49=group(az49,'Pitch hub')
 const shoe48=group(rack,'Inboard slider')
 plate(shoe48,D,.044,0,-.009,.272,.407,.087,.036)
 for(let d of [-1,1]){
  box(shoe48,B,.112,.143*d,.042,.105,.04,.015)
  disc(shoe48,G,.117,.143*d,.055,.019,.011,8)
  plate(shoe48,B,-.123,d*.172,.169,.342,.048,.269,.019)
  rod(shoe48,N,[-.207,d*.196,.221],[-.207,d*.209,.221],.08,.08,18)
  rod(shoe48,G,[-.207,d*.209,.221],[-.207,d*.219,.221],.051,.051,8)
 }
 rod(az49,D,[0,-.14799,0],[0,.14799,0],.112,.112,24)
 for(let d of [-1,1]){
  disc(az49,N,0,0,d*.109,.119,.046,24)
  disc(az49,O,0,0,d*.144,.105,.024,24)
  disc(az49,B,0,0,d*.164,.074,.016,16)
  disc(az49,G,0,0,d*.177,.047,.010,6)
 }
 for(let [a,b,r,c] of [[.104,.19,.069,D],[.19,.26,.132,N],[.26,.284,.133,G],[.284,.354,.126,B]])
  rod(joint49,c,[-a,0,0],[-b,0,0],r,r,20)
const catch49=group(shell,'Wing catch')
 disc(catch49,D,0,0,.2492,.074,.036,24)
 disc(catch49,G,0,0,.2782,.09,.022,24)
 const lamp49=put(catch49,new T.Mesh(new T.CylinderGeometry(.087,.087,.017,24),new T.MeshBasicMaterial({color:0x79eeff,transparent:true})),0,0,.2977)
 lamp49.rotation.x=pi/2
 // The flange is carried on the narrowest tube. Leave the full bore
 // open, even with all the larger stages retracted inside the flange.
 const sleeve11=group(shell,'Strut flange')
 bearingRing(sleeve11,N,0,.126,.137,.549,24)
 for(const a of [.019,.089,.405,.483])bearingRing(sleeve11,G,a,.1371,.145,.046,24)
 bearingRing(sleeve11,B,.5491,.058,.127,.024,24)

 rings.push(()=>{

 let t=q(1274,1926)

 let anchor=ends[0].clone().applyMatrix4(rack.matrixWorld)

 let cur=starts[0].clone().lerp(anchor,t)

 cur.z-=Math.sin(t*pi)*4.29;cur.x+=s*Math.sin(t*pi)*1.5

 // One rigid carrier is keyed to the centre arc, from the very first frame.
 if(j===0){
  let u=q(1274,1926),settle=clampAt(718,1030)
  let centre=new V(0,.62+9.218*.276,-9.218*.961).sub(origin).applyAxisAngle(zAxis,-.131).add(origin)
  centre.x=s*.91
  pick48.copy(centre).lerp(hub48.clone().applyMatrix4(rack.matrixWorld),u)
  pick48.y+=.64*(clampAt(847,955)-clampAt(1001,1096));pick48.z-=Math.sin(u*pi)*4.29
  pick48.x+=s*Math.sin(u*pi)*1.5
  tipRotation48.setFromAxisAngle(xAxis,1.24).slerp(rack.quaternion,settle)
  tip48.quaternion.copy(tipRotation48)
  tip48.position.copy(pick48);tip48.position.x*=s
  tip48.position.sub(hub48.clone().applyQuaternion(tipRotation48))
  tip48.updateMatrixWorld(true)
 }
 socket48.setFromMatrixPosition(seat47.matrixWorld)
 const gap48=socket48.clone().sub(cur)
 let base29=rigs[s>0?1:0].dock29

 if(rootHub.parent!==base29){base29.add(rootHub);rootHub.position.set(0,.522*(1-j),.147)}

 let travel48=clampAt(476,548)
 rootHub.position.x=-.327-.083*travel48
 rootHub.position.z=.387
 rootHub.position.y=(.522+.125*(clampAt(405,465)-clampAt(668,752)))*(1-j)
 if(shoe48.parent!==base29)base29.add(shoe48)
 shoe48.position.set(rootHub.position.x+.207,rootHub.position.y,.166)
  end47.position.copy(socket48)

 for(let k=1;k<=15;k++){

 let {L,E,stem,unit,band}=links[k-1]

 let end=ends[k].clone().sub(ends[k-1]).transformDirection(rack.matrixWorld)

 let dir=unit.clone().applyQuaternion(new Q().slerp(new Q().setFromUnitVectors(unit,end),t))

 let next=cur.clone().addScaledVector(dir,L+(E-L)*(1-(1-t)**2))

let spread47=.68*(1-j)*(1-clampAt(668,783))
 next.y+=spread47*(Math.sin(pi*k/15)-Math.sin(pi*(k-1)/15))
 const deploy49=clampAt(530,633)-clampAt(976,1051)
 const lane49=u=>clampAt(0,6,u)
 const sep49=(j-1)*deploy49*(lane49(k)-lane49(k-1))
 next.x+=s*(.14+.73*clampAt(785,862))*sep49
 next.y-=.935*(1-clampAt(727,820))*sep49
 next.z+=(.17+.17*clampAt(753,828)+.87*(clampAt(710,774)-clampAt(838,905)))*sep49
 next.x-=s*1.3*(j-1)*deploy49*(clampAt(8,13,k)-clampAt(8,13,k-1))*(clampAt(662,706)-clampAt(814,905))
 if(k===8){

 let foot11=rootHub.getWorldPosition(new V())

 let dock=next.clone()

 boss.position.copy(dock)
 // Keep the third spar captured. Disengage only the upper two forks,
 // shorten along their own axes and return to the same keyed seats.
 // Keep both released arms parked until the arc actually arrives.
 const engage=j===0?969:985
 const free49=j===2?0:clampAt(686,737)-clampAt(engage,engage+27)
 const span49=foot11.distanceTo(dock)
 dock.lerp(foot11,free49*Math.max(0,1-1.54/span49))
 catch49.position.copy(dock)
 const inward=foot11.clone().sub(dock).normalize()
 catch49.quaternion.setFromUnitVectors(zAxis,inward)

 lamp49.material.opacity=.12+.88*free49
 

 let v=dock.clone().sub(foot11).normalize()

 let ortho=new V(1,0,0).transformDirection(base29.matrixWorld)
 ortho.addScaledVector(v,-ortho.dot(v)).normalize()

 const local49=v.clone().transformDirection(base29.matrixWorld.clone().invert())
 az49.rotation.y=Math.atan2(local49.z,-local49.x)
 joint49.rotation.z=-Math.asin(Math.max(-1,Math.min(1,local49.y)))
 fork.position.copy(foot11).addScaledVector(v,.3541)
 fork.quaternion.setFromUnitVectors(zAxis,v)
 const stroke=foot11.distanceTo(dock)-.3541-.3305-.746
 for(let i=0;i<stages.length;i++)stages[i].position.z=stroke*i/15

 sleeve11.position.copy(dock).addScaledVector(v,-.8795)
 sleeve11.quaternion.copy(fork.quaternion)

}



 let weight48=i=>1-clampAt(0,6,i)
 let p48=cur.clone().addScaledVector(gap48,weight48(k-1)),q48=next.clone().addScaledVector(gap48,weight48(k))
 let ray48=q48.clone().sub(p48).normalize()
 stem(p48,q48)
 if(band){band.position.copy(p48).addScaledVector(ray48,.073);band.quaternion.setFromUnitVectors(up,ray48)}

 cur=next

 }

 })

 }

}


for(let [color,mat] of materials){mat.roughness=.39;mat.metalness=.345}

put(S,new T.DirectionalLight(0xffae64,2.83),4,2,-6)

put(S,new T.DirectionalLight(0xadceff,.89),-4,-3,4)

// Light caught in the rebate between stacked rear plates. The strip follows
// the actual curved perimeter and is depth-tested against adjacent armor.
function seam56(panel,edge,begin,end,start,gain,reverse=false){
 const p=panel.geometry.attributes.position, pos=[],uv=[],idx=[]
 const sample=(x,y)=>new V().fromBufferAttribute(p,y*21+x)
 const horizontal=edge<2
 for(let i=begin;i<=end;i++){
  const x=horizontal?i:edge===2?0:20,y=horizontal?(edge?14:0):i
  const v=sample(x,y),normal=v.clone().normalize()
  const inside=sample(horizontal?x:x===0?1:19,horizontal?y===0?1:13:y)
  const across=v.clone().sub(inside).normalize()
  const f=(i-begin)/(end-begin)
  for(const k of [-1,1]){
   const pt=v.clone().addScaledVector(normal,.009).addScaledVector(across,.012+.245*k)
   pos.push(...pt.toArray())
   uv.push(reverse?1-f:f,k)
  }
  const j=2*(i-begin)
  if(j)idx.push(j-2,j-1,j,j-1,j+1,j)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(idx)
 const time={value:0}
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{time,intensity:{value:gain}},
  vertexShader:`varying vec2 st;
  void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`varying vec2 st;
  uniform float time,intensity;
  void main(){
   float t=time-8.0*st.x;
   float power=smoothstep(0.,6.,t)*(1.-smoothstep(14.,36.,t));
   float cap=smoothstep(0.,.16,st.x)*(1.-smoothstep(.84,1.,st.x));
   float h=abs(st.y);
   float hot=1.-smoothstep(.048,.132+fwidth(st.y)*.36,h);
   float spill=exp(-3.45*h)*(1.-smoothstep(.7,1.,h));
   float streak=exp(-.055*(t-7.)*(t-7.));
   vec3 emission=vec3(.04,.42,1.)*spill+vec3(.48,.84,1.)*hot;
   gl_FragColor=vec4(emission,cap*power*intensity*(.79+.21*sin(st.x*11.))*(.8+.42*streak));
  }`
 })
 material.forceSinglePass=true
 const strip=put(panel,new T.Mesh(geometry,material))
 strip.name='Recessed seam light'
 strip.visible=false
 gate.push(()=>{
  time.value=current-start
  strip.visible=time.value>0&&time.value<44
 })
}

// Light from the seven gaps of the original painted intake. Use its own UV
// measurements so the slats, bolts and nozzles continue to occlude the light.
function vent56(panel,duct){
 if(!duct)return
 const time={value:0}
 const mat=new T.ShaderMaterial({
   uniforms:{time,duct:{value:duct}},side:T.DoubleSide,depthWrite:false,
   transparent:true,blending:T.AdditiveBlending,
   vertexShader:`varying vec2 st;
   void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normalize(position)*.005,1.);}`,
   fragmentShader:`varying vec2 st;
   uniform float time;
   uniform vec4 duct;
   void main(){
    vec2 q=(vec2(1.-st.x,st.y)*1024.-duct.xy)/duct.zw;
    vec2 center=abs(q-.5);
    float h=abs(fract(q.x*7.)-.805);
    float slit=(1.-smoothstep(.125,.198,h))*(1.-smoothstep(.32,.49,center.y))*step(center.x,.5);
    float scatter=exp(-dot(center*vec2(2.,1.6),center*vec2(2.,1.6)));
    float t=time+6.*(clamp(q.x,0.,1.)-.5);
    float fire=smoothstep(0.,7.,t)*(1.-smoothstep(15.,38.,t));
    float flash=exp(-.064*(t-8.)*(t-8.));
    vec3 color=vec3(.47,.92,1.)*slit+vec3(.03,.29,.76)*scatter;
    gl_FragColor=vec4(color,fire*(.78+.55*flash));
   }`
 })
 mat.forceSinglePass=true
 const vent=put(panel,new T.Mesh(panel.geometry,mat))
 vent.name='Light behind upper louvers'
 vent.visible=false
 gate.push(()=>{time.value=current-898;vent.visible=current>894&&current<942})
}
const gate=[],sliders15=[]

const panels=[]

function coating(kind,seed=0){ let duct56

 let c=document.createElement('canvas');c.width=c.height=1024

 let g=c.getContext('2d')

 let base={chest:'#cbd0cf',shin:'#415468',wrist:'#d66d23',shoulder:'#8496ae',hip:'#688297',flank:'#dc812c',back:'#61748c',calf:'#34485c',collar:'#8793a1',sole:'#2d3b52'}[kind]

 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}

 function line(x,y,X,Y,w=4,c='#202734'){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=c;g.lineWidth=w;g.stroke()}

 function circle(x,y,r,c){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill()}

 rect(0,0,1024,1024,base)

 if(kind=='chest'){

 rect(0,0,1024,105,'#405069');rect(0,886,1024,140,'#74859c')

 for(let [x,y,r] of [[352,487,222],[712,751,106]]){

 circle(x,y,r+11,'#172432');circle(x,y,r+3,'#354556')

 let grad=g.createLinearGradient(x,y-r,x,y+r);grad.addColorStop(0,'#5b7089');grad.addColorStop(1,'#97aabd');circle(x,y,r-8,grad)

 circle(x,y,r*.76,'#637589');circle(x,y,r*.734,'#778ca3')

 for(let k=0;k<16;k++){let a=k*Math.PI/8;circle(x+r*.866*Math.sin(a),y+r*.866*Math.cos(a),4,'#29384a')}

 }

 for(let x of [352,783])line(x,0,x,1024,5)

 for(let y of [105,487,883])line(0,y,1024,y,5)

 for(let j=0;j<6;j++)rect(832,578+j*19,102,10,'#304356')

 for(let j=0;j<4;j++)rect(69,168+j*17,115,9,'#394657')

 }else{

 let warm=['wrist','flank'].includes(kind)

 let trim=warm?'#ffb34d':'#7586a1'

 let rows=kind=='wrist'?4:kind=='shin'?1:3

 for(let j=0;j<rows;j++){

 let h=1024/rows,y=j*h

 line(0,y,1024,y,14);line(0,y+11,1024,y+11,5,trim)

 for(let x of [127,807]){line(x,y,x,y+h*.61);line(x,y+h*.61,x+58,y+h*.71);line(x+58,y+h*.71,x+58,y+h)}

 rect(203,y+.16*h,196,12,'#252837')

 if(warm){rect(675,y+.1*h,99,h*.76,'#643521');rect(686,y+.125*h,79,h*.71,trim)}

 else for(let i=0;i<5;i++){rect(582,y+h*(.51+.055*i),160,h*.032,'#151c29');rect(582,y+h*(.54+.055*i),160,5,trim)}

 }

 if(kind=='shin'){line(0,121,512,333,11);line(512,333,1024,121,11);line(512,333,512,1000,6);rect(0,953,1024,32,trim)}

 }

 if(kind=='sun'||kind=='wrist'){

 let grad=g.createLinearGradient(0,0,0,1024)

 grad.addColorStop(0,'#bd5b1c');grad.addColorStop(.29,'#e8922b');grad.addColorStop(.95,'#ffb952')

 rect(0,0,1024,1024,grad)

 if(kind=='sun'){

 for(let [r,w,c] of [[1205,299,'#26354d'],[1086,64,'#80512b'],[1066,24,'#f8bc51'],[976,8,'#673b24']]){

 g.beginPath();g.ellipse(0,-316,r*1.073,r,0,0,7);g.lineWidth=w;g.strokeStyle=c;g.stroke()}

 line(280,0,280,442);line(280,442,239,483);line(239,483,239,595)

 for(let j=0;j<3;j++)rect(460,160+j*17,88,8,'#793b1b')

 }else{

 rect(0,0,1024,1024,'#da7322');rect(0,0,1024,120,'#eb9125')

 for(let j of [136,889]){line(0,j,1024,j,17,'#663116');line(0,j+13,1024,j+13,6,'#f6bf60')}

 for(let j of [284,723]){line(j,0,j,290);line(j,290,j+47,340);line(j+47,340,j+47,1024)}

 for(let i=0;i<4;i++){circle(172+i*239,516,61,'#602b14');circle(172+i*239,516,55,'#ffb552')}

 }

}else if(!['chest','shin'].includes(kind)){

 for(let i=0;i<18;i++){

 let x=27+(i*227+186)%936,y=46+(i*461+59)%910

 rect(x,y,41,4,'#192336');rect(x,y+5,41,3,'#dde2ea')

 line(x+41,y,x+54,y-17,3);line(x+54,y-17,x+54,y-66,3)

 }

 for(let y of [222,718]){line(0,y,310,y,6);line(310,y,335,y-28);line(335,y-28,510,y-28)}

 if(kind=='shoulder'||kind=='hip'){

 rect(0,0,58,1024,'#293c53');rect(58,0,158,1024,'#bbbad3');rect(216,0,12,1024,'#26344a')

 for(let z of [166,546,934])line(0,z,229,z,7)

 }

}

 if(kind!='chest')hatch14(g,['sun','wrist','flank'].includes(kind),kind.length)

if(seed){

 let warm=kind==='flank',ink=warm?'#69351d':'#1e2c43',deep=warm?'#472a20':'#101c2d',rim=warm?'#ffcb72':'#a7bbd3',mid=warm?'#a25425':'#465c75'

 let state=seed*197+73,rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)

 let pick=a=>a[Math.floor(rand()*a.length)]

 rect(0,0,1024,1024,base)

 rect(0,0,1024,1024,pick(['#101b3612','#ffffff0d','#0d1d3c09','#7390ad14']))

 function trace(pts,col,w,fill){

 g.beginPath();for(let [x,y] of pts)g.lineTo(x,y)

 if(fill){g.closePath();g.fillStyle=fill;g.fill()}

 g.lineJoin='round';g.lineWidth=w;g.strokeStyle=col;g.stroke()

 }

 function seam(pts,w=4,fill){

 trace(pts.map(([x,y])=>[x+2,y+4]),'#fff6eb55',w+1)

 trace(pts,ink,w,fill)

 }

 function hatch(x,y,w,h,b,fill){seam([[x,y+b],[x+b,y],[x+w-b,y],[x+w,y+b],[x+w,y+h-b],[x+w-b,y+h],[x+b,y+h],[x,y+h-b],[x,y+b]],4,fill)}

 function stud(x,y,r=7){circle(x,y,r+1,deep);circle(x,y,r-2,mid);line(x-r*.55,y-2,x+r*.55,y-2,2,rim)}

 function duct(x,y,w,h,n){ if(kind==="collar"&&n===7)duct56=new T.Vector4(x,y,w,h)

 hatch(x-10,y-10,w+20,h+20,10,mid)

 rect(x,y,w,h,deep)

 for(let i=0;i<n;i++){let d=w/n;rect(x+i*d,y,d*.61,h,mid);rect(x+i*d,y,3,h,rim);rect(x+i*d,y,d*.61,h*.26,'#000b204d')}

 }

 let edge=pick([83,115,141]),u=267+rand()*240,v=350+rand()*300

 if(seed%3===0){g.translate(1024,0);g.scale(-1,1)}

 rect(0,0,edge,1024,kind==='shoulder'||kind==='hip'?'#a9b3ce':mid)

 rect(edge-13,0,14,1024,ink)

 for(let y of [v-221,v+183]){line(0,y,edge,y,6,deep);stud(edge-34,y+21,9)}

 for(let y of [56,887]){rect(edge*.28,y,16,70,deep);rect(edge*.28+3,y+4,10,43,'#fbc370')}

 let split=seed%2?66:-59

 seam([[edge,v],[u,v],[u+54,v+split],[697,v+split],[743,v+split-46],[1024,v+split-46]],7)

 seam([[u,0],[u,143],[u-41,184],[u-41,v-40],[u,v]],4)

 seam([[u+93,v+split],[u+93,739],[u+136,782],[u+136,1024]])

 let z=seed%5

 if(z===0||z===3){

 let x=u+43,w=937-x

 hatch(x,63,w,v-156,31,'#172f4925')

 duct(x+29,97,w-58,Math.min(136,v-246),z===3?11:7)

 for(let i of [-1,1])stud(i<0?x+24:x+w-24,v-115)

 }else{

 let x=u+106

 seam([[x,0],[x,v-176],[x+44,v-132],[832,v-132],[832,v-178],[1024,v-178]],4)

 for(let i=0;i<3;i++){rect(x+35,54+i*21,110-19*i,10,ink);rect(x+35,64+i*21,110-19*i,3,rim)}

 hatch(859,53,96,159,16,'#ffffff17');stud(907,83);rect(882,166,50,16,deep);rect(887,168,27,11,'#ffc65e')

 }

 if(z===1||z===3){

 let x=302,y=780

 for(let [r,c] of [[112,ink],[105,rim],[99,mid],[81,deep],[69,mid],[59,base],[33,ink],[26,mid]])circle(x,y,r,c)

 for(let k=0;k<6;k++)stud(x+91*Math.cos(k*pi/3),y+91*Math.sin(k*pi/3),6)

 }else{

 let x=edge+39

 hatch(x,v+61,u+15-x,896-v,18,'#15274b1a')

 for(let i=0;i<3;i++)rect(x+21+i*21,884,11,44,deep)

 seam([[x+11,v+112],[u-51,v+112],[u-51,v+173]])

 stud(u-24,927)

 }

 let y=Math.max(732,v+99)

 if(z===4||z===2){duct(721,y,203,88,z===4?5:9);seam([[824,y+98],[824,904],[863,943],[863,1024]])}

 else{

 hatch(701,y,253,961-y,21,'#ffffff12')

 for(let i=0;i<3;i++)rect(730,y+38+18*i,117,8,ink)

 for(let x of [729,923])stud(x,933)

 }

 for(let i=0;i<5;i++)rect(u+134+i*19,v+split-24,9,12,ink)

 for(let x of [edge+22,975])for(let y of [36,966])stud(x,y)

 for(let i=0;i<3;i++){let x=212+rand()*687,y=rand()*881+60;line(x,y,x+26,y,3,ink);line(x+32,y,x+39,y,3,ink)}

 g.setTransform(1,0,0,1,0,0)

}



 for(let x of [54,963])for(let y of [55,961,452]){circle(x,y,12,'#172332');circle(x,y,7,'#8a9298');line(x-6,y,x+6,y)}

 g.strokeStyle='#121928';g.lineWidth=20;g.strokeRect(0,0,1024,1024)

 g.strokeStyle='#fff6d458';g.lineWidth=4;g.strokeRect(14,14,996,996)

 if(seed){

 let scuff31=seed*2049

 function sample31(){scuff31=(Math.imul(scuff31,1664525)+1013904223)>>>0;return scuff31/4294967296}

 g.save()

 for(let j=0;j<4;j++){

  for(let k=0;k<12;k++){

   let xx=20+942*sample31(),yy=11+12*sample31(),sz=3+sample31()*22

   line(xx,yy,xx+sz,yy-1,1+sample31()*3,'#e8edff78')

   line(xx,yy+3,xx+sz*.63,yy+2,1.3,'#11152389')

  }

  g.translate(1024,0);g.rotate(pi/2)

 }

 g.restore()

 if(seed%4===1||kind==='flank'&&seed%3===0){

 g.save();g.translate(663,964);rect(-5,-4,158,29,'#182134')

 for(let j=0;j<6;j++)line(j*24+5,18,j*24+16,2,9,'#edb656')

 g.restore()

 }

}

 let t=new T.CanvasTexture(c);t.userData.duct56=duct56;t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.anisotropy=4

 return new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.41,metalness:.38})

}

let paints={}

const thrust32={"chest":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,11,11,0,0,2,2,2,2,0,0,0,0],[0,0,0,0,20,20,0,0,6,6,6,6,0,0,0,0],[0,0,0,0,26,26,0,0,9,9,9,9,0,0,0,0],[0,0,0,0,31,31,0,0,11,11,11,11,0,0,0,0],[0,0,0,0,35,35,0,0,13,13,13,13,0,0,0,0],[0,0,0,0,37,37,0,0,14,14,14,14,0,0,0,0],[0,0,0,0,37,37,0,0,14,14,14,14,0,0,0,0],[0,0,0,0,35,35,0,0,13,13,13,13,0,0,0,0],[0,0,0,0,31,31,0,0,11,11,11,11,0,0,0,0],[0,0,0,0,26,26,0,0,9,9,9,9,0,0,0,0],[0,0,0,0,20,20,0,0,6,6,6,6,0,0,0,0],[0,0,0,0,14,14,0,0,4,4,4,4,0,0,0,0],[0,0,0,0,8,8,0,0,1,1,1,1,0,0,0,0],[0,0,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,8,8,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,14,14,0,0,0,0,4,4,4,4],[0,0,0,0,0,0,20,20,0,0,0,0,6,6,6,6],[0,0,0,0,0,0,26,26,0,0,0,0,9,9,9,9],[0,0,0,0,0,0,31,31,0,0,0,0,11,11,11,11],[0,0,0,0,0,0,35,35,0,0,0,0,13,13,13,13],[0,0,0,0,0,0,37,37,0,0,0,0,14,14,14,14],[0,0,0,0,0,0,37,37,0,0,0,0,14,14,14,14],[0,0,0,0,0,0,35,35,0,0,0,0,13,13,13,13],[0,0,0,0,0,0,31,31,0,0,0,0,11,11,11,11],[0,0,0,0,0,0,26,26,0,0,0,0,9,9,9,9],[0,0,0,0,0,0,20,20,0,0,0,0,6,6,6,6],[0,0,0,0,0,0,14,14,0,0,0,0,3,3,3,3],[0,0,0,0,0,0,8,8,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,8,8,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,12,12,0,0,0,0,3,3,3,3],[0,0,0,0,0,0,16,16,0,0,0,0,4,4,4,4],[0,0,0,0,0,0,19,19,0,0,0,0,6,6,6,6],[0,0,0,0,0,0,22,22,0,0,0,0,7,7,7,7],[0,0,0,0,0,0,24,24,0,0,0,0,8,8,8,8],[0,0,0,0,0,0,25,25,0,0,0,0,9,9,9,9],[0,0,0,0,0,0,25,25,0,0,0,0,9,9,9,9],[0,0,0,0,0,0,25,25,0,0,0,0,9,9,9,9],[0,0,0,0,0,0,23,23,0,0,0,0,9,9,9,9],[0,0,0,0,0,0,21,21,0,0,0,0,8,8,8,8],[0,0,0,0,0,0,18,18,0,0,0,0,6,6,6,6],[0,0,0,0,0,0,15,15,0,0,0,0,3,3,3,3],[0,0,0,0,0,0,11,11,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,6,6,10,10,10,10,0,0,0,0],[0,0,0,0,0,0,3,3,18,18,18,18,0,0,0,0],[0,0,0,0,0,0,0,0,26,26,26,26,0,0,0,0],[0,0,0,0,0,0,0,0,32,32,32,32,0,0,0,0],[0,0,0,0,0,0,0,0,35,35,35,35,0,0,0,0],[0,0,0,0,0,0,0,0,36,36,36,36,0,0,0,0],[0,0,0,0,0,0,0,0,34,34,34,34,0,0,0,0],[0,0,0,0,0,0,0,0,28,28,28,28,0,0,0,0],[0,0,0,0,0,0,0,0,21,21,21,21,0,0,0,0],[4,4,0,0,3,3,0,0,13,13,13,13,0,0,0,0],[8,8,0,0,7,7,0,0,3,4,3,4,0,0,0,0],[12,12,0,0,11,11,0,0,0,0,0,0,6,4,6,4],[16,16,0,0,15,15,0,0,0,0,0,0,14,11,14,11],[20,20,0,0,18,18,0,0,0,0,0,0,21,18,21,18],[23,23,0,0,20,20,0,0,0,0,0,0,28,24,28,24],[25,25,0,0,22,22,0,0,0,0,0,0,35,31,35,31],[27,27,0,0,23,23,0,0,0,0,0,0,41,37,41,37],[27,27,0,0,23,23,0,0,0,0,0,0,45,41,45,41],[27,27,0,0,23,23,0,0,0,0,0,0,46,42,46,42],[27,27,0,0,23,23,0,0,0,0,0,0,45,41,44,40],[27,27,0,0,24,24,0,0,0,0,0,0,41,36,40,36],[27,27,0,0,26,26,0,0,0,0,0,0,35,31,35,30],[26,26,0,0,27,27,0,0,0,0,0,0,29,24,28,24],[25,25,0,0,29,29,0,0,0,0,0,0,22,17,22,17],[22,22,0,0,30,30,0,0,0,0,0,0,16,12,16,12],[19,19,0,0,31,31,0,0,0,0,0,0,11,6,11,6],[15,15,0,0,30,30,0,0,0,0,0,0,5,1,5,1],[10,10,0,0,29,29,0,0,0,0,0,0,0,0,0,0],[6,6,0,0,28,28,0,0,2,3,2,3,0,0,0,0],[2,2,0,0,27,27,0,0,5,5,6,6,0,0,0,0],[0,0,0,0,26,25,0,0,7,7,11,11,0,0,0,0],[0,0,0,0,26,25,0,0,11,11,22,22,2,2,0,0],[0,1,0,0,28,27,0,0,18,18,39,39,8,8,0,0],[0,4,0,0,34,31,0,0,28,28,60,60,15,15,0,0],[0,7,1,0,43,40,0,0,39,39,85,85,22,23,0,0],[0,10,1,0,53,49,0,0,48,48,100,100,30,30,0,0],[0,13,1,0,62,58,0,0,53,53,100,100,37,37,0,0],[17,26,0,0,66,62,0,0,51,50,100,100,41,41,0,0],[33,40,0,0,64,59,0,0,37,36,100,100,42,43,0,0],[38,44,0,0,53,47,0,0,0,0,100,100,44,45,0,0],[8,21,1,0,29,20,0,0,0,0,76,74,66,68,0,0],[0,0,62,57,0,0,26,35,0,0,29,27,79,82,5,13],[0,0,100,100,0,0,56,62,0,0,19,17,83,86,48,53],[0,0,100,100,0,0,76,80,0,0,12,8,76,80,58,63],[0,0,100,100,0,0,90,92,0,0,6,1,60,66,51,58],[0,0,100,100,0,0,98,99,0,0,3,0,33,42,29,39],[0,0,100,100,0,0,100,100,22,7,21,6,0,1,0,2],[0,0,100,100,0,0,100,100,50,43,46,38,0,0,0,4],[0,0,100,100,0,0,98,95,66,61,55,49,0,0,3,8],[0,0,100,100,0,0,86,82,72,68,49,44,0,0,11,14],[0,0,61,66,0,0,65,60,71,68,20,13,0,0,21,23],[10,0,0,9,0,1,31,21,63,60,0,0,0,0,60,63],[43,36,0,0,38,45,0,0,49,48,0,0,0,0,95,96],[42,35,0,0,67,72,0,0,42,42,0,0,18,18,100,100],[29,21,0,0,81,86,0,0,43,43,0,0,33,31,100,100],[14,0,0,1,85,88,0,0,40,41,0,0,37,35,100,100],[8,0,0,5,79,82,0,0,35,36,0,0,36,33,100,100],[12,3,0,0,66,68,0,0,28,29,0,0,32,28,93,91],[16,11,0,0,50,52,0,0,19,22,0,0,28,23,73,70],[19,17,0,0,33,34,0,0,11,14,0,0,25,20,53,50],[22,21,0,0,17,18,0,0,4,7,0,0,24,19,39,35],[24,24,0,0,4,5,0,0,0,3,0,0,25,20,30,26],[25,25,0,0,0,0,2,2,0,0,0,0,25,20,27,22],[26,26,0,0,0,0,5,5,0,0,0,0,25,21,25,21],[25,25,0,0,0,0,5,5,0,0,0,0,25,21,25,21],[24,24,0,0,0,0,4,4,0,0,0,0,24,21,24,21],[23,23,0,0,0,0,3,3,0,0,0,0,23,20,23,20],[21,21,0,0,0,0,0,0,0,0,0,0,22,20,22,20],[20,20,0,0,0,0,0,0,0,0,0,0,22,20,22,20],[19,19,0,0,1,1,0,0,0,0,0,0,21,20,21,20],[17,17,0,0,4,4,0,0,0,0,0,0,21,20,21,20],[16,16,0,0,5,5,0,0,0,0,0,0,20,20,20,20],[15,15,0,0,6,6,0,0,0,0,0,0,19,19,19,19],[13,13,0,0,6,6,0,0,0,0,0,0,18,18,18,18],[12,12,0,0,6,6,0,0,0,0,0,0,17,17,17,17],[11,11,0,0,6,6,0,0,0,0,0,0,15,15,15,15],[9,9,0,0,5,5,0,0,0,0,0,0,14,14,14,14],[8,8,0,0,4,4,0,0,0,0,0,0,12,12,12,12],[7,7,0,0,3,3,0,0,0,0,0,0,10,10,10,10],[6,6,0,0,2,2,0,0,0,0,0,0,9,9,9,9],[4,4,0,0,2,2,0,0,0,0,0,0,7,7,7,7],[3,3,0,0,1,1,0,0,0,0,0,0,6,6,6,6],[3,3,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[2,2,0,0,0,0,0,0,0,0,0,0,4,4,4,4],[1,1,0,0,0,0,0,0,0,0,0,0,3,3,3,3],[1,1,0,0,0,0,0,0,0,0,0,0,3,3,3,3],[0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"flank":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,7,7,7,7,0,0,0,0],[0,0,4,4,0,0,0,0,19,19,19,19,0,0,0,0],[0,0,9,9,0,0,0,0,35,35,35,35,0,0,0,0],[0,0,13,13,0,0,2,2,52,52,52,52,0,0,0,0],[0,0,14,14,0,0,8,8,62,62,62,62,0,0,0,0],[0,0,13,13,0,0,17,17,69,69,69,69,0,0,0,0],[0,0,10,10,0,0,27,27,75,75,75,75,0,0,0,0],[0,0,5,5,0,0,37,37,78,78,78,78,0,0,0,0],[0,0,0,0,0,0,48,48,79,79,79,79,0,0,0,0],[8,8,0,0,0,0,57,57,79,79,79,79,0,0,0,0],[12,12,0,0,0,0,63,63,77,77,77,77,0,0,0,0],[14,14,0,0,0,0,66,66,74,74,74,74,0,0,0,0],[14,14,0,0,0,0,66,66,69,69,69,69,0,0,0,0],[13,13,0,0,0,0,62,62,61,61,61,61,0,0,0,0],[10,10,0,0,0,0,55,55,49,49,49,49,0,0,0,0],[3,3,0,0,0,0,46,46,32,32,32,32,0,0,0,0],[0,0,4,4,0,0,35,35,3,3,3,3,0,0,0,0],[0,0,32,32,0,0,25,25,0,0,0,0,27,27,26,26],[0,0,44,44,0,0,15,15,0,0,0,0,38,38,37,37],[0,0,50,50,0,0,7,7,0,0,0,0,42,42,41,41],[0,0,51,51,0,0,2,2,0,0,0,0,42,42,41,41],[0,0,53,53,0,0,0,0,0,0,0,0,43,43,42,42],[0,0,56,56,0,0,0,0,0,0,0,0,48,48,46,46],[0,0,62,62,0,0,0,0,0,0,0,0,56,56,55,55],[0,0,69,69,0,0,0,0,0,0,0,0,66,66,65,65],[0,0,75,75,0,0,0,0,0,0,0,0,74,74,74,74],[0,0,80,80,0,0,0,0,0,0,0,0,80,80,80,80],[0,0,82,82,2,2,0,0,0,0,0,0,83,83,83,83],[0,0,84,84,7,7,0,0,0,0,0,0,85,85,85,85],[0,0,88,88,15,15,0,0,0,0,0,0,89,89,89,89],[0,0,96,96,25,25,0,0,0,0,0,0,96,96,96,96],[0,0,100,100,35,35,0,0,0,0,0,0,100,100,100,100],[0,0,100,100,46,46,0,0,0,0,0,0,100,100,100,100],[0,0,100,100,55,55,0,0,0,0,0,0,100,100,100,100],[0,0,100,100,62,62,0,0,0,0,0,0,100,100,100,100],[0,0,100,100,66,66,0,0,0,0,0,0,100,100,100,100],[0,0,87,87,66,66,0,0,0,0,0,0,86,86,86,86],[0,0,54,54,63,63,0,0,0,0,0,0,57,57,57,57],[20,20,0,0,57,57,0,0,4,4,2,2,3,3,5,5],[47,47,0,0,48,48,0,0,55,55,54,54,0,0,1,1],[64,64,0,0,37,37,0,0,81,81,80,80,0,0,1,1],[74,74,0,0,27,27,0,0,96,96,95,95,0,0,2,2],[78,78,0,0,17,17,0,0,100,100,100,100,0,0,1,1],[75,75,0,0,8,8,0,0,95,95,95,95,0,0,1,1],[67,67,0,0,2,2,0,0,84,84,84,84,0,0,0,0],[55,55,0,0,0,0,0,0,69,69,69,69,0,0,0,0],[44,44,0,0,0,0,0,0,54,54,54,54,0,0,0,0],[36,36,0,0,0,0,0,0,44,44,44,44,0,0,0,0],[31,31,0,0,0,0,0,0,37,37,37,37,0,0,0,0],[29,29,0,0,0,0,0,0,34,34,34,34,0,0,0,0],[26,26,0,0,0,0,0,0,30,30,30,30,0,0,0,0],[20,20,0,0,0,0,0,0,23,23,23,23,0,0,0,0],[10,10,0,0,0,0,0,0,11,11,11,11,0,0,0,0],[0,0,10,10,0,0,0,0,0,0,0,0,8,8,8,8],[0,0,24,24,0,0,0,0,0,0,0,0,22,22,22,22],[0,0,33,33,0,0,0,0,0,0,0,0,30,30,30,30],[0,0,38,38,0,0,0,0,0,0,0,0,34,34,34,34],[0,0,40,40,0,0,0,0,0,0,0,0,36,36,36,36],[0,0,38,38,0,0,0,0,0,0,0,0,34,34,34,34],[0,0,34,34,0,0,0,0,0,0,0,0,31,31,31,31],[0,0,29,29,0,0,0,0,0,0,0,0,26,26,26,26],[0,0,23,23,0,0,0,0,0,0,0,0,21,21,21,21],[0,0,19,19,0,0,0,0,0,0,0,0,17,17,17,17],[0,0,17,17,0,0,0,0,0,0,0,0,15,15,15,15],[0,0,18,18,0,0,0,0,0,0,0,0,16,16,16,16],[0,0,20,20,0,0,0,0,0,0,0,0,18,18,18,18],[0,0,22,22,0,0,0,0,0,0,0,0,20,20,20,20],[0,0,23,23,0,0,0,0,0,0,0,0,20,20,20,20],[0,0,21,21,0,0,0,0,0,0,0,0,19,19,19,19],[0,0,18,18,0,0,0,0,0,0,0,0,16,16,16,16],[0,0,14,14,0,0,0,0,0,0,0,0,12,12,12,12],[0,0,9,9,0,0,0,0,0,0,0,0,8,8,8,8],[0,0,5,5,0,0,0,0,0,0,0,0,4,4,4,4],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[3,3,0,0,0,0,0,0,4,4,4,4,0,0,0,0],[7,7,0,0,0,0,0,0,8,8,8,8,0,0,0,0],[11,11,0,0,0,0,0,0,12,12,12,12,0,0,0,0],[14,14,0,0,0,0,0,0,16,16,16,16,0,0,0,0],[17,17,0,0,0,0,0,0,19,19,19,19,0,0,0,0],[18,18,0,0,0,0,0,0,20,20,20,20,0,0,0,0],[17,17,0,0,0,0,0,0,19,19,19,19,0,0,0,0],[15,15,0,0,0,0,0,0,17,17,17,17,0,0,0,0],[12,12,0,0,0,0,0,0,13,13,13,13,0,0,0,0],[8,8,0,0,0,0,0,0,9,9,9,9,0,0,0,0],[4,4,0,0,0,0,0,0,5,5,5,5,0,0,0,0],[1,1,0,0,0,0,0,0,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,5,5,5,5,0,0,0,0],[0,0,2,2,0,0,0,0,10,10,10,10,0,0,0,0],[0,0,5,5,0,0,0,0,15,15,15,15,0,0,0,0],[0,0,7,7,0,0,0,0,20,20,20,20,0,0,0,0],[0,0,9,9,0,0,0,0,25,25,25,25,0,0,0,0],[0,0,10,10,0,0,0,0,29,29,29,29,0,0,0,0],[0,0,11,11,0,0,0,0,31,31,31,31,0,0,0,0],[0,0,11,11,0,0,0,0,32,32,32,32,0,0,0,0],[0,0,10,10,0,0,0,0,30,30,30,30,0,0,0,0],[0,0,8,8,0,0,0,0,27,27,27,27,0,0,0,0],[0,0,6,6,0,0,0,0,22,22,22,22,0,0,0,0],[0,0,3,3,0,0,0,0,16,16,16,16,0,0,0,0],[0,0,0,0,0,0,0,0,8,8,8,8,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,10,10,10,10],[0,0,0,0,0,0,0,0,0,0,0,0,15,15,16,16],[1,1,0,0,0,0,0,0,0,0,0,0,19,19,20,20],[1,1,0,0,0,0,0,0,0,0,0,0,22,22,23,23],[2,2,0,0,0,0,0,0,0,0,0,0,24,24,25,25],[2,2,0,0,0,0,0,0,0,0,0,0,24,24,25,25],[2,2,0,0,0,0,0,0,0,0,0,0,23,23,24,24],[1,1,0,0,0,0,0,0,0,0,0,0,22,22,23,23],[1,1,0,0,0,0,0,0,0,0,0,0,20,20,21,21],[0,0,0,0,0,0,0,0,0,0,0,0,19,19,20,20],[0,0,0,0,0,0,0,0,0,0,0,0,21,21,21,21],[0,0,5,5,0,0,0,0,0,0,0,0,25,25,25,25],[0,0,14,14,0,0,0,0,0,0,0,0,32,32,32,32],[0,0,26,26,0,0,0,0,0,0,0,0,41,41,41,41],[0,0,39,39,0,0,0,0,0,0,0,0,51,51,51,51],[0,0,52,52,0,0,0,0,0,0,0,0,61,61,61,61],[0,0,63,63,0,0,0,0,0,0,0,0,68,68,68,68],[0,0,69,69,0,0,0,0,0,0,0,0,70,70,70,70],[0,0,69,69,0,0,0,0,0,0,0,0,68,68,68,68],[0,0,64,64,0,0,0,0,0,0,0,0,61,61,61,61],[0,0,54,54,0,0,0,0,0,0,0,0,50,50,50,50],[0,0,41,41,0,0,0,0,0,0,0,0,36,36,36,36],[0,0,26,26,0,0,0,0,0,0,0,0,21,21,21,21],[0,0,3,3,0,0,0,0,0,0,0,0,0,0,0,0],[22,22,0,0,0,0,0,0,21,21,21,21,0,0,0,0],[38,38,0,0,0,0,0,0,35,35,35,35,0,0,0,0],[52,52,0,0,0,0,0,0,48,48,48,48,0,0,0,0],[62,62,0,0,0,0,0,0,58,58,58,58,0,0,0,0],[68,68,0,0,0,0,0,0,64,64,64,64,0,0,0,0],[68,68,0,0,0,0,0,0,65,65,66,66,0,0,0,0],[62,62,0,0,0,0,0,0,62,62,62,62,0,0,0,0],[52,52,0,0,0,0,0,0,55,55,55,55,0,0,0,0],[39,39,0,0,0,0,0,0,46,46,46,46,0,0,0,0],[26,26,0,0,0,0,0,0,36,36,37,37,0,0,0,0],[14,14,0,0,0,0,0,0,28,28,29,29,0,0,0,0],[6,6,0,0,0,0,0,0,22,22,22,22,0,0,0,0],[0,0,0,0,0,0,0,0,16,16,17,17,0,0,0,0],[0,0,0,0,0,0,0,0,12,12,12,12,0,0,0,0],[0,0,0,0,0,0,0,0,7,7,8,8,0,0,0,0],[0,0,0,0,0,0,0,0,4,4,4,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,1,1,0,0,0,0,0,0],[0,0,0,0,6,4,0,0,5,5,4,4,0,0,0,0],[0,3,0,0,12,9,0,0,11,10,9,8,0,0,0,0],[0,8,0,0,19,14,0,0,17,16,15,13,0,0,0,0],[0,15,1,0,27,18,0,0,24,22,20,18,0,0,0,0],[3,21,3,0,33,21,0,1,29,27,25,22,0,0,0,1],[7,28,4,0,38,23,0,2,34,31,28,24,0,0,0,3],[10,32,5,0,40,22,0,3,37,33,29,25,0,0,0,4],[11,35,5,0,39,18,0,4,37,33,29,24,0,0,1,4],[12,36,5,0,36,12,0,5,36,31,27,21,0,0,1,5],[13,35,5,0,31,3,0,6,32,28,24,18,0,0,1,4],[12,34,5,0,22,0,0,11,28,24,20,14,0,0,0,4],[12,31,4,0,13,0,0,17,23,19,15,9,0,0,0,3],[12,27,2,0,3,0,3,23,18,14,10,4,0,0,0,3],[11,24,1,0,1,0,14,25,12,9,5,0,0,0,0,2],[11,19,0,0,0,0,21,28,5,1,0,0,0,0,0,4],[11,13,0,0,0,0,27,29,0,0,0,0,3,4,5,6],[11,7,0,0,0,0,31,29,0,0,0,0,10,9,9,8],[11,0,0,0,0,0,34,29,0,0,0,0,15,14,12,10],[12,0,0,5,0,0,36,29,0,0,0,0,19,17,15,13],[12,0,0,8,0,0,36,27,0,0,0,1,23,20,18,15],[13,0,0,9,0,1,35,25,0,0,0,1,25,22,20,17],[13,0,0,10,0,1,33,21,0,0,0,1,26,23,21,18],[12,0,0,11,0,2,29,16,0,0,0,1,27,24,22,18],[9,0,0,13,0,2,24,9,0,0,0,1,26,23,21,18],[6,0,0,14,0,3,17,0,0,0,0,1,25,22,20,17],[2,0,0,17,0,11,7,0,0,0,0,1,23,21,19,16],[0,0,6,18,7,18,0,0,0,0,0,0,21,19,17,15],[0,0,12,20,17,24,0,0,0,0,0,0,20,18,17,15],[0,0,18,23,26,30,0,0,0,0,0,0,19,18,17,15],[0,0,23,26,33,35,0,0,0,0,0,0,19,18,17,17],[0,0,28,29,38,39,0,0,0,0,0,0,19,19,18,18],[0,0,31,31,41,42,0,0,0,0,0,0,20,20,20,20],[0,0,33,33,43,43,0,0,0,0,0,0,21,21,21,21],[0,0,34,34,43,43,0,0,0,0,0,0,21,21,21,21],[0,0,34,34,42,42,0,0,0,0,0,0,21,21,21,21],[0,0,33,33,40,40,0,0,0,0,0,0,21,21,21,21],[0,0,31,31,38,38,0,0,0,0,0,0,21,21,21,21],[0,0,29,29,34,34,0,0,0,0,0,0,19,19,19,19],[0,0,25,25,30,30,0,0,0,0,0,0,18,18,18,18],[0,0,21,21,25,25,0,0,0,0,0,0,16,16,16,16],[0,0,15,15,19,19,0,0,0,0,0,0,13,13,13,13],[0,0,9,9,13,13,0,0,0,0,0,0,10,10,10,10],[0,0,3,3,7,7,0,0,0,0,0,0,8,8,8,8],[0,0,0,0,2,2,0,0,0,0,0,0,7,7,7,7],[3,3,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[5,5,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[5,5,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[5,5,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[5,5,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[5,5,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,6,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[7,7,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[8,8,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[10,10,0,0,0,0,3,3,0,0,0,0,4,4,4,4],[14,14,0,0,0,0,7,7,0,0,0,0,2,2,2,2],[19,19,0,0,0,0,13,13,0,0,0,0,0,0,0,0],[24,24,0,0,0,0,18,18,3,3,3,3,0,0,0,0],[30,30,0,0,0,0,23,23,7,7,7,7,0,0,0,0],[36,36,0,0,0,0,29,29,10,10,10,10,0,0,0,0],[42,42,0,0,0,0,35,35,12,12,12,12,0,0,0,0],[50,50,0,0,0,0,44,44,13,13,13,13,0,0,0,0],[60,60,0,0,0,0,53,53,12,12,12,12,0,0,0,0],[71,71,0,0,0,0,64,64,10,10,10,10,0,0,0,0],[81,81,0,0,0,0,73,73,6,6,6,6,0,0,0,0],[88,88,0,0,0,0,80,80,2,2,2,2,0,0,0,0],[91,91,0,0,0,0,82,82,0,0,0,0,0,0,0,0],[89,89,0,0,0,0,79,79,0,0,0,0,4,4,4,4],[81,81,0,0,0,0,71,71,0,0,0,0,6,6,6,6],[68,68,0,0,0,0,59,59,0,0,0,0,7,7,7,7],[53,53,0,0,0,0,44,44,0,0,0,0,7,7,7,7],[39,39,0,0,0,0,30,30,0,0,0,0,7,7,7,7],[26,26,0,0,0,0,17,17,0,0,0,0,6,6,6,6],[16,16,0,0,0,0,7,6,0,0,0,0,6,6,6,6],[10,10,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[6,5,0,0,4,5,0,0,0,0,0,0,5,6,5,6],[0,0,1,2,10,10,0,0,0,0,0,0,5,5,5,5],[0,0,15,16,18,18,0,0,0,0,0,0,3,4,3,4],[0,0,30,30,28,28,0,0,0,0,0,0,1,2,1,2],[0,0,45,46,39,40,0,0,0,0,0,0,0,0,0,0],[0,0,60,61,50,50,0,0,3,2,2,2,0,0,0,0],[0,0,72,73,59,59,0,0,5,5,5,5,0,0,0,0],[0,0,80,80,64,64,0,0,7,6,7,6,0,0,0,0],[0,0,81,82,64,64,0,0,7,7,7,7,0,0,0,0],[0,0,77,77,60,60,0,0,6,5,6,5,0,0,0,0],[0,0,67,67,52,52,0,0,3,3,3,3,0,0,0,0],[0,0,53,53,41,42,0,0,0,0,0,0,0,0,0,0],[0,0,37,38,30,31,0,0,0,0,0,0,0,1,0,1],[0,0,22,23,20,21,0,0,0,0,0,0,3,3,2,3],[0,0,8,9,12,13,0,0,0,0,0,0,4,5,4,4],[2,0,0,0,6,8,0,0,0,0,0,0,5,5,4,5],[7,4,0,0,3,7,0,0,0,0,0,0,5,6,5,5],[8,4,0,0,2,6,0,0,0,0,0,0,6,6,5,4],[8,2,0,0,1,7,0,0,0,0,0,0,6,6,4,4],[7,1,0,0,1,7,0,0,0,0,0,0,6,6,4,4],[7,0,0,0,1,7,0,0,0,0,0,0,6,6,4,4],[7,0,0,0,1,8,0,0,0,0,0,0,6,6,4,3],[7,0,0,0,1,8,0,0,0,0,0,0,6,6,4,3],[7,0,0,0,1,8,0,0,0,0,0,0,6,6,4,3],[7,0,0,0,1,8,0,0,0,0,0,0,6,5,4,3],[7,0,0,0,1,8,0,0,0,0,0,0,6,5,4,3],[7,0,0,0,1,8,0,0,0,0,0,0,6,5,3,3],[7,0,0,0,2,8,0,0,0,0,0,0,6,5,3,3],[7,0,0,0,2,8,0,0,0,0,0,0,6,5,3,2],[6,0,0,0,2,8,0,0,0,0,0,0,6,5,3,2],[6,0,0,0,2,8,0,0,0,0,0,0,6,5,3,2],[6,0,0,0,2,9,0,0,0,0,0,0,6,5,3,2],[6,0,0,0,2,9,0,0,0,0,0,0,6,5,3,2],[6,0,0,0,2,9,0,0,0,0,0,0,5,5,3,2],[6,0,0,0,2,9,0,0,0,0,0,0,5,5,3,2],[6,0,0,0,2,9,0,0,0,0,0,0,5,5,3,2],[6,0,0,0,2,9,0,0,0,0,0,0,5,5,2,2],[6,0,0,0,2,9,0,0,0,0,0,0,5,5,2,2],[6,0,0,0,2,9,0,0,0,0,0,0,5,4,2,1],[6,0,0,0,2,9,0,0,0,0,0,0,5,4,2,1],[6,0,0,0,2,9,0,0,0,0,0,0,5,4,2,1],[5,0,0,0,3,9,0,0,0,0,0,0,5,4,2,1],[2,0,0,4,4,10,0,0,0,0,0,0,5,4,2,1],[0,0,4,10,6,11,0,0,0,0,0,0,5,4,1,0],[0,0,14,18,10,15,0,0,0,0,0,0,4,3,1,0],[0,0,25,28,16,20,0,0,0,0,0,0,3,3,0,0],[0,0,37,40,22,25,0,0,0,0,0,0,2,1,0,0],[0,0,48,50,28,31,0,0,0,0,0,0,1,0,0,0],[0,0,58,59,33,36,0,0,0,0,0,2,0,0,0,0],[0,0,64,66,37,39,0,0,0,0,2,2,0,0,0,0],[0,0,67,68,39,41,0,0,0,0,2,3,0,0,0,0],[0,0,65,67,38,40,0,0,0,0,2,3,0,0,0,0],[0,0,60,61,36,37,0,0,0,0,1,2,0,0,0,0],[0,0,52,53,31,32,0,0,0,0,1,1,0,0,0,0],[0,0,42,43,25,26,0,0,0,0,0,0,0,0,0,0],[0,0,31,32,18,19,0,0,0,0,0,0,0,0,0,0],[0,0,21,21,11,12,0,0,0,0,0,0,0,0,0,0],[0,0,13,13,4,5,0,0,0,0,1,1,0,0,0,0],[0,0,8,9,0,0,0,0,2,1,2,2,0,0,0,0],[0,0,6,7,0,0,4,3,3,2,3,3,0,0,0,0],[0,0,6,7,0,0,6,5,4,3,4,4,0,0,0,0],[0,0,7,8,0,0,7,6,4,4,5,4,0,0,0,0],[0,0,8,9,0,0,8,6,5,4,5,5,0,0,0,0],[0,0,8,9,0,0,8,7,5,5,6,5,0,0,0,0],[0,0,7,8,0,0,9,8,5,5,6,5,0,0,0,0],[0,0,4,5,0,0,10,10,5,5,6,5,0,0,0,0],[3,2,0,0,0,0,13,13,5,5,6,5,0,0,0,0],[15,15,0,0,0,0,18,17,5,4,5,5,0,0,0,0],[27,27,0,0,0,0,24,23,4,3,4,4,0,0,0,0],[39,38,0,0,0,0,30,30,2,1,2,2,0,0,0,0],[49,49,0,0,0,0,37,36,0,0,0,0,0,0,0,0],[57,57,0,0,0,0,42,41,0,0,0,0,0,0,0,0],[62,62,0,0,0,0,45,45,0,0,0,0,0,0,0,0],[63,63,0,0,0,0,46,46,0,0,0,0,1,1,0,0],[60,60,0,0,0,0,45,45,0,0,0,0,0,0,0,0],[53,53,0,0,0,0,41,41,0,0,0,0,0,0,0,0],[44,44,0,0,0,0,36,36,0,0,0,0,0,0,0,0],[32,32,0,0,0,0,29,29,1,2,2,2,0,0,0,0],[20,20,0,0,0,0,23,23,3,4,4,4,0,0,0,0],[6,6,0,0,0,0,18,18,5,5,5,5,0,0,0,0],[0,0,6,6,0,0,14,14,5,5,5,6,0,0,0,0],[0,0,11,11,0,0,12,12,6,6,6,6,0,0,0,0],[0,0,13,13,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,13,13,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,13,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,14,14,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,15,15,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,15,15,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,15,15,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,15,15,0,0,11,11,6,6,6,6,0,0,0,0],[0,0,12,12,0,0,9,9,4,5,4,5,0,0,0,0],[0,0,9,9,0,0,6,6,3,3,3,3,0,0,0,0],[0,0,5,5,0,0,4,4,1,1,1,1,0,0,0,0],[0,0,1,1,0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"hip":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,11,11,2,2,2,2,0,0,0,0],[0,0,0,0,0,0,30,30,10,10,10,10,0,0,0,0],[0,0,0,0,0,0,55,55,20,20,20,20,0,0,0,0],[0,0,0,0,0,0,83,83,32,32,32,32,0,0,0,0],[0,0,0,0,0,0,98,98,38,38,38,38,0,0,0,0],[0,0,0,0,0,0,100,100,42,42,42,42,0,0,0,0],[0,0,0,0,0,0,100,100,45,45,45,45,0,0,0,0],[0,0,0,0,0,0,100,100,45,45,45,45,0,0,0,0],[0,0,0,0,0,0,100,100,43,43,43,43,0,0,0,0],[0,0,0,0,0,0,99,99,38,38,38,38,0,0,0,0],[0,0,0,0,0,0,84,84,32,32,32,32,0,0,0,0],[0,0,0,0,0,0,66,66,25,25,25,25,0,0,0,0],[0,0,0,0,0,0,48,48,17,17,17,17,0,0,0,0],[0,0,0,0,0,0,32,32,11,11,11,11,0,0,0,0],[0,0,0,0,0,0,18,18,6,6,6,6,0,0,0,0],[6,6,0,0,0,0,8,8,7,7,7,7,0,0,0,0],[16,16,0,0,0,0,4,4,14,14,14,14,0,0,0,0],[28,28,0,0,0,0,5,5,26,26,26,26,0,0,0,0],[44,44,0,0,0,0,9,9,40,40,40,40,0,0,0,0],[60,60,0,0,0,0,14,14,54,54,54,54,0,0,0,0],[75,75,0,0,0,0,18,18,68,68,68,68,0,0,0,0],[85,85,0,0,0,0,21,21,78,78,78,78,0,0,0,0],[91,91,0,0,0,0,22,22,83,83,83,83,0,0,0,0],[90,90,0,0,0,0,18,18,81,81,81,81,0,0,0,0],[82,82,0,0,0,0,5,5,73,73,73,73,0,0,0,0],[69,69,0,0,22,22,0,0,60,60,60,60,0,0,0,0],[54,54,0,0,44,44,0,0,42,42,42,42,0,0,0,0],[38,38,0,0,64,64,0,0,17,17,17,17,0,0,0,0],[40,40,0,0,81,81,0,0,0,0,0,0,23,23,23,23],[52,52,0,0,95,95,0,0,0,0,0,0,40,40,40,40],[59,59,0,0,100,100,0,0,0,0,0,0,50,50,50,50],[63,63,0,0,100,100,0,0,0,0,0,0,55,55,55,55],[64,64,0,0,100,100,0,0,0,0,0,0,58,58,58,58],[63,63,0,0,100,100,0,0,0,0,0,0,61,61,61,61],[61,61,0,0,93,93,0,0,0,0,0,0,67,67,67,67],[60,60,0,0,77,77,0,0,0,0,0,0,76,76,76,76],[59,59,0,0,58,58,0,0,0,0,0,0,85,85,85,85],[60,60,0,0,38,38,3,3,0,0,0,0,94,94,94,94],[59,59,0,0,19,19,8,8,0,0,0,0,100,100,100,100],[57,57,0,0,1,1,12,12,0,0,0,0,99,99,99,99],[52,52,0,0,0,0,17,17,0,0,0,0,93,93,93,93],[45,45,0,0,0,0,17,17,0,0,0,0,81,81,81,81],[35,35,0,0,0,0,14,14,0,0,0,0,65,65,65,65],[25,25,0,0,0,0,9,9,0,0,0,0,47,47,47,47],[16,16,0,0,0,0,5,5,0,0,0,0,31,31,31,31],[8,8,0,0,0,0,1,1,0,0,0,0,17,17,17,17],[2,2,0,0,0,0,0,0,0,0,0,0,7,7,7,7],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,4,4,4,4],[4,4,0,0,0,0,0,0,0,0,0,0,11,11,11,11],[10,10,0,0,0,0,2,2,0,0,0,0,21,21,21,21],[17,17,0,0,0,0,5,5,0,0,0,0,33,33,33,33],[24,24,0,0,0,0,9,9,0,0,0,0,45,45,45,45],[31,31,0,0,0,0,12,12,0,0,0,0,58,58,58,58],[37,37,0,0,0,0,15,15,0,0,0,0,68,68,68,68],[41,41,0,0,0,0,16,16,0,0,0,0,75,75,75,75],[43,43,0,0,0,0,17,17,0,0,0,0,78,78,78,78],[42,42,0,0,0,0,17,17,0,0,0,0,76,76,76,76],[38,38,0,0,0,0,15,15,0,0,0,0,69,69,69,69],[32,32,0,0,0,0,12,12,0,0,0,0,59,59,59,59],[25,25,0,0,0,0,9,9,0,0,0,0,47,47,47,47],[18,18,0,0,0,0,6,6,0,0,0,0,35,35,35,35],[11,11,0,0,0,0,3,3,0,0,0,0,23,23,23,23],[5,5,0,0,0,0,0,0,0,0,0,0,12,12,12,12],[1,1,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,0,0,0,0,3,3,3,3,0,0,0,0],[11,11,0,0,0,0,0,0,10,10,10,10,0,0,0,0],[21,21,0,0,0,0,3,3,19,19,19,19,0,0,0,0],[32,32,0,0,0,0,6,6,29,29,29,29,0,0,0,0],[44,44,0,0,0,0,9,9,40,40,40,40,0,0,0,0],[55,55,0,0,0,0,13,13,50,50,50,50,0,0,0,0],[64,64,0,0,0,0,15,15,58,58,58,58,0,0,0,0],[70,70,0,0,0,0,17,17,64,64,64,64,0,0,0,0],[72,72,0,0,0,0,17,17,65,65,65,65,0,0,0,0],[69,69,0,0,0,0,16,16,63,63,63,63,0,0,0,0],[63,63,0,0,0,0,12,12,57,57,57,57,0,0,0,0],[53,53,0,0,0,0,2,2,48,48,48,48,0,0,0,0],[42,42,0,0,13,13,0,0,36,36,36,36,0,0,0,0],[30,30,0,0,28,28,0,0,22,22,22,22,0,0,0,0],[19,19,0,0,41,41,0,0,3,3,3,3,0,0,0,0],[26,26,0,0,52,52,0,0,0,0,0,0,17,17,17,17],[33,33,0,0,62,62,0,0,0,0,0,0,27,27,27,27],[38,38,0,0,70,70,0,0,0,0,0,0,32,32,32,32],[42,42,0,0,75,75,0,0,0,0,0,0,35,35,35,35],[43,43,0,0,78,78,0,0,0,0,0,0,37,37,37,37],[44,44,0,0,79,79,0,0,0,0,0,0,37,37,37,37],[43,43,0,0,78,78,0,0,0,0,0,0,37,37,37,37],[41,41,0,0,75,75,0,0,0,0,0,0,35,35,35,35],[38,38,0,0,69,69,0,0,0,0,0,0,32,32,32,32],[34,34,0,0,61,61,0,0,0,0,0,0,28,28,28,28],[28,28,0,0,51,51,0,0,0,0,0,0,23,23,23,23],[21,21,0,0,39,39,0,0,0,0,0,0,18,18,18,18],[14,14,0,0,28,28,0,0,0,0,0,0,12,12,12,12],[8,8,0,0,17,17,0,0,0,0,0,0,7,7,7,7],[3,3,0,0,9,9,0,0,0,0,0,0,2,2,2,2],[0,0,0,0,2,2,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[3,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[13,13,0,0,3,3,0,0,5,5,5,5,0,0,0,0],[29,29,0,0,10,10,0,0,14,14,14,14,0,0,0,0],[50,50,0,0,18,18,0,0,26,26,26,26,0,0,0,0],[76,76,0,0,27,27,0,0,40,40,40,40,0,0,0,0],[100,100,0,0,35,35,0,0,56,56,56,56,0,0,0,0],[100,100,0,0,39,39,0,0,71,71,71,71,0,0,0,0],[100,100,0,0,37,37,0,0,83,83,83,83,0,0,0,0],[100,100,0,0,26,26,0,0,89,89,89,89,0,0,0,0],[100,100,0,0,0,0,8,8,90,90,90,90,0,0,0,0],[100,100,0,0,0,0,38,38,86,86,86,86,0,0,0,0],[100,100,0,0,0,0,57,57,76,76,76,76,0,0,0,0],[82,82,0,0,0,0,70,70,65,65,65,65,0,0,0,0],[56,56,0,0,0,0,78,78,54,54,54,54,0,0,0,0],[31,31,0,0,0,0,81,81,43,43,43,43,0,0,0,0],[0,0,7,7,0,0,83,83,33,33,33,33,0,0,0,0],[0,0,37,37,0,0,83,83,22,22,22,22,1,1,1,1],[0,0,52,52,0,0,83,83,17,17,17,17,22,22,22,22],[0,0,64,64,0,0,85,85,14,14,14,14,41,41,41,41],[0,0,75,75,0,0,85,85,12,12,12,12,57,57,57,57],[0,0,82,82,0,0,84,84,9,9,9,9,70,70,70,70],[0,0,84,84,0,0,81,81,6,6,6,6,77,77,77,77],[0,0,80,80,0,0,74,74,0,0,0,0,80,80,80,80],[0,0,69,69,0,0,65,65,0,0,0,0,79,79,79,79],[8,8,54,54,0,0,53,53,0,0,0,0,76,76,76,76],[14,14,38,38,0,0,40,40,0,0,0,0,72,72,72,72],[18,18,22,22,0,0,28,28,0,0,0,0,68,68,68,68],[20,20,9,9,0,0,18,18,0,0,0,0,62,62,62,62],[19,19,0,0,0,0,10,10,0,0,0,0,56,56,56,56],[17,17,0,0,0,0,5,5,0,0,0,0,48,48,48,48],[13,13,0,0,0,0,2,2,0,0,0,0,38,38,38,38],[9,9,0,0,0,0,0,0,0,0,0,0,27,27,27,27],[4,4,0,0,0,0,0,0,0,0,0,0,17,17,17,17],[0,0,0,0,0,0,0,0,0,0,0,0,9,9,9,9],[0,0,0,0,0,0,0,0,0,0,0,0,4,4,4,4],[0,0,4,4,0,0,3,3,0,0,0,0,5,5,5,5],[0,0,11,11,0,0,10,10,0,0,0,0,11,11,11,11],[0,0,21,21,0,0,19,19,0,0,0,0,21,21,21,21],[0,0,33,33,0,0,30,30,0,0,0,0,33,33,33,33],[0,0,45,45,0,0,42,42,0,0,0,0,46,46,46,46],[0,0,57,57,0,0,53,53,0,0,0,0,58,58,58,58],[0,0,65,65,0,0,62,62,0,0,0,0,66,66,66,66],[0,0,69,69,0,0,66,66,0,0,0,0,71,71,71,71],[0,0,69,69,0,0,65,65,0,0,0,0,70,70,70,70],[0,0,63,63,0,0,60,60,0,0,0,0,64,64,64,64],[0,0,53,53,0,0,50,50,0,0,0,0,54,54,54,54],[0,0,41,41,0,0,39,39,0,0,0,0,42,42,42,42],[0,0,28,28,0,0,27,27,0,0,0,0,29,29,29,29],[0,0,17,17,0,0,16,16,0,0,0,0,18,18,18,18],[0,0,8,8,0,0,8,8,0,0,0,0,8,8,8,8],[0,0,1,1,0,0,1,1,0,0,0,0,1,1,1,1],[1,1,0,0,1,1,0,0,1,1,1,1,0,0,0,0],[9,9,0,0,8,8,0,0,8,8,8,8,0,0,0,0],[18,18,0,0,16,16,0,0,18,18,18,18,0,0,0,0],[30,30,0,0,27,27,0,0,30,30,30,30,0,0,0,0],[42,42,0,0,40,40,0,0,43,43,43,43,0,0,0,0],[54,54,0,0,51,51,0,0,55,55,55,55,0,0,0,0],[64,64,0,0,61,61,0,0,65,65,65,65,0,0,0,0],[70,70,0,0,67,67,0,0,72,72,72,72,0,0,0,0],[71,71,0,0,68,68,0,0,73,73,73,73,0,0,0,0],[66,66,0,0,64,64,0,0,68,68,68,68,0,0,0,0],[58,58,0,0,55,55,0,0,59,59,59,59,0,0,0,0],[47,47,0,0,43,43,0,0,47,47,47,47,0,0,0,0],[36,37,0,0,30,30,0,0,33,33,33,33,0,0,0,0],[28,29,0,0,15,14,0,0,18,18,18,18,0,0,0,0],[24,26,0,0,0,0,2,5,1,2,0,0,0,0,0,0],[25,28,0,0,0,0,14,17,0,0,0,0,10,9,13,12],[29,34,0,0,0,0,18,24,0,0,0,0,14,13,20,18],[34,41,0,0,0,0,20,29,1,2,0,0,15,13,23,22],[38,47,0,0,1,0,20,33,2,4,0,0,15,12,26,24],[41,52,1,0,3,0,20,35,3,6,0,0,14,9,29,26],[44,56,2,0,4,0,19,38,4,7,0,0,13,7,30,27],[45,59,2,0,4,0,19,39,5,8,0,0,12,5,31,27],[46,61,3,0,5,0,18,40,6,9,0,0,11,3,32,28],[47,62,3,0,5,0,18,40,6,9,0,0,11,2,32,28],[47,62,3,0,5,0,18,41,6,9,0,0,11,1,32,28],[47,62,3,0,5,0,19,41,6,9,0,0,11,1,32,28],[47,62,3,0,5,0,19,41,6,9,0,0,11,2,32,28],[47,62,3,0,5,0,19,41,6,9,0,0,11,2,33,28],[47,62,3,0,5,0,19,41,6,9,0,0,11,2,33,28],[47,63,3,0,5,0,20,42,6,9,0,0,12,3,33,29],[48,63,3,0,5,0,20,42,6,9,0,0,12,3,33,29],[48,63,3,0,5,0,21,42,6,9,0,0,13,4,33,29],[48,63,3,0,5,0,21,42,6,9,0,0,13,5,34,30],[48,63,3,0,5,0,21,43,6,9,0,0,14,6,34,30],[48,63,3,0,5,0,22,43,6,9,0,0,14,6,34,30],[48,63,3,0,5,0,22,43,6,9,0,0,14,7,34,30],[49,64,3,0,5,0,23,44,6,9,0,0,15,7,35,31],[49,64,3,0,5,0,23,44,6,9,0,0,15,7,35,31],[49,64,3,0,5,0,24,44,6,9,0,0,15,8,35,31],[49,64,3,0,5,0,24,45,6,9,0,0,15,8,35,31],[49,64,3,0,5,0,25,45,6,9,0,0,15,8,35,31],[49,64,3,0,4,0,25,45,6,9,0,0,15,8,35,31],[49,63,3,0,4,0,26,45,5,9,0,0,16,9,35,31],[48,62,2,0,4,0,27,45,5,8,0,0,16,10,34,31],[47,60,2,0,3,0,28,44,5,7,0,0,17,12,34,30],[45,56,1,0,2,0,29,43,4,6,0,0,18,14,32,29],[42,52,0,0,1,0,30,41,2,5,0,0,20,17,31,28],[40,47,0,0,0,0,31,39,1,3,0,0,21,19,29,27],[37,42,0,0,0,0,32,37,0,1,0,0,22,21,27,26],[34,36,0,0,0,0,32,35,0,0,0,0,23,22,26,25],[30,31,0,0,0,0,32,33,0,0,0,0,22,22,24,24],[25,26,0,0,0,0,31,31,0,0,0,0,21,21,22,22],[19,20,0,0,0,0,28,28,0,0,0,0,19,18,19,19],[12,12,0,0,0,0,24,24,0,0,0,0,13,13,14,14],[0,0,0,0,0,0,15,15,0,0,0,0,2,2,2,2],[0,0,10,10,4,4,0,0,13,13,13,13,0,0,0,0],[0,0,18,18,24,24,0,0,26,26,26,26,0,0,0,0],[0,0,24,24,38,38,0,0,36,36,36,36,0,0,0,0],[0,0,30,30,48,48,0,0,45,45,45,45,0,0,0,0],[0,0,34,34,56,56,0,0,50,50,50,50,0,0,0,0],[0,0,38,38,59,59,0,0,53,53,53,53,0,0,0,0],[0,0,40,40,58,58,0,0,52,52,52,52,0,0,0,0],[0,0,41,41,53,53,0,0,48,48,48,48,0,0,0,0],[0,0,40,40,44,44,0,0,41,41,41,41,0,0,0,0],[0,0,37,37,32,32,0,0,31,31,31,31,0,0,0,0],[0,0,33,33,16,16,0,0,21,21,21,21,0,0,0,0],[0,0,30,30,0,0,6,6,9,9,9,9,0,0,0,0],[0,0,27,27,0,0,19,19,0,0,0,0,1,1,1,2],[0,0,25,25,0,0,24,24,0,0,0,0,8,9,8,9],[0,0,24,24,0,0,26,26,0,0,0,0,10,11,11,11],[0,0,24,24,0,0,27,27,0,0,0,0,11,12,11,12],[0,0,24,24,0,0,28,28,0,0,0,0,11,12,12,13],[0,0,24,23,0,0,28,28,0,0,0,0,11,12,12,13],[0,0,24,23,0,0,28,28,0,0,0,0,11,12,12,13],[0,0,24,23,0,0,29,29,0,0,0,0,11,12,12,13],[0,0,23,23,0,0,29,30,0,0,0,0,12,13,13,14],[0,0,21,21,0,0,32,32,0,0,0,0,14,15,15,16],[0,0,16,16,0,0,36,36,0,0,0,0,18,19,18,20],[0,0,5,3,0,0,42,42,0,0,0,0,23,25,24,26],[16,16,0,0,0,0,50,50,0,0,0,0,31,32,31,33],[31,32,0,0,0,0,59,59,0,0,0,0,38,39,39,40],[44,44,0,0,0,0,67,67,0,0,0,0,45,46,45,46],[54,55,0,0,0,0,73,73,0,0,0,0,50,51,50,51],[61,61,0,0,0,0,77,77,0,0,0,0,53,54,53,54],[63,63,0,0,0,0,77,77,0,0,0,0,53,54,53,54],[61,62,0,0,0,0,74,75,0,0,0,0,50,52,51,52],[55,55,0,0,0,0,69,69,0,0,0,0,46,47,46,48],[45,46,0,0,0,0,61,62,0,0,0,0,39,41,40,41],[33,33,0,0,0,0,54,54,0,0,0,0,32,34,33,35],[18,19,0,0,0,0,46,47,0,0,0,0,26,28,26,28],[0,0,0,0,0,0,41,41,0,0,0,0,20,23,21,23],[0,0,13,12,0,0,37,38,0,0,0,0,16,19,17,20],[0,0,18,16,0,0,35,36,0,0,0,0,15,17,15,18],[0,0,19,18,0,0,35,36,0,0,0,0,14,17,15,18],[0,0,19,18,0,0,35,36,0,0,0,0,14,17,15,18],[0,0,19,17,0,0,35,36,0,0,0,0,14,17,15,18],[0,0,19,17,0,0,35,36,0,0,0,0,14,17,15,18],[0,0,18,16,0,0,35,36,0,0,0,0,14,17,15,18],[0,0,18,16,0,0,35,37,0,0,0,0,14,17,15,18],[0,0,17,15,0,0,35,37,0,0,0,0,14,17,15,18],[0,0,16,14,0,0,36,37,0,0,0,0,14,18,15,18],[0,0,16,14,0,0,36,37,0,0,0,0,14,18,15,18],[0,0,15,13,0,0,36,37,0,0,0,0,14,18,15,18],[0,0,15,12,0,0,36,37,0,0,0,0,14,18,15,18],[0,0,14,11,0,0,36,37,0,0,0,0,14,18,15,18],[0,0,13,11,0,0,36,37,0,0,0,0,14,18,15,18],[0,0,13,10,0,0,36,38,0,0,0,0,14,18,15,19],[0,0,12,9,0,0,36,38,0,0,0,0,14,18,15,19],[0,0,11,7,0,0,36,38,0,0,0,0,14,18,15,19],[0,0,8,3,0,0,36,38,0,0,0,0,15,19,15,19],[0,4,0,0,0,0,37,38,0,0,0,0,15,19,16,19],[13,16,0,0,0,0,38,39,0,0,0,0,17,20,17,21],[25,28,0,0,0,0,39,41,0,0,0,0,19,22,19,22],[38,40,0,0,0,0,41,42,0,0,0,0,21,24,21,24],[50,52,0,0,0,0,42,44,0,0,0,0,23,27,23,26],[61,61,0,0,0,0,43,44,0,0,0,0,26,29,24,28],[68,68,0,0,0,0,44,43,0,0,0,0,28,31,25,28],[73,71,0,0,0,0,44,41,0,0,2,0,29,33,24,28],[74,70,0,0,0,0,44,39,0,0,4,0,31,35,22,27],[72,66,0,0,0,0,43,35,0,0,5,2,31,36,20,25],[66,58,0,0,0,1,42,30,0,0,7,3,32,36,16,23],[58,47,0,1,0,3,41,26,0,0,8,4,31,36,12,20],[47,31,0,3,0,3,40,23,0,0,10,5,30,36,8,17],[33,10,0,5,0,4,39,20,0,0,10,6,29,35,2,14],[15,0,0,21,0,5,38,17,0,0,11,6,28,33,0,11],[5,0,11,34,0,4,36,15,0,0,13,7,26,33,0,8],[4,0,22,41,0,5,36,14,0,0,14,7,25,32,0,5],[3,0,27,45,0,5,35,13,0,0,15,7,24,31,0,3],[3,0,30,46,0,5,34,11,0,0,16,8,23,31,0,1],[3,0,31,47,0,5,33,10,0,0,16,8,23,31,0,0],[3,0,31,48,0,5,33,8,0,0,17,8,22,30,0,0],[3,0,31,48,0,6,32,6,0,0,17,9,22,30,0,0],[3,0,31,48,0,6,31,4,0,0,18,10,22,29,0,0],[3,0,31,48,0,6,30,1,0,0,19,11,21,29,0,0],[3,0,31,48,0,6,29,0,0,0,19,11,21,28,0,0],[3,0,31,48,0,7,28,0,0,0,20,12,21,28,0,0],[3,0,31,48,0,9,27,0,0,0,20,13,20,28,0,0],[4,0,31,48,0,10,26,0,0,0,20,13,20,27,0,0],[4,0,32,49,0,11,26,0,0,0,21,14,20,27,0,0],[4,0,33,50,0,11,25,0,0,0,21,14,20,26,0,0],[4,0,37,53,0,11,26,0,0,0,21,15,20,26,0,0],[3,0,43,58,0,10,27,0,0,0,21,15,20,26,0,0],[2,0,51,64,0,7,30,0,0,0,21,15,20,25,0,0],[2,0,60,72,0,6,32,6,0,0,20,15,20,25,0,0],[1,0,68,79,0,5,35,13,0,0,19,15,19,23,0,0],[1,0,76,85,0,4,37,18,0,0,18,14,18,22,0,0],[0,0,81,89,0,2,37,22,0,0,15,12,16,19,0,0],[0,0,83,89,0,1,37,25,0,0,12,10,13,15,0,0],[0,0,83,88,0,0,34,26,0,0,9,7,9,11,0,0],[0,0,81,84,0,0,30,25,0,0,7,5,6,7,0,0],[0,0,76,78,0,0,25,21,0,0,4,4,2,3,0,0],[0,0,69,71,0,0,18,16,0,0,3,3,0,0,0,0],[0,0,61,62,0,0,9,7,0,0,2,2,0,0,0,0],[0,0,51,52,0,3,0,0,1,1,3,3,0,0,0,0],[0,0,42,43,10,11,0,0,2,2,3,3,0,0,0,0],[0,0,34,35,14,15,0,0,2,2,3,4,0,0,0,0],[0,0,29,30,17,18,0,0,3,3,4,4,0,0,0,0],[0,0,26,27,18,19,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,19,20,0,0,3,3,4,4,0,0,0,0],[0,0,25,25,19,20,0,0,3,3,4,4,0,0,0,0],[0,0,25,25,20,21,0,0,3,3,4,5,0,0,0,0],[0,0,25,25,20,21,0,0,3,3,4,5,0,0,0,0],[0,0,25,25,20,21,0,0,3,4,4,5,0,0,0,0],[0,0,25,26,20,21,0,0,3,4,4,5,0,0,0,0],[0,0,25,26,20,21,0,0,3,3,4,5,0,0,0,0],[0,0,25,26,20,22,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,20,22,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,20,22,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,20,22,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,20,21,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,20,21,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,20,21,0,0,2,3,4,4,0,0,0,0],[0,0,25,26,20,21,0,0,3,3,4,4,0,0,0,0],[0,0,25,26,19,20,0,0,3,3,4,4,0,0,0,0],[0,0,24,25,18,19,0,0,4,4,5,5,0,0,0,0],[0,0,24,25,17,18,0,0,6,6,7,7,0,0,0,0],[0,0,24,25,14,16,0,0,8,8,9,9,0,0,0,0],[0,0,23,24,11,13,0,0,10,10,11,11,0,0,0,0],[0,0,23,24,8,10,0,0,12,12,12,13,0,0,0,0],[0,0,22,23,4,7,0,0,13,14,14,14,0,0,0,0],[0,0,22,23,0,3,0,0,14,15,15,15,0,0,0,0],[0,0,21,23,0,1,0,0,15,15,15,16,0,0,0,0],[0,0,21,22,0,0,1,0,15,15,16,16,0,0,0,0],[0,0,21,22,0,0,3,0,15,15,15,16,0,0,0,0],[0,0,17,18,0,0,3,0,12,12,13,13,0,0,0,0],[0,0,13,14,0,0,2,0,9,9,10,10,0,0,0,0],[0,0,8,9,0,0,1,0,6,6,6,6,0,0,0,0],[0,0,3,3,0,0,0,0,1,2,2,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"calf":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0],[0,0,6,6,0,0,0,0,7,7,7,7,0,0,0,0],[0,0,14,14,0,0,0,0,17,17,17,17,0,0,0,0],[0,0,26,26,0,0,2,2,30,30,30,30,0,0,0,0],[0,0,40,40,0,0,4,4,46,46,46,46,0,0,0,0],[0,0,55,55,0,0,7,7,63,63,63,63,0,0,0,0],[0,0,69,69,0,0,10,10,79,79,79,79,0,0,0,0],[0,0,81,81,0,0,13,13,93,93,93,93,0,0,0,0],[0,0,90,90,0,0,14,14,100,100,100,100,0,0,0,0],[0,0,95,95,0,0,15,15,100,100,100,100,0,0,0,0],[0,0,96,96,0,0,16,16,100,100,100,100,0,0,0,0],[0,0,93,93,0,0,15,15,100,100,100,100,0,0,0,0],[0,0,85,85,0,0,13,13,98,98,98,98,0,0,0,0],[0,0,75,75,0,0,11,11,86,86,86,86,0,0,0,0],[0,0,61,61,0,0,9,9,71,71,71,71,0,0,0,0],[0,0,47,47,0,0,6,6,54,54,54,54,0,0,0,0],[0,0,32,32,0,0,3,3,37,37,37,37,0,0,0,0],[0,0,19,19,0,0,0,0,23,23,23,23,0,0,0,0],[0,0,9,9,0,0,0,0,11,11,11,11,0,0,0,0],[0,0,2,2,0,0,0,0,3,3,3,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,5,5,5,5],[0,0,0,0,0,0,0,0,0,0,0,0,14,14,14,14],[3,3,3,3,0,0,0,0,0,0,0,0,26,26,26,26],[7,7,7,7,0,0,0,0,0,0,0,0,42,42,42,42],[11,11,11,11,0,0,0,0,0,0,0,0,59,59,59,59],[15,15,15,15,0,0,0,0,0,0,0,0,76,76,76,76],[19,19,19,19,0,0,0,0,0,0,0,0,92,92,92,92],[21,21,21,21,0,0,0,0,0,0,0,0,100,100,100,100],[23,23,23,23,0,0,0,0,0,0,0,0,100,100,100,100],[23,23,23,23,0,0,0,0,0,0,0,0,100,100,100,100],[22,22,22,22,0,0,0,0,0,0,0,0,100,100,100,100],[20,20,20,20,0,0,0,0,0,0,0,0,100,100,100,100],[17,17,17,17,0,0,0,0,0,0,0,0,95,95,95,95],[14,14,14,14,0,0,0,0,0,0,0,0,81,81,81,81],[10,10,10,10,0,0,0,0,0,0,0,0,63,63,63,63],[6,6,6,6,0,0,0,0,0,0,0,0,46,46,46,46],[2,2,2,2,0,0,0,0,0,0,0,0,30,30,30,30],[0,0,0,0,0,0,0,0,0,0,0,0,16,16,16,16],[0,0,0,0,0,0,0,0,0,0,0,0,7,7,7,7],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,9,9,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,18,18,5,5,5,5,0,0,0,0],[0,0,0,0,0,0,28,28,9,9,9,9,0,0,0,0],[0,0,0,0,0,0,40,40,14,14,14,14,0,0,0,0],[0,0,0,0,0,0,51,51,18,18,18,18,0,0,0,0],[0,0,0,0,0,0,61,61,22,22,22,22,0,0,0,0],[0,0,0,0,0,0,69,69,26,25,25,24,0,0,0,0],[0,0,0,0,0,0,74,74,28,27,26,24,0,0,0,0],[0,0,0,0,0,0,77,77,30,28,26,24,0,0,0,1],[2,3,0,0,0,0,79,79,31,28,25,21,0,0,0,2],[4,5,0,0,0,0,79,79,32,27,24,18,0,0,0,4],[5,7,0,0,0,0,79,80,33,27,23,15,0,0,1,6],[6,8,0,0,0,0,80,80,33,27,22,13,0,0,1,7],[7,9,0,0,0,0,80,80,34,27,21,11,0,0,2,7],[7,9,0,0,0,0,80,81,34,27,21,10,0,0,2,8],[7,10,0,0,0,0,80,81,34,27,21,10,0,0,2,8],[6,10,0,0,0,0,81,82,34,28,21,11,0,0,2,8],[6,10,0,0,0,0,81,82,35,28,21,11,0,0,2,8],[5,10,0,0,0,0,82,83,35,28,21,12,0,0,3,8],[5,10,0,0,0,0,82,83,35,29,21,12,0,0,3,8],[4,10,0,0,0,0,82,84,35,29,21,12,0,0,3,8],[4,10,0,0,0,0,83,84,35,29,21,13,0,0,3,8],[3,10,0,0,0,0,83,85,35,30,21,13,0,0,3,8],[2,10,0,0,0,0,83,85,36,30,22,14,0,0,3,8],[2,10,0,0,0,0,84,86,36,31,22,14,0,0,3,8],[1,10,0,0,0,0,84,86,36,31,22,14,0,0,3,8],[0,10,0,0,0,0,84,87,36,31,22,15,0,0,3,8],[0,10,0,0,0,0,85,87,36,31,22,15,0,0,3,7],[0,10,0,0,0,0,85,87,36,31,22,15,0,0,4,7],[0,10,1,0,0,0,85,88,36,31,21,15,0,0,4,7],[0,9,2,0,0,0,86,88,35,31,21,14,0,0,4,7],[0,9,3,0,0,0,86,89,35,31,20,13,0,0,4,7],[0,9,4,0,0,0,86,89,34,30,19,13,0,0,4,7],[0,8,5,0,0,0,86,90,34,30,18,12,0,0,4,7],[0,8,7,0,0,0,87,90,33,29,17,11,0,0,4,7],[0,7,8,0,0,0,87,90,33,29,17,11,0,0,4,7],[0,7,9,0,0,0,87,91,32,29,16,11,0,0,4,7],[0,6,10,0,0,0,87,91,32,29,16,10,0,0,4,7],[0,5,11,0,0,0,88,91,32,29,16,10,0,0,4,7],[0,5,12,0,0,0,88,92,32,29,15,10,0,0,5,7],[0,4,13,0,0,0,88,92,32,29,15,10,0,0,5,7],[0,3,14,0,0,0,88,92,31,29,15,10,0,0,5,7],[0,3,15,0,0,0,88,92,31,29,14,10,0,0,5,7],[0,2,16,0,0,0,89,93,31,28,14,10,0,0,5,7],[0,2,17,0,0,0,89,93,30,28,13,9,0,0,5,7],[0,2,18,1,0,0,89,93,30,28,13,9,0,0,5,7],[0,2,18,2,0,0,89,93,30,28,12,9,0,0,5,7],[0,2,19,3,0,0,89,93,29,27,11,8,0,0,5,7],[0,2,20,4,0,0,89,94,29,27,10,8,0,0,5,7],[0,2,21,6,0,0,89,94,28,26,10,7,0,0,5,6],[0,2,22,8,0,0,89,94,27,26,9,7,0,0,5,6],[0,2,24,10,0,0,89,94,26,25,9,8,0,0,5,5],[0,1,25,13,0,0,89,94,25,25,10,10,0,0,4,4],[0,1,27,16,0,0,90,94,23,24,10,13,0,0,4,2],[0,0,29,19,0,0,90,94,21,23,11,15,0,0,3,1],[0,0,31,23,0,0,90,94,18,23,12,17,0,0,2,0],[0,0,33,25,0,0,90,94,16,22,12,19,0,0,1,0],[0,0,34,27,0,0,90,94,14,21,12,19,0,0,0,0],[0,0,35,28,0,0,90,94,12,20,12,19,0,0,0,0],[0,0,36,29,0,0,89,92,10,18,10,18,0,0,0,0],[0,0,37,30,0,0,87,90,6,16,7,16,0,0,0,0],[0,0,37,30,0,0,82,86,1,13,3,13,1,0,0,0],[0,0,36,30,0,0,76,80,0,8,0,9,5,0,3,0],[0,0,35,29,0,0,67,71,0,1,0,3,11,0,9,0],[0,0,34,28,0,0,57,61,0,0,0,1,15,6,14,4],[0,0,33,27,0,0,46,51,0,0,0,0,19,11,18,9],[0,0,33,26,0,0,36,42,0,0,0,0,22,14,21,13],[0,0,32,25,0,0,29,36,0,0,0,0,24,16,22,15],[0,0,32,25,0,0,25,32,0,0,0,0,25,18,23,16],[0,0,31,25,0,0,24,31,0,0,0,0,26,19,24,17],[0,0,31,25,0,0,24,31,0,0,0,0,26,19,25,18],[0,0,31,25,0,0,24,31,0,0,0,1,27,20,25,18],[0,0,31,25,0,0,24,31,0,0,0,1,27,21,26,19],[0,0,31,25,0,0,24,31,0,0,0,1,28,21,26,19],[0,0,31,25,0,0,24,31,0,0,0,1,28,22,26,20],[0,0,31,25,0,0,23,30,0,0,0,1,29,23,27,20],[0,0,31,25,0,0,22,28,0,0,0,1,30,23,28,21],[0,0,31,25,0,0,20,27,0,0,0,1,30,24,28,22],[0,0,31,25,0,0,17,24,0,0,0,1,31,25,29,23],[0,0,31,25,0,0,14,22,0,0,0,1,32,26,30,23],[0,0,31,25,0,0,11,20,0,0,0,1,32,27,30,24],[0,0,31,25,0,0,9,18,0,0,0,1,33,27,31,24],[0,0,31,25,0,0,7,16,0,0,0,1,33,28,31,25],[0,0,31,25,0,0,6,15,0,0,0,1,33,28,31,25],[0,0,31,25,0,0,5,15,0,0,0,1,34,28,31,25],[0,0,31,26,0,0,5,14,0,0,0,1,33,28,31,25],[0,0,31,26,0,0,5,14,0,0,0,1,33,28,31,25],[0,0,31,26,0,0,5,14,0,0,0,1,34,28,31,25],[0,0,31,26,0,0,5,14,0,0,0,1,34,28,31,25],[0,0,32,27,0,0,6,14,0,0,0,2,34,28,31,25],[0,0,31,27,0,0,6,15,0,0,0,2,35,29,31,25],[0,0,31,27,0,0,6,15,0,0,0,2,35,29,32,26],[0,0,31,27,0,0,7,14,0,0,0,2,36,30,32,26],[0,0,31,27,0,0,6,14,0,0,0,2,36,31,33,27],[0,0,31,26,0,0,6,14,0,0,0,2,37,31,33,27],[0,0,30,26,0,0,5,13,0,0,0,2,37,32,34,28],[0,0,30,26,0,0,5,13,0,0,0,2,37,32,34,28],[0,0,30,26,0,0,4,12,0,0,0,2,38,32,34,29],[0,0,29,25,0,0,4,11,0,0,0,2,38,33,35,29],[0,0,29,25,0,0,3,10,0,0,0,2,39,33,35,30],[0,0,28,24,0,0,1,9,0,0,0,2,39,34,35,30],[0,0,27,23,0,0,0,6,0,0,0,2,39,34,35,30],[0,0,25,21,6,0,0,0,0,0,0,1,38,34,35,30],[0,0,22,19,11,7,0,0,0,0,0,1,38,34,34,30],[0,0,19,16,17,14,0,0,0,0,0,1,37,34,33,30],[0,0,15,13,23,22,0,0,0,0,0,0,36,34,32,30],[0,0,12,10,29,28,0,0,0,0,0,0,35,34,31,31],[0,0,9,7,35,34,0,0,0,0,0,0,34,34,31,31],[0,0,6,5,39,39,0,0,0,0,0,0,34,34,31,31],[0,0,4,3,43,43,0,0,0,0,0,0,34,35,31,32],[0,0,1,1,46,46,0,0,0,0,0,0,34,35,31,32],[0,0,0,0,49,49,0,0,0,0,0,0,34,35,31,32],[0,0,0,0,50,51,0,0,0,0,0,0,34,35,31,32],[2,0,0,0,52,52,0,0,0,0,0,0,34,35,31,33],[4,2,0,0,53,53,0,0,0,0,0,0,33,36,30,33],[5,3,0,0,53,54,0,0,0,0,0,0,33,35,30,33],[6,3,0,0,53,54,0,0,0,0,0,0,33,35,30,32],[6,3,0,0,53,53,0,0,0,0,0,0,32,35,29,32],[5,2,0,0,51,52,0,0,0,0,0,0,32,35,28,32],[5,1,0,0,49,50,0,0,0,0,0,0,31,34,28,31],[5,0,0,0,47,49,0,0,0,0,0,0,30,33,27,31],[5,0,0,0,46,47,0,0,0,0,1,0,29,33,26,30],[5,0,0,0,44,46,0,0,0,0,1,0,28,32,25,30],[6,1,0,0,44,45,0,0,0,0,1,0,28,32,25,29],[7,2,0,0,44,46,0,0,0,0,1,0,27,32,24,29],[8,3,0,0,44,46,0,0,0,0,1,0,27,32,24,29],[9,4,0,0,45,47,0,0,0,0,1,0,26,31,23,29],[10,5,0,0,45,47,0,0,0,0,1,0,26,31,23,29],[11,5,0,0,46,48,0,0,0,0,1,0,25,31,22,28],[12,6,0,0,46,48,0,0,0,0,1,0,25,31,22,28],[12,7,0,0,47,49,0,0,0,0,1,0,24,31,21,28],[13,7,0,0,47,50,0,0,0,0,1,0,24,30,21,28],[13,8,0,0,48,50,0,0,0,0,2,0,23,30,20,28],[14,8,0,0,49,51,0,0,0,0,2,0,23,30,20,27],[15,9,0,0,49,52,0,0,0,0,2,0,22,30,19,27],[15,9,0,0,50,52,0,0,0,0,2,0,21,29,18,27],[15,10,0,0,50,53,0,0,0,0,2,0,21,29,18,27],[16,10,0,0,51,53,0,0,0,0,2,0,20,29,17,26],[16,10,0,0,51,54,0,0,0,0,2,0,19,28,16,26],[17,11,0,0,52,54,0,0,0,0,2,0,19,28,16,26],[17,11,0,0,52,55,0,0,0,0,2,0,18,28,15,25],[17,11,0,0,53,56,0,0,0,0,3,0,17,27,14,25],[17,11,0,0,53,56,0,0,0,0,3,0,16,27,13,25],[18,11,0,0,54,57,0,0,0,0,3,0,16,27,12,24],[18,11,0,0,55,57,0,0,0,0,3,0,15,26,12,24],[18,11,0,0,55,58,0,0,0,0,3,0,14,26,11,24],[18,11,0,0,56,59,0,0,0,0,3,0,13,26,10,23],[18,11,0,0,56,59,0,0,0,0,3,0,12,25,9,23],[18,11,0,0,57,60,0,0,0,0,4,0,11,25,8,23],[18,11,0,0,57,60,0,0,0,0,4,0,10,24,6,22],[18,11,0,0,58,61,0,0,0,0,4,0,9,24,5,22],[18,11,0,0,58,61,0,0,0,0,4,0,8,24,4,21],[18,11,0,0,59,62,0,0,0,0,4,0,7,23,2,21],[18,10,0,0,59,63,0,0,0,0,4,0,6,23,0,20],[18,10,0,0,60,63,0,0,0,0,5,0,4,22,0,20],[18,11,0,0,61,64,0,0,1,0,6,0,3,22,0,19],[19,12,0,0,61,64,0,0,2,0,7,0,0,22,0,19],[20,13,0,0,62,65,0,0,2,0,8,0,0,21,0,18],[22,15,0,0,63,66,0,0,4,0,9,0,0,21,0,18],[24,18,0,0,64,67,0,0,5,0,10,0,0,20,0,17],[26,20,0,0,65,68,0,0,7,0,12,0,0,20,0,16],[28,22,0,0,65,69,0,0,8,0,13,0,0,19,0,16],[28,23,0,0,66,69,0,0,9,0,14,0,0,19,0,15],[29,23,0,0,67,70,0,0,10,0,16,0,0,18,0,14],[28,21,0,0,67,71,0,0,11,0,17,0,0,18,0,12],[27,18,0,0,67,72,0,0,11,0,19,0,0,18,0,9],[25,14,0,1,67,72,0,0,11,0,21,0,0,18,0,5],[23,9,0,2,67,73,0,0,9,0,23,0,0,18,0,0],[21,1,0,3,66,72,0,0,7,0,24,3,1,18,0,0],[18,0,0,7,64,71,0,0,2,0,23,5,2,19,0,0],[15,0,0,11,61,69,0,0,0,0,21,6,6,20,0,0],[13,0,0,14,57,66,1,0,0,0,18,7,11,22,0,0],[11,0,0,16,54,63,1,0,0,0,14,6,16,23,0,0],[10,0,0,16,51,60,1,0,0,0,10,5,19,24,0,0],[10,0,0,17,49,58,1,0,0,0,7,5,22,24,0,2],[9,0,0,17,47,57,1,0,0,0,6,6,23,24,0,2],[10,0,0,16,47,56,1,0,0,0,6,6,23,23,0,2],[10,0,0,16,46,56,1,0,0,0,6,6,23,23,0,0],[10,0,0,16,46,56,1,0,0,0,6,6,22,22,0,0],[11,0,0,15,46,56,1,0,0,0,7,7,22,21,0,0],[11,0,0,15,46,56,1,0,0,0,8,8,21,20,0,0],[11,0,0,15,46,56,1,0,0,0,8,9,20,20,0,0],[11,0,0,14,47,56,1,0,0,0,9,10,20,19,0,0],[11,0,0,14,47,56,1,0,0,0,10,11,19,18,0,0],[11,0,0,15,48,57,1,0,0,0,10,12,19,17,0,0],[10,0,0,15,50,59,1,0,0,0,11,13,18,17,0,0],[8,0,0,17,53,61,0,0,0,0,11,13,18,16,0,0],[6,0,0,18,56,64,0,0,0,0,11,14,17,15,0,0],[4,0,0,20,59,66,0,0,0,0,12,14,17,15,0,0],[3,0,0,21,61,69,0,0,0,0,12,15,17,14,0,0],[3,0,2,22,63,70,0,0,0,0,13,15,16,13,0,0],[3,0,3,22,64,71,0,0,0,0,13,16,15,12,0,0],[3,0,4,22,65,72,0,0,0,0,14,17,15,11,0,0],[3,0,4,22,66,72,0,0,0,0,14,18,14,10,0,0],[3,0,4,22,66,72,0,0,0,0,15,19,13,9,0,0],[3,0,4,22,66,73,0,0,0,0,16,20,12,7,0,0],[3,0,3,22,66,73,0,0,0,0,16,20,10,6,0,0],[3,0,3,21,66,72,0,0,0,0,17,21,9,5,0,0],[3,0,1,20,65,72,0,0,0,1,18,22,9,4,0,0],[3,0,0,19,64,70,0,0,0,4,19,22,8,4,0,0],[4,0,0,18,62,68,0,0,0,6,20,23,6,3,0,0],[7,0,0,15,59,66,0,0,0,8,21,24,6,3,0,0],[10,0,0,13,56,63,0,0,2,9,21,25,6,3,0,0],[12,0,0,10,53,60,0,0,4,11,22,26,6,3,0,0],[14,0,0,8,50,58,0,0,5,12,23,26,6,3,0,0],[15,0,0,6,48,56,0,0,7,13,23,27,6,3,0,0],[17,0,0,4,47,54,0,0,8,14,24,27,6,3,0,0],[18,0,0,2,47,53,0,0,9,15,24,28,6,2,0,0],[19,3,0,2,46,53,0,0,10,16,24,27,5,2,0,0],[20,7,0,1,47,52,0,0,11,16,23,27,4,1,0,0],[21,11,0,0,47,52,0,0,13,17,23,26,3,1,0,0],[22,15,0,0,48,52,0,0,16,19,23,25,2,0,0,0],[23,17,0,0,48,52,0,0,20,21,24,26,0,0,0,0],[23,18,0,0,50,52,0,0,24,25,27,28,0,0,0,0],[21,17,0,0,51,53,0,0,30,30,31,31,0,0,0,0],[17,14,0,0,52,54,0,0,35,36,35,36,0,0,0,0],[11,8,0,0,53,54,0,0,40,41,39,40,0,0,0,0],[0,0,0,0,53,54,0,0,43,44,42,43,0,0,0,0],[0,0,9,10,53,53,0,0,44,46,43,45,0,0,0,0],[0,0,16,16,52,52,0,0,44,47,42,45,0,0,0,0],[0,0,21,20,50,50,0,0,44,47,41,45,0,0,0,0],[0,0,24,23,49,48,0,0,43,46,40,44,0,0,0,0],[0,0,27,25,47,46,0,0,42,46,40,43,0,0,1,0],[0,0,28,27,45,44,0,0,42,46,39,43,0,0,1,0],[0,0,30,28,43,42,0,0,42,46,39,43,0,0,1,0],[0,0,31,29,41,40,0,0,42,46,39,43,0,0,1,0],[0,0,32,30,39,38,0,0,42,46,39,43,0,0,1,0],[0,0,32,31,38,37,0,0,41,45,39,43,0,0,1,0],[0,0,33,31,36,35,0,0,41,45,38,43,0,0,1,0],[0,0,34,32,35,33,0,0,41,45,38,42,0,0,1,0],[0,0,34,32,34,32,0,0,41,45,38,42,0,0,1,0],[0,0,35,33,32,30,0,0,40,44,38,42,0,0,1,0],[0,0,35,34,31,29,0,0,40,44,37,41,0,0,1,0],[0,0,36,34,29,27,0,0,40,44,37,41,0,0,1,0],[0,0,36,34,27,24,0,0,39,43,37,41,0,0,1,0],[0,0,37,34,24,21,0,0,39,43,36,40,0,0,1,0],[0,0,36,34,18,15,0,0,39,43,36,40,0,0,1,0],[0,0,36,34,10,5,0,0,38,42,35,40,0,0,1,0],[0,0,35,33,0,0,4,9,37,42,35,39,0,0,1,0],[0,0,35,32,0,0,17,20,37,41,34,38,0,0,1,0],[0,0,34,32,0,0,25,27,36,40,33,38,0,0,1,0],[0,0,34,31,0,0,30,33,35,40,33,37,0,0,1,0],[0,0,34,31,0,0,34,37,35,39,32,37,0,0,1,0],[0,0,34,31,0,0,37,39,34,39,31,36,0,0,1,0],[0,0,34,31,0,0,38,41,34,38,31,36,0,0,1,0],[0,0,34,32,0,0,39,42,33,38,30,35,0,0,1,0],[0,0,35,32,0,0,40,43,33,37,30,35,0,0,1,0],[0,0,35,32,0,0,41,43,32,37,29,34,0,0,1,0],[0,0,36,33,0,0,41,44,32,37,29,34,0,0,1,0],[0,0,36,34,0,0,41,44,32,36,29,34,0,0,1,0],[0,0,37,34,0,0,40,43,31,36,28,33,0,0,1,0],[0,0,38,35,0,0,38,40,31,36,28,33,0,0,1,0],[0,0,39,37,0,0,34,37,31,36,28,33,0,0,1,0],[0,0,41,38,0,0,29,32,31,36,28,33,0,0,1,0],[0,0,42,39,0,0,24,27,31,36,28,33,0,0,1,0],[0,0,43,40,0,0,18,22,31,36,28,33,0,0,1,0],[0,0,44,41,0,0,14,18,31,35,28,33,0,0,1,0],[0,0,44,42,0,0,11,16,30,35,28,33,0,0,1,0],[0,0,45,42,0,0,10,15,30,35,27,32,0,0,1,0],[0,0,45,43,0,0,10,15,30,35,27,32,0,0,1,0],[0,0,45,43,0,0,10,15,30,34,27,32,0,0,1,0],[0,0,46,43,0,0,11,16,29,34,26,32,0,0,1,0],[0,0,46,43,0,0,11,16,29,34,26,31,0,0,1,0],[0,0,46,43,0,0,12,17,29,34,26,31,0,0,1,0],[0,0,46,44,0,0,12,17,28,33,26,31,0,0,1,0],[0,0,46,44,0,0,13,18,28,33,25,31,0,0,1,0],[0,0,46,44,0,0,13,18,28,33,25,30,0,0,1,0],[0,0,47,44,0,0,14,19,28,33,25,30,0,0,1,0],[0,0,47,44,0,0,14,19,27,32,25,30,0,0,1,0],[0,0,47,44,0,0,15,19,27,32,24,30,0,0,1,0],[0,0,47,44,0,0,15,19,26,31,23,29,0,0,1,0],[0,0,40,38,0,0,12,16,21,26,18,23,0,0,0,0],[0,0,32,31,0,0,10,13,15,19,12,17,0,0,0,0],[0,0,24,22,0,0,6,9,7,11,5,9,0,0,0,0],[0,0,14,12,0,0,2,4,0,3,0,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"collar":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,6,0,0,2,2,0,0,0,0,5,5,5,5],[0,0,15,15,0,0,8,8,0,0,0,0,14,14,14,14],[0,0,27,27,1,1,15,15,0,0,0,0,25,25,25,25],[0,0,34,34,3,3,20,20,0,0,0,0,32,32,32,32],[0,0,41,41,4,4,24,24,0,0,0,0,38,38,38,38],[0,0,46,46,5,5,28,28,0,0,0,0,42,42,42,42],[0,0,50,50,5,5,30,30,0,0,0,0,43,43,43,43],[0,0,52,52,5,5,31,31,0,0,0,0,40,40,40,40],[0,0,53,53,4,4,31,31,0,0,0,0,33,33,33,33],[0,0,52,52,2,2,30,30,0,0,0,0,20,20,20,20],[0,0,53,53,0,0,25,25,6,6,6,6,0,0,0,0],[0,0,61,61,0,0,6,6,24,24,24,24,0,0,0,0],[0,0,67,67,17,17,0,0,35,35,35,35,0,0,0,0],[0,0,69,69,29,29,0,0,42,42,42,42,0,0,0,0],[0,0,67,67,35,35,0,0,45,45,45,45,0,0,0,0],[0,0,62,62,36,36,0,0,44,44,44,44,0,0,0,0],[0,0,54,54,34,34,0,0,39,39,39,39,0,0,0,0],[0,0,44,44,29,29,0,0,33,33,33,33,0,0,0,0],[0,0,33,33,22,22,0,0,25,25,25,25,0,0,0,0],[0,0,22,22,15,15,0,0,16,16,16,16,0,0,0,0],[0,0,12,12,8,8,0,0,9,9,9,9,0,0,0,0],[0,0,5,5,3,3,0,0,3,3,3,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,3,3,3,3],[0,0,0,0,0,0,0,0,0,0,0,0,10,10,10,10],[3,3,3,3,1,1,1,1,0,0,0,0,18,18,18,18],[7,7,6,6,3,3,3,3,0,0,0,0,28,28,28,28],[10,10,9,9,5,5,4,4,0,0,0,0,38,38,38,38],[15,15,12,12,7,7,4,4,0,0,0,0,47,47,47,47],[19,19,13,13,9,9,2,2,0,0,0,0,54,54,54,54],[23,23,12,12,12,12,0,0,0,0,0,0,57,57,57,57],[27,27,10,10,19,19,0,0,0,0,0,0,56,56,56,56],[31,31,5,5,25,25,0,0,0,0,0,0,50,50,50,50],[34,34,0,0,31,31,0,0,0,0,0,0,40,40,40,40],[37,37,0,0,36,36,0,0,0,0,0,0,25,25,25,25],[37,37,0,0,41,41,0,0,8,8,8,8,8,8,8,8],[29,29,0,0,46,46,0,0,22,22,22,22,0,0,0,0],[19,19,0,0,50,50,0,0,31,31,31,31,0,0,0,0],[11,11,0,0,50,50,0,0,36,36,36,36,0,0,0,0],[4,4,0,0,49,49,0,0,37,37,37,37,0,0,0,0],[0,0,0,0,46,46,0,0,36,36,36,36,0,0,0,0],[0,0,0,0,41,41,0,0,32,32,32,32,0,0,0,0],[0,0,0,0,34,34,0,0,26,26,26,26,0,0,0,0],[0,0,0,0,26,26,0,0,20,20,20,20,0,0,0,0],[0,0,0,0,18,18,0,0,14,14,14,14,0,0,0,0],[0,0,0,0,11,11,0,0,8,8,8,8,0,0,0,0],[0,0,0,0,5,5,0,0,3,3,3,3,0,0,0,0],[0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[26,26,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[46,46,0,0,4,5,0,0,0,0,0,0,0,0,2,1],[70,69,0,0,7,11,0,0,0,4,0,0,0,0,6,3],[95,94,0,0,11,16,0,0,3,9,0,0,0,0,12,7],[100,100,0,0,13,22,0,0,8,16,0,0,0,0,18,11],[100,100,0,0,13,26,1,0,13,22,0,0,0,0,24,14],[100,100,0,0,11,28,3,0,17,28,0,0,0,0,28,17],[100,100,0,0,7,29,4,0,21,33,0,0,0,0,31,18],[100,100,0,0,0,27,5,0,23,36,0,0,0,0,32,18],[100,100,0,0,0,23,9,0,23,36,0,0,0,0,30,17],[100,100,0,0,0,19,11,0,22,34,0,0,0,0,27,15],[96,90,0,0,0,14,12,0,19,30,0,0,0,0,23,12],[72,67,0,0,0,8,11,0,15,24,0,0,0,0,18,9],[44,40,0,0,0,3,10,0,10,16,0,0,0,0,14,7],[0,0,0,7,0,0,8,1,2,7,0,0,0,0,9,5],[0,0,39,39,0,0,5,4,0,0,0,0,4,3,5,4],[0,0,53,52,0,0,2,6,0,0,0,0,9,10,3,5],[0,0,57,55,0,0,0,6,0,0,1,0,11,13,3,6],[0,0,52,50,0,0,0,5,0,0,1,0,11,13,3,6],[0,0,38,37,0,0,0,3,0,0,0,0,8,9,5,6],[0,0,11,12,0,0,2,0,0,0,0,0,4,3,6,6],[27,24,0,0,0,0,5,0,0,3,0,0,0,0,9,5],[43,40,0,0,0,0,7,0,4,9,0,0,0,0,10,5],[51,49,0,0,0,0,8,0,7,12,0,0,0,0,11,5],[55,52,0,0,0,0,9,0,8,14,0,0,0,0,11,5],[57,54,0,0,0,0,10,0,9,15,0,0,0,0,11,5],[57,54,0,0,0,0,11,0,9,15,0,0,0,0,11,4],[57,54,0,0,0,0,11,0,9,15,0,0,0,0,10,4],[56,53,0,0,0,0,11,1,9,15,0,0,0,0,10,4],[56,53,0,0,0,0,11,2,9,15,0,0,0,0,10,4],[56,53,0,0,0,0,11,3,9,14,0,0,0,0,9,3],[55,52,0,0,0,0,11,3,8,13,0,0,0,0,8,3],[54,52,0,0,0,0,10,3,7,12,0,0,0,0,7,2],[53,51,0,0,0,0,9,4,5,10,0,0,0,0,6,1],[52,51,0,0,0,0,8,4,3,7,0,0,0,0,4,0],[51,50,0,0,0,0,7,4,2,4,0,0,0,0,2,0],[50,49,0,0,0,0,6,5,0,1,0,0,0,0,0,0],[48,48,0,0,0,0,6,5,0,0,0,0,0,0,0,0],[46,46,0,0,0,0,6,5,0,0,0,0,0,0,0,0],[43,43,0,0,0,0,5,5,0,0,0,0,0,0,1,1],[38,38,0,0,0,0,5,5,0,0,0,0,3,3,3,3],[31,31,0,0,0,0,5,5,0,0,0,0,5,5,5,5],[22,22,0,0,0,0,4,4,0,0,0,0,7,7,7,7],[11,11,0,0,0,0,3,3,0,0,0,0,9,9,9,9],[0,0,4,4,0,0,2,2,0,0,0,0,11,11,11,11],[0,0,14,14,0,0,1,1,0,0,0,0,13,13,13,13],[0,0,19,19,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,21,21,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,22,22,0,0,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,0,0,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,0,0,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,0,0,0,0,0,0,0,0,16,16,16,16],[0,0,24,24,0,0,0,0,0,0,0,0,16,16,16,16],[0,0,24,24,0,0,0,0,0,0,0,0,16,16,16,16],[0,0,24,24,0,0,0,0,0,0,0,0,17,17,17,17],[0,0,24,24,0,0,0,0,0,0,0,0,17,17,17,17],[0,0,25,25,0,0,0,0,0,0,0,0,17,17,17,17],[0,0,25,25,0,0,0,0,0,0,0,0,18,18,18,18],[0,0,25,25,0,0,0,0,0,0,0,0,18,18,18,18],[0,0,25,25,2,2,0,0,0,0,0,0,19,19,19,19],[0,0,23,23,7,7,0,0,0,0,0,0,20,20,20,20],[0,0,21,21,12,12,0,0,0,0,0,0,22,22,22,22],[0,0,17,17,18,18,0,0,0,0,0,0,24,24,24,24],[0,0,12,12,23,23,0,0,0,0,0,0,27,27,27,27],[0,0,5,5,27,27,0,0,0,0,0,0,29,29,29,29],[2,2,0,0,31,31,0,0,0,0,0,0,31,31,31,31],[8,8,0,0,33,33,0,0,0,0,0,0,33,33,33,33],[11,11,0,0,34,34,0,0,0,0,0,0,34,34,34,34],[11,11,0,0,34,34,0,0,0,0,0,0,34,34,34,34],[10,10,0,0,33,33,0,0,0,0,0,0,34,34,34,34],[8,8,0,0,31,31,0,0,0,0,0,0,33,33,33,33],[4,4,0,0,29,29,0,0,0,0,0,0,32,32,32,32],[0,0,0,0,27,27,0,0,0,0,0,0,31,31,31,31],[0,0,3,3,25,25,0,0,0,0,0,0,30,30,30,30],[0,0,7,7,23,23,0,0,0,0,0,0,30,30,30,30],[0,0,11,11,20,20,0,0,0,0,0,0,29,29,29,29],[0,0,15,15,17,17,0,0,0,0,0,0,27,27,27,27],[0,0,20,20,12,12,0,0,0,0,0,0,26,26,26,26],[0,0,26,26,5,5,0,0,0,0,0,0,24,24,24,24],[0,0,31,31,0,0,1,1,0,0,0,0,21,21,21,21],[0,0,35,35,0,0,9,9,0,0,0,0,19,19,19,19],[0,0,37,37,0,0,13,13,0,0,0,0,18,18,18,18],[0,0,39,39,0,0,15,15,0,0,0,0,17,17,17,17],[0,0,40,40,0,0,16,16,0,0,0,0,17,17,17,17],[0,0,41,41,0,0,16,16,0,0,0,0,17,17,17,17],[0,0,41,41,0,0,16,16,0,0,0,0,17,17,17,17],[0,0,41,41,0,0,16,16,0,0,0,0,17,17,17,17],[0,0,41,41,0,0,15,15,0,0,0,0,18,18,18,18],[0,0,41,41,0,0,15,15,0,0,0,0,18,18,18,18],[0,0,41,41,0,0,12,12,0,0,0,0,18,18,18,18],[0,0,40,40,0,0,2,2,0,0,0,0,18,18,18,18],[0,0,41,41,14,14,0,0,0,0,0,0,17,17,17,17],[0,0,41,41,30,30,0,0,0,0,0,0,14,14,14,14],[0,0,42,42,46,46,0,0,0,0,0,0,10,10,10,10],[0,0,43,43,60,60,0,0,0,0,0,0,4,4,4,4],[0,0,44,44,73,73,0,0,0,0,0,0,0,0,0,0],[0,0,45,45,83,83,0,0,7,7,7,7,0,0,0,0],[0,0,46,46,90,90,0,0,10,10,10,10,0,0,0,0],[0,0,46,46,94,94,0,0,11,11,11,11,0,0,0,0],[0,0,46,46,95,95,0,0,11,11,11,11,0,0,0,0],[0,0,46,46,96,96,0,0,10,10,10,10,0,0,0,0],[0,0,45,45,94,94,0,0,7,7,7,7,0,0,0,0],[0,0,43,43,90,90,0,0,3,3,3,3,0,0,0,0],[0,0,41,41,84,84,0,0,0,0,0,0,2,2,2,2],[0,0,37,37,75,75,0,0,0,0,0,0,9,9,9,9],[0,0,34,34,63,63,0,0,0,0,0,0,15,15,15,15],[0,0,29,29,49,49,0,0,0,0,0,0,20,20,20,20],[0,0,26,26,35,35,0,0,0,0,0,0,23,23,23,23],[0,0,22,22,22,22,0,0,0,0,0,0,26,26,26,26],[0,0,20,20,10,10,0,0,0,0,0,0,27,27,27,27],[0,0,19,19,0,0,0,0,0,0,0,0,28,28,28,28],[0,0,18,18,0,0,1,1,0,0,0,0,28,28,28,28],[0,0,19,19,0,0,4,4,0,0,0,0,28,28,28,28],[0,0,20,20,0,0,5,5,0,0,0,0,28,28,28,28],[0,0,23,23,0,0,7,7,0,0,0,0,27,27,27,27],[0,0,27,27,0,0,9,9,0,0,0,0,26,26,26,26],[0,0,33,33,0,0,12,12,0,0,0,0,25,25,25,25],[0,0,38,38,0,0,15,15,0,0,0,0,24,24,24,24],[0,0,44,44,0,0,17,17,0,0,0,0,23,23,23,23],[0,0,48,48,0,0,18,18,0,0,0,0,22,22,22,22],[0,0,50,50,0,0,19,19,0,0,0,0,21,21,21,21],[0,0,52,52,0,0,19,19,0,0,0,0,21,21,21,21],[0,0,52,52,0,0,20,20,0,0,0,0,21,21,21,21],[0,0,53,53,0,0,19,19,0,0,0,0,21,21,21,21],[0,0,53,53,0,0,19,19,0,0,0,0,21,21,21,21],[0,0,52,52,0,0,19,19,0,0,0,0,21,21,21,21],[0,0,52,52,0,0,19,19,0,0,0,0,21,21,21,21],[0,0,52,52,0,0,19,19,0,0,0,0,22,22,22,22],[0,0,50,50,0,0,21,21,0,0,0,0,22,22,22,22],[0,0,48,48,0,0,25,25,0,0,0,0,23,24,23,23],[0,0,44,44,0,0,32,33,0,0,0,0,25,26,24,24],[0,0,38,37,0,0,43,44,0,0,0,0,27,28,25,26],[0,0,31,29,0,0,55,56,0,0,0,0,30,31,26,28],[0,0,22,19,0,0,68,69,0,0,1,0,32,34,28,29],[0,0,12,6,0,0,79,81,0,0,2,0,34,36,29,31],[0,8,0,0,0,0,88,90,0,0,2,0,36,38,29,32],[7,14,0,0,0,0,94,96,0,0,3,1,37,39,29,32],[10,17,0,0,0,0,98,100,0,0,3,1,37,39,29,32],[11,18,0,0,0,0,100,100,0,0,3,1,37,39,29,32],[10,17,0,0,0,0,100,100,0,0,3,1,36,39,28,31],[9,17,0,0,0,0,98,100,0,0,3,1,36,38,28,31],[8,15,0,0,0,0,94,97,0,0,3,1,35,37,27,30],[5,14,0,0,0,0,88,90,0,0,3,1,34,37,26,29],[2,12,0,0,0,0,78,81,0,0,3,1,33,36,25,28],[0,10,0,0,0,0,66,69,0,0,3,1,32,35,24,27],[0,8,1,0,0,0,52,55,0,0,3,1,31,34,23,26],[0,8,2,0,0,0,38,42,0,0,3,1,31,33,22,25],[0,10,0,0,0,0,25,29,0,0,4,1,30,33,21,25],[5,14,0,0,0,0,14,20,0,0,4,1,30,33,21,24],[11,18,0,0,0,0,6,14,0,0,4,1,30,32,20,24],[16,22,0,0,0,0,1,11,0,0,4,1,29,32,20,23],[21,26,0,0,0,0,0,10,0,0,4,1,28,31,19,22],[24,29,0,0,0,0,0,10,0,0,4,1,26,29,16,20],[27,31,0,0,0,0,0,11,0,0,4,1,21,24,9,14],[28,33,0,0,0,0,1,11,0,0,9,3,10,16,0,0],[30,34,0,0,0,0,2,12,11,6,22,19,1,4,0,0],[30,35,0,0,0,0,2,12,25,22,34,31,1,3,0,0],[31,35,0,0,0,0,3,12,36,33,43,40,1,3,0,0],[31,35,0,0,0,0,3,12,44,41,50,48,1,3,0,0],[31,35,0,0,0,0,3,12,49,46,55,53,1,3,0,0],[31,35,0,0,0,0,3,12,52,50,58,56,1,3,0,0],[30,35,0,0,0,0,2,12,53,51,59,57,1,3,0,0],[30,34,0,0,0,0,1,11,53,51,59,57,1,3,0,0],[30,34,0,0,0,0,0,11,51,49,57,55,1,3,0,0],[29,34,0,0,0,0,0,11,48,46,54,52,1,3,0,0],[29,33,0,0,0,0,0,10,42,40,49,46,1,3,0,0],[29,33,0,0,0,0,0,10,34,31,41,39,1,3,0,0],[28,32,0,0,0,0,0,9,24,20,32,29,1,3,0,0],[27,32,0,0,0,0,0,9,11,5,22,18,1,4,0,0],[26,30,0,0,0,0,0,9,0,0,10,5,7,13,0,0],[24,28,0,0,0,0,0,9,0,0,3,0,15,18,4,9],[21,25,0,0,0,0,2,9,0,0,2,0,18,20,10,13],[17,20,0,0,0,0,6,10,0,0,1,0,18,19,12,14],[12,14,0,0,0,0,13,15,0,0,0,0,15,17,11,13],[4,6,0,0,0,0,22,23,0,0,0,0,12,12,9,10],[0,0,3,2,0,0,34,34,0,0,0,0,6,7,5,5],[0,0,10,9,0,0,47,47,0,0,0,0,0,0,0,0],[0,0,14,14,0,0,60,60,5,5,6,6,0,0,0,0],[0,0,16,16,0,0,72,72,10,10,10,10,0,0,0,0],[0,0,18,18,0,0,81,81,13,13,13,13,0,0,0,0],[0,0,19,19,0,0,87,87,14,14,14,14,0,0,0,0],[0,0,20,20,0,0,91,91,16,16,16,16,0,0,0,0],[0,0,21,21,0,0,92,92,16,16,16,16,0,0,0,0],[0,0,21,21,0,0,92,92,17,17,17,17,0,0,0,0],[0,0,21,21,0,0,90,90,18,18,18,18,0,0,0,0],[0,0,22,22,0,0,86,86,18,18,18,18,0,0,0,0],[0,0,22,22,0,0,78,78,19,19,19,19,0,0,0,0],[0,0,22,22,0,0,68,68,19,19,19,19,0,0,0,0],[0,0,22,22,0,0,54,54,19,19,19,19,0,0,0,0],[0,0,22,22,0,0,37,37,18,18,18,18,0,0,0,0],[0,0,22,22,0,0,17,17,14,14,14,14,0,0,0,0],[0,0,22,22,10,10,0,0,4,4,4,4,0,0,0,0],[0,0,22,22,22,22,0,0,0,0,0,0,12,12,12,12],[0,0,22,22,27,27,0,0,0,0,0,0,25,25,25,25],[0,0,22,22,29,29,0,0,0,0,0,0,35,35,35,35],[0,0,22,22,29,29,0,0,0,0,0,0,43,43,43,43],[0,0,22,22,29,29,0,0,0,0,0,0,49,49,49,49],[0,0,23,23,30,30,0,0,0,0,0,0,53,53,53,53],[0,0,24,24,30,30,0,0,0,0,0,0,54,54,54,54],[0,0,26,26,30,30,0,0,0,0,0,0,54,54,54,54],[0,0,28,28,30,30,0,0,0,0,0,0,53,53,53,53],[0,0,32,32,30,30,0,0,0,0,0,0,50,50,50,50],[0,0,36,36,30,30,0,0,0,0,0,0,45,45,45,45],[0,0,39,39,30,30,0,0,0,0,0,0,38,38,38,38],[0,0,42,42,30,30,0,0,0,0,0,0,28,28,28,28],[0,0,44,44,30,30,0,0,0,0,0,0,16,16,16,16],[0,0,46,46,30,30,0,0,0,0,0,0,0,0,0,0],[0,0,46,46,30,30,0,0,14,14,14,14,0,0,0,0],[0,0,46,46,30,30,0,0,20,20,20,20,0,0,0,0],[0,0,47,47,30,30,0,0,23,23,23,23,0,0,0,0],[0,0,47,47,31,31,0,0,24,24,24,24,0,0,0,0],[0,0,47,47,32,32,0,0,24,24,24,24,0,0,0,0],[0,0,47,47,36,36,0,0,24,24,24,24,0,0,0,0],[0,0,47,47,43,43,0,0,24,24,24,24,0,0,0,0],[0,0,47,47,53,53,0,0,24,24,24,24,0,0,0,0],[0,0,47,47,65,65,0,0,24,24,24,24,0,0,0,0],[0,0,46,46,78,78,0,0,24,24,24,24,0,0,0,0],[0,0,46,46,89,89,0,0,24,24,24,24,0,0,0,0],[0,0,46,46,98,98,0,0,24,24,24,24,0,0,0,0],[0,0,44,44,100,100,0,0,24,24,24,24,0,0,0,0],[0,0,42,42,100,100,0,0,24,24,24,24,0,0,0,0],[0,0,39,39,100,100,0,0,24,24,24,24,0,0,0,0],[0,0,36,36,100,100,0,0,24,24,24,24,0,0,0,0],[0,0,32,32,100,100,0,0,24,24,24,24,0,0,0,0],[0,0,28,28,100,100,0,0,23,23,23,23,0,0,0,0],[0,0,24,24,97,97,0,0,22,22,22,22,0,0,0,0],[0,0,20,20,87,87,0,0,20,20,20,20,0,0,0,0],[0,0,14,14,74,74,0,0,18,18,18,18,0,0,0,0],[0,0,3,3,59,59,0,0,14,14,14,14,0,0,0,0],[12,12,0,0,43,43,0,0,11,11,11,11,0,0,0,0],[24,24,0,0,29,29,0,0,7,7,7,7,0,0,0,0],[33,33,0,0,16,16,0,0,3,3,3,3,0,0,0,0],[41,41,0,0,7,7,0,0,0,0,0,0,0,0,0,0],[47,47,0,0,1,1,0,0,0,0,0,0,0,0,0,0],[51,51,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[53,53,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[54,54,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[55,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[55,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[55,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[54,54,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[53,53,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[52,52,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[48,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[43,43,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[37,37,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[29,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[21,21,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[14,14,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[7,7,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[0,0,0,0,0,0,0,0,0,0,0,0,12,12,12,12],[0,0,0,0,0,0,0,0,0,0,0,0,20,20,20,20],[0,0,0,0,0,0,0,0,0,0,0,0,28,28,28,28],[0,0,0,0,0,0,0,0,0,0,0,0,36,36,36,36],[0,0,0,0,0,0,0,0,0,0,0,0,43,43,43,43],[0,0,0,0,0,0,0,0,0,0,0,0,49,49,49,49],[0,0,0,0,0,0,0,0,0,0,0,0,53,53,53,53],[0,0,0,0,0,0,0,0,0,0,0,0,55,55,55,55],[0,0,0,0,0,0,0,0,0,0,0,0,56,56,56,56],[0,0,0,0,0,0,0,0,0,0,0,0,56,56,56,56],[0,0,0,0,0,0,0,0,0,0,0,0,56,56,56,56],[0,0,0,0,0,0,0,0,0,0,0,0,55,55,55,55],[2,2,0,0,0,0,0,0,0,0,0,0,52,52,52,52],[6,6,0,0,0,0,0,0,0,0,0,0,47,47,47,47],[11,11,0,0,0,0,0,0,0,0,0,0,41,41,41,41],[17,17,0,0,0,0,0,0,0,0,0,0,34,34,34,34],[22,22,0,0,0,0,0,0,0,0,0,0,25,25,25,25],[27,27,0,0,0,0,0,0,0,0,0,0,17,17,17,17],[30,30,0,0,0,0,0,0,0,0,0,0,10,10,10,10],[33,33,0,0,0,0,0,0,0,0,0,0,4,4,4,4],[33,33,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[29,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[23,23,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[13,13,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,4,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,18,18,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,25,25,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,30,30,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,32,32,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,34,34,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,34,34,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,35,35,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,37,37,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,38,38,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,40,40,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,41,41,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,40,40,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,37,37,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,32,32,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,26,26,0,0,0,0,4,4,4,4,0,0,0,0],[0,0,18,18,0,0,0,0,10,10,10,10,0,0,0,0],[0,0,11,11,0,0,0,0,17,17,17,17,0,0,0,0],[0,0,5,5,0,0,0,0,25,25,25,25,0,0,0,0],[0,0,1,1,0,0,0,0,34,34,34,34,0,0,0,0],[0,0,0,0,0,0,0,0,41,41,41,41,0,0,0,0],[0,0,0,0,0,0,0,0,47,47,47,47,0,0,0,0],[0,0,0,0,0,0,0,0,52,52,52,52,0,0,0,0],[0,0,0,0,0,0,0,0,55,55,55,55,0,0,0,0],[0,0,0,0,0,0,0,0,56,56,56,56,0,0,0,0],[0,0,0,0,0,0,0,0,56,56,56,56,0,0,0,0],[0,0,0,0,0,0,0,0,56,56,56,56,0,0,0,0],[0,0,0,0,0,0,0,0,48,48,48,48,0,0,0,0],[0,0,0,0,0,0,0,0,38,38,38,38,0,0,0,0],[0,0,0,0,0,0,0,0,27,27,27,27,0,0,0,0],[0,0,0,0,0,0,0,0,14,14,14,14,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"sole":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,10,10,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,24,24,17,17,17,17,0,0,0,0],[0,0,0,0,0,0,41,41,30,30,30,30,0,0,0,0],[0,0,0,0,0,0,57,57,43,43,43,43,0,0,0,0],[0,0,0,0,0,0,62,62,47,47,47,47,0,0,0,0],[0,0,0,0,0,0,64,64,47,47,47,47,0,0,0,0],[0,0,0,0,0,0,60,60,45,45,45,45,0,0,0,0],[0,0,0,0,0,0,53,53,40,40,40,40,0,0,0,0],[0,0,0,0,0,0,44,44,32,32,32,32,0,0,0,0],[0,0,0,0,0,0,32,32,23,23,23,23,0,0,0,0],[0,0,0,0,0,0,18,18,13,13,13,13,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,15,15,8,8,0,0,0,0,0,0,13,13,13,13],[0,0,23,23,14,14,1,1,0,0,0,0,21,21,21,21],[0,0,29,29,17,17,2,2,0,0,0,0,26,26,26,26],[0,0,33,33,20,20,3,3,0,0,0,0,29,29,29,29],[0,0,35,35,21,21,3,3,0,0,0,0,32,32,32,32],[0,0,37,37,22,22,4,4,0,0,0,0,33,33,33,33],[0,0,38,38,23,23,4,4,0,0,0,0,34,34,34,34],[0,0,41,41,25,25,5,5,0,0,0,0,37,37,37,37],[0,0,46,46,28,28,5,5,0,0,0,0,41,41,41,41],[0,0,52,52,32,32,7,7,0,0,0,0,47,47,47,47],[0,0,58,58,36,36,8,8,0,0,0,0,52,52,52,52],[0,0,63,63,39,39,9,9,0,0,0,0,57,57,57,57],[0,0,65,65,40,40,9,9,0,0,0,0,59,59,59,59],[0,0,63,63,39,39,9,9,0,0,0,0,57,57,57,57],[0,0,58,58,36,36,8,8,0,0,0,0,52,52,52,52],[0,0,49,49,30,30,6,6,0,0,0,0,44,44,44,44],[0,0,39,39,24,24,4,4,0,0,0,0,35,35,35,35],[0,0,28,28,16,16,2,2,0,0,0,0,25,25,25,25],[0,0,18,18,10,10,0,0,0,0,0,0,16,16,16,16],[0,0,9,9,4,4,0,0,0,0,0,0,8,8,8,8],[0,0,3,3,0,0,0,0,0,0,0,0,2,2,2,2],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,2,0,0,0,0,0,0,0,0,2,2,2,2],[0,0,8,8,4,4,0,0,0,0,0,0,7,7,7,7],[0,0,17,17,9,9,0,0,0,0,0,0,15,15,15,15],[0,0,26,26,16,16,2,2,0,0,0,0,24,24,24,24],[0,0,37,37,22,22,4,4,0,0,0,0,33,33,33,33],[0,0,47,47,29,29,6,6,0,0,0,0,42,42,42,42],[0,0,55,55,34,34,7,7,0,0,0,0,50,50,50,50],[0,0,61,61,38,38,8,8,0,0,0,0,55,55,55,55],[0,0,62,62,39,39,9,9,0,0,0,0,56,56,56,56],[0,0,60,60,37,37,8,8,0,0,0,0,54,54,54,54],[0,0,53,53,33,33,7,7,0,0,0,0,48,48,48,48],[0,0,44,44,27,27,5,5,0,0,0,0,40,40,40,40],[0,0,34,34,20,20,3,3,0,0,0,0,30,30,30,30],[0,0,24,24,14,14,1,1,0,0,0,0,21,21,21,21],[0,0,14,14,8,8,0,0,0,0,0,0,12,12,12,12],[0,0,6,6,3,3,0,0,0,0,0,0,5,5,5,5],[0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,6,4,4,4,4,0,0,0,0],[0,0,0,0,0,0,14,14,10,10,10,10,0,0,0,0],[0,0,0,0,0,0,23,23,17,17,17,17,0,0,0,0],[0,0,0,0,0,0,34,34,25,25,25,25,0,0,0,0],[0,0,0,0,0,0,44,44,33,33,33,33,0,0,0,0],[0,0,0,0,0,0,53,53,40,40,40,40,0,0,0,0],[0,0,1,1,0,0,59,59,44,44,44,44,0,0,0,0],[0,0,2,2,0,0,62,62,47,47,47,47,0,0,0,0],[0,0,4,4,0,0,61,61,46,46,46,46,0,0,0,0],[0,0,6,6,0,0,56,56,42,42,42,42,0,0,0,0],[0,0,7,7,0,0,48,48,36,36,36,36,0,0,0,0],[0,0,9,9,0,0,39,39,30,30,30,30,0,0,0,0],[0,0,10,10,0,0,29,29,23,23,23,23,0,0,0,0],[0,0,12,12,0,0,21,21,17,17,17,17,0,0,0,0],[0,0,13,13,0,0,14,14,13,13,13,13,0,0,0,0],[0,0,15,15,0,0,10,10,11,11,11,11,0,0,0,0],[0,0,16,16,0,0,8,8,10,10,10,10,0,0,0,0],[0,0,18,18,0,0,6,6,9,9,9,9,0,0,0,0],[0,0,19,19,0,0,2,2,8,8,8,8,0,0,0,0],[0,0,21,21,0,0,0,0,6,6,6,6,0,0,0,0],[0,0,22,22,4,4,0,0,5,5,5,5,0,0,0,0],[0,0,23,23,6,6,0,0,4,4,4,4,0,0,0,0],[0,0,23,23,3,3,0,0,6,6,6,6,0,0,0,0],[0,0,23,23,0,0,4,4,10,10,10,10,0,0,0,0],[0,0,22,22,0,0,16,16,17,17,17,17,0,0,0,0],[0,0,20,20,0,0,28,28,24,24,24,24,0,0,0,0],[0,0,18,18,0,0,38,38,31,31,31,31,0,0,0,0],[0,0,15,15,0,0,47,47,37,37,37,37,0,0,0,0],[0,0,13,13,0,0,53,53,41,41,41,41,0,0,0,0],[0,0,12,12,0,0,56,56,43,43,43,43,0,0,0,0],[0,0,12,12,0,0,55,55,42,42,42,42,0,0,0,0],[0,0,13,13,0,0,50,50,38,38,38,38,0,0,0,0],[0,0,14,14,0,0,42,42,33,33,33,33,0,0,0,0],[0,0,16,16,0,0,32,32,26,26,26,26,0,0,0,0],[0,0,17,17,0,0,21,21,19,19,19,19,0,0,0,0],[0,0,17,17,0,0,11,11,12,12,12,12,0,0,0,0],[0,0,18,18,0,0,0,0,7,7,7,7,0,0,0,0],[0,0,18,18,3,3,0,0,4,4,4,4,0,0,0,0],[0,0,19,19,6,6,0,0,2,2,2,2,0,0,0,0],[0,0,21,21,7,7,0,0,2,2,2,2,0,0,0,0],[0,0,24,24,9,9,0,0,3,3,3,3,0,0,0,0],[0,0,29,29,12,12,0,0,4,4,4,4,0,0,0,0],[0,0,35,35,16,16,0,0,3,3,3,3,0,0,0,0],[0,0,44,44,18,18,0,0,0,0,0,0,3,3,3,3],[0,0,60,60,15,15,4,4,0,0,0,0,20,20,20,20],[0,0,81,81,0,0,13,13,0,0,0,0,39,39,39,39],[0,0,100,100,0,0,36,36,0,0,0,0,60,60,60,60],[0,0,100,100,0,0,55,55,0,0,0,0,82,82,82,82],[0,0,100,100,0,0,70,70,0,0,0,0,99,99,99,99],[0,0,100,100,0,0,78,78,0,0,0,0,100,100,100,100],[0,0,100,100,0,0,76,76,0,0,0,0,100,100,100,100],[0,0,100,100,0,0,66,66,0,0,0,0,100,100,100,100],[0,0,100,100,0,0,47,47,0,0,0,0,96,96,96,96],[0,0,100,100,0,0,22,22,0,0,0,0,77,77,77,77],[0,0,100,100,21,21,10,10,0,0,0,0,56,56,56,56],[0,0,73,73,28,28,3,3,0,0,0,0,36,36,36,36],[0,0,46,46,29,29,0,0,0,0,0,0,17,17,17,17],[0,0,15,15,29,29,0,0,5,5,5,5,0,0,0,0],[24,24,0,0,30,30,0,0,22,22,22,22,4,4,4,4],[47,47,0,0,36,36,0,0,37,37,37,37,9,9,9,9],[68,68,0,0,45,45,0,0,52,52,52,52,13,13,13,13],[86,86,0,0,53,53,0,0,67,67,67,67,16,16,16,16],[100,100,0,0,57,57,0,0,78,78,78,78,18,18,18,18],[100,100,0,0,55,55,0,0,83,83,83,83,18,18,18,18],[100,100,0,0,48,48,0,0,82,82,82,82,16,16,16,16],[94,94,0,0,36,36,0,0,75,75,75,75,13,13,13,13],[79,79,0,0,21,21,0,0,63,63,63,63,9,9,9,9],[60,60,0,0,4,4,0,0,49,49,49,49,5,5,5,5],[42,42,0,0,0,0,10,10,33,33,33,33,2,2,2,2],[28,28,0,0,0,0,15,15,18,18,18,18,0,0,0,0],[22,22,0,0,0,0,20,20,5,5,5,5,3,3,3,3],[20,20,0,0,0,0,28,28,0,0,0,0,11,11,11,11],[24,24,0,0,0,0,36,36,0,0,0,0,18,18,18,18],[28,28,0,0,0,0,44,44,0,0,0,0,23,23,23,23],[32,32,0,0,0,0,51,51,0,0,0,0,28,28,28,28],[34,34,0,0,0,0,56,56,0,0,0,0,31,31,31,31],[34,34,0,0,0,0,59,59,0,0,0,0,33,33,33,33],[33,33,0,0,0,0,58,58,0,0,0,0,34,34,34,34],[29,29,0,0,0,0,54,54,0,0,0,0,36,36,36,36],[24,24,0,0,0,0,46,46,0,0,0,0,37,37,37,37],[18,18,0,0,0,0,35,35,0,0,0,0,40,40,40,40],[11,11,3,3,0,0,21,21,0,0,0,0,43,43,43,43],[6,6,5,5,4,4,0,0,0,0,0,0,46,46,46,46],[3,3,6,6,23,23,0,0,0,0,0,0,48,48,48,48],[8,8,4,4,32,32,0,0,0,0,0,0,46,46,46,46],[20,20,0,0,36,36,0,0,0,0,0,0,42,42,42,42],[37,37,0,0,37,37,0,0,0,0,0,0,34,34,34,34],[54,54,0,0,33,33,0,0,4,4,4,4,24,24,24,24],[70,70,0,0,26,26,0,0,10,10,10,10,13,13,13,13],[83,83,0,0,14,14,0,0,19,19,19,19,6,6,6,6],[91,91,0,0,0,0,4,4,26,26,26,26,4,4,4,4],[94,94,0,0,0,0,17,17,29,29,29,29,3,3,3,3],[91,91,0,0,0,0,23,23,29,29,29,29,2,2,2,2],[83,83,0,0,0,0,25,25,26,26,26,26,1,1,1,1],[71,71,0,0,0,0,26,26,22,22,22,22,0,0,0,0],[56,56,0,0,0,0,25,25,16,16,16,16,0,0,0,0],[41,41,0,0,0,0,23,23,10,10,10,10,0,0,0,0],[28,28,0,0,0,0,21,21,3,3,3,3,0,0,0,0],[18,18,0,0,0,0,19,19,0,0,0,0,1,1,1,1],[14,14,0,0,0,0,19,19,0,0,0,0,2,2,2,2],[15,15,0,0,0,0,20,20,0,0,0,0,0,0,0,0],[19,19,0,0,0,0,24,24,3,3,3,3,0,0,0,0],[22,22,0,0,0,0,30,30,11,11,11,11,0,0,0,0],[24,24,0,0,0,0,37,37,19,19,19,19,0,0,0,0],[24,24,0,0,0,0,45,45,26,26,26,26,0,0,0,0],[19,19,0,0,0,0,52,52,33,33,33,33,0,0,0,0],[4,4,0,0,0,0,58,58,38,38,38,38,0,0,0,0],[0,0,22,22,0,0,61,61,41,41,41,41,0,0,0,0],[0,0,42,42,0,0,62,62,41,41,41,41,0,0,0,0],[0,0,60,60,0,0,60,60,39,39,39,39,0,0,0,0],[0,0,74,74,0,0,56,56,35,35,35,35,0,0,0,0],[0,0,83,83,0,0,50,50,28,28,28,28,0,0,0,0],[0,0,86,86,0,0,42,42,21,21,21,21,0,0,0,0],[0,0,84,84,0,0,32,32,11,11,11,11,0,0,0,0],[0,0,75,75,0,0,20,20,0,0,0,0,0,0,0,0],[0,0,63,63,0,0,2,2,0,0,0,0,10,10,10,10],[0,0,48,48,14,14,0,0,0,0,0,0,15,15,15,15],[0,0,32,32,23,23,0,0,0,0,0,0,19,19,19,19],[0,0,18,18,28,28,0,0,0,0,0,0,21,21,21,21],[0,0,7,7,31,31,0,0,0,0,0,0,21,21,21,21],[0,0,2,2,31,31,0,0,0,0,0,0,21,21,21,21],[0,0,2,2,28,28,0,0,0,0,0,0,20,20,20,20],[0,0,4,4,21,21,0,0,0,0,0,0,19,19,19,19],[0,0,4,4,5,5,0,0,0,0,0,0,19,19,19,19],[0,0,3,3,0,0,19,19,0,0,0,0,20,20,20,20],[0,0,2,2,0,0,34,34,0,0,0,0,22,22,22,22],[0,0,1,1,0,0,44,44,0,0,0,0,24,24,24,24],[0,0,0,0,0,0,50,50,0,0,0,0,25,25,25,25],[0,0,1,1,0,0,52,52,0,0,0,0,25,25,25,25],[0,0,2,2,0,0,49,49,0,0,0,0,23,23,23,23],[0,0,4,4,0,0,43,43,0,0,0,0,19,19,19,19],[0,0,5,5,0,0,34,34,0,0,0,0,13,13,13,13],[0,0,7,7,0,0,25,25,0,0,0,0,6,6,6,6],[0,0,8,8,0,0,16,16,0,0,0,0,0,0,0,0],[0,0,9,9,0,0,9,9,4,4,4,4,0,0,0,0],[0,0,9,9,0,0,5,5,6,6,6,6,0,0,0,0],[0,0,10,10,0,0,5,5,6,6,6,6,0,0,0,0],[0,0,10,10,0,0,8,8,6,6,6,6,0,0,0,0],[0,0,11,11,0,0,11,11,7,7,7,7,0,0,0,0],[0,0,11,11,0,0,13,13,9,9,9,9,0,0,0,0],[0,0,11,11,0,0,12,12,12,12,12,12,0,0,0,0],[0,0,12,12,0,0,8,8,16,16,16,16,0,0,0,0],[0,0,12,12,3,3,0,0,22,22,22,22,0,0,0,0],[0,0,13,13,17,17,0,0,27,27,27,27,0,0,0,0],[0,0,13,13,27,27,0,0,32,32,32,32,0,0,0,0],[0,0,13,13,33,33,0,0,35,35,35,35,0,0,0,0],[0,0,13,13,35,35,0,0,36,36,36,36,0,0,0,0],[0,0,13,13,32,32,0,0,34,34,34,34,0,0,0,0],[0,0,13,13,23,23,0,0,31,31,31,31,0,0,0,0],[0,0,12,12,6,6,0,0,25,25,25,25,0,0,0,0],[0,0,12,12,0,0,16,16,18,18,18,18,0,0,0,0],[0,0,12,12,0,0,26,26,10,10,10,10,0,0,0,0],[0,0,11,11,0,0,32,32,0,0,0,0,0,0,0,0],[0,0,12,12,0,0,34,34,0,0,0,0,5,5,5,5],[0,0,12,12,0,0,33,33,0,0,0,0,9,9,9,9],[0,0,12,12,0,0,32,32,0,0,0,0,11,11,11,11],[0,0,12,12,0,0,31,31,0,0,0,0,11,11,11,11],[0,0,12,12,0,0,29,29,0,0,0,0,11,11,11,11],[0,0,13,13,0,0,27,27,0,0,0,0,10,10,10,10],[0,0,13,13,0,0,24,24,0,0,0,0,9,9,9,9],[0,0,14,14,0,0,20,20,0,0,0,0,7,7,7,7],[0,0,16,16,0,0,15,15,0,0,0,0,6,6,6,6],[0,0,18,18,0,0,8,8,0,0,0,0,5,5,5,5],[0,0,20,20,0,0,0,0,0,0,0,0,5,5,5,5],[0,0,22,22,7,7,0,0,0,0,0,0,7,7,7,7],[0,0,24,24,12,12,0,0,0,0,0,0,8,8,8,8],[0,0,25,25,15,15,0,0,0,0,0,0,9,9,9,9],[0,0,25,25,17,17,0,0,0,0,0,0,11,11,11,11],[0,0,25,25,18,18,0,0,0,0,0,0,11,11,11,11],[0,0,24,24,18,18,0,0,0,0,0,0,12,12,12,12],[0,0,24,24,19,19,0,0,0,0,0,0,12,12,12,12],[0,0,23,23,19,19,0,0,0,0,0,0,13,13,13,13],[0,0,23,23,19,19,0,0,0,0,0,0,13,13,13,13],[0,0,22,22,19,19,0,0,0,0,0,0,13,13,13,13],[0,0,21,21,20,20,0,0,0,0,0,0,13,13,13,13],[0,0,21,21,20,20,0,0,0,0,0,0,14,14,14,14],[0,0,20,20,20,20,0,0,0,0,0,0,14,14,14,14],[0,0,19,19,20,20,0,0,0,0,0,0,15,15,15,15],[0,0,18,18,19,19,0,0,0,0,0,0,16,16,16,16],[0,0,17,17,19,19,0,0,0,0,0,0,17,17,17,17],[0,0,15,15,18,18,0,0,0,0,0,0,18,18,18,18],[0,0,13,13,17,17,0,0,0,0,0,0,18,18,18,18],[0,0,10,10,16,16,0,0,0,0,0,0,19,19,19,19],[0,0,8,8,15,15,0,0,0,0,0,0,19,19,19,19],[0,0,6,6,13,14,0,0,0,0,0,0,19,19,19,18],[0,0,5,6,13,13,0,0,0,0,0,0,18,18,18,18],[0,0,4,6,12,13,0,0,0,0,0,0,18,18,18,18],[0,0,4,6,11,12,0,0,0,0,0,0,18,17,18,17],[0,0,4,6,9,10,0,0,0,0,0,0,17,16,17,16],[0,0,5,7,6,8,0,0,0,0,0,0,16,15,15,15],[0,0,5,7,1,4,0,0,0,0,0,0,14,13,14,13],[0,0,5,8,0,0,0,0,0,0,0,0,11,11,11,10],[0,0,5,8,0,0,4,0,0,0,0,0,8,7,8,7],[0,0,5,8,0,0,3,0,0,0,0,0,3,2,3,2],[0,0,5,7,0,2,0,0,0,0,0,1,0,0,0,0],[0,0,5,7,7,9,0,0,5,6,5,6,0,0,0,0],[0,0,4,7,13,15,0,0,9,10,9,10,0,0,0,0],[0,0,4,7,19,20,0,0,12,12,12,13,0,0,0,0],[0,0,4,6,22,24,0,0,14,14,14,15,0,0,0,0],[0,0,3,6,25,26,0,0,15,15,15,16,0,0,0,0],[0,0,3,6,26,27,0,0,16,16,16,16,0,0,0,0],[0,0,3,6,27,28,0,0,16,16,16,17,0,0,0,0],[0,0,3,6,27,28,0,0,16,16,16,17,0,0,0,0],[0,0,3,5,27,28,0,0,16,16,16,17,0,0,0,0],[0,0,3,5,27,28,0,0,16,16,16,17,0,0,0,0],[0,0,3,5,26,27,0,0,16,16,16,16,0,0,0,0],[0,0,3,5,25,26,0,0,15,15,16,16,0,0,0,0],[0,0,3,5,23,24,0,0,14,14,15,15,0,0,0,0],[0,0,3,5,20,21,0,0,13,13,13,13,0,0,0,0],[0,0,3,6,17,18,0,0,11,11,11,12,0,0,0,0],[0,0,3,6,12,14,0,0,9,9,9,10,0,0,0,0],[0,0,4,6,8,10,0,0,7,7,8,8,0,0,0,0],[0,0,4,6,4,6,0,0,6,6,6,7,0,0,0,0],[0,0,4,6,1,4,0,0,5,5,5,6,0,0,0,0],[0,0,4,6,0,3,0,0,4,5,5,5,0,0,0,0],[0,0,4,6,1,4,0,0,4,5,5,6,0,0,0,0],[0,0,4,6,3,5,0,0,5,5,5,6,0,0,0,0],[0,0,4,6,5,7,0,0,5,6,6,6,0,0,0,0],[0,0,3,6,6,8,0,0,6,6,6,7,0,0,0,0],[0,0,3,6,7,9,0,0,6,6,7,7,0,0,0,0],[0,0,3,5,8,10,0,0,6,7,7,7,0,0,0,0],[0,0,3,5,9,10,0,0,7,7,7,8,0,0,0,0],[0,0,3,5,9,11,0,0,7,7,7,8,0,0,0,0],[0,0,3,5,9,11,0,0,7,7,8,8,0,0,0,0],[0,0,3,5,9,11,0,0,7,7,8,8,0,0,0,0],[0,0,2,5,9,11,0,0,7,7,8,8,0,0,0,0],[0,0,2,5,9,11,0,0,7,7,8,8,0,0,0,0],[0,0,2,4,9,11,0,0,7,7,8,8,0,0,0,0],[0,0,2,4,9,11,0,0,7,7,8,8,0,0,0,0],[0,0,2,4,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,2,4,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,1,4,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,1,4,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,1,3,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,1,3,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,1,3,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,1,3,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,1,4,10,11,0,0,7,7,8,8,0,0,0,0],[0,0,2,5,9,11,0,0,7,7,8,7,0,0,0,0],[0,0,3,5,9,10,0,0,7,7,7,7,0,0,0,0],[0,0,4,6,8,9,0,0,6,6,7,7,0,0,0,0],[0,0,5,7,6,8,0,0,6,6,6,6,0,0,0,0],[0,0,6,7,5,7,0,0,5,5,6,6,0,0,0,0],[0,0,6,7,4,5,0,0,5,4,5,5,0,0,0,0],[0,0,6,7,3,4,0,0,4,4,5,4,0,0,0,0],[0,0,6,7,3,4,0,0,4,3,5,4,0,0,0,0],[0,0,6,6,3,3,0,0,4,3,4,4,0,0,0,0],[0,0,6,6,3,3,0,0,4,3,4,3,0,0,0,0],[0,0,6,6,3,3,0,0,4,3,4,3,0,0,0,0],[0,0,6,5,4,3,0,0,4,3,4,3,0,0,0,0],[0,0,6,5,4,3,0,0,4,3,4,3,0,0,0,0],[0,0,6,5,4,3,0,0,4,3,4,3,0,0,0,0],[0,0,6,5,4,3,0,0,4,3,4,3,0,0,0,0],[0,0,5,5,4,3,0,0,3,2,4,3,0,0,0,0],[0,0,5,5,4,4,0,0,3,2,3,2,0,0,0,0],[0,0,5,4,4,4,0,0,3,1,3,1,0,0,0,0],[0,0,4,4,4,4,0,0,2,0,2,0,0,0,0,0],[0,0,3,3,4,4,0,0,0,0,0,0,0,0,0,0],[0,0,2,2,4,4,0,0,0,0,0,0,0,0,0,0],[0,0,2,1,4,4,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,4,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,4,0,0,0,0,0,0,0,1,0,1],[0,0,0,0,4,4,0,0,0,0,0,0,0,2,0,1],[0,0,0,0,4,4,0,0,0,0,0,0,1,2,0,2],[0,0,0,0,4,4,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,4,4,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,4,4,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,4,4,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,4,4,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,4,3,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,3,3,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,3,3,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,3,3,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,3,3,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,2,2,0,0,0,0,0,0,1,2,1,2],[0,0,0,0,2,2,0,0,0,0,0,0,1,2,0,2],[0,0,0,0,2,2,0,0,0,0,0,0,1,2,0,2],[0,0,0,0,1,1,0,0,0,0,0,0,1,2,0,2],[0,0,0,0,1,1,0,0,0,0,0,0,1,2,0,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,2,0,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,2,0,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,2,0,2],[0,0,1,1,0,1,0,0,0,0,0,0,1,2,1,2],[0,0,1,1,0,1,0,0,0,0,0,0,1,2,1,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,2,1,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,2,1,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,2,1,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,2,1,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,3,1,2],[0,0,1,1,1,1,0,0,0,0,0,0,1,3,1,2],[0,0,1,1,0,1,0,0,0,0,0,0,1,3,1,2],[0,0,1,1,0,0,0,0,0,0,0,0,2,3,1,2],[0,0,1,1,0,0,0,0,0,0,0,0,2,3,1,3],[0,0,1,1,0,0,0,0,0,0,0,0,2,3,1,3],[0,0,1,1,0,0,0,0,0,0,0,0,2,3,2,3],[0,0,1,1,0,0,0,0,0,0,0,0,2,3,2,3],[0,0,1,1,0,0,0,0,0,0,0,0,3,4,3,4],[0,0,0,1,0,0,0,0,0,0,0,0,4,5,4,5],[0,0,0,0,0,0,0,0,0,0,0,0,6,7,6,7],[0,0,0,0,1,1,0,0,0,0,0,0,8,9,8,9],[0,0,0,0,1,1,0,0,0,0,0,0,11,11,10,11],[0,0,0,0,0,0,0,0,0,0,0,0,13,13,13,13],[0,0,0,0,0,0,0,0,0,0,0,0,15,15,14,15],[0,0,1,1,0,0,0,0,0,0,0,0,16,16,16,16],[0,0,3,3,0,0,2,2,0,0,0,0,17,17,17,17],[0,0,5,5,0,0,5,4,0,0,0,0,17,18,17,18],[0,0,6,6,0,0,6,6,0,0,0,0,18,18,17,18],[0,0,6,6,0,0,8,7,0,0,0,0,18,18,17,18],[0,0,6,6,0,0,9,9,0,0,0,0,18,18,18,18],[0,0,5,5,0,0,11,10,0,0,0,0,18,18,18,18],[0,0,4,4,0,0,12,12,0,0,0,0,18,18,18,18],[0,0,2,3,0,0,14,14,0,0,0,0,18,18,18,18],[0,0,0,0,0,0,15,15,0,0,0,0,18,18,18,18],[0,0,0,0,0,0,17,16,0,0,0,0,18,18,18,18],[0,0,0,0,0,0,18,17,0,0,0,0,18,18,18,18],[0,0,0,0,0,0,18,18,0,0,0,0,18,18,18,18],[0,0,0,0,0,0,19,18,0,0,0,0,18,17,18,17],[0,0,0,0,0,0,19,19,0,0,0,0,17,17,17,17],[0,0,0,0,0,0,19,19,0,0,0,0,16,15,16,16],[0,0,0,0,0,0,19,19,0,0,0,0,14,14,14,14],[0,0,0,0,0,0,19,19,0,0,0,0,12,12,12,12],[0,0,0,0,0,0,19,19,0,0,0,0,10,9,10,9],[1,0,0,0,0,0,18,18,0,0,0,0,8,7,8,7],[3,2,0,0,0,0,18,17,0,0,0,0,6,5,6,5],[4,3,0,0,0,0,17,17,0,0,0,0,4,4,5,4],[5,4,0,0,0,0,17,17,0,0,0,0,3,3,4,3],[6,5,0,0,0,0,17,16,0,0,0,0,3,2,3,2],[6,5,0,0,0,0,17,16,0,0,0,0,2,1,2,1],[6,5,0,0,0,0,17,16,0,0,0,0,2,1,2,1],[6,5,0,0,0,0,17,16,0,0,0,0,2,0,2,0],[6,5,0,0,0,0,17,16,0,0,0,0,2,0,2,0],[6,5,0,0,0,0,17,16,0,0,0,0,1,0,2,0],[5,5,0,0,0,0,17,16,0,0,0,0,1,0,2,0],[5,5,0,0,0,0,17,16,0,0,0,0,1,0,2,0],[5,4,0,0,0,0,17,16,0,0,0,0,1,0,2,0],[5,4,0,0,0,0,17,16,0,0,0,0,1,0,2,0],[5,4,0,0,0,0,17,16,0,0,0,0,1,0,2,0],[5,4,0,0,0,0,16,16,0,0,0,0,1,0,2,0],[5,4,0,0,0,0,16,16,0,0,0,0,1,0,2,0],[4,4,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,4,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,4,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[4,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,3,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,16,0,0,0,0,3,0,3,0],[3,2,0,0,0,0,16,16,0,0,0,0,3,0,3,0],[2,2,0,0,0,0,16,16,0,0,0,0,3,0,3,0],[2,2,0,0,0,0,16,16,0,0,0,0,3,0,3,0],[2,1,0,0,0,0,16,16,0,0,0,0,3,0,3,0],[2,1,0,0,0,0,16,16,0,0,0,0,2,0,2,0],[3,2,0,0,0,0,16,15,0,0,0,0,1,0,1,0],[4,3,0,0,0,0,16,15,0,0,0,0,0,0,0,0],[5,5,0,0,0,0,15,15,1,4,1,4,0,0,0,0],[7,6,0,0,0,0,15,15,4,7,4,7,0,0,0,0],[8,8,0,0,0,0,15,14,7,9,7,9,0,0,0,0],[10,9,0,0,0,0,14,14,9,11,10,11,0,0,0,0],[11,10,0,0,0,0,14,14,11,13,11,13,0,0,0,0],[11,11,0,0,0,0,14,13,12,13,12,13,0,0,0,0],[12,11,0,0,0,0,13,13,12,14,12,14,0,0,0,0],[12,11,0,0,0,0,12,12,12,13,12,14,0,0,0,0],[11,11,0,0,0,0,11,11,12,13,12,13,0,0,0,0],[11,11,0,0,0,0,9,9,11,12,12,13,0,0,0,0],[11,11,0,0,0,0,7,7,11,12,11,12,0,0,0,0],[11,11,0,0,0,0,5,4,10,11,10,11,0,0,0,0],[12,11,0,0,0,0,3,3,10,10,10,11,0,0,0,0],[12,11,0,0,0,0,2,2,9,10,10,10,0,0,0,0],[12,11,0,0,0,0,2,1,9,10,9,10,0,0,0,0],[12,11,0,0,0,0,2,2,9,9,9,10,0,0,0,0],[11,11,0,0,0,0,3,2,8,9,9,9,0,0,0,0],[11,11,0,0,0,0,4,3,8,9,8,9,0,0,0,0],[10,9,0,0,0,0,4,4,7,7,7,8,0,0,0,0],[8,8,0,0,0,0,5,5,5,6,6,6,0,0,0,0],[6,6,0,0,0,0,6,6,2,3,3,3,0,0,0,0],[4,4,0,0,0,0,7,6,0,0,0,0,0,0,0,0],[2,2,0,0,0,0,7,7,0,0,0,0,2,2,2,1],[0,1,0,0,0,0,7,7,0,0,0,0,5,5,5,5],[0,1,0,0,0,0,7,8,0,0,0,0,7,7,7,7],[0,1,0,0,0,0,7,8,0,0,0,0,9,8,8,8],[0,2,0,0,0,0,7,8,0,0,0,0,9,9,9,9],[0,2,0,0,0,0,6,8,0,0,0,0,10,9,10,9],[0,3,0,0,0,0,6,8,0,0,0,0,10,9,10,9],[0,3,0,0,0,0,6,8,0,0,0,0,10,9,10,10],[0,3,0,0,0,0,6,8,0,0,0,0,10,9,10,9],[0,2,0,0,0,0,7,8,0,0,0,0,9,9,9,9],[0,2,0,0,0,0,7,9,0,0,0,0,9,9,9,9],[0,1,0,0,0,0,7,9,0,0,0,0,8,8,8,8],[0,0,0,0,0,0,8,10,0,0,0,0,8,7,8,7],[0,0,0,0,0,0,8,10,0,0,0,0,7,7,7,7],[0,0,0,0,0,0,8,10,0,0,0,0,6,6,6,6],[0,0,1,0,0,0,9,10,0,0,0,0,6,5,6,6],[0,0,1,0,0,0,9,11,0,0,0,0,5,5,5,5],[0,0,2,0,0,0,9,11,0,0,0,0,5,5,5,5],[0,0,2,0,0,0,9,11,0,0,0,0,5,4,5,4],[0,0,3,0,0,0,9,11,0,0,0,0,4,4,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,4,4,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,4,4,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,4,3,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,4,3,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,4,3,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,4,3,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,3,3,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,3,3,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,3,3,4,4],[0,0,3,0,0,0,9,11,0,0,0,0,3,3,4,4],[0,0,3,0,0,0,8,10,0,0,0,0,3,3,4,4],[0,0,3,0,0,0,8,10,0,0,0,0,3,3,4,4],[0,0,2,0,0,0,7,9,0,0,0,0,3,4,4,4],[0,0,2,0,0,0,5,8,0,0,0,0,3,4,4,4],[0,0,0,0,0,0,3,6,0,0,0,0,3,4,4,4],[0,1,0,0,0,0,1,4,0,0,0,0,3,4,4,5],[0,2,0,0,0,0,0,3,0,0,0,0,3,4,4,5],[0,3,0,0,0,0,0,1,0,0,0,0,3,4,4,5],[0,3,0,0,0,0,0,0,0,0,0,0,3,4,4,5],[0,4,0,0,1,0,0,0,0,0,0,0,3,4,4,5],[0,4,0,0,2,0,0,0,0,0,0,0,3,4,4,5],[0,4,0,0,2,0,0,0,0,0,0,0,3,4,4,5],[0,4,0,0,2,0,0,0,0,0,0,0,3,4,4,5],[0,4,0,0,3,0,0,0,0,0,0,0,3,4,4,5],[1,4,0,0,3,0,0,0,0,0,0,0,3,4,4,5],[1,5,0,0,3,0,0,0,0,0,0,0,3,4,4,5],[1,5,0,0,3,0,0,0,0,0,0,0,3,4,4,5],[1,5,0,0,4,0,0,0,0,0,0,0,3,4,4,5],[2,5,0,0,4,0,0,0,0,0,0,0,3,4,4,5],[2,5,0,0,4,0,0,0,0,0,0,0,3,4,4,5],[2,5,0,0,4,1,0,0,0,0,0,0,2,4,3,5],[2,5,0,0,5,1,0,0,0,0,0,0,2,4,3,4],[2,5,0,0,5,1,0,0,0,0,0,0,2,3,3,4],[2,5,0,0,5,2,0,0,0,0,0,0,1,3,2,4],[2,5,0,0,5,2,0,0,0,0,0,0,1,2,2,3],[2,5,0,0,6,2,0,0,0,0,0,0,0,2,1,3],[2,5,0,0,6,3,0,0,0,0,0,0,0,1,1,2],[2,5,0,0,6,3,0,0,0,0,0,0,0,0,0,2],[2,5,0,0,6,4,0,0,0,0,0,0,0,0,0,1],[1,4,0,0,6,4,0,0,0,0,0,0,0,0,0,1],[1,4,0,0,6,4,0,0,0,0,0,0,0,0,0,1],[1,3,0,0,6,5,0,0,0,0,0,0,0,0,0,0],[1,3,0,0,6,5,0,0,0,0,0,0,0,0,0,0],[1,2,0,0,6,6,0,0,0,0,0,0,0,0,0,0],[1,2,0,0,7,6,0,0,0,0,0,0,0,0,0,0],[2,3,0,0,7,7,0,0,0,0,0,0,0,0,0,0],[3,3,0,0,8,7,0,0,0,0,0,0,0,0,0,0],[3,4,0,0,8,8,0,0,0,0,0,0,0,0,0,0],[4,5,0,0,9,9,0,0,0,0,0,0,0,0,0,1],[5,5,0,0,9,9,0,0,0,0,0,0,0,0,0,0],[5,5,0,0,10,10,0,0,0,0,0,0,0,0,0,0],[5,5,0,0,10,10,0,0,0,0,0,0,0,0,0,0],[5,5,0,0,11,10,0,0,0,0,0,0,0,0,0,0],[5,6,0,0,11,11,0,0,1,0,0,0,0,0,0,0],[5,6,0,0,11,11,0,0,2,0,1,0,0,0,0,0],[5,6,0,0,11,11,0,0,2,1,2,0,0,0,0,0],[6,6,0,0,12,11,0,0,3,1,2,1,0,0,0,0],[6,6,0,0,12,11,0,0,3,2,2,1,0,0,0,0],[6,6,0,0,12,12,0,0,3,2,2,1,0,0,0,0],[6,6,0,0,12,12,0,0,3,2,3,1,0,0,0,0],[6,7,0,0,12,12,0,0,3,2,3,1,0,0,0,0],[6,7,0,0,12,12,0,0,3,2,3,1,0,0,0,0],[6,7,0,0,13,12,0,0,3,2,3,1,0,0,0,0],[7,7,0,0,13,12,0,0,3,2,3,1,0,0,0,0],[7,7,0,0,13,13,0,0,3,2,3,1,0,0,0,0],[7,7,0,0,13,13,0,0,3,2,3,2,0,0,0,0],[7,7,0,0,13,13,0,0,4,2,3,2,0,0,0,0],[7,7,0,0,13,13,0,0,4,2,3,2,0,0,0,0],[7,7,0,0,13,13,0,0,4,2,3,2,0,0,0,0],[7,8,0,0,14,13,0,0,4,2,3,2,0,0,0,0],[7,8,0,0,14,13,0,0,3,2,3,1,0,0,0,0],[7,8,0,0,14,13,0,0,3,2,2,1,0,0,0,0],[8,8,0,0,14,14,0,0,2,1,2,0,0,0,0,0],[8,8,0,0,14,14,0,0,1,0,1,0,0,0,0,0],[8,9,0,0,14,14,0,0,0,0,0,0,0,0,0,0],[9,9,0,0,14,14,0,0,0,0,0,0,0,0,0,0],[9,9,0,0,14,14,0,0,0,0,0,0,0,0,0,0],[9,10,0,0,14,14,0,0,0,0,0,0,0,0,0,1],[9,10,0,0,14,14,0,0,0,0,0,0,0,1,0,2],[10,10,0,0,14,14,0,0,0,0,0,0,0,1,0,2],[10,10,0,0,14,14,0,0,0,0,0,0,0,1,0,2],[10,10,0,0,14,14,0,0,0,0,0,0,0,1,1,2],[10,10,0,0,14,13,0,0,0,0,0,0,0,1,1,2],[10,10,0,0,14,13,0,0,0,0,0,0,0,1,0,2],[9,10,0,0,13,13,0,0,0,0,0,0,0,1,0,1],[9,9,0,0,12,12,0,0,0,0,0,0,0,1,0,1],[8,8,0,0,11,11,0,0,0,0,0,0,0,0,0,1],[7,7,0,0,9,9,0,0,0,0,0,0,0,0,0,0],[6,6,0,0,8,7,0,0,0,0,0,0,0,0,0,0],[5,5,0,0,6,6,0,0,0,0,0,0,0,0,0,0],[5,5,0,0,5,5,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,4,4,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[4,4,0,0,3,3,0,0,0,0,0,0,0,0,0,0],[3,3,0,0,2,2,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"pole":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,5,5,1,1,0,0,11,11,11,11,0,0,0,0],[0,0,10,10,4,4,0,0,20,20,20,20,0,0,0,0],[0,0,15,15,4,4,0,0,25,25,25,25,0,0,0,0],[0,0,20,20,2,2,0,0,28,28,28,28,0,0,0,0],[0,0,21,21,0,0,1,1,23,23,23,23,0,0,0,0],[0,0,21,21,0,0,8,8,16,16,16,16,0,0,0,0],[0,0,20,20,0,0,12,12,5,5,5,5,0,0,0,0],[0,0,21,21,0,0,14,14,0,0,0,0,9,9,9,9],[0,0,22,22,0,0,15,15,0,0,0,0,18,18,18,18],[0,0,22,22,0,0,15,15,0,0,0,0,23,23,23,23],[0,0,22,22,0,0,15,15,0,0,0,0,26,26,26,26],[0,0,21,21,0,0,14,14,0,0,0,0,26,26,26,26],[0,0,19,19,0,0,13,13,0,0,0,0,25,25,25,25],[0,0,16,16,0,0,11,11,0,0,0,0,22,22,22,22],[0,0,13,13,0,0,8,8,0,0,0,0,18,18,18,18],[0,0,10,10,0,0,6,6,0,0,0,0,13,13,13,13],[0,0,6,6,0,0,3,3,0,0,0,0,8,8,8,8],[0,0,2,2,0,0,1,1,0,0,0,0,4,4,4,4],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6],[0,0,0,0,0,0,0,0,0,0,0,0,12,12,12,12],[0,0,0,0,0,0,0,0,0,0,0,0,20,20,20,20],[1,1,1,1,0,0,0,0,0,0,0,0,28,28,28,28],[2,2,2,2,0,0,0,0,0,0,0,0,36,36,36,36],[3,3,3,3,1,1,0,0,0,0,0,0,43,43,43,43],[4,4,4,4,1,1,1,1,0,0,0,0,48,48,48,48],[5,5,4,4,1,1,0,0,0,0,0,0,51,51,51,51],[7,7,4,4,2,2,0,0,0,0,0,0,51,51,51,51],[8,8,2,2,5,5,0,0,0,0,0,0,49,49,49,49],[9,9,0,0,8,8,0,0,0,0,0,0,44,44,44,44],[11,11,0,0,11,11,0,0,0,0,0,0,35,35,35,35],[14,14,0,0,14,14,0,0,0,0,0,0,22,22,22,22],[16,16,0,0,17,17,0,0,0,0,0,0,0,0,0,0],[12,12,0,0,20,20,0,0,21,21,21,21,0,0,0,0],[8,8,0,0,22,22,0,0,31,31,31,31,0,0,0,0],[4,4,0,0,24,24,0,0,37,37,37,37,0,0,0,0],[1,1,0,0,24,24,0,0,40,40,40,40,0,0,0,0],[0,0,0,0,23,23,0,0,40,40,40,40,0,0,0,0],[0,0,0,0,21,21,0,0,38,38,38,38,0,0,0,0],[0,0,0,0,19,19,0,0,33,33,33,33,0,0,0,0],[0,0,0,0,15,15,0,0,28,28,28,28,0,0,0,0],[0,0,0,0,11,11,0,0,21,21,21,21,0,0,0,0],[0,0,0,0,7,7,0,0,15,15,15,15,0,0,0,0],[0,0,0,0,3,3,0,0,9,9,9,9,0,0,0,0],[0,0,0,0,0,0,0,0,4,4,4,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,6,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,11,11,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,17,17,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,22,22,3,3,3,3,0,0,0,0],[0,0,0,0,0,0,27,27,4,4,4,4,0,0,0,0],[0,0,1,1,0,0,30,30,5,5,5,5,0,0,0,0],[0,0,1,1,0,0,33,33,6,6,6,6,0,0,0,0],[0,0,1,1,0,0,34,34,6,6,6,6,0,0,0,0],[0,0,1,1,0,0,35,35,6,6,6,6,0,0,0,0],[0,0,1,1,0,0,35,35,6,6,6,6,0,0,0,0],[0,0,1,1,0,0,36,36,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,36,36,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,36,36,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,36,36,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,36,36,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,35,35,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,35,35,7,7,7,7,0,0,0,0],[0,0,0,0,0,0,34,34,8,8,8,8,0,0,0,0],[0,0,0,0,0,0,31,31,12,12,12,12,0,0,0,0],[0,0,0,0,0,0,26,26,18,18,18,18,0,0,0,0],[0,0,0,0,0,0,17,17,26,26,26,26,0,0,0,0],[0,0,0,0,0,0,1,1,35,35,35,35,0,0,0,0],[0,0,0,0,15,15,0,0,45,45,45,45,0,0,0,0],[0,0,0,0,26,26,0,0,53,53,53,53,0,0,0,0],[0,0,0,0,32,32,0,0,59,59,59,59,0,0,0,0],[0,0,0,0,36,36,0,0,64,64,64,64,0,0,0,0],[2,2,0,0,38,38,0,0,66,66,66,66,0,0,0,0],[6,6,0,0,39,39,0,0,68,68,68,68,0,0,0,0],[12,12,0,0,39,39,0,0,68,68,68,68,0,0,0,0],[18,18,0,0,39,39,0,0,68,68,68,68,0,0,0,0],[25,25,0,0,38,38,0,0,67,67,67,67,0,0,0,0],[31,31,0,0,37,37,0,0,65,65,65,65,0,0,0,0],[37,36,0,0,35,35,0,0,61,61,61,61,0,0,0,0],[40,40,0,0,31,31,0,0,56,56,56,56,0,0,0,0],[43,43,0,0,26,27,0,0,48,48,48,48,0,0,0,0],[44,44,0,0,20,21,0,0,39,39,38,39,0,0,0,0],[45,44,0,0,13,15,0,0,29,30,28,29,0,0,0,0],[46,45,0,0,5,9,0,0,20,21,17,19,0,0,0,0],[49,47,0,0,0,3,0,0,12,14,8,10,0,0,0,0],[53,52,0,0,0,0,5,0,6,9,0,3,0,0,1,0],[60,58,0,0,0,0,6,0,2,7,0,0,0,0,5,0],[69,67,0,0,0,1,4,0,0,6,0,0,0,0,7,1],[78,76,0,0,0,7,0,0,0,6,0,0,0,0,8,2],[86,84,0,0,8,14,0,0,0,5,0,0,0,0,9,3],[93,91,0,0,16,20,0,0,0,4,0,0,0,0,9,4],[98,96,0,0,23,27,0,0,0,3,0,0,2,0,10,6],[100,99,0,0,29,32,0,0,0,1,0,0,4,0,11,7],[100,100,0,0,34,37,0,0,0,1,0,0,5,0,12,8],[100,100,0,0,37,40,0,0,0,1,0,0,6,1,12,9],[100,100,0,0,39,41,0,0,0,1,0,0,6,1,13,9],[100,100,0,0,40,42,0,0,0,1,0,0,6,1,13,9],[100,98,0,0,40,42,0,0,0,1,0,0,6,1,13,9],[96,94,0,0,40,42,0,0,0,1,0,0,6,1,13,9],[90,89,0,0,40,42,0,0,0,1,0,0,6,1,13,9],[83,81,0,0,40,42,0,0,0,1,0,0,6,1,13,9],[74,72,0,0,39,42,0,0,0,1,0,0,7,2,13,10],[65,63,0,0,39,41,0,0,0,1,0,0,7,2,13,10],[57,55,0,0,37,40,0,0,0,1,0,0,6,1,13,9],[52,49,0,0,34,37,0,0,0,1,0,0,6,0,12,9],[48,46,0,0,30,33,0,0,0,1,0,0,4,0,11,8],[46,44,0,0,24,27,0,0,0,2,0,0,3,0,11,7],[46,43,0,0,17,21,0,0,0,2,0,0,3,0,10,7],[46,43,0,0,9,14,0,0,0,1,0,0,6,1,12,9],[46,43,0,0,1,8,0,0,0,1,0,0,12,9,17,14],[46,44,0,0,0,2,4,0,0,0,0,0,21,18,25,22],[47,44,0,0,0,0,8,1,0,0,0,0,30,28,34,32],[48,45,0,0,0,0,12,7,0,0,0,0,41,39,44,42],[49,46,0,0,0,0,17,12,0,0,0,0,50,48,53,51],[50,48,0,0,0,0,21,17,0,0,0,0,58,56,60,59],[51,49,0,0,0,0,24,21,0,0,0,0,63,62,65,64],[52,49,0,0,0,0,27,24,0,0,0,0,67,65,69,67],[52,50,0,0,0,0,29,26,0,0,0,0,68,67,70,69],[53,50,0,0,0,0,30,27,0,0,0,0,69,68,71,70],[53,51,0,0,0,0,31,28,0,0,0,0,69,68,71,70],[53,51,0,0,0,0,32,28,0,0,0,0,69,67,71,70],[53,51,0,0,0,0,31,28,0,0,0,0,67,66,69,68],[53,51,0,0,0,0,29,26,0,0,0,0,65,63,67,66],[53,50,0,0,0,0,26,22,0,0,0,0,60,59,62,61],[52,50,0,0,0,0,20,16,0,0,0,0,54,52,56,55],[50,48,0,0,0,0,12,6,0,0,0,0,45,44,48,46],[49,47,0,0,0,6,0,0,0,0,0,0,36,34,39,37],[47,44,0,0,6,12,0,0,0,0,0,0,26,24,30,28],[44,41,0,0,8,14,0,0,0,1,0,0,17,14,22,19],[39,36,0,0,6,12,0,0,0,1,0,0,10,6,16,13],[30,27,0,0,1,9,0,0,0,1,0,0,6,0,12,9],[15,10,0,0,0,5,1,0,0,1,0,0,5,0,11,8],[0,0,16,20,0,3,3,0,0,1,0,0,6,1,12,9],[0,0,34,37,0,4,2,0,0,1,0,0,9,5,14,11],[0,0,47,49,0,7,0,0,0,0,0,0,11,8,16,13],[0,0,55,57,4,9,0,0,0,0,0,0,13,11,17,15],[0,0,60,62,7,11,0,0,0,0,0,0,15,13,18,17],[0,0,63,64,10,12,0,0,0,0,0,0,17,15,19,18],[0,0,65,65,11,13,0,0,0,0,0,0,18,17,19,18],[0,0,65,66,12,13,0,0,0,0,0,0,19,18,20,19],[0,0,65,65,12,13,0,0,0,0,0,0,19,19,20,19],[0,0,63,63,10,10,0,0,0,0,0,0,19,19,19,19],[0,0,60,60,4,4,0,0,0,0,0,0,18,18,18,18],[0,0,55,55,0,0,7,7,0,0,0,0,16,16,16,16],[0,0,47,47,0,0,18,18,0,0,0,0,13,13,13,13],[0,0,37,37,0,0,27,27,0,0,0,0,8,8,8,8],[0,0,26,26,0,0,34,34,0,0,0,0,1,1,1,1],[0,0,17,17,0,0,39,39,3,3,3,3,0,0,0,0],[0,0,12,12,0,0,42,42,6,6,6,6,0,0,0,0],[0,0,13,13,0,0,43,43,8,8,8,8,0,0,0,0],[0,0,18,18,0,0,43,43,8,8,8,8,0,0,0,0],[0,0,23,23,0,0,43,43,7,7,7,7,0,0,0,0],[0,0,27,27,0,0,42,42,6,6,6,6,0,0,0,0],[0,0,29,29,0,0,41,41,6,6,6,6,0,0,0,0],[0,0,31,31,0,0,41,41,5,5,5,5,0,0,0,0],[0,0,31,31,0,0,40,40,5,5,5,5,0,0,0,0],[0,0,32,32,0,0,39,39,4,4,4,4,0,0,0,0],[0,0,31,31,0,0,38,38,2,2,2,2,0,0,0,0],[0,0,31,31,0,0,35,35,0,0,0,0,0,0,0,0],[0,0,29,29,0,0,30,30,0,0,0,0,0,0,0,0],[0,0,27,27,0,0,25,25,0,0,0,0,4,4,4,4],[0,0,25,25,0,0,19,19,0,0,0,0,7,7,7,7],[0,0,23,23,0,0,13,13,0,0,0,0,9,9,9,9],[0,0,22,22,0,0,7,7,0,0,0,0,11,11,11,11],[0,0,21,21,0,0,2,2,0,0,0,0,12,12,12,12],[0,0,21,21,0,0,0,0,0,0,0,0,13,13,13,13],[0,0,21,21,0,0,0,0,0,0,0,0,13,13,13,13],[0,0,21,21,0,0,0,0,0,0,0,0,13,13,13,13],[0,0,21,21,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,21,21,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,21,21,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,21,21,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,21,21,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,22,22,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,22,22,0,0,0,0,0,0,0,0,14,14,14,14],[0,0,22,22,1,1,0,0,0,0,0,0,14,14,14,14],[0,0,22,22,2,2,0,0,0,0,0,0,14,14,14,14],[0,0,23,23,2,2,0,0,0,0,0,0,14,14,14,14],[0,0,23,23,2,2,0,0,0,0,0,0,14,14,14,14],[0,0,23,23,3,3,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,3,3,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,3,3,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,3,3,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,3,3,0,0,0,0,0,0,15,15,15,15],[0,0,23,23,3,3,0,0,0,0,0,0,16,16,16,16],[0,0,23,23,3,3,0,0,0,0,0,0,16,16,16,16],[0,0,23,23,4,4,0,0,0,0,0,0,16,16,16,16],[0,0,22,22,6,6,0,0,0,0,0,0,17,17,17,17],[0,0,21,21,8,8,0,0,0,0,0,0,17,17,17,17],[0,0,19,19,12,12,0,0,0,0,0,0,18,18,18,18],[0,0,15,15,16,16,0,0,0,0,0,0,20,20,20,20],[0,0,9,9,17,17,0,0,0,0,0,0,23,23,23,23],[0,0,0,0,15,15,0,0,0,0,0,0,27,27,27,27],[14,14,0,0,1,1,0,0,0,0,0,0,32,32,32,32],[25,25,0,0,0,0,22,22,0,0,0,0,40,40,40,40],[35,35,0,0,0,0,42,42,0,0,0,0,48,48,48,48],[44,44,0,0,0,0,60,60,0,0,0,0,57,57,57,57],[52,52,0,0,0,0,75,75,0,0,0,0,64,64,64,64],[58,58,0,0,0,0,87,87,0,0,0,0,70,70,70,70],[63,63,0,0,0,0,96,95,0,0,0,0,74,74,74,74],[65,65,0,0,0,0,100,100,0,0,0,0,76,76,76,76],[66,66,0,0,0,0,100,100,0,0,0,0,76,76,76,76],[66,66,0,0,0,0,100,100,0,0,0,0,75,75,75,75],[64,64,0,0,0,0,99,99,0,0,0,0,73,73,73,73],[59,59,0,0,0,0,92,92,0,0,0,0,69,69,69,69],[53,53,0,0,0,0,82,82,0,0,0,0,63,63,63,63],[44,44,0,0,0,0,69,69,0,0,0,0,55,55,55,55],[32,32,0,0,0,0,54,54,0,0,0,0,46,46,46,46],[19,19,0,0,0,0,38,38,0,0,0,0,38,38,38,38],[1,1,0,0,0,0,23,23,0,0,0,0,31,31,31,31],[0,0,12,12,0,0,10,10,0,0,0,0,25,25,25,25],[0,0,18,18,0,0,0,0,0,0,0,0,22,22,22,22],[0,0,20,20,2,2,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,2,2,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,2,2,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,2,2,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,2,2,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,2,2,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,1,1,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,1,1,0,0,0,0,0,0,21,21,21,21],[0,0,21,21,1,1,0,0,0,0,0,0,21,21,21,21],[0,0,20,20,1,1,0,0,0,0,0,0,21,21,21,21],[0,0,20,20,0,0,0,0,0,0,0,0,22,22,22,22],[0,0,20,20,0,0,0,0,0,0,0,0,22,22,22,22],[0,0,20,20,0,0,0,0,0,0,0,0,22,22,22,22],[0,0,20,20,0,0,0,0,0,0,0,0,22,22,22,22],[0,0,21,21,1,1,0,0,0,0,0,0,21,21,21,21],[0,0,23,23,6,6,0,0,0,0,0,0,20,20,20,20],[0,0,27,27,16,16,0,0,0,0,0,0,18,18,18,18],[0,0,33,33,29,29,0,0,0,0,0,0,12,12,12,12],[0,0,41,41,46,46,0,0,0,0,0,0,0,0,0,0],[0,0,49,49,63,63,0,0,14,14,14,14,0,0,0,0],[0,0,58,58,81,81,0,0,25,25,25,25,0,0,0,0],[0,0,64,64,96,96,0,0,33,33,33,33,0,0,0,0],[0,0,70,70,100,100,0,0,38,38,38,38,0,0,0,0],[0,0,73,73,100,100,0,0,41,41,41,41,0,0,0,0],[0,0,74,74,100,100,0,0,43,43,43,43,0,0,0,0],[0,0,75,75,100,100,0,0,43,43,43,43,0,0,0,0],[0,0,74,74,100,100,0,0,41,41,41,41,0,0,0,0],[0,0,71,71,100,100,0,0,38,38,38,38,0,0,0,0],[0,0,68,68,100,100,0,0,34,34,34,34,0,0,0,0],[0,0,63,63,96,96,0,0,28,28,28,28,0,0,0,0],[0,0,57,57,80,80,0,0,19,19,19,19,0,0,0,0],[0,0,51,51,62,62,0,0,8,8,8,8,0,0,0,0],[0,0,45,45,42,42,0,0,0,0,0,0,6,6,6,6],[0,0,42,42,24,24,0,0,0,0,0,0,15,15,15,15],[0,0,41,41,6,6,0,0,0,0,0,0,21,21,21,21],[0,0,42,42,0,0,4,4,0,0,0,0,26,26,26,26],[0,0,44,44,0,0,5,5,0,0,0,0,31,31,31,31],[0,0,48,48,0,0,1,1,0,0,0,0,36,36,36,36],[0,0,52,52,2,2,0,0,0,0,0,0,41,41,41,41],[0,0,55,55,6,6,0,0,0,0,0,0,44,44,44,44],[0,0,57,57,8,8,0,0,0,0,0,0,47,47,47,47],[0,0,58,58,9,9,0,0,0,0,0,0,48,48,48,48],[0,0,59,59,9,9,0,0,0,0,0,0,49,49,49,49],[0,0,59,59,9,9,0,0,0,0,0,0,49,49,49,49],[0,0,59,59,9,9,0,0,0,0,0,0,50,50,50,50],[0,0,58,58,9,9,0,0,0,0,0,0,50,50,50,50],[0,0,58,58,8,8,0,0,0,0,0,0,50,50,50,50],[0,0,57,57,7,7,0,0,0,0,0,0,49,49,49,49],[0,0,56,56,6,6,0,0,0,0,0,0,49,49,49,49],[0,0,55,55,3,3,0,0,0,0,0,0,47,47,47,47],[0,0,52,52,0,0,0,0,0,0,0,0,44,44,44,44],[0,0,49,49,0,0,4,4,0,0,0,0,40,40,40,40],[0,0,45,45,0,0,8,8,0,0,0,0,36,36,36,36],[0,0,40,40,0,0,10,10,0,0,0,0,31,31,31,31],[0,0,35,35,0,0,12,12,0,0,0,0,27,27,27,27],[0,0,29,29,0,0,12,12,0,0,0,0,24,24,24,24],[0,0,23,23,0,0,11,11,0,0,0,0,23,23,23,23],[0,0,17,17,0,0,11,11,0,0,0,0,22,22,22,22],[0,0,12,12,0,0,10,10,0,0,0,0,22,22,22,22],[0,0,9,8,0,0,9,10,0,0,0,0,23,23,22,22],[0,0,6,5,0,0,9,10,0,0,0,0,23,23,22,22],[0,0,5,3,0,0,8,10,0,0,0,0,23,24,22,23],[0,0,5,1,0,0,7,10,0,0,0,0,23,24,21,23],[0,0,5,0,0,0,7,10,0,0,0,0,24,25,21,23],[0,0,5,0,0,0,6,11,0,0,0,0,24,26,21,23],[0,0,5,0,0,0,6,11,0,0,0,0,24,26,21,23],[0,1,4,0,0,0,5,11,0,0,0,0,24,26,20,23],[0,2,4,0,0,0,5,11,0,0,0,0,24,26,20,23],[0,2,4,0,0,0,5,11,0,0,0,0,24,26,20,23],[0,3,3,0,0,0,5,12,0,0,0,0,24,26,20,22],[0,3,3,0,0,0,6,12,0,0,0,0,24,26,20,22],[0,3,3,0,0,0,6,12,0,0,0,0,24,26,20,22],[0,4,3,0,0,0,6,12,0,0,0,0,24,26,20,22],[0,4,2,0,0,0,6,12,0,0,0,0,24,26,20,22],[0,4,2,0,0,0,6,12,0,0,0,0,24,26,19,22],[0,4,2,0,0,0,6,12,0,0,0,0,24,26,19,22],[0,4,1,0,0,0,6,12,0,0,0,0,23,26,19,22],[0,5,1,0,0,0,6,12,0,0,0,0,23,26,19,22],[0,5,1,0,0,0,6,12,0,0,0,0,23,25,19,21],[0,5,1,0,0,0,6,12,0,0,0,0,23,25,19,21],[0,5,1,0,0,0,6,12,0,0,0,0,23,25,19,21],[0,5,0,0,0,0,6,12,0,0,0,0,23,25,18,21],[0,6,0,0,0,0,6,12,0,0,0,0,23,25,18,21],[0,6,0,0,0,0,7,12,0,0,0,0,22,25,18,21],[0,7,0,0,0,0,7,12,0,0,0,0,22,24,17,20],[1,9,0,0,0,0,7,12,0,0,0,0,21,23,16,19],[5,11,0,0,0,0,7,12,0,0,1,0,18,21,13,16],[10,15,0,0,0,0,7,13,0,0,1,0,13,16,7,11],[16,20,0,0,0,0,8,13,0,0,4,0,4,9,0,0],[21,25,0,0,0,0,8,13,9,5,15,12,0,1,0,0],[25,29,0,0,0,0,8,14,18,16,23,20,0,0,0,0],[29,32,0,0,0,0,9,14,25,23,29,26,0,0,0,0],[31,34,0,0,0,0,9,14,29,27,33,31,0,0,0,0],[32,35,0,0,0,0,9,14,32,30,35,33,0,0,0,0],[33,36,0,0,0,0,9,14,33,31,37,35,0,0,0,0],[33,36,0,0,0,0,8,14,34,32,37,35,0,0,0,0],[33,36,0,0,0,0,8,14,34,32,37,36,0,0,0,0],[33,35,0,0,0,0,8,13,34,33,38,36,0,0,0,0],[33,35,0,0,0,0,8,13,35,33,38,36,0,0,0,0],[32,35,0,0,0,0,7,13,34,32,37,36,0,0,0,0],[32,35,0,0,0,0,7,13,33,31,37,35,0,0,0,0],[32,35,0,0,0,0,7,12,31,29,35,33,0,0,0,0],[32,35,0,0,0,0,6,12,28,26,31,29,0,0,0,0],[32,34,0,0,0,0,6,12,23,20,27,24,0,0,0,0],[31,34,0,0,0,0,5,11,15,12,20,17,0,1,0,0],[30,33,0,0,0,0,5,11,5,0,12,8,0,1,0,0],[29,32,0,0,0,0,5,11,0,0,2,0,7,11,0,3],[27,30,0,0,0,0,4,11,0,0,1,0,13,16,7,11],[23,27,0,0,0,0,4,11,0,0,1,0,16,19,11,14],[19,23,0,0,0,0,4,11,0,0,1,0,18,20,12,15],[15,19,0,0,0,0,4,10,0,0,1,0,18,20,13,16],[10,15,0,0,0,0,4,10,0,0,1,0,18,20,13,16],[5,11,0,0,0,0,4,10,0,0,0,0,18,20,13,16],[2,9,0,0,0,0,4,10,0,0,0,0,17,20,13,15],[0,7,0,0,0,0,4,10,0,0,0,0,17,19,12,15],[0,5,0,0,0,0,5,9,0,0,0,0,16,18,12,15],[0,4,0,0,0,0,5,9,0,0,0,0,15,17,12,14],[0,3,0,0,0,0,5,8,0,0,0,0,14,15,12,13],[0,1,0,0,0,0,3,5,0,0,0,0,13,13,11,12],[0,0,0,0,0,0,0,0,0,0,0,0,10,11,10,10],[0,0,0,0,4,4,0,0,0,0,0,0,7,7,7,7],[0,0,0,0,10,10,0,0,0,0,0,0,2,2,2,2],[0,0,0,0,16,16,0,0,1,1,1,1,0,0,0,0],[0,0,0,0,20,20,0,0,7,7,7,7,0,0,0,0],[0,0,1,1,23,23,0,0,10,10,10,10,0,0,0,0],[0,0,2,2,25,25,0,0,12,12,12,12,0,0,0,0],[0,0,2,2,26,26,0,0,13,13,13,13,0,0,0,0],[0,0,3,3,27,27,0,0,14,14,14,14,0,0,0,0],[0,0,3,3,28,28,0,0,15,15,15,15,0,0,0,0],[0,0,3,3,28,28,0,0,15,15,15,15,0,0,0,0],[0,0,3,3,29,29,0,0,16,16,16,16,0,0,0,0],[0,0,4,4,29,29,0,0,16,16,16,16,0,0,0,0],[0,0,4,4,30,30,0,0,17,17,17,17,0,0,0,0],[0,0,4,4,30,30,0,0,17,17,17,17,0,0,0,0],[0,0,4,4,30,30,0,0,17,17,17,17,0,0,0,0],[0,0,4,4,30,30,0,0,18,18,18,18,0,0,0,0],[0,0,4,4,31,31,0,0,18,18,18,18,0,0,0,0],[0,0,4,4,31,31,0,0,18,18,18,18,0,0,0,0],[0,0,4,4,31,31,0,0,18,18,18,18,0,0,0,0],[0,0,4,4,31,31,0,0,19,19,19,19,0,0,0,0],[0,0,4,4,31,31,0,0,19,19,19,19,0,0,0,0],[0,0,4,4,31,31,0,0,19,19,19,19,0,0,0,0],[0,0,4,4,31,31,0,0,19,19,19,19,0,0,0,0],[0,0,4,4,31,31,0,0,20,20,20,20,0,0,0,0],[0,0,4,4,31,31,0,0,20,20,20,20,0,0,0,0],[0,0,4,4,31,31,0,0,20,20,20,20,0,0,0,0],[0,0,4,4,31,31,0,0,20,20,20,20,0,0,0,0],[0,0,4,4,32,32,0,0,20,20,20,20,0,0,0,0],[0,0,4,4,32,32,0,0,20,20,20,20,0,0,0,0],[0,0,4,4,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,4,4,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,4,4,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,4,4,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,4,4,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,5,5,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,5,5,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,5,5,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,5,5,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,5,5,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,5,5,32,32,0,0,21,21,21,21,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,5,5,32,32,0,0,22,22,22,22,0,0,0,0],[0,0,3,3,27,27,0,0,18,18,18,18,0,0,0,0],[0,0,2,2,21,21,0,0,14,14,14,14,0,0,0,0],[0,0,0,0,14,14,0,0,9,9,9,9,0,0,0,0],[0,0,0,0,7,7,0,0,4,4,4,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],"heel":[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,3,0,0,7,7,0,0,0,0,0,0,0,0],[0,0,10,10,0,0,17,17,3,3,3,3,0,0,0,0],[0,0,16,16,0,0,27,27,9,9,9,9,0,0,0,0],[0,0,18,18,0,0,32,32,17,17,17,17,0,0,0,0],[0,0,10,10,0,0,24,24,23,23,23,23,0,0,0,0],[9,9,0,0,0,0,0,0,28,28,28,28,0,0,0,0],[24,24,0,0,27,27,0,0,31,31,31,31,0,0,0,0],[34,34,0,0,42,42,0,0,33,33,33,33,0,0,0,0],[40,40,0,0,51,51,0,0,33,33,33,33,0,0,0,0],[41,41,0,0,53,53,0,0,31,31,31,31,1,1,1,1],[38,38,0,0,50,50,0,0,27,27,27,27,1,1,1,1],[32,32,0,0,43,43,0,0,22,22,22,22,0,0,0,0],[24,24,0,0,33,33,0,0,17,17,17,17,0,0,0,0],[16,16,0,0,21,21,0,0,14,14,14,14,0,0,0,0],[9,9,0,0,7,7,0,0,17,17,17,17,0,0,0,0],[3,3,0,0,0,0,8,8,24,24,24,24,0,0,0,0],[0,0,0,0,0,0,17,17,33,33,33,33,0,0,0,0],[0,0,0,0,0,0,23,23,41,41,41,41,0,0,0,0],[0,0,0,0,0,0,27,27,48,48,48,48,0,0,0,0],[0,0,0,0,0,0,30,30,53,53,53,53,0,0,0,0],[0,0,0,0,0,0,31,31,54,54,54,54,0,0,0,0],[0,0,3,3,0,0,32,32,51,51,51,51,0,0,0,0],[0,0,9,9,0,0,32,32,45,45,45,45,0,0,0,0],[0,0,15,15,0,0,34,34,35,35,35,35,0,0,0,0],[0,0,21,21,0,0,38,38,24,24,24,24,0,0,0,0],[0,0,27,27,0,0,41,41,10,10,10,10,0,0,0,0],[0,0,31,31,0,0,43,43,0,0,0,0,8,8,8,8],[0,0,34,34,0,0,42,42,0,0,0,0,18,18,18,18],[0,0,33,33,0,0,39,39,0,0,0,0,24,24,24,24],[0,0,31,31,0,0,32,32,0,0,0,0,27,27,27,27],[0,0,27,27,0,0,24,24,0,0,0,0,30,30,30,30],[0,0,23,23,0,0,14,14,0,0,0,0,31,31,31,31],[0,0,20,20,0,0,2,2,0,0,0,0,32,32,32,32],[0,0,18,18,6,6,0,0,0,0,0,0,33,33,33,33],[0,0,18,18,10,10,0,0,0,0,0,0,35,35,35,35],[0,0,19,19,13,13,0,0,0,0,0,0,39,39,39,39],[0,0,22,22,15,15,0,0,0,0,0,0,44,44,44,44],[0,0,25,25,17,17,0,0,0,0,0,0,49,49,49,49],[0,0,27,27,19,19,0,0,0,0,0,0,54,54,54,54],[0,0,28,28,20,20,0,0,0,0,0,0,55,55,55,55],[0,0,28,28,19,19,0,0,0,0,0,0,54,54,54,54],[0,0,25,25,17,17,0,0,0,0,0,0,49,49,49,49],[0,0,21,21,14,14,0,0,0,0,0,0,42,42,42,42],[0,0,16,16,11,11,0,0,0,0,0,0,33,33,33,33],[0,0,11,11,7,7,0,0,0,0,0,0,23,23,23,23],[0,0,6,6,3,3,0,0,0,0,0,0,14,14,14,14],[0,0,2,2,0,0,0,0,0,0,0,0,7,7,7,7],[0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,2,2,0,0,0,0,0,0,0,0,6,6,6,6],[0,0,5,5,3,3,0,0,0,0,0,0,13,13,13,13],[0,0,10,10,6,6,0,0,0,0,0,0,21,21,21,21],[0,0,15,15,10,10,0,0,0,0,0,0,30,30,30,30],[0,0,20,20,13,13,0,0,0,0,0,0,39,39,39,39],[0,0,24,24,16,16,0,0,0,0,0,0,46,46,46,46],[0,0,26,26,18,18,0,0,0,0,0,0,51,51,51,51],[0,0,27,27,19,19,0,0,0,0,0,0,52,52,52,52],[0,0,26,26,18,18,0,0,0,0,0,0,49,49,49,49],[0,0,23,23,16,16,0,0,0,0,0,0,44,44,44,44],[0,0,19,19,12,12,0,0,0,0,0,0,36,36,36,36],[0,0,14,14,9,9,0,0,0,0,0,0,27,27,27,27],[0,0,9,9,5,5,0,0,0,0,0,0,18,18,18,18],[0,0,4,4,2,2,0,0,0,0,0,0,9,9,9,9],[0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,2,2,2,0,0,0,0],[0,0,0,0,0,0,0,0,3,3,3,3,0,0,0,0],[0,0,0,0,0,0,0,0,3,3,3,3,0,0,0,0],[0,0,0,0,0,0,0,0,5,5,5,5,0,0,0,0],[0,0,0,0,0,0,2,2,8,8,8,8,0,0,0,0],[0,0,0,0,0,0,6,6,14,14,14,14,0,0,0,0],[0,0,0,0,0,0,11,11,21,21,21,21,0,0,0,0],[0,0,0,0,0,0,16,16,30,30,30,30,0,0,0,0],[0,0,1,1,0,0,21,21,39,39,39,39,0,0,0,0],[0,0,2,2,0,0,26,26,47,47,47,47,0,0,0,0],[0,0,3,3,0,0,29,29,53,53,53,53,0,0,0,0],[0,0,4,4,0,0,31,31,56,56,56,56,0,0,0,0],[0,0,5,5,0,0,30,30,55,55,55,55,0,0,0,0],[0,0,6,6,0,0,28,28,52,52,52,52,0,0,0,0],[0,0,6,6,0,0,24,24,46,46,46,46,0,0,0,0],[0,0,6,6,0,0,19,19,38,38,38,38,0,0,0,0],[0,0,6,6,0,0,14,14,30,30,30,30,0,0,0,0],[0,0,6,6,0,0,9,9,23,23,23,23,0,0,0,0],[0,0,6,6,0,0,6,6,18,18,18,18,0,0,0,0],[0,0,5,5,0,0,3,3,14,14,14,14,0,0,0,0],[0,0,5,5,0,0,1,1,11,11,11,11,0,0,0,0],[0,0,5,5,0,0,0,0,9,9,9,9,0,0,0,0],[0,0,5,5,0,0,0,0,5,5,5,5,0,0,0,0],[0,0,5,5,2,2,0,0,0,0,0,0,0,0,0,0],[0,0,6,6,3,3,0,0,0,0,0,0,2,2,2,2],[0,0,7,7,5,5,0,0,0,0,0,0,6,6,6,6],[0,0,7,7,8,8,0,0,0,0,0,0,8,8,8,8],[0,0,4,4,12,12,0,0,0,0,0,0,9,9,9,9],[1,1,0,0,19,19,0,0,0,0,0,0,9,9,9,9],[12,12,0,0,27,27,0,0,0,0,0,0,9,9,9,9],[21,21,0,0,37,37,0,0,4,4,4,4,8,8,8,8],[29,29,0,0,46,46,0,0,8,8,8,8,8,8,8,8],[36,36,0,0,53,53,0,0,12,12,12,12,8,8,8,8],[41,41,0,0,58,58,0,0,14,14,14,14,8,8,8,8],[44,44,0,0,59,59,0,0,16,16,16,16,8,8,8,8],[44,44,0,0,57,57,0,0,15,15,15,15,7,7,7,7],[41,41,0,0,52,52,0,0,14,14,14,14,7,7,7,7],[36,36,0,0,44,44,0,0,10,10,10,10,7,7,7,7],[29,29,0,0,35,35,0,0,5,5,5,5,8,8,8,8],[21,21,0,0,25,25,0,0,0,0,0,0,13,13,13,13],[14,14,0,0,16,16,0,0,0,0,0,0,18,18,18,18],[7,7,0,0,8,8,0,0,0,0,0,0,24,24,24,24],[2,2,0,0,4,4,0,0,0,0,0,0,28,28,28,28],[0,0,2,2,4,4,0,0,0,0,0,0,31,31,31,31],[0,0,8,8,8,8,0,0,0,0,0,0,32,32,32,32],[0,0,13,13,14,14,0,0,0,0,0,0,31,31,31,31],[0,0,19,19,21,21,0,0,0,0,0,0,29,29,29,29],[0,0,25,25,27,27,0,0,0,0,0,0,25,25,25,25],[0,0,31,31,32,32,0,0,0,0,0,0,19,19,19,19],[0,0,36,36,36,36,0,0,0,0,0,0,13,13,13,13],[0,0,41,41,38,38,0,0,0,0,0,0,6,6,6,6],[0,0,47,47,39,39,0,0,0,0,0,0,0,0,0,0],[0,0,51,51,40,40,0,0,4,4,4,4,0,0,0,0],[0,0,54,54,44,44,0,0,8,8,8,8,0,0,0,0],[0,0,54,54,49,49,0,0,10,10,10,10,0,0,0,0],[0,0,50,50,55,55,0,0,13,13,13,13,0,0,0,0],[0,0,42,42,60,60,0,0,16,16,16,16,0,0,0,0],[0,0,32,32,63,63,0,0,19,19,19,19,0,0,0,0],[0,0,21,21,63,63,0,0,21,21,21,21,0,0,0,0],[0,0,9,9,59,59,0,0,23,23,23,23,0,0,0,0],[0,0,0,0,51,51,0,0,23,23,23,23,0,0,0,0],[2,2,0,0,41,41,0,0,23,23,23,23,0,0,0,0],[2,2,0,0,30,30,0,0,22,22,22,22,0,0,0,0],[0,0,0,0,18,18,0,0,21,21,21,21,0,0,0,0],[0,0,0,0,6,6,0,0,20,20,20,20,0,0,0,0],[0,0,0,0,0,0,2,2,19,19,19,19,0,0,0,0],[0,0,2,2,0,0,7,7,17,17,17,17,0,0,0,0],[0,0,8,8,0,0,8,8,14,14,14,14,0,0,0,0],[0,0,17,17,0,0,9,9,11,11,11,11,0,0,0,0],[0,0,29,29,0,0,11,11,8,8,8,8,0,0,0,0],[0,0,41,41,0,0,13,13,4,4,4,4,0,0,0,0],[0,0,54,54,0,0,16,16,0,0,0,0,0,0,0,0],[0,0,64,64,0,0,20,20,0,0,0,0,0,0,0,0],[0,0,69,69,0,0,26,26,0,0,0,0,3,3,3,3],[0,0,70,70,0,0,32,32,0,0,0,0,5,5,5,5],[0,0,66,66,0,0,40,40,0,0,0,0,7,7,7,7],[0,0,58,58,0,0,48,48,0,0,0,0,10,10,10,10],[0,0,49,49,0,0,56,56,0,0,0,0,12,12,12,12],[0,0,43,43,0,0,64,64,0,0,0,0,14,14,14,14],[0,0,41,41,0,0,69,69,0,0,0,0,15,15,15,15],[0,0,45,45,0,0,72,72,0,0,0,0,16,16,16,16],[0,0,52,52,0,0,72,72,0,0,0,0,16,16,16,16],[0,0,58,58,0,0,70,70,0,0,0,0,15,15,15,15],[0,0,61,61,0,0,66,66,0,0,0,0,14,14,14,14],[0,0,61,61,0,0,61,61,0,0,0,0,13,13,13,13],[0,0,57,57,0,0,56,56,0,0,0,0,12,12,12,12],[0,0,50,50,0,0,51,51,0,0,0,0,10,10,10,10],[0,0,40,40,0,0,45,45,0,0,0,0,9,9,9,9],[0,0,27,27,0,0,37,37,0,0,0,0,6,6,6,7],[0,0,7,8,0,0,26,25,0,0,0,0,1,3,3,4],[20,18,0,0,0,0,7,4,3,0,0,0,0,0,0,1],[34,32,0,0,20,23,0,0,10,5,5,0,0,0,0,1],[45,41,0,0,33,38,0,0,15,10,9,1,0,0,0,2],[52,47,0,0,42,47,0,0,20,13,12,1,0,0,0,4],[54,48,0,0,48,54,0,0,23,15,15,1,0,0,0,6],[51,44,0,0,50,57,0,0,26,17,16,1,0,0,0,7],[44,35,0,0,51,59,0,0,27,18,17,2,0,0,0,7],[32,21,0,1,52,59,0,0,28,19,18,4,0,0,0,7],[13,0,0,7,54,60,0,0,28,19,19,7,0,0,0,6],[0,0,13,24,56,62,0,0,27,20,19,9,0,0,0,5],[0,0,22,30,58,62,0,0,26,20,20,12,0,0,0,4],[0,0,21,27,59,62,0,0,26,20,20,14,0,0,0,3],[0,0,9,16,57,60,0,0,25,20,21,16,0,0,0,1],[16,12,0,0,53,54,0,0,23,20,20,17,0,0,0,0],[30,29,0,0,45,46,0,0,22,19,20,18,0,0,0,0],[36,36,0,0,35,35,0,0,19,18,19,17,0,0,0,0],[29,30,0,0,23,21,0,0,15,15,16,16,0,0,0,0],[0,0,7,0,9,4,0,0,8,10,11,14,0,0,0,0],[0,0,47,45,0,0,0,9,0,0,3,9,4,0,0,0],[0,0,78,75,0,0,0,10,0,0,0,2,15,10,8,1],[0,0,100,99,11,0,0,2,0,0,0,2,23,18,17,11],[0,0,100,100,20,11,0,0,0,0,0,3,29,24,23,18],[0,0,100,100,28,21,0,0,0,0,0,2,32,28,27,22],[0,0,100,100,33,27,0,0,0,0,0,2,34,30,29,25],[0,0,100,100,36,31,0,0,0,0,0,1,34,30,29,26],[0,0,100,100,37,33,0,0,0,0,0,0,31,29,28,25],[0,0,100,100,34,31,0,0,0,0,0,0,28,26,25,23],[0,0,88,87,29,26,0,0,0,0,0,0,23,22,21,19],[0,0,64,63,20,18,0,0,0,0,0,0,18,17,16,15],[0,0,35,33,4,1,0,0,0,0,0,0,13,13,11,11],[11,13,0,0,0,0,16,18,0,0,0,0,9,9,8,8],[35,36,0,0,0,0,29,30,0,0,0,0,7,8,6,7],[44,45,0,0,0,0,39,40,0,0,0,0,8,9,7,8],[46,46,0,0,0,0,46,47,0,0,0,0,11,11,10,10],[42,43,0,0,0,0,51,52,0,0,0,0,14,15,13,14],[36,37,0,0,0,0,55,56,0,0,0,0,18,18,17,17],[26,27,0,0,0,0,57,58,0,0,0,0,21,21,20,20],[13,14,0,0,0,0,58,59,0,0,0,0,24,24,23,23],[0,0,6,3,0,0,60,60,0,0,0,0,26,27,26,26],[0,0,17,16,0,0,61,62,0,0,0,0,28,29,28,28],[0,0,23,21,0,0,62,62,0,0,0,0,30,30,29,30],[0,0,24,23,0,0,61,62,0,0,0,0,30,31,30,30],[0,0,23,21,0,0,59,59,0,0,0,0,29,30,29,29],[0,0,14,12,0,0,54,55,0,0,0,0,26,27,26,26],[14,16,0,0,0,0,50,51,0,0,0,0,21,21,20,21],[41,42,0,0,0,0,47,48,0,0,0,0,13,13,12,12],[67,67,0,0,0,0,47,48,1,1,3,3,0,0,0,0],[93,93,0,0,0,0,53,54,16,16,17,17,0,0,0,0],[100,100,0,0,0,0,61,62,25,25,26,26,0,0,0,0],[100,100,0,0,0,0,70,71,31,31,32,32,0,0,0,0],[100,100,0,0,0,0,77,78,36,35,36,36,0,0,0,0],[100,100,0,0,0,0,81,81,37,37,38,38,0,0,0,0],[100,100,0,0,0,0,80,80,37,37,38,37,0,0,0,0],[100,100,0,0,0,0,74,75,35,35,35,35,0,0,0,0],[100,100,0,0,0,0,63,64,31,31,32,31,0,0,0,0],[100,100,0,0,0,0,47,48,27,27,28,27,0,0,0,0],[76,77,0,0,0,0,23,25,24,24,25,25,0,0,0,0],[49,50,0,0,17,16,0,0,24,23,24,24,0,0,0,0],[24,25,0,0,37,36,0,0,25,25,25,25,0,0,0,0],[0,0,0,0,47,46,0,0,26,26,27,27,0,0,0,0],[0,0,13,11,50,49,0,0,27,27,27,27,0,0,0,0],[0,0,16,14,47,46,0,0,25,25,26,26,0,0,0,0],[0,0,18,16,41,40,0,0,21,21,21,21,0,0,0,0],[0,0,24,23,33,32,0,0,13,13,14,14,0,0,0,0],[0,0,35,34,26,25,0,0,0,0,0,0,0,0,0,0],[0,0,50,49,22,21,0,0,0,0,0,0,12,13,12,12],[0,0,65,64,24,23,0,0,0,0,0,0,20,20,20,20],[0,0,79,79,30,29,0,0,0,0,0,0,26,26,25,25],[0,0,90,90,36,35,0,0,0,0,0,0,29,29,28,28],[0,0,96,95,39,38,0,0,0,0,0,0,30,30,30,30],[0,0,96,95,39,38,0,0,0,0,0,0,30,30,30,30],[0,0,90,89,36,35,0,0,0,0,0,0,29,29,28,29],[0,0,78,78,30,29,0,0,0,0,0,0,26,26,26,26],[0,0,64,63,22,21,0,0,0,0,0,0,22,23,22,22],[0,0,49,48,14,12,0,0,0,0,0,0,18,18,18,18],[0,0,35,34,8,5,0,0,0,0,0,0,14,14,14,14],[0,0,25,24,4,1,0,0,0,0,0,0,11,11,10,10],[0,0,18,17,4,0,0,0,0,0,0,0,8,8,7,7],[0,0,15,13,5,2,0,0,0,0,0,0,6,6,5,5],[0,0,13,12,6,3,0,0,0,0,0,0,5,5,4,4],[0,0,13,11,6,3,0,0,0,0,0,0,4,4,4,4],[0,0,12,11,5,3,0,0,0,0,0,0,4,4,4,4],[0,0,12,10,3,1,0,0,0,0,0,0,5,5,5,5],[0,0,12,10,0,0,0,0,0,0,0,0,7,7,6,6],[0,0,12,10,0,0,1,3,0,0,0,0,8,8,8,8],[0,0,11,9,0,0,6,8,0,0,0,0,10,10,10,10],[0,0,7,6,0,0,10,12,0,0,0,0,12,12,12,12],[3,5,0,0,0,0,15,16,0,0,0,0,13,13,13,13],[19,20,0,0,0,0,20,21,0,0,0,0,13,13,13,13],[34,35,0,0,0,0,27,27,0,0,0,0,12,12,12,12],[49,50,0,0,0,0,33,34,0,0,0,0,10,10,10,10],[62,62,0,0,0,0,39,39,0,0,0,0,7,7,8,8],[71,72,0,0,0,0,43,43,0,0,0,0,5,5,5,5],[76,76,0,0,0,0,44,45,0,0,0,0,2,2,3,3],[77,77,0,0,0,0,44,44,0,0,0,0,0,0,1,1],[74,74,0,0,0,0,42,42,0,0,0,0,0,0,0,0],[69,70,0,0,0,0,38,39,0,0,0,0,0,0,0,0],[64,64,0,0,0,0,34,35,0,0,0,0,0,0,0,0],[58,59,0,0,0,0,30,30,1,1,1,1,0,0,0,0],[52,52,0,0,0,0,25,26,2,2,2,2,0,0,0,0],[45,46,0,0,0,0,21,22,2,2,2,2,0,0,0,0],[38,39,0,0,0,0,17,17,2,2,1,1,0,0,0,0],[32,33,0,0,0,0,13,14,1,0,0,0,0,0,0,0],[27,28,0,0,0,0,10,11,0,0,0,0,0,0,0,0],[25,25,0,0,0,0,8,9,0,0,0,0,0,0,0,0],[23,24,0,0,0,0,7,8,0,0,0,0,0,0,0,0],[23,24,0,0,0,0,6,7,2,2,1,1,0,0,0,0],[22,23,0,0,0,0,4,5,4,4,4,3,0,0,0,0],[21,22,0,0,0,0,0,1,7,7,7,6,0,0,0,0],[19,20,0,0,2,1,0,0,10,10,10,9,0,0,0,0],[16,16,0,0,7,6,0,0,13,13,12,12,0,0,0,0],[11,12,0,0,11,10,0,0,15,15,14,14,0,0,0,0],[7,8,0,0,13,12,0,0,16,16,16,16,0,0,0,0],[7,8,0,0,13,13,0,0,18,17,17,17,0,0,0,0],[12,13,0,0,12,11,0,0,19,18,18,18,0,0,0,0],[22,23,0,0,9,8,0,0,19,19,19,19,0,0,0,0],[35,35,0,0,0,0,0,0,21,20,20,20,0,0,0,0],[47,47,0,0,0,0,7,8,22,22,21,21,0,0,0,0],[58,58,0,0,0,0,14,15,23,23,23,22,0,0,0,0],[65,65,0,0,0,0,18,19,24,23,23,23,0,0,0,0],[67,67,0,0,0,0,20,20,23,23,23,22,0,0,0,0],[61,61,0,0,0,0,17,18,21,21,21,21,0,0,0,0],[44,45,0,0,0,0,9,10,18,17,17,17,0,0,0,0],[5,6,0,0,7,6,0,0,13,12,12,12,0,0,0,0],[0,0,46,46,21,21,0,0,6,5,5,4,0,0,0,0],[0,0,73,73,31,30,0,0,0,0,0,0,0,1,1,2],[0,0,91,91,37,37,0,0,0,0,0,0,6,6,7,7],[0,0,100,100,41,41,0,0,0,0,0,0,8,8,8,8],[0,0,100,100,43,43,0,0,0,0,0,0,8,8,8,8],[0,0,100,100,43,43,0,0,0,0,0,0,6,6,7,6],[0,0,100,100,41,41,0,0,0,0,0,0,4,3,5,3],[0,0,99,99,38,38,0,0,0,0,0,0,0,0,0,0],[0,0,89,89,34,33,0,0,1,4,1,3,0,0,0,0],[0,0,76,75,28,28,0,0,6,8,6,8,0,0,0,0],[0,0,60,60,22,22,0,0,9,11,9,11,0,0,0,0],[0,0,45,44,16,16,0,0,11,13,11,13,0,0,0,0],[0,0,30,30,11,11,0,0,12,13,12,13,0,0,0,0],[0,0,19,19,7,7,0,0,11,13,11,13,0,0,0,0],[0,0,11,10,4,4,0,0,9,11,9,11,0,0,0,0],[0,0,6,6,2,2,0,0,7,9,7,9,0,0,0,0],[0,0,4,3,1,1,0,0,5,7,5,7,0,0,0,0],[0,0,2,2,0,0,0,0,3,5,3,5,0,0,0,0],[0,0,2,2,0,0,0,0,1,4,1,4,0,0,0,0],[0,0,1,1,0,0,0,0,0,3,0,3,0,0,0,0],[0,0,1,1,0,0,0,0,0,3,0,3,0,0,0,0],[0,0,0,1,0,0,0,0,0,3,0,3,0,0,0,0],[0,0,0,1,0,0,0,0,0,3,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,1,3,0,0,0,0],[0,0,0,1,0,0,0,0,0,3,1,3,0,0,0,0],[0,0,1,2,0,0,0,0,0,3,0,3,0,0,0,0],[0,0,3,3,0,0,0,0,0,2,0,3,0,0,0,0],[0,0,4,4,1,1,0,0,0,2,0,3,0,0,0,0],[0,0,5,5,1,1,0,0,0,1,0,2,0,0,0,0],[0,0,6,6,2,2,0,0,0,1,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,1,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,8,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,8,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,8,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,8,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,8,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,2,0,0,0,0,0,2,0,0,0,0],[0,0,7,7,2,3,0,0,0,0,0,1,0,0,0,0],[0,0,7,7,3,3,0,0,0,0,0,0,0,0,0,0],[0,0,6,6,3,3,0,0,0,0,0,0,0,0,0,0],[0,0,5,5,4,4,0,0,0,0,0,0,0,0,0,0],[0,0,2,2,4,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,6,0,0,0,0,0,0,0,0,0,0],[3,3,0,0,6,6,0,0,0,0,0,0,0,0,0,0],[5,5,0,0,6,6,0,0,0,0,0,0,0,0,0,0],[6,6,0,0,6,6,0,0,0,0,0,0,0,0,0,0],[6,7,0,0,6,6,0,0,0,0,0,0,0,0,0,0],[7,7,0,0,5,5,0,0,0,0,0,0,0,0,0,0],[7,7,0,0,4,4,0,0,0,0,0,0,0,0,0,0],[8,8,0,0,2,2,0,0,0,0,0,0,0,0,0,0],[8,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[8,8,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[9,9,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[9,9,0,0,0,0,1,1,0,0,0,0,0,0,0,0],[9,9,0,0,0,0,2,2,0,0,0,0,0,0,0,0],[9,9,0,0,0,0,3,3,0,0,0,0,1,1,0,0],[10,10,0,0,0,0,3,3,0,0,0,0,1,1,0,0],[10,10,0,0,0,0,3,3,0,0,0,0,1,1,0,0],[10,10,0,0,0,0,2,2,0,0,0,0,1,1,0,0],[10,10,0,0,0,0,1,1,0,0,0,0,1,1,0,0],[10,10,0,0,0,0,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,0,0,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,0,0,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,2,1,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,3,3,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,4,4,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,4,4,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,5,5,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,5,5,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,5,5,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,5,5,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,5,5,0,0,0,0,0,0,1,1,0,0],[10,10,0,0,4,5,0,0,0,0,0,0,2,1,0,0],[10,10,0,0,4,4,0,0,0,0,0,0,2,1,0,0],[10,10,0,0,4,4,0,0,0,0,0,0,2,1,1,0],[10,10,0,0,4,4,0,0,0,0,0,0,2,1,1,0],[10,10,0,0,4,4,0,0,0,0,0,0,2,2,1,0],[10,10,0,0,4,4,0,0,0,0,0,0,2,2,1,0],[10,10,0,0,4,4,0,0,0,0,0,0,2,2,1,1],[10,10,0,0,4,4,0,0,0,0,0,0,2,2,1,1],[10,10,0,0,4,4,0,0,0,0,0,0,2,2,1,1],[10,10,0,0,4,5,0,0,0,0,0,0,3,2,2,1],[11,10,0,0,4,5,0,0,0,0,0,0,3,2,2,1],[11,11,0,0,5,5,0,0,0,0,0,0,3,2,2,1],[11,11,0,0,5,5,0,0,0,0,0,0,3,2,2,1],[12,12,0,0,5,5,0,0,0,0,0,0,3,2,2,1],[13,13,0,0,5,6,0,0,0,0,0,0,3,2,2,1],[15,14,0,0,5,6,0,0,0,0,0,0,3,2,2,2],[16,15,0,0,5,7,0,0,0,0,0,0,3,2,2,2],[18,17,0,0,6,8,0,0,0,0,0,0,3,2,2,1],[19,18,0,0,6,9,0,0,0,0,0,0,3,2,2,1],[20,18,0,0,8,10,0,0,0,0,0,0,3,2,2,1],[20,19,0,0,9,11,0,0,0,0,0,0,2,2,2,1],[20,19,0,0,10,12,0,0,0,0,0,0,2,2,2,1],[20,19,0,0,10,13,0,0,0,0,0,0,2,1,1,1],[20,19,0,0,11,13,0,0,0,0,0,0,2,1,1,1],[20,18,0,0,11,14,0,0,0,0,0,0,2,1,1,1],[17,15,0,0,9,11,0,0,0,0,0,0,1,1,1,0],[13,12,0,0,7,9,0,0,0,0,0,0,0,0,0,0],[9,8,0,0,4,5,0,0,0,0,0,0,0,0,0,0],[4,3,0,0,1,2,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]};
const vernier45=[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,15,15,10,10,10,10,0,0,0,0],[0,0,0,0,0,0,30,30,20,20,20,20,0,0,0,0],[0,0,0,0,0,0,45,45,30,30,30,30,0,0,0,0],[0,0,0,0,0,0,56,56,38,38,38,38,0,0,0,0],[0,0,0,0,0,0,62,62,41,41,41,41,0,0,0,0],[0,0,0,0,0,0,64,64,43,43,43,43,0,0,0,0],[0,0,0,0,0,0,64,64,43,43,43,43,0,0,0,0],[0,0,0,0,0,0,62,62,41,41,41,41,0,0,0,0],[0,0,0,0,0,0,57,57,38,38,38,38,0,0,0,0],[0,0,0,0,0,0,46,46,31,31,31,31,0,0,0,0],[0,0,0,0,0,0,31,31,20,20,20,20,0,0,0,0],[0,0,0,0,0,0,16,16,10,10,10,10,0,0,0,0],[0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,16,16,0,0,0,0,0,0,10,10,10,10],[0,0,0,0,31,31,0,0,0,0,0,0,20,20,20,20],[0,0,0,0,46,46,0,0,0,0,0,0,31,31,31,31],[0,0,0,0,57,57,0,0,0,0,0,0,38,38,38,38],[0,0,0,0,62,62,0,0,0,0,0,0,41,41,41,41],[0,0,0,0,64,64,0,0,0,0,0,0,43,43,43,43],[0,0,0,0,64,64,0,0,0,0,0,0,43,43,43,43],[0,0,0,0,62,62,0,0,0,0,0,0,41,41,41,41],[0,0,0,0,56,56,0,0,0,0,0,0,38,38,38,38],[0,0,0,0,45,45,0,0,0,0,0,0,30,30,30,30],[0,0,0,0,30,30,0,0,0,0,0,0,20,20,20,20],[0,0,0,0,15,15,0,0,0,0,0,0,10,10,10,10],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,2,2,2,0,0,3,3,3,3,0,0,0,0],[0,0,3,3,5,5,0,0,7,7,7,7,0,0,0,0],[0,0,5,5,7,7,0,0,10,10,10,10,0,0,0,0],[0,0,6,6,9,9,0,0,13,13,13,13,0,0,0,0],[0,0,7,7,10,10,0,0,14,14,14,14,0,0,0,0],[0,0,7,7,10,10,0,0,15,15,15,15,0,0,0,0],[0,0,7,7,10,10,0,0,15,15,15,15,0,0,0,0],[0,0,6,6,9,9,0,0,14,14,14,14,0,0,0,0],[0,0,6,6,8,8,0,0,12,12,12,12,0,0,0,0],[0,0,4,4,6,6,0,0,9,9,9,9,0,0,0,0],[0,0,3,3,4,4,0,0,6,6,6,6,0,0,0,0],[0,0,1,1,1,1,0,0,2,2,2,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,1,1,0,0,0,0,2,2,2,2],[3,3,0,0,0,0,4,4,0,0,0,0,6,6,6,6],[4,4,0,0,0,0,6,6,0,0,0,0,9,9,9,9],[6,6,0,0,0,0,8,8,0,0,0,0,12,12,12,12],[6,6,0,0,0,0,9,9,0,0,0,0,14,14,14,14],[7,7,0,0,0,0,10,10,0,0,0,0,15,15,15,15],[7,7,0,0,0,0,10,10,0,0,0,0,15,15,15,15],[7,7,0,0,0,0,10,10,0,0,0,0,14,14,14,14],[6,6,0,0,0,0,9,9,0,0,0,0,13,13,13,13],[5,5,0,0,0,0,7,7,0,0,0,0,10,10,10,10],[3,3,0,0,0,0,5,5,0,0,0,0,7,7,7,7],[2,2,0,0,0,0,2,2,0,0,0,0,3,3,3,3],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,11,11,0,0,0,0,0,0,7,7,7,7],[0,0,0,0,21,21,0,0,0,0,0,0,14,14,14,14],[0,0,0,0,32,32,0,0,0,0,0,0,21,21,21,21],[0,0,0,0,40,40,0,0,0,0,0,0,27,27,27,27],[1,1,0,0,44,44,0,0,0,0,0,0,30,30,30,30],[2,2,0,0,45,45,0,0,0,0,0,0,31,31,31,31],[3,3,0,0,45,45,0,0,0,0,0,0,31,31,31,31],[4,4,0,0,45,45,0,0,0,0,0,0,32,32,32,32],[4,4,0,0,45,45,0,0,0,0,0,0,32,32,32,32],[5,5,0,0,45,45,0,0,0,0,0,0,32,32,32,32],[5,5,0,0,43,43,0,0,0,0,0,0,31,31,31,31],[5,5,0,0,39,39,0,0,0,0,0,0,28,28,28,28],[5,5,0,0,30,30,0,0,0,0,0,0,23,23,23,23],[5,5,0,0,19,19,0,0,0,0,0,0,17,17,17,17],[4,4,0,0,7,7,0,0,0,0,0,0,11,11,11,11],[4,4,0,0,0,0,6,6,0,0,0,0,9,9,9,9],[3,3,0,0,0,0,5,5,0,0,0,0,7,7,7,7],[2,2,0,0,0,0,3,3,0,0,0,0,4,4,4,4],[1,1,0,0,0,0,1,1,0,0,0,0,2,2,2,2],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,10,10,6,6,6,6,0,0,0,0],[0,0,0,0,0,0,20,20,14,14,14,14,0,0,0,0],[0,0,0,0,0,0,35,35,23,23,23,23,0,0,0,0],[0,0,0,0,0,0,52,52,34,34,34,34,0,0,0,0],[0,0,1,1,0,0,66,66,47,47,47,47,0,0,0,0],[0,0,2,2,0,0,77,77,67,67,67,67,0,0,0,0],[0,0,3,3,0,0,82,82,88,88,88,88,0,0,0,0],[0,0,4,4,0,0,84,84,100,100,100,100,0,0,0,0],[0,0,4,4,0,0,84,84,100,100,100,100,0,0,0,0],[0,0,5,5,0,0,83,83,100,100,100,100,0,0,0,0],[0,0,5,5,0,0,81,81,99,99,99,99,0,0,0,0],[0,0,5,5,0,0,73,73,74,74,74,74,0,0,0,0],[0,0,5,5,0,0,58,58,49,49,49,49,0,0,0,0],[4,4,0,0,0,0,39,39,26,26,26,26,0,0,0,0],[18,18,0,0,0,0,28,28,0,0,0,0,19,19,19,19],[30,30,0,0,0,0,37,37,0,0,0,0,41,41,41,41],[42,42,0,0,0,0,53,53,0,0,0,0,56,56,56,56],[49,49,0,0,0,0,63,63,0,0,0,0,68,68,68,68],[52,52,0,0,0,0,68,68,0,0,0,0,82,82,82,82],[53,53,0,0,0,0,71,71,0,0,0,0,98,98,98,98],[54,54,0,0,0,0,74,74,0,0,0,0,100,100,100,100],[54,54,0,0,0,0,77,77,0,0,0,0,100,100,100,100],[55,55,0,0,0,0,80,80,0,0,0,0,100,100,100,100],[55,55,0,0,0,0,83,83,0,0,0,0,100,100,100,100],[56,56,0,0,0,0,85,85,0,0,0,0,81,81,81,81],[56,56,0,0,0,0,87,87,0,0,0,0,64,64,64,64],[56,56,0,0,0,0,88,88,0,0,0,0,55,55,55,55],[54,54,0,0,0,0,86,86,0,0,0,0,48,48,48,48],[49,49,0,0,0,0,80,80,0,0,0,0,35,35,35,35],[39,39,0,0,0,0,68,68,13,13,13,13,0,0,0,0],[30,30,0,0,0,0,56,56,33,33,33,33,0,0,0,0],[24,24,0,0,0,0,42,42,34,34,34,34,0,0,0,0],[29,29,0,0,0,0,16,16,59,59,59,59,0,0,0,0],[41,41,0,0,42,42,0,0,100,100,100,100,0,0,0,0],[54,54,0,0,66,66,0,0,100,100,100,100,0,0,0,0],[68,68,0,0,84,84,0,0,100,100,100,100,0,0,0,0],[81,81,0,0,95,95,0,0,100,100,100,100,0,0,0,0],[86,86,0,0,97,97,0,0,100,100,100,100,0,0,0,0],[71,71,0,0,88,88,0,0,100,100,100,100,0,0,0,0],[0,0,37,37,66,66,0,0,0,0,0,0,42,42,42,42],[0,0,98,98,14,14,0,0,0,0,0,0,100,100,100,100],[0,0,100,100,0,0,53,53,0,0,0,0,100,100,100,100],[0,0,100,100,0,0,64,64,0,0,0,0,100,100,100,100],[0,0,100,100,0,0,65,65,0,0,0,0,83,83,83,83],[0,0,100,100,0,0,64,64,0,0,0,0,62,62,62,62],[0,0,100,100,0,0,61,61,0,0,0,0,35,35,35,35],[0,0,100,100,0,0,56,56,31,31,31,31,0,0,0,0],[0,0,100,100,0,0,50,50,50,50,50,50,0,0,0,0],[0,0,94,94,0,0,41,41,59,59,59,59,0,0,0,0],[0,0,81,81,0,0,31,31,63,63,63,63,0,0,0,0],[0,0,68,68,0,0,17,17,63,63,63,63,0,0,0,0],[0,0,53,53,20,20,0,0,60,60,60,60,0,0,0,0],[0,0,37,37,35,35,0,0,55,55,55,55,0,0,0,0],[0,0,20,20,48,48,0,0,50,50,50,50,0,0,0,0],[0,0,4,4,60,60,0,0,46,46,46,46,0,0,0,0],[4,4,0,0,70,70,0,0,44,44,44,44,0,0,0,0],[12,12,0,0,77,77,0,0,41,41,41,41,0,0,0,0],[14,14,0,0,80,80,0,0,39,39,39,39,0,0,0,0],[0,0,3,3,76,76,0,0,39,39,39,39,0,0,0,0],[0,0,24,24,67,67,0,0,45,45,45,45,0,0,0,0],[0,0,34,34,54,54,0,0,52,52,52,52,0,0,0,0],[0,0,38,38,45,45,0,0,56,56,56,56,0,0,0,0],[0,0,38,38,42,42,0,0,58,58,58,58,0,0,0,0],[0,0,35,35,43,43,0,0,55,55,55,55,0,0,0,0],[0,0,29,29,42,42,0,0,46,46,46,46,0,0,0,0],[0,0,17,17,39,39,0,0,26,26,26,26,0,0,0,0],[11,11,0,0,36,36,0,0,0,0,0,0,27,27,27,27],[18,18,0,0,34,34,0,0,0,0,0,0,40,40,40,40],[18,18,0,0,34,34,0,0,0,0,0,0,43,43,43,43],[16,16,0,0,35,35,0,0,0,0,0,0,45,45,45,45],[14,14,0,0,36,36,0,0,0,0,0,0,46,46,46,46],[12,12,0,0,38,38,0,0,0,0,0,0,47,47,47,47],[8,8,0,0,39,39,0,0,0,0,0,0,47,47,47,47],[1,1,0,0,39,39,0,0,0,0,0,0,47,47,47,47],[0,0,8,8,40,40,0,0,0,0,0,0,47,47,47,47],[0,0,11,11,40,40,0,0,0,0,0,0,47,47,47,47],[0,0,13,13,40,40,0,0,0,0,0,0,47,47,47,47],[0,0,15,15,41,41,0,0,0,0,0,0,47,47,47,47],[0,0,16,16,41,41,0,0,0,0,0,0,47,47,47,47],[0,0,17,17,41,41,0,0,0,0,0,0,46,46,46,46],[0,0,18,18,41,41,0,0,0,0,0,0,46,46,46,46],[0,0,19,19,41,41,0,0,0,0,0,0,46,46,46,46],[0,0,19,19,41,41,0,0,0,0,0,0,46,46,46,46],[0,0,19,19,41,41,0,0,0,0,0,0,44,44,44,44],[0,0,17,17,39,39,0,0,0,0,0,0,41,41,41,41],[0,0,14,14,35,35,0,0,0,0,0,0,34,34,34,34],[0,0,9,9,31,31,0,0,0,0,0,0,26,26,26,26],[0,0,4,4,28,28,0,0,0,0,0,0,18,18,18,18],[3,3,0,0,27,27,0,0,0,0,0,0,13,13,13,13],[2,2,0,0,25,25,0,0,0,0,0,0,9,9,9,9],[2,2,0,0,24,24,0,0,0,0,0,0,2,2,2,2],[2,2,0,0,23,23,0,0,7,7,7,7,0,0,0,0],[2,2,0,0,23,23,0,0,8,8,8,8,0,0,0,0],[1,1,0,0,23,23,0,0,8,8,8,8,0,0,0,0],[1,1,0,0,23,23,0,0,8,8,8,8,0,0,0,0],[1,1,0,0,23,23,0,0,9,9,9,9,0,0,0,0],[1,1,0,0,23,23,0,0,9,9,9,9,0,0,0,0],[1,1,0,0,23,23,0,0,9,9,9,9,0,0,0,0],[1,1,0,0,23,23,0,0,10,10,10,10,0,0,0,0],[1,1,0,0,23,23,0,0,10,10,10,10,0,0,0,0],[1,1,0,0,23,23,0,0,10,10,10,10,0,0,0,0],[1,1,0,0,23,23,0,0,10,10,10,10,0,0,0,0],[0,0,0,0,23,23,0,0,10,10,10,10,0,0,0,0],[0,0,0,0,23,23,0,0,11,11,11,11,0,0,0,0],[1,1,0,0,23,23,0,0,11,11,11,11,0,0,0,0],[4,4,0,0,24,24,0,0,12,12,12,12,0,0,0,0],[7,7,0,0,26,26,0,0,14,14,14,14,0,0,0,0],[10,10,0,0,29,29,0,0,16,16,16,16,0,0,0,0],[12,12,0,0,30,30,0,0,17,17,17,17,0,0,0,0],[12,12,0,0,31,31,0,0,18,18,18,18,0,0,0,0],[13,13,0,0,31,31,0,0,18,18,18,18,0,0,0,0],[13,13,0,0,31,31,0,0,18,18,18,18,0,0,0,0],[12,12,0,0,30,30,0,0,18,18,18,18,0,0,0,0],[11,11,0,0,29,29,0,0,19,19,19,19,0,0,0,0],[8,8,0,0,28,28,0,0,19,19,19,19,0,0,0,0],[4,4,0,0,26,26,0,0,20,20,20,20,0,0,0,0],[0,0,4,4,25,25,0,0,20,20,20,20,0,0,0,0],[0,0,6,6,29,29,0,0,26,26,26,26,0,0,0,0],[0,0,9,9,42,42,0,0,40,40,40,40,0,0,0,0],[0,0,12,12,57,57,0,0,55,55,55,55,0,0,0,0],[0,0,14,14,69,69,0,0,68,68,68,68,0,0,0,0],[0,0,16,16,76,76,0,0,74,74,74,74,0,0,0,0],[0,0,16,16,78,78,0,0,75,75,75,75,0,0,0,0],[0,0,16,16,78,78,0,0,75,75,75,75,0,0,0,0],[0,0,16,16,74,74,0,0,71,71,71,71,0,0,0,0],[0,0,14,14,66,66,0,0,62,62,62,62,0,0,0,0],[0,0,12,12,51,51,0,0,47,47,47,47,0,0,0,0],[0,0,10,10,35,35,0,0,32,32,32,32,0,0,0,0],[0,0,9,9,22,22,0,0,20,20,20,20,0,0,0,0],[0,0,7,7,19,19,0,0,17,17,17,17,0,0,0,0],[0,0,5,5,18,18,0,0,17,17,17,17,0,0,0,0],[3,3,0,0,18,18,0,0,17,17,17,17,0,0,0,0],[5,5,0,0,18,18,0,0,17,17,17,17,0,0,0,0],[6,6,0,0,17,17,0,0,17,17,17,17,0,0,0,0],[5,5,0,0,18,18,0,0,15,15,15,15,0,0,0,0],[4,4,0,0,18,18,0,0,12,12,12,12,0,0,0,0],[3,3,0,0,18,18,0,0,10,10,10,10,0,0,0,0],[2,2,0,0,18,18,0,0,8,8,8,8,0,0,0,0],[1,1,0,0,18,18,0,0,8,8,8,8,0,0,0,0],[0,0,0,0,17,17,0,0,8,8,8,8,0,0,0,0],[2,2,0,0,13,13,0,0,0,0,0,0,5,5,5,5],[6,6,0,0,0,0,25,25,0,0,0,0,24,24,24,24],[10,10,0,0,0,0,47,47,0,0,0,0,39,39,39,39],[13,13,0,0,0,0,65,65,0,0,0,0,53,53,53,53],[15,15,0,0,0,0,75,75,0,0,0,0,61,61,61,61],[16,16,0,0,0,0,80,80,0,0,0,0,64,64,64,64],[16,16,0,0,0,0,80,80,0,0,0,0,63,63,63,63],[16,16,0,0,0,0,78,78,0,0,0,0,61,61,61,61],[15,15,0,0,0,0,71,71,0,0,0,0,55,55,55,55],[12,12,0,0,0,0,56,56,0,0,0,0,43,43,43,43],[7,7,0,0,0,0,36,36,0,0,0,0,28,28,28,28],[2,2,0,0,0,0,13,13,0,0,0,0,11,11,11,11],[0,0,3,3,14,14,0,0,9,9,9,9,0,0,0,0],[0,0,3,3,14,14,0,0,9,9,9,9,0,0,0,0],[0,0,3,3,13,13,0,0,9,9,9,9,0,0,0,0],[0,0,3,3,13,13,0,0,10,10,10,10,0,0,0,0],[0,0,3,3,13,13,0,0,10,10,10,10,0,0,0,0],[0,0,3,3,13,13,0,0,10,10,10,10,0,0,0,0],[0,0,4,4,12,12,0,0,10,10,10,10,0,0,0,0],[0,0,6,6,8,8,0,0,12,12,12,12,0,0,0,0],[0,0,9,9,0,0,8,8,14,14,14,14,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]];const stacks=[]

const wristPitch=.112, wristOffset=1.812, wristDepth=3.378
const rad=4.39

const basis=(x,y)=>new Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,new V().crossVectors(x,y)))

for(let [si,r] of rigs.entries()){

 let s=si?1:-1,side=group(shell,'Armor carrier')

 side.scale.x=s

 const {breast,arm,leg,shin,cap,foot}=r

 function pack(kind,a,b,c,d,count,bone,seat,ax,ay,t0,t1,offset,depth=.057){

 const span=(b-a)/count,mid=(a+b)/2,lat=(c+d)/2

 let p=new V(...seat),ua=new V(...ax).normalize(),va=new V(...ay).normalize(),na=new V().crossVectors(ua,va)

 let target=basis(ua,va)

 const from=new Q().setFromEuler(new T.Euler(-lat,mid,0,'YXZ'))

 let start=origin.clone().addScaledVector(zAxis.clone().applyQuaternion(from),rad)

 const carriage=group(side,kind+' • guided hinge')

 let flip=kind=="chest"||kind=="shin";let sectors=[],pitch=.083

 let h=2*rad*Math.sin(Math.abs(d-c)*.5),w=2*rad*Math.cos(lat)*Math.sin(span*.5)

 let bearing=new V(0,-.28*h,-pitch*(count-1)-depth*.84-.026)

 if(kind=="sole"&&Math.abs(c)>1)bearing.y=-.264

 if(flip)bearing.set(0,0,-depth/2)

 let pin1=bearing.clone().addScaledVector(xAxis,-w*.24),pin2=bearing.clone().addScaledVector(xAxis,w*.24)

 if(!flip&&!['shoulder','back','hip','calf','flank','wrist','collar','sole'].includes(kind))rod(carriage,N,pin1.toArray(),pin2.toArray(),.086,.086,12,0)

 if(kind==='sole'){

 let stand=group(bone,'Foot bearing bed')

 let lower=Math.abs(c)<1

 stand.position.set(...(lower?[0,-.736,.54+bearing.y]:[.979,-.042+bearing.y,-.05]))

 if(!lower)stand.rotation.z=pi/2

 plate(stand,N,0,-.016,0,.826,.032,.47,.015)

 plate(stand,B,0,-.045,0,.718,.026,.38,.012)

 for(let k of [-1,1]){

 plate(stand,D,k*.197,-.096,0,.055,.142,.284,.026)

 for(let j of [-1,1])rod(stand,G,[k*.299,-.058,j*.119],[k*.299,-.074,j*.119],.024,.024,6)

 plate(stand,O,k*.227,-.101,0,.009,.041,.177,.004)

 }

 }
 let rail=['flank','hip','calf','collar','sole','chest','shin'].includes(kind)?()=>{}:kind==='shoulder'?null:kind=='wrist'?()=>{}:telescope(side,kind+' slide',kind==='sole'?(Math.abs(c)<1?29:23):kind==='collar'?34:20,kind==='sole'?.193:kind==='collar'?.291:.58,kind==='sole'?.107:kind==='collar'?.109:kind==='chest'?.323:.204,N,B)

 const rotationAxis=up.clone().applyQuaternion(from.clone().invert())

 let center=new V(0,0,-rad)

 for(let i=0;i<count;i++){

 let order=i==0?0:i%2?-(i+1)/2:i/2

 if(count%2==0)order+=.5

 let angle=order*span

 let heavy=['shoulder','hip','back','calf','sole','collar'].includes(kind)

 const fitted=heavy && kind!=='flank'
 let shellRise=['shoulder','hip'].includes(kind)?.398:heavy?.091:0

 let wall=heavy&&kind!=="shoulder"&&i==count-1?depth+shellRise*.819:depth

 const R=rad+shellRise-pitch*i,nx=kind=='wrist'?24:20,ny=kind=='wrist'?20:14,n=(nx+1)*(ny+1),verts=[],uv=[],face=[],rim=[],edge=[],per=[]

 let inv=from.clone().invert()

 for(let k=0;k<2;k++)for(let j=0;j<=ny;j++)for(let l=0;l<=nx;l++){

 let u=l/nx,v=j/ny,theta=kind==="wrist"?.00322+.36068*u:mid+(u-.5)*(span-.0042),phi=kind==="wrist"?.1843*(2*v-1):c+(d-c)*(.003+.994*v)

 // Bevel the lower lip away from the hip plate on its opening arc.
 if(kind==='flank')phi+=(k?.026:.009)*Math.max(0,1-6*v)
 // A shallow corner relief clears the spindle after the plate turns over.
 if(kind==='chest')theta-=.0058*(1-clampAt(.14,.29,v))*u
 // The mounting depths differ on each layer, but all exposed panels
 // are cut on the same sphere. Offset the centre, never the seam.
 if(fitted)theta=mid+(u-.5)*(span-.0032)
 let z=(fitted?4.48:R)-wall*k

 let pt=new V(Math.sin(theta)*Math.cos(phi),Math.sin(phi),Math.cos(theta)*Math.cos(phi)).multiplyScalar(z).applyQuaternion(inv)

 if(fitted)pt.z+=R-4.48
 // Match the outer edges to one spherical band. The last hinge
 // stays on its original radial plane underneath the return.
 if(kind==='flank'&&!k){
   // Leave the last hinge edge on its machined seat.
   // Keep the hinge end on its pin and return the bevel to the inside.
   const lat=c+(d-c)*(.003+.994*v)
   const shellPoint=new V(Math.sin(theta)*Math.cos(lat),Math.sin(lat),Math.cos(theta)*Math.cos(lat)).multiplyScalar(4.48).applyQuaternion(inv)
   shellPoint.z+=R-4.48
   if(i===4){
     const hingeY=(R+(4.48-R)*v)*Math.sin(phi)-.042*Math.max(0,1-6*v)
     shellPoint.lerp(new V(pt.x,hingeY,pt.z),clampAt(.82,1,u))
   }
   pt.copy(shellPoint)
 }
 // Sample the folded faces on the same sphere as the gauntlet.
 // Keep each rear face in its original bearing seat.
 if(flip&&!k){
   pt.multiplyScalar(4.48/R)
   pt.z+=R-4.48
 }
 if(flip&&k)pt.z=R-depth+.41*(R-depth-pt.z)
 if(kind==='chest'&&k)pt.z=R-.34

 if(kind=='wrist'){

 // One constant-gauge skin. In the folded pose both faces are
 // concentric with the planet, not a wedge extruded to the barrel.
 pt.multiplyScalar((4.48-.045*k)/z)
 pt.sub(new V(wristOffset,0,wristDepth)).applyAxisAngle(up,-wristPitch)
 pt.add(new V(1.83*1.023*.986,0,rad))
 }

 verts.push(...pt.toArray());uv.push(u,v)

 let m=j*(nx+1)+l+k*n

 if(l*j){let q=m-nx-2;let f=[q,q+1,m,q,m,m-1];if((d<c)!=(k==1))f.reverse();(k?rim:face).push(...f)}

 }

 for(let i=0;i<nx;i++)per.push(i)

 for(let j=0;j<ny;j++)per.push(j*(nx+1)+nx)

 for(let i=nx;i>0;i--)per.push(ny*(nx+1)+i)

 for(let j=ny;j>0;j--)per.push(j*(nx+1))

 for(let i=0;i<per.length;i++){let a=per[i],b=per[(i+1)%per.length];rim.push(a,b,b+n,a,b+n,a+n)}

 // Split rim normals from the painted faces to avoid dark scallops.
 if(kind==='wrist'){
   const copies=new Map()
   for(let h=face.length;h<rim.length;h++){
     const id=rim[h]
     if(!copies.has(id)){
       copies.set(id,verts.length/3)
       verts.push(...verts.slice(id*3,id*3+3))
       uv.push(...uv.slice(id*2,id*2+2))
     }
     rim[h]=copies.get(id)
   }
 }
 let g=new T.BufferGeometry()

 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex([...face,...rim]);g.computeVertexNormals()

 g.addGroup(0,face.length,0);g.addGroup(face.length,rim.length,1)

 let seed29=['chest','shin','wrist'].includes(kind)?0:(1+i+['shoulder','back','collar','hip','flank','calf','sole'].indexOf(kind)*7+(Math.abs(c)>1?51:0))

 let key29=kind+seed29

 paints[key29]??=coating(kind,seed29)

 let mats=[paints[key29],materials.get(D)]

 if(flip){

 let orange=paints.sun??=coating('sun')

 g.clearGroups();g.addGroup(0,face.length,0);g.addGroup(face.length,face.length,2);g.addGroup(2*face.length,rim.length-face.length,1)

 mats=[orange,materials.get(N),paints[key29]]

 let uv=g.attributes.uv

 for(let k=n;k<2*n;k++)uv.setX(k,1-uv.getX(k))

 }

 let m=put(carriage,new T.Mesh(g,mats),0,0,-rad)

 if(i===0){
  if(kind==='collar'&&count===5){
   vent56(m,paints[key29].map.userData.duct56)
   seam56(m,3,1,13,890,.95,true)
   seam56(m,0,1,19,902,1.13,true)
  }else if(kind==='back'){
   seam56(m,3,1,11,910,1.24,true)
  }else if(kind==='collar'){
   seam56(m,0,2,18,919,1.26,true)
  }else if(kind==='hip'){
   seam56(m,3,1,13,925,1.08)
   seam56(m,1,2,17,931,1.05,true)
  }else if(kind==='calf'){
   seam56(m,0,1,19,937,1.02,true)
   seam56(m,2,1,11,940,.75)
  }
 }
 // Annular return lips seat in the free clearance below each plate.

 if(kind!='wrist'){

 let batches16=new Map();let lipRadius=(fitted?4.48:R)-wall-.009

 function flange16(u0,u1,v0,v1,paint,off=0){

 let pts=[],ids=[]

 let along=u1-u0>v1-v0,nn=along?20:14

 for(let a=0;a<=nn;a++)for(let b=0;b<2;b++){

 let u=u0+(u1-u0)*(along?a/nn:b),v=v0+(v1-v0)*(along?b:a/nn)

 u=.5+.865*(u-.5);v=.5+.854*(v-.5);if(kind==="flank")v=.06+.94*v;let theta=mid+(u-.5)*span,phi=c+(d-c)*v

 let pt=new V(Math.sin(theta)*Math.cos(phi),Math.sin(phi),Math.cos(theta)*Math.cos(phi)).multiplyScalar(lipRadius+off).applyQuaternion(inv)

 if(fitted)pt.z+=R-4.48
 pts.push(pt.toArray())

 if(a&&b)ids.push(2*a-2,2*a-1,2*a,2*a-1,2*a+1,2*a)

 }

 if(!batches16.has(paint))batches16.set(paint,[[],[]])

 let [points,indices]=batches16.get(paint),base=points.length

 indices.push(...ids.map(i=>i+base));points.push(...pts)

 }

 let edging=kind==='flank'?0x783917:0x233443

 if(!flip){

 flange16(-.064,1.064,-.076,.014,edging)

 flange16(-.064,1.064,.986,1.076,edging)

 flange16(-.053,.012,.014,.986,edging)

 flange16(.988,1.053,.014,.986,edging)

 for(let j of [0,1])flange16(.027,.973,j+(j?.019:-.035),j+(j?.035:-.019),kind==='flank'?O:D,.003)

 }



 if(kind=='flank'||kind=='shoulder'||kind=='hip'){

 let metallic=kind=='flank'?0xcc722a:0x576982

 for(let j=0;j<2;j++){

 let edge=j?1.046:-.065

 for(let l=0;l<5;l++){

 let x=.035+l*.196

 flange16(x,x+.104,edge,edge+.019,metallic,.004)

 }

 }

 }

 for(let [color,[points,indices]] of batches16)obj(m,geo(points,indices),color,0,0,0,0).name='Rebated panel lip'

 }

 m.userData.wall=wall;m.name=kind+' '+(i+1)

 panels.push({kind,m,n,R,i,tag:kind+(Math.abs(c)>1?'2':''),side:s,dep:wall,from,low:Math.min(c,d)+.0025,high:Math.max(c,d)-.0025,mid,half:span*.5-.003})

 if(kind=='wrist'){

 // Three short forged saddles key the thin plate to the curved
 // barrel. The bearing surface uses its actual sampled vertices.
 const base=group(m,'Gauntlet ribs')
 const inner=(x,y)=>new V().fromBufferAttribute(g.attributes.position,n+25*y+x)
 for(const [col,start] of [[9,4],[13,10],[18,15]]){
   const points=[],indices=[]
   for(let j=3;j<=17;j++)for(let l=0;l<=2;l++){
     const row=start+l
     const [x,y,z]=r.elbow.userData.cast15(Math.floor(row/4),row%4/4,pi+(10-j)*pi/48)
     const pt=inner(col+l,j)
     const h=points.length
     points.push([(1.83+y)*1.023*.986,x*1.023*.755,rad-z*1.023*.81+.0003],
       [pt.x,pt.y,pt.z-.0003])
     function edge(a,b){indices.push(a,b,a+1,b,b+1,a+1)}
     if(l&&j>3)indices.push(h-8,h-2,h,h-8,h,h-6,h-7,h+1,h-1,h-7,h-5,h+1)
     if(l&&j===3)edge(h-2,h)
     if(l&&j===17)edge(h,h-2)
     if(j>3&&l===0)edge(h,h-6)
     if(j>3&&l===2)edge(h-6,h)
   }
   obj(base,geo(points,indices),col===13?A:N,0,0,0,32)
 }

 // Four independently pinned teeth per wrist. The seat follows the
 // tessellated crown of the actual shell along the equator (row 10).
 for(const [rank,index] of [5,10,15,20].entries()){
   const vertex=i=>new V().fromBufferAttribute(g.attributes.position,250+i)
   const {x,z}=vertex(index)
   const shoe=group(m,'Wrist tooth saddle',x,0,z)
   const outline=new T.Shape()
   const l=index-1,h=index+1
   outline.moveTo(vertex(l).x-x,.059)
   for(let j=l;j<=h;j++)outline.lineTo(vertex(j).x-x,vertex(j).z-z+.0003)
   outline.lineTo(vertex(h).x-x,.059);outline.closePath()
   const seat=obj(shoe,new T.ExtrudeGeometry(outline,{depth:.156,bevelEnabled:false}),D,0,.078,0,24)
   seat.rotation.x=pi/2
   plate(shoe,A,0,0,.070,.171,.214,.022,.01)
   const hinge=group(shoe,'Wrist tooth hinge',0,0,.164)
   hinge.rotation.y=-wristPitch
   rod(hinge,N,[0,-.109,0],[0,.109,0],.032,.032,16)
   for(const k of [-1,1]){
     const ear=group(hinge,'Tooth clevis',0,k*.085,0)
     ear.rotation.x=-k*pi/2
     plate(ear,O,0,k*.037,0,.121,.075,.037,.014)
     disc(ear,B,0,0,0,.059,.038,20)
     disc(ear,G,0,0,.024,.039,.009,8)
   }
   const tooth=group(hinge,'Planet tooth')
   const hub=group(tooth,'Tooth journal')
   hub.rotation.x=pi/2
   bearingRing(hub,0xbb5923,-.065,.033,.064,.13,20)
   rod(tooth,G,[0,0,.064],[0,0,.135],.079,.072,16)
   rod(tooth,N,[0,0,.135],[0,0,.151],.072,.067,16)
   rod(tooth,0xe28128,[0,0,.151],[0,0,.596-rank*.032],.067,.004,12)
   const parked=-.169+rank*.026
   gate.push(()=>{
     const t=clampAt(341+rank*2,364+rank*2,shellFrame52)
     tooth.rotation.y=parked+(.23+rank*.075-parked)*t
   })
 }

 }

 
// Curved seam returns. Coordinates are measured about the planet axis.
const trim=group(m,'Recessed edge shoes')
const localMid=mid+angle
const cover=kind==='flank' && localMid+span/2>1.64
const rim40=kind==='wrist'||flip
const shade=kind==='flank'||rim40?0xa14b1b:0x3f526c
function patch40(left,right,bottom,top,radius,mat,texture=false){
 const pts=[],uv=[],idx=[],nx=Math.max(2,Math.ceil((right-left)*32)),ny=Math.max(2,Math.ceil((top-bottom)*32))
 for(let j=0;j<=ny;j++)for(let k=0;k<=nx;k++){
 let u=k/nx,v=j/ny,th=left+(right-left)*u-angle,ph=bottom+(top-bottom)*v
 let point=new V(Math.sin(th)*Math.cos(ph),Math.sin(ph),Math.cos(th)*Math.cos(ph)).multiplyScalar(radius).applyQuaternion(inv)
 pts.push(point.toArray());uv.push(u,v)
 let i=j*(nx+1)+k
 if(j&&k)idx.push(i-nx-2,i-nx-1,i,i-nx-2,i,i-1)
 }
 let surface=geo(pts,idx)
 surface.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 let strip=texture?put(trim,new T.Mesh(surface,mat)):obj(trim,surface,mat,0,0,0,0)
 let vertical=top-bottom>right-left
 let towards=vertical?(left+right<2*localMid?1:-1):(bottom+top<2*lat?1:-1)
 strip.userData.slide=texture||right-left>.29&&cover&&vertical?null:vertical?new V(towards*(rim40?.41:.18),0,0):new V(0,towards*(rim40?.44:.16),0)
}
const lo=Math.min(c,d),hi=Math.max(c,d),lt=localMid-span/2,rt=localMid+span/2
// No duplicate strip on the gauntlet. The shoulder has its own
// countersunk lip. Cut back only the returns bordering these panels.
if(!rim40 && kind!=='shoulder' && !(i===3 && (kind==='hip'||kind==='sole'))){
 const r40=4.422-.0017*i
 if(!cover){
 const innerEdge=(kind==='flank'&&i===3)||(kind==='back'&&i===1)
 const left=lt+(innerEdge?.002:-.008),right=rt+(kind==='chest'?-.003:.008)
 const sill=kind==='flank'?lo+.031:kind==='collar' && c<1?lo+.018:lo-.008
 patch40(left,right,sill,sill+.027,r40,shade)
 patch40(left,right,hi-.019,kind==='hip'?hi-.012:kind==='flank'?hi-.003:hi+.008,r40,shade)
 patch40(innerEdge?left:lt-.013,lt+.013,sill+.027,hi-.019,r40,shade)
 patch40(rt-.013,kind==='chest'?right:rt+.013,sill+.027,hi-.019,r40,shade)
 }else{
 trim.name='Hip edge frame'
 patch40(rt+.016,1.934,-.174,.186,4.404,0x68361d)
 patch40(rt-.0093,1.934,-.174,.186,4.413,paints[key29],true)
 // Pivot at the outboard seam, not at the centre of the planet.
 const skins=trim.children.slice(-2)
 const lip=group(trim,'Hip return',.556,0,4.363)
 for(const strip of skins){
   lip.add(strip)
   strip.position.copy(lip.position).negate()
 }
 // Join both curved skins at the cut edge. The two hinge leaves meet
 // that edge and the carrier along their actual radial planes.
 const seam=[],faces=[]
 const stride=Math.ceil((1.934-rt-.016)*32)+1
 const topStride=Math.ceil((1.934-rt+.0093)*32)+1
 for(let row=0;row<skins[0].geometry.attributes.position.count/stride;row++){
   for(const mesh of skins)seam.push(new V().fromBufferAttribute(mesh.geometry.attributes.position,row*(mesh===skins[0]?stride:topStride)).sub(lip.position).toArray())
   const k=row*2
   if(k)faces.push(k-2,k-1,k,k,k-1,k+1)
 }
 obj(lip,geo(seam,faces),D,0,0,0,0)
 const axis=group(trim,'Hip rim pin',.556,0,4.363)
 rod(axis,B,[0,-.34,0],[0,.34,0],.014,.014,16)
 for(const h of [-.24,0,.24]){
   for(const moving of [false,true]){
     const angle=moving?span/2+.016:span/2-.0021
     const edge=z=>(4.363+z)*Math.tan(angle)-.556+(moving?-.0001:.0001)
     const shape=new T.Shape(),hole=new T.Path()
     const low=moving?-.003:-.026,high=moving?.021:-.001
     shape.moveTo(edge(low),low);shape.lineTo(edge(high),high)
     shape.lineTo(0,.022);shape.absarc(0,0,.022,pi/2,-pi/2,!moving)
     shape.closePath()
     hole.absarc(0,0,.0145,0,2*pi,moving);shape.holes.push(hole)
     obj(moving?lip:axis,new T.ExtrudeGeometry(shape,{depth:.071,bevelEnabled:false}),moving?O:D,0,h+(moving?.072:0),0,24).rotation.x=pi/2
   }
 }
 }
}
sectors.push({m,angle,R,trim,cover,rim40})


 }

 let world=new T.Matrix4(),invSide=new T.Matrix4(),out=new V(),rot=new Q(),sc=new V()

 const hingeStart=start.clone().add(bearing.clone().applyQuaternion(from))

 let pos=new V(),direction=new Q()

 if(['flank','hip','calf','collar','sole','chest','shin'].includes(kind)){
 const valves=[]
 for(let axis=0;axis<3;axis++)for(let sign of [-1,1])for(let a of [-1,1])for(let b of (axis===2?[-1,1]:[0])){
 let m=sectors[axis===2&&sign>0?0:count-1].m
 let attr=m.geometry.attributes.position
 const vertex=(x,y,z)=>new V().fromBufferAttribute(attr,315*z+21*y+x)
 let x=axis===0?10+10*sign:10+(kind==="hip"?3:5)*a,y=axis===1?(sign>0?0:14):7-(axis===2&&kind==="hip"?2:4)*(axis===0?a:b)
 if(d>c)y=14-y
 if(Math.abs(c)>1&&axis===2)y=7-(d>c?-1:1)*2*b
 if(kind==='sole'){
 if(axis===2){x=10+3*a;y=7-2*b}
 if(axis===0)y=7-2*a
 if(axis===1)x=10+3*a
 }
 if(kind==='chest'&&axis===2){x=10+7*a;y=7+5*b}let v=vertex(x,y,0),inside=vertex(x,y,1)
 let base=axis===2?(sign>0?v:inside):v.clone().lerp(inside,.5)
 let dir=new V().setComponent(axis,sign)
 if(kind==='chest'&&axis===2&&sign<0)base.z=rad-.502;let rr=kind==='chest'?.069:kind==='sole'?.034:Math.abs(c)>1?.039:axis===2?.068:kind==='flank'?.025:kind==='calf'?.048:.063
 let mount=group(m,'Vernier bed',...base.toArray())
 let norm=dir.clone()
 if(axis!==2){
 let tangent=axis===0?vertex(x,y+1,0).sub(vertex(x,y-1,0)):vertex(x+1,y,0).sub(vertex(x-1,y,0))
 norm.crossVectors(tangent,inside.clone().sub(vertex(x,y,0))).normalize()
 if(norm.dot(dir)<0)norm.negate()
 }else norm.copy(vertex(x,y,0)).normalize().multiplyScalar(sign)
 mount.quaternion.setFromUnitVectors(new V(0,1,0),norm)
 for(let [lo,hi,r0,r1,col] of [[-.29,.14,1.22,1.19,D],[.14,.26,1.16,1.03,G],[.26,.3,.9,.9,K]])
 rod(mount,col,[0,lo*rr*(axis===2?1:.19),0],[0,hi*rr*(axis===2?1:.19),0],r0*rr,r1*rr,12)
 let plume=group(mount,'Vernier exhaust',0,.31*rr*(axis===2?1:.19),0)
 plume.quaternion.copy(mount.quaternion).invert().multiply(new Q().setFromUnitVectors(new V(0,1,0),dir))
 for(let [sz,len,col,alpha] of [[1.12,.88,0x319bff,.48],[.79,.69,0x64ddff,.67],[.53,.51,0xffffff,.95]]){
 let mat=new T.MeshBasicMaterial({color:col,transparent:true,opacity:alpha,depthWrite:false,blending:T.AdditiveBlending})
 put(plume,new T.Mesh(new T.ConeGeometry(sz*rr,len,12),mat),0,len*.5,0)
 }
 valves.push(plume)
 }
 gate.push(()=>{
 const row=kind==='shin'?vernier45[Math.round(current)-316]:thrust32[kind==='collar'&&count===3?'pole':kind==='sole'&&count===3?'heel':kind][Math.round(current)-316]
 valves.forEach((jet,j)=>{
 let power=(row?.[j]||0)*.01
 if(kind==='chest'){
 power=Math.min(1,power*1.65)
 if(j===5||j===4||j===6||j===7){
 let t=current
 let puff=(a,b)=>clampAt(a,a+3)-clampAt(b-4,b)
 power=Math.max(power,j<6?.88*puff(494,509):.84*puff(511,525))
 }
 }
 jet.visible=power>.08
 jet.scale.set(Math.sqrt(power),power*(current<355?.52:1)*(.96+.07*Math.sin(current*2.31+j)),Math.sqrt(power))
 })
 })
}

 let assembly={kind,carriage,sectors,t0,t1:kind=="shoulder"?671:t1,seatError:0}

 if(kind==='back'){

 r.dock29=group(carriage,'Outer yoke',0,-.28*h,.168)

 const bridge51=group(side,'Dorsal fork',.946,1.875,-2.265)
 assembly.backBase=bridge51
 // The piston attaches to the inside of the last folding plate. The
 // mounting ears and the rod tip use exactly the same moving pivot.
 const skin=sectors[2].m
 const mount=group(skin,'Dorsal bearing',0,-.63,skin.geometry.attributes.position.getZ(157)-.73)
 assembly.backMount=mount
 for(const k of [-1,1]){
   const lug=group(mount,'Back clevis',k*.327,0,0)
   lug.rotation.y=pi/2
   plate(lug,D,-.1119,0,0,.3158,.263,.062,.04)
   box(lug,N,-.31855,.061,0,.0975,.103,.062)
   disc(lug,N,0,0,0,.15,.074,16)
   disc(lug,O,0,0,k*.048,.104,.023,16)
   disc(lug,G,0,0,k*.069,.056,.022,8)
 }
 for(const k of [-1,1])rod(mount,N,[k*.209,0,0],[k*.29,0,0],.044,.044,16)
 plate(bridge51,N,.028,0,.359,.684,.532,.088,.063)
 plate(bridge51,D,.022,0,.309,.676,.421,.052,.041)
 for(let k of [-1,1]){
  const cheek51=group(bridge51,'Dorsal cheek',.319*k,0,0)
  cheek51.rotation.y=-Math.PI/2
  const cap51=new T.Shape()
  cap51.moveTo(0,.264)
  cap51.absarc(0,0,.264,Math.PI/2,1.5*Math.PI,false)
  cap51.lineTo(.283,-.171);cap51.lineTo(.283,.171);cap51.closePath()
  const bore51=new T.Path()
  bore51.absarc(0,0,.196,0,Math.PI*2,true);cap51.holes.push(bore51)
  obj(cheek51,new T.ExtrudeGeometry(cap51,{depth:.068,bevelEnabled:false,curveSegments:24}),D,0,0,-.034,25)
  obj(cheek51,new T.RingGeometry(.198,.226,32),0xb76221,0,0,-.035*k,0)
  for(let j of [-1,1])disc(cheek51,G,.232,j*.113,-.04*k,.024,.012,8)
 }
 // The two links swivel on stationary bosses on the first plate.
 const braces29=[-.36,.36].map(d=>{
   const seat=group(carriage,'Yoke seat',0,d-.38,.335)
   const depth=d<0?.306:.244
   disc(seat,D,0,0,-.194,.115,.067,16)
   rod(seat,N,[0,0,-.2275],[0,0,-depth],.078,.002,16)
   // Stand both ball centres clear of the plates, including the folded pose.
   const anchor=group(r.dock29,'Yoke pedestal',.21,d,-.329)
   disc(anchor,N,0,0,.121,.103,.038,24)
   disc(anchor,O,0,0,.092,.082,.020,24)
   for(const parent of [seat,anchor]){
     const pivot=group(parent,'Pivot Yoke link')
     obj(pivot,new T.SphereGeometry(.082,24,16),B,0,0,0,0)
   }
   disc(seat,N,0,0,-.12125,.081,.0785,24)
   const link=group(carriage,'Yoke link')
   const tubes=[]
   // Nested constant-length tubes, with a radial running clearance.
   for(let i=0;i<14;i++){
     const radius=.085-.0038*i
     const tube=group(link,'Yoke sleeve')
     bearingRing(tube,i===0?D:i===13?B:0xe58931,0,radius-.0029,radius,.211,24)
     if(i===0||i===13)disc(tube,D,0,0,i===0?.004:.207,radius-.003,.008,24)
     tubes.push(tube)
   }
   return ()=>{
     const end=anchor.position.clone().add(r.dock29.position)
     const axis=end.sub(seat.position),stroke=axis.length()-.1642-.211
     link.quaternion.setFromUnitVectors(zAxis,axis.normalize())
     link.position.copy(seat.position).addScaledVector(axis,.0821)
     for(let j=0;j<tubes.length;j++)tubes[j].position.z=stroke*j/13
   }
 })

 gate.push(()=>{

 let a=clampAt(461,521),b=clampAt(522,567)

 r.dock29.position.set(-.72-.87*b-.59*clampAt(732,813)-.51*(clampAt(650,716)-clampAt(800,843))+.36*clampAt(765,829),-.28*h+.57*a+.52*b,.672+.484*a-.49*b+.93*(clampAt(619,664)-clampAt(785,837))-.019*clampAt(768,820))

 for(const drive of braces29)drive()

 })

 plate(r.dock29,N,0,0,-.088,.73,1.55,.202,.1)

 plate(r.dock29,D,0,0,.039,.596,1.48,.098,.09)
 for(let k of [-1,1])box(r.dock29,B,k*.117,0,.096,.044,1.515,.026)
 for(let n of [-1,0,1]){plate(r.dock29,N,.111,n*.522,.065,.774,.426,.048,.041); for(let d of [-1,1])box(r.dock29,B,.11,n*.522+.166*d,.092,.686,.032,.015)}

 }

let couple35=null
if(['flank','hip','collar','sole'].includes(kind)){
 const high=kind==='collar'&&count===5,low=kind==='collar'&&!high
 const finish=high?832:t1
 const skin=kind==='hip'?.234:kind==='flank'?.389:count===5?.373:.207
 const far=kind==='hip'?.657:kind==='flank'?.644:high?.673:low?.751:count===5?.705:.571
 const y35=low?.22:kind==='hip'?-.133:kind==='sole'&&count===3?-.12:0
 const shoe=group(carriage,'Armor foot '+kind,0,y35,-skin)
 const base=group(side,'Docking frame '+kind)
 const bed=group(base,'Load saddle',0,y35,-skin)
 if(kind==='flank'){
   // The anchor travels on the innermost leaf. The undercut receiver
   // is keyed to the centre of the thigh, clear of the return ribs.
   const factor=.61, recess=.4859
   const inner=sectors[4].m
   inner.add(shoe)
   shoe.position.z=rad-recess
   bed.position.z=-recess-.0002
   for(const node of [shoe,bed])node.scale.setScalar(factor)
   // Mill the saddle foot from the two adjacent loft facets. Clip each
   // triangle in the docking frame so the back follows the crease exactly.
   const foot=group(base,'Thigh plinth')
   const skinMesh=bone.getObjectByName('Femoral shell').children[0]
   const pos=skinMesh.geometry.attributes.position
   const front=bed.position.z-factor*(far-skin-.016+.067/2)-.0001
   const vertices=[],indices=[]
   const bounds=[['x',-1,.186],['x',1,.186],['y',-1,.135],['y',1,.135]]
   for(let i=0;i<pos.count;i+=3){
     let poly=[0,1,2].map(k=>{
       const v=new V().fromBufferAttribute(pos,i+k).multiply(skinMesh.parent.scale).sub(p).multiply(bone.scale)
       return new V(-v.z,v.y,v.x+.0001)
     })
     if(poly.some(v=>v.z<-.9))continue
     for(const [axis,sign,limit] of bounds){
       const out=[]
       for(let j=0;j<poly.length;j++){
         const a=poly[j],b=poly[(j+1)%poly.length]
         const u=a[axis]*sign-limit,v=b[axis]*sign-limit
         if(u<=0)out.push(a)
         if((u>0)!==(v>0))out.push(a.clone().lerp(b,u/(u-v)))
       }
       poly=out
     }
     if(poly.length<3)continue
     const first=vertices.length
     for(const v of poly)vertices.push(v.toArray(),[v.x,v.y,front])
     for(let j=2;j<poly.length;j++){
       const k=first+2*j
       indices.push(first,k,k-2,first+1,k-1,k+1)
     }
     for(let j=0;j<poly.length;j++){
       const a=first+2*j,b=first+2*((j+1)%poly.length)
       if(bounds.some(([axis,sign,l])=>[poly[j],poly[(j+1)%poly.length]].every(v=>Math.abs(v[axis]*sign-l)<1e-7)))
         indices.push(a,b,b+1,a,b+1,a+1)
     }
   }
   obj(foot,geo(vertices,indices),B,0,0,0,28)
   // Each leaf carries two fixed lands on its inner skin. Their faces
   // follow the next leaf's curved surface in the folded configuration.
   for(let j=0;j<4;j++){
     const outer=sectors[j].m,next=sectors[j+1].m
     const lands=group(outer,'Flank spacer')
     for(const row of [4,9]){
       const pts=[],idx=[]
       for(let y=row;y<=row+1;y++)for(let x=7;x<=13;x++){
         const k=y*21+x
         const a=new V().fromBufferAttribute(outer.geometry.attributes.position,k+315)
         const b=new V().fromBufferAttribute(next.geometry.attributes.position,k)
         pts.push([a.x,a.y,a.z-.00015],[b.x,b.y,b.z+.00015])
         const n=pts.length-2
         const edge=(i,j)=>idx.push(i,i+1,j,i+1,j+1,j)
         if(x>7){
           if(y===row)edge(n-2,n)
           else{
             idx.push(n-16,n-14,n,n-16,n,n-2,n-15,n+1,n-13,n-15,n-1,n+1)
             edge(n,n-2)
           }
         }
         if(y>row && x===7)edge(n,n-14)
         if(y>row && x===13)edge(n-14,n)
       }
       obj(lands,geo(pts,idx),N,0,0,0,28)
     }
   }

 }
 let seatPins51=null
 if(kind==='collar'){
   const boss51=group(base,'Dorsal standoff',0,y35,-far-.0175)
   const span51=high?.355:.258
   plate(boss51,N,0,0,-.038,.47,.305,.076,.052)
   disc(boss51,D,0,0,-.102,.151,.052,20)
   disc(boss51,O,0,0,-.143,.158,.03,20)
   disc(boss51,B,0,0,-(span51+.158)*.5,.117,span51-.158,16)
   disc(boss51,N,0,0,-span51+.042,.139,.037,16)
   // Three sprung contact buttons seat independently on the curved panel.
   let buttons=[]
   for(let i=0;i<3;i++){
     let a=i*2*pi/3
     let node=group(boss51,'Contact nose',.063*Math.sin(a),.063*Math.cos(a),-span51)
     let prof=[[0,0],[.032,.023],[.032,.12],[0,.12]].map(v=>new T.Vector2(...v))
     obj(node,new T.LatheGeometry(prof,12),G,0,0,0,0).rotation.x=pi/2
     buttons.push(node)
   }
   const ray51=new T.Raycaster()
   seatPins51=(backing)=>{
    let panel=backing.children.find(v=>v.isMesh&&v.name==='back 1')
    panel.updateWorldMatrix(true,false)
    boss51.updateWorldMatrix(true,false)
    const dir=new V(0,0,-1).transformDirection(boss51.matrixWorld)
    for(let node of buttons){
     const start=new V(node.position.x,node.position.y,0).applyMatrix4(boss51.matrixWorld)
     ray51.set(start,dir)
     let hit=ray51.intersectObject(panel,false)[0]
     let d=hit?boss51.worldToLocal(hit.point).z:-span51
     node.position.z=Math.min(-span51,Math.max(-span51-.115,d+.0001))
     node.userData.gap=hit?node.position.z-d:null
    }
   }
 }
 const slack=far-skin
 const lug=group(bed,'Sliding carriage')
 const paint=kind==='flank'?O:B
 // The broad flange is carried on a narrower neck. Both hooks capture the flange.
 plate(shoe,N,0,0,-.013,.51,.455,.074,.047)
 plate(shoe,D,0,0,-.067,.349,.323,.061,.028)
 plate(shoe,paint,0,0,-.116,.568,.392,.044,.036)
 plate(bed,D,0,0,-slack+.016,.745,.513,.067,.056)
 plate(bed,N,0,0,-slack+.063,.666,.457,.054,.052)

 // Paired guide cheeks carry a central sliding shoe, with a transverse jaw slot.
 const length=slack-.188
 for(let j of [-1,1]){
 let h35=group(bed,'Side rail',0,j*.194,0)
 plate(h35,D,0,0,-.139-length*.5,.575,.088,length+.002,.017)
 plate(h35,B,0,j*.033,-.139-length*.5,.524,.039,length*.84,.019)
 plate(h35,G,0,j*.055,-.138-length*.4,.255,.009,.019,.003)
 }
 const stroke=Math.min(.091,length*.45)
 let carrier=length-stroke
 plate(lug,N,0,0,-.138-carrier*.5,.277,.298,carrier,.021)
 for(let j of [-1,1]){
 plate(lug,B,0,j*.104,-.138-carrier*.5,.585,.078,carrier,.015)
 plate(lug,D,0,j*.046,-.138-carrier*.5,.596,.035,carrier,.012)
 }
 let hooks=[]
 for(let j of [-1,1]){
 let jaw=group(lug,'Retaining jaw',0,0,0)
 jaw.scale.x=j
 plate(jaw,D,.317,0,-.118-carrier*.43,.063,.253,.095+carrier*.77,.016)
 plate(jaw,B,.229,0,(kind==='flank'?-.151:-.138)-carrier*.44,.179,.055,carrier*.66,.01)
 plate(jaw,O,kind==='flank'?.269:.26,0,-.074,.17,.252,kind==='flank'?.038:.04,.012)
 plate(jaw,G,.318,0,-.051,.05,.21,.01,.006)
 let pivot=group(jaw,'Jaw bearing',.323,0,-.156)
 pivot.rotation.y=pi/2
 disc(pivot,N,0,0,.037,.09,.052,16)
 disc(pivot,O,0,0,.067,.068,.015,16)
 disc(pivot,D,0,0,.08,.041,.012,12)
 disc(pivot,G,0,0,.09,.026,.01,6)
 hooks.push([jaw,j])
 }
 assembly.dock35={base,shoe,lug,hooks,finish,skin,far}
 couple35=(end,q)=>{
 base.position.copy(end);base.quaternion.copy(q)
 if(kind==="hip")bed.position.z=-skin-.45*(1-clampAt(333,370))
 if(kind==='collar'){
 let backing=r.dock29.parent
 let dockSeat=side.worldToLocal(backing.localToWorld(new V((high?-.177:-.163)+.81*(1-clampAt(469,531)),high?.73:-1.4,high?1.105:.998)))
 let attach=new Q().setFromRotationMatrix(new T.Matrix4().multiplyMatrices(side.matrixWorld.clone().invert(),backing.matrixWorld).extractRotation(new T.Matrix4().multiplyMatrices(side.matrixWorld.clone().invert(),backing.matrixWorld)))
 let t=clampAt(559,578)
 base.position.lerp(dockSeat,1-t)
 base.quaternion.slerp(attach,1-t);seatPins51(backing)
 }
 const settle=clampAt(finish-12,finish)
 lug.position.z=-stroke*(1-settle)
 for(let [jaw,j] of hooks)jaw.position.x=j*.118*(1-clampAt(finish,finish+7))
 }
}

 stacks.push(assembly)

 gate.push(()=>{

 world.multiplyMatrices(invSide.copy(side.matrixWorld).invert(),bone.matrixWorld)

 if(bone===trunk)world.multiply(new T.Matrix4().makeScale(s,1,1))

 world.decompose(out,rot,sc)

 let end=p.clone().applyMatrix4(world),endQ=rot.clone().multiply(target)

 let endPivot=end.clone().add(bearing.clone().applyQuaternion(endQ))

 let behind=endPivot.clone().addScaledVector(zAxis.clone().applyQuaternion(endQ),kind=="wrist"?-.157:-.69)

 let span=t1-t0

 let stamp=kind==='wrist'?current:current-253*(1-clampAt(433,538));let stepAt=(a,b)=>clampAt(a,b,stamp);let close=stepAt(t0,t0+.52*span)

 for(let {m,angle} of sectors){

 let mate=close

 if(['shoulder','flank','hip','calf','sole'].includes(kind)){

 let progress=stepAt(t0,t0+.52*span)

 // Brake on entry, then seat the last few degrees together.

 mate=keyed(progress,[[0,0],[.32,.38],[.69,.861],[.864,.925],[.979,.998],[1,1]])

 }

 if(kind==='flank')mate=Math.max(mate,.68*clampAt(353,390)+.32*clampAt(439,484))

 m.quaternion.setFromAxisAngle(rotationAxis,angle*(1-mate))
 if(kind==='collar'&&c<1&&(m===sectors[1].m||m===sectors[3].m))m.position.y=0
 
 if(kind==='hip'&&m===sectors[3].m)m.position.copy(new V(0,0,(.42+.37*clampAt(331,347))*(1-clampAt(356,399))).applyQuaternion(m.quaternion)).z-=rad

 }

 let run=stepAt(t0+span*(count>1?.50:.05),t1)

 let turn=stepAt(t0+span*(count>1?.51:.065),t0+.882*span)

 direction.copy(from).slerp(endQ,turn)

 let lift=stepAt(t0-.095*span,t0+.17*span)-stepAt(t0+.55*span,t1)

 let pivot=hingeStart.clone().lerp(endPivot,run).addScaledVector(zAxis.clone().applyQuaternion(from),offset*lift)

 let label=kind+(Math.abs(c)>1?'2':'')

 let bump=Math.sin(pi*run)

 let paths={shoulder:[.825,1.121,.012],flank:[.99,.43,.88],hip:[-.122,-.01,-.68],back:[0,.22,0],calf:[.19,-1.21,-1.15],sole:[.84,-.99,.68],sole2:[.65,-.41,-1.24],collar:[.21,.58,-2.56],collar2:[.15,1.19,-4.21]}

 if(label==="sole")pivot.y-=1.13*(clampAt(453,480)-clampAt(508,538));if(label=="sole")pivot.x+=.766*(clampAt(458,534)-clampAt(558,668))

 if(paths[label])pivot.addScaledVector(new V(...paths[label]),bump)

 if(flip){

 let turnOver=kind=='chest'?stepAt(392,476):stepAt(471,564)

 let z=new V(0,0,1).applyQuaternion(direction),mid=pos.copy(bearing).applyQuaternion(direction)

 let centerOfPlate=pivot.clone().sub(mid).addScaledVector(z,-depth*.5+depth*turnOver)

 centerOfPlate.x+=.425*Math.sin(turnOver*pi)

 centerOfPlate.y+=(kind=='chest'?1:-1)*.475*Math.sin(turnOver*pi)

 centerOfPlate.z+=.69*Math.sin(turnOver*pi)

 direction.multiply(new Q().setFromAxisAngle(up,-turnOver*pi))

 pivot.copy(centerOfPlate).add(pos.copy(bearing).addScaledVector(zAxis,depth*.5).applyQuaternion(direction))

 }

 if(kind==='chest'||kind==='shin'){

 let space=clampAt(399,429)-clampAt(450,495)

 pivot.z+=.03*space

 }

 let release=clampAt(335,367)-clampAt(446,491)

 if(['chest','collar','shoulder'].includes(kind))pivot.y+=release*.581

 if(['shin','hip','sole'].includes(kind))pivot.y-=release*.62

 if(kind=='shoulder')pivot.y+=.72*(clampAt(496,521)-clampAt(640,671))+.344*(clampAt(645,681)-clampAt(930,1000))+1.07*clampAt(1493,1512)

 

 if(kind=='shoulder')pivot.x+=.56*(clampAt(336,342)-clampAt(350,367))+.82*(clampAt(578,598)-clampAt(622,636))

 if(kind==='collar'){

 pivot.x-=(c<1?.74:.68)*(clampAt(582,651)-clampAt(721,812))

 pivot.y+=(c<1?1.17:0)*(clampAt(613,663)-clampAt(696,746))

 }

 if(label==='sole2')pivot.z-=.74*(1-clampAt(334,361))+.91*(clampAt(454,482)-clampAt(503,533))

 if(label==='sole')pivot.z+=1.47*(clampAt(475,492)-clampAt(515,542))

 if(label==='sole')pivot.y+=.755*(clampAt(475,493)-clampAt(514,550))

 if(kind==='hip')pivot.x+=.36*(clampAt(478,495)-clampAt(512,533))

 if(kind==='sole')pivot.y-=.995*(1-clampAt(473,573))*(1-intro39)
 if(kind==='sole')pivot.y-=1.13*(clampAt(349,374)-clampAt(411,437))

 if(kind==='sole')pivot.x+=.67*(clampAt(478,505)-clampAt(552,576))

 

 if(label==='sole')pivot.y-=.228*(clampAt(855,888)-clampAt(923,958))
 if(label==='sole2')pivot.x+=.32*(clampAt(597,618)-clampAt(630,659))
 if(label==='sole2')pivot.z+=3.89*(clampAt(532,568)-clampAt(604,646))

 

 if(kind=='sole')pivot.x+=1.12*(clampAt(470,512)-clampAt(574,636));if(label=='sole')pivot.y-=.69*(clampAt(568,618)-clampAt(806,912))

 if(kind=='flank')pivot.y-=1.81*(clampAt(572,596)-clampAt(641,670))

 if(kind=='flank'){

 const swing=clampAt(337,365)-clampAt(462,497)
 const curve=new Q().setFromAxisAngle(up,-.023*(clampAt(354,377)-clampAt(462,497)))
 // Rotate around the guide itself, preserving the downstream docking path.
 const guide=.52*swing+.76*(clampAt(365,392)-clampAt(477,491))
 pivot.x+=guide
 pivot.z+=.19*swing
 pivot.applyQuaternion(curve)
 pivot.x-=guide
 pivot.y-=1.05*(clampAt(343,374)-clampAt(540,587))

 

 direction.premultiply(curve)

 }

 if(kind=='shin')pivot.y-=.96*(clampAt(483,519)-clampAt(598,628))

 if(kind=='hip')pivot.addScaledVector(zAxis.clone().applyQuaternion(direction),.43*(clampAt(352,373)-clampAt(414,442)))

 if(kind==='flank')pivot.x+=1.45*(clampAt(590,629)-clampAt(659,696))
 if(kind=='hip')pivot.x+=.405*(clampAt(580,610)-clampAt(637,675))

 if(label==='sole2')pivot.z-=1.06*(clampAt(337,361)-clampAt(559,624))+.69*(clampAt(478,499)-clampAt(520,549))+1.26*(clampAt(562,585)-clampAt(607,637));if(label==='sole2')pivot.x+=.657*(clampAt(522,552)-clampAt(598,651))

 if(label==='sole'){

 let detour=clampAt(528,608)-clampAt(727,817)

 let sideStep=clampAt(548,623)-clampAt(730,816)

 pivot.add(new V(.68*sideStep,-1.607*detour,0).applyQuaternion(rot))

 }

 

 if(kind==='shoulder'){

 let sweep=clampAt(471,529)-clampAt(976,1060)

 pivot.x+=.72*sweep+.28*clampAt(1490,1535)-.395*(clampAt(640,681)-clampAt(1120,1220))+.41*clampAt(1495,1540)

 pivot.z-=1.65*clampAt(1490,1522);pivot.y+=.41*(clampAt(570,605)-clampAt(872,935))+.67*clampAt(1494,1522)+.25*(clampAt(630,661)-clampAt(680,730))+.42*(clampAt(951,980)-clampAt(1011,1050))+.77*(clampAt(1090,1130)-clampAt(1180,1230))+.24*(clampAt(630,661)-clampAt(1164,1205))+.26*clampAt(1480,1506)+.43*clampAt(524,551)+.21*(clampAt(846,879)-clampAt(1040,1101))+.16*clampAt(1485,1535)

 pivot.z+=.416*(clampAt(851,906)-clampAt(972,1014))-.41*(clampAt(990,1027)-clampAt(1140,1230))+.436*clampAt(1482,1520)

 pivot.z+=.375*sweep+.37*clampAt(1480,1537)

 pivot.y+=.31*(clampAt(481,515)-clampAt(638,681))

 }

 if(kind==='collar'){
 if(c>1){
 pivot.y+=1.85*(clampAt(559,616)-clampAt(687,733));pivot.z-=1.26*(clampAt(579,636)-clampAt(740,807))
 pivot.x+=.66*(clampAt(540,620)-clampAt(682,758))
 }else{
 pivot.z-=1.04*(clampAt(675,723)-clampAt(779,832))
 pivot.y+=.0*(clampAt(674,716)-clampAt(764,818));pivot.x+=.735*(clampAt(590,691)-clampAt(750,815))
 }
}
 if(kind==='chest'){
 let w=[0,.59,.45]
 pivot.addScaledVector(new V(...w),(.49+.51*clampAt(316,352))*(1-clampAt(479,517)))
 }
 if(intro39>0){
 direction.slerp(from,intro39)
 pivot.lerp(hingeStart,intro39)
 }
 for(let {m,angle,R,trim,cover,rim40} of sectors){
 {
 let retract=1-intro39
 trim.position.set(0,0,R-4.48)
 if(rim40)trim.position.set(0,0,0)
 for(let part of trim.children){
 if(part.userData.slide)part.position.copy(part.userData.slide).multiplyScalar(cover?0:clampAt(.12,.94,retract))
 else if(part.name==='Hip return')part.rotation.y=-.59*clampAt(365,433,shellFrame52)
 }
 if(cover)trim.position.z+=.067
 else if(!rim40)trim.position.z-=(kind==='flank'?.043:.09)*retract
 }

 if(kind!=='hip'||m!==sectors[3].m)m.position.set(0,0,-rad)
 if(kind==='flank'){
   // Keep the lands clear during rotation, then seat along the common normal.
   const settle=clampAt(472,480)
   const lift=(R-sectors[4].R)*(.46*(clampAt(340,367)-settle)+.105*(settle-clampAt(485,504)))
   m.position.add(new V(0,0,lift).applyQuaternion(m.quaternion))
 }
 if(intro39>0){
 m.quaternion.slerp(new Q().setFromAxisAngle(rotationAxis,angle),intro39)
 // Lift the three pauldron panels radially before the wrist and iris pass.
 const rise=kind==='shoulder' ? 4.48-R+(.925*clampAt(289,320,shellFrame52)) : 4.48-R
 let shift=new V(0,0,rise)
 m.position.lerp(shift.applyQuaternion(m.quaternion).add(center),intro39)
 }
 }

 // Give the mirrored edges room while their radial stacking planes separate.
 if(['sole','calf','back','collar'].includes(kind)){
  const open=1-intro39
  const pole=kind==='sole'||kind==='collar'
  const fan=clampAt(289,317,shellFrame52)*(1-clampAt(338,420))
  const lift=pole?(count===5?.42:.26):.19
  for(const {m} of sectors)m.position.add(new V(0,0,fan*lift).applyQuaternion(m.quaternion))
  if(kind==="back"){
   pivot.add(new V(0,0,fan*lift).applyQuaternion(direction))
   for(const {m} of sectors)m.position.z-=fan*lift
  }
  pivot.x+=(pole?.116:.055)*open*(1-clampAt(kind==='calf'?483:453,kind==='calf'?529:480))
  if(pole && count===3){
   // Leave the three-panel polar cap below the five-panel stack
   // until their corners have cleared each other on the return.
   const lower=kind==='sole'?.14*clampAt(397,415)+.86*clampAt(423,464)-clampAt(489,524):0
   pivot.y+=Math.sign(c)*(.71*fan+lower)
  }
 }
 if(kind==='back'){
 pivot.add(new V(0,0,1.68*(clampAt(343,390)-clampAt(465,514))).applyQuaternion(direction))
 pivot.z-=1.195*(clampAt(451,523)-run)
 }
 if(kind==='collar')pivot.z-=1.195*(clampAt(603,664)-run)
 if(flip){
  // Separate the halves tangentially before rolling the panels over.
  const lead=clampAt(289,308,shellFrame52)-clampAt(332,359,shellFrame52)
  const travel=2-intro39
  pivot.x+=.038*lead*travel
  if(kind==='shin')pivot.x+=.155*travel*(clampAt(326,350,shellFrame52)-clampAt(506,570))
  pivot.y+=(kind==='shin'?-.032:.032)*lead*travel
 }
 if(kind==='sole')pivot.y-=.995*(1-clampAt(473,573))*(1-intro39)
 if(kind==='sole')pivot.y-=.42*(clampAt(314,340,shellFrame52)-clampAt(359,397))
 if(kind==='calf')pivot.z-=.95*(clampAt(298,325,shellFrame52)-clampAt(352,392))
 if(kind==='calf')pivot.y-=1.45*(clampAt(488,521)-clampAt(641,709))
 if(kind==='flank'){
  // One lateral stroke for all five panels. Keep the release and
  // the subsequent docking offsets on opposite sides of the turnaround.
  const f=shellFrame52
  const release=.08*clampAt(287,297,f)*(1-clampAt(303,316,f))+.64*clampAt(.08,.63,1-intro39)
  const stroke=release+2.60*clampAt(310,360,f)-1.18*clampAt(360,417,f)
  pivot.x+=stroke-.52*clampAt(462,497)-.76*clampAt(477,491)-.78*clampAt(540,587)
  pivot.x+=.975*(clampAt(457,489)-clampAt(600,644))
 }
 if(kind==='shin')pivot.y-=.52*(clampAt(466,498)-clampAt(549,569))
 if(kind==='hip')pivot.x+=.103*(clampAt(289,301,shellFrame52)-clampAt(333,351))
 if(kind==='hip')pivot.x+=.695*(clampAt(316,331)-clampAt(342,365))+.74*(clampAt(380,408)-clampAt(447,466))
 if(kind==='hip'){pivot.y-=.88*(clampAt(489,519)-clampAt(578,611));pivot.x+=.82*(clampAt(435,460)-clampAt(478,510))}
 if(kind==='shoulder'){
 let lift46=1.61*(clampAt(317,347)-clampAt(362,405))+1.55*(clampAt(363,393)-clampAt(467,501))+.69*(clampAt(561,590)-clampAt(646,692))
 let plate46=sectors[2].m
 pivot.add(new V(0,0,lift46).applyQuaternion(plate46.quaternion).applyQuaternion(direction))
 }
 if(kind==='back'||kind==='collar'){
  let lift49=.61*clampAt(.15,.92,1-intro39)*(1-clampAt(330,360))
  pivot.add(new V(0,0,lift49).applyQuaternion(sectors[0].m.quaternion).applyQuaternion(direction))
 }
 if(kind==='collar'||kind==='chest'||kind==='flank'){
 const spread48=clampAt(316,367)-clampAt(454,509)
 pivot.add(new V(0,0,spread48*(kind==='collar'?1.29:.77)).applyQuaternion(sectors[0].m.quaternion).applyQuaternion(direction))
 if(kind==='chest')pivot.addScaledVector(new V(Math.sin(.232),0,Math.cos(.232)),.94*(clampAt(1482,1512)-clampAt(1534,1574)))
 }
 if(kind==='shoulder'){
  const turn50=clampAt(915,1100)*(1-clampAt(1468,1525))
  const q50=new Q().setFromAxisAngle(zAxis,-.62*turn50)
  pivot.sub(out).applyQuaternion(q50).add(out)
  pivot.x+=.19*turn50
  pivot.z-=.06*turn50
  direction.premultiply(q50)
 }
 if(kind==='wrist'){
   direction.copy(endQ)
   sectors[0].m.position.set(0,0,-rad)
   pivot.copy(endPivot)
 }
 carriage.position.copy(pivot).sub(pos.copy(bearing).applyQuaternion(direction))

 if(kind==='shoulder'){
  // One transverse hinge drives both the seat and the attached armour.
  const approach=clampAt(589,659)
  const bed=r.pauldronBed
  bed.parent.rotation.z=-.86*clampAt(1462,1490)
  bed.updateWorldMatrix(true,false)
  const socket=invSide.clone().multiply(bed.matrixWorld)
  const aim=new Q().setFromRotationMatrix(new T.Matrix4().extractRotation(socket))
  aim.multiply(new Q().setFromAxisAngle(xAxis,-pi/2))
  const normal=zAxis.clone().applyQuaternion(aim)
  const dock=new V().setFromMatrixPosition(socket).addScaledVector(normal,rackDepth+.0002)
  direction.slerp(aim,approach)
  carriage.position.lerp(dock,approach).addScaledVector(normal,1.95*approach*(1-approach))
  const pulse=(a,b)=>clampAt(a,a+4)-clampAt(b-5,b)
  const power=Math.max(pulse(321,351),pulse(364,404),pulse(456,481),
    pulse(503,530),pulse(564,603),pulse(607,626),pulse(637,658))
  for(const jet of assembly.jets){
    jet.visible=power>0
    jet.scale.set(Math.sqrt(power),power*(.93+.07*Math.sin(current*1.6)),Math.sqrt(power))
  }
 }
 carriage.quaternion.copy(direction)

 if(flip)pivot.copy(carriage.position).addScaledVector(zAxis.clone().applyQuaternion(direction),-depth*.5)

 if(kind==='collar'){

 let upper=c<1

 let p29=r.dock29.parent.localToWorld(new V(upper?-.235:.54,upper?.39:-.95,.088))

 if(!upper)behind.x-=.62*(1-clampAt(464,547))

 behind.lerp(side.worldToLocal(p29),clampAt(464,551))

 }



 if(kind==='flank')behind.set(.54,-.915,.096).applyMatrix4(world)

 if(kind=='sole'){

 let seat=label=='sole'?new V(0,-.817,.54+bearing.y):new V(1.068,-.042+bearing.y,.451)

 behind.copy(seat.applyMatrix4(world))

 }

 if(kind==='back'){
   behind.copy(assembly.backBase.position)
   const mount=assembly.backMount,skin=mount.parent
   pivot.copy(mount.position).applyQuaternion(skin.quaternion).add(skin.position)
     .applyQuaternion(carriage.quaternion).add(carriage.position)
 }
 assembly.span17=behind.distanceTo(pivot)

 if(kind==='back'){
   rail(behind,pivot,assembly.backBase.quaternion,carriage.quaternion.clone().multiply(assembly.backMount.parent.quaternion))
 }else if(rail)rail(behind,pivot,rot,direction)

 if(kind=='shoulder')end.y+=.344*(clampAt(645,681)-clampAt(930,1000))+1.07*clampAt(1493,1512)

 if(couple35)couple35(end,endQ)
 assembly.seatError=carriage.position.distanceTo(end)

 })

 }

 const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],nX=[-1,0,0],nZ=[0,0,-1]

 pack('wrist',0,.366,-.172,.172,1,cap,[0,0,0],Y,X,271,366,.365,.045)

 pack('chest',0,.488,.186,.736,1,breast,[1.436,2.05,1.245],[.972,0,-.235],[0,1,0],283,545,.435,.476)

 pack('shoulder',.488,1.936,.186,.736,3,arm,[.632,1.155,.088],X,nZ,237,562,.487)

 pack('flank',.366,1.642,-.186,.186,5,leg,[1.282,-.915,.096],nZ,Y,258,699,.61)

 pack('shin',0,.388,-.186,-.655,1,shin,[0,-1.947,1.179],X,Y,383,639,.477,.387)

 pack('hip',.388,1.936,-.186,-.655,4,leg,[.143,-.669,-1.24],nX,Y,364,711,.214)

 pack('back',1.936,pi,0,.736,3,trunk,[.971,1.657,-3.141],nX,Y,288,562,.114)

 pack('calf',1.936,pi,0,-.655,3,shin,[0,-1.927,-1.59],nX,Y,367,909,.41)

 pack('collar',0,pi,.736,1.151,5,trunk,[1.148,2.387,-4.246],nX,Y,270,747,.51)

 pack('sole',0,pi,-.655,-1.151,5,foot,[0,-1.407,.54],X,Z,249,963,.88)

 pack('collar',0,pi,1.151,1.5702,3,trunk,[1.134,.257,-4.139],nX,Y,238,897,.74)

 pack('sole',0,pi,-1.151,-1.5702,3,foot,[1.58,-.042,-.05],nZ,Y,208,751,.824)

}

function travel(a,b,t=current){

 let u=Math.max(0,Math.min(1,(t-a)/(b-a)))

 return u<.18?u*u/.3276:(u-.09)/.91

}

function clampAt(a,b,t=current){

 let u=Math.min(1,Math.max(0,(t-a)/(b-a))),r=.22

 return u<r?u*u/(2*r*(1-r)):u>1-r?1-(1-u)**2/(2*r*(1-r)):(u-r/2)/(1-r)

}

function recoil(a,t=current){let x=t-a;return x<0||x>=5?0:Math.sin(x*pi*.5)*Math.exp(-.64*x)}

head.scale.setScalar(.847)

for(let b of trunk.children.filter(m=>m.name=='Breastplate')){b.scale.x=Math.sign(b.scale.x)}

const anchors=[[90,728],[194,858],[316,1010],[367,1074],[438,1164],[487,1227],[561,1317],[657,1437],[747,1550],[843,1670],[918,1763],[1008,1876],[1125,2023],[1187,2100],[1280,2217],[1308,2252],[1372,2330],[1400,2374],[1422,2402],[1478,2465],[1513,2509]]

function clock6(n){

 let i=anchors.findIndex(a=>a[0]>=n)

 if(i<=0)return i===0?728:2509

 let [a,b]=anchors[i-1],[c,d]=anchors[i];return b+(d-b)*(n-a)/(c-a)

}

let hardwareCount=0

const mechBox=new T.BoxGeometry(1,1,1),mechAxle=new T.CylinderGeometry(.5,.5,1,10).rotateX(pi*.5)

const steel11=new T.MeshStandardMaterial({color:0xffffff,metalness:.45,roughness:.408})

function kit(part,name){

 let jobs=[[],[]]

 function piece(x,y,z,w,h,d,col,rot=new Q(),type=0){

 let m=new T.Matrix4().compose(new V(x,y,z),rot,new V(w,h,d))

 jobs[type].push([m,col])

 }

 function finish(){

 for(let i=0;i<2;i++){

 let list=jobs[i];if(!list.length)continue

 let batch=new T.InstancedMesh(i?mechAxle:mechBox,steel11,list.length)

 batch.name=name;hardwareCount+=list.length

 for(let k=0;k<list.length;k++){batch.setMatrixAt(k,list[k][0]);batch.setColorAt(k,new T.Color(list[k][1]))}

 part.add(batch)}

 }

 return {piece,finish}

}

for(let panel of panels){

 let {kind,m,R,n}=panel,{piece,finish}=kit(m,'Machined seam components'),p=m.geometry.attributes.position

 for(let rev of (kind=='chest'||kind=='shin'?[0,1]:[0])){

 let outer=new V()

 let at=(i,j)=>new V().fromBufferAttribute(p,n*rev+(kind=='wrist'?25:21)*j+i)

 function fix(i,j,w,h,D1,offset,col,type=0){

 let loc=at(i,j),dx=at(i+1,j).sub(at(i-1,j)).normalize(),dy=at(i,j+1).sub(at(i,j-1)).normalize()

 let z=dx.clone().cross(dy).normalize()

 if((z.z<0)!==!!rev)z.negate()

 let y=z.clone().cross(dx)

 let q=basis(dx,y)

 loc.addScaledVector(z,offset)

 piece(...loc.toArray(),w,h,D1,col,q,type)}

 for(let i of (kind==='wrist'?[2,22]:[1,19]))for(let j of (kind==='wrist'?[2,6,9,14,18]:[1,3,7,11,13])){

 let radius=panel.tag.endsWith('2')?.018:.031

 fix(i,j,radius*1.67,radius*1.67,.009,.001,N,1)

 fix(i,j,radius,radius,.012,.009,B,1)

 fix(i,j,radius*.683,.005,.004,.016,K)}

 for(let j of [1,13])for(let i of [4,10,16]){

 let w=at(i+1,j).distanceTo(at(i-1,j))*.732

 fix(i,j,w,.036,.012,.004,N)

 fix(i,j,w*.84,.015,.008,.012,kind=='hip'||kind=='back'?B:G)

 }

 if(!['wrist','shin','chest'].includes(kind)){

 for(let j of [4,10])for(let i of [3,17]){

 let w=at(i+1,j).distanceTo(at(i-1,j))*.856

 fix(i,j,w,.107,.011,.003,K)

 for(let k=-2;k<=2;k++){

 let v=at(i,j),d=at(i,j+1).sub(v).normalize(),u=at(i+1,j).sub(v).normalize(),norm=u.clone().cross(d)

 if(norm.z<0)norm.negate()

 v.addScaledVector(d,k*.019).addScaledVector(norm,.012)

 piece(...v.toArray(),w*.905,.009,.009,D,basis(u,norm.cross(u)))}

 }}

 }finish()

}

const ducts=[],muscleHub13=[]

for(let [si,r] of rigs.entries()){

 let s=si?1:-1

 let hinge=group(trunk,'Forearm transport yoke')

 hinge.scale.x=s

 for(let k=0;k<1;k++){

 let rootPlate=group(hinge,'Interlocking rib',.337+k*.663,0,0);rootPlate.scale.setScalar(.76)

 // Local +X is dorsal, +Y points ahead, and +Z outboard.
 let block=new T.Shape([[-.214,-1.0865],[.214,-1.0865],[.2645,-1.036],[.2645,1.036],[.214,1.0865],[-.214,1.0865],[-.2645,1.036],[-.2645,-1.036]].map(v=>new T.Vector2(...v)))
 const caps52=[]
 for(let k=0;k<3;k++){
  let y=(k-1)*.622
  let bore=new T.Path();bore.absarc(0,y,.185,0,2*pi,true);block.holes.push(bore)
  let well=group(rootPlate,'Launch cell',0,y,0);well.rotation.z=-pi/2
  function tube(a,b,r,R,c){
   let path=[[r,a],[R,a],[R,b],[r,b],[r,a]].map(v=>new T.Vector2(...v))
   obj(well,new T.LatheGeometry(path,20),c,0,0,0,0)
  }
  tube(-.307,.3155,.151,.184,N)
  tube(.3155,.329,.151,.219,0x986137)
  tube(.329,.344,.15,.201,B)
  rod(well,N,[0,-.3155,0],[0,-.296,0],.184,.184)
  rod(well,0xb2c3d5,[0,-.296,0],[0,.175,0],.119,.119,16)
  rod(well,O,[0,.175,0],[0,.201,0],.119,.115,16)
  rod(well,0xf0d9ad,[0,.201,0],[0,.233,0],.115,.104,16)
  rod(well,0xc44420,[0,.233,0],[0,.334,0],.104,.024,16)
  let leaf=group(rootPlate,'Silo hatch',.355,y,.239)
  let cap=group(leaf,'Hatch face',0,0,-.239);cap.rotation.y=pi/2
  plate(cap,D,0,0,.013,.475,.527,.026,.051)
  plate(cap,0xce5a21,0,0,.033,.389,.444,.014,.043)
  plate(cap,O,0,0,.045,.342,.38,.01,.038)
  for(let v of [-1,1])box(cap,N,0,v*.098,.053,.193,.022,.006)
  plate(cap,N,0,0,-.007,.316,.363,.014,.044)
  plate(cap,B,0,0,-.017,.264,.305,.006,.031)
  for(let v of [-1,1]){
   box(rootPlate,N,.335,y+v*.167,.238,.039,.103,.047)
   rod(leaf,G,[0,v*.11,0],[0,v*.23,0],.027,.027,12)
  }
  rod(leaf,D,[0,-.11,0],[0,.11,0],.029,.029,12)
  caps52.push(leaf)
 }
 let casing=obj(rootPlate,new T.ExtrudeGeometry(block,{depth:.631,curveSegments:10,bevelEnabled:false}),D,-.3155,0,0,24)
 casing.rotation.y=pi/2

 plate(rootPlate,0x495b78,0,.276,.282,.557,1.443,.122,.064)

 plate(rootPlate,N,0,.221,.354,.524,.329,.046,.029)

 plate(rootPlate,O,0,-.789,.3075,.54,.597,.16,.071)

 plate(rootPlate,A,0,-.731,.411,.296,.137,.076,.019)

 for(let j of [-1,1])rod(rootPlate,B,[j*.248,-.49,.371],[j*.248,.859,.371],.035,.034,8,0)

 let {piece,finish}=kit(rootPlate,'Intake guide rails')

 for(let i=0;i<9;i++){

 piece(0,.116+.026*i,.384,.409,.012,.022,B)

 for(let z of [-1,1])piece(z*.191,.412+.06*i,.355,.038,.035,.021,N,new Q(),1)}

 finish()
 const jets48=[]
 for(let axis=0;axis<3;axis++)for(let sign of [-1,1]){
  const dir=new V().setComponent(axis,sign)
  const pos=dir.clone().multiplyScalar([.316,1.086,sign>0?.269:.265][axis])
  if(axis===2&&sign>0)pos.y=-.485; if(axis===0)pos.y=-.944
  const jet=group(rootPlate,'Rib nozzle',...pos.toArray())
  jet.quaternion.setFromUnitVectors(up,dir)
  for(let [lo,hi,w,c] of [[0,.016,.086,N],[.016,.026,.069,G],[.026,.032,.056,K]])rod(jet,c,[0,lo,0],[0,hi,0],w,w,12,0)
  const plume=group(jet,'Exhaust',0,.032,0)
  for(let [w,h,c,o] of [[.061,.69,0x268cff,.52],[.039,.54,0x6edaff,.86],[.024,.392,0xffffff,1]]){
   put(plume,new T.Mesh(new T.ConeGeometry(w,h,10),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending})),0,h*.5,0)
  }
  jets48.push({plume,dir})
 }
 ducts.push({rootPlate,si,k,hinge,jets48,caps52,stand52:trunk.children.filter(v=>v.name==='Collar fin')[si].userData.mount52})

 }

 let {piece,finish}=kit(r.elbow,'Cuff lamellae')

 for(let dir of [-1,1]){

 let rot=new Q().setFromAxisAngle(up,dir*pi/2)

 for(let k=0;k<12;k++){

 piece(dir*(.783+.008*k),-.796-.093*k,-.341,.218,.046,.043,A,rot)

 piece(dir*(.807+.008*k),-.804-.093*k,-.337,.194,.021,.024,G,rot)}

 for(let i=0;i<4;i++){

 let z=.148+i*.141

 piece(dir*.808,-1.549,z,.14,.37,.057,O,rot)

 piece(dir*.837,-1.644,z,.075,.119,.043,G,rot)}

 }

 finish()

 let cam=group(r.elbow,'Coaxial elbow hub',.77,-.027,0)

 for(let [radius,col,x] of [[.422,N,0],[.374,G,.048],[.307,D,.091],[.233,A,.115],[.17,O,.154],[.077,K,.173]])

 rod(cam,col,[x-.046,0,0],[x+.038,0,0],radius,radius,28,0)

 let l=kit(cam,'Radial vanes')

 for(let i=0;i<22;i++){

 let a=2*pi*i/22

 l.piece(.148,.277*Math.cos(a),.277*Math.sin(a),.034,.063,.026,B,new Q().setFromAxisAngle(xAxis,a))

 }l.finish()

 let knee13=group(r.leg,'Knee indexing clutch',.944,-2.409,0)

 knee13.rotation.y=pi/2

 disc(knee13,N,0,0,.018,.39,.035,40)

 let ring=group(knee13,'Drive face')

 disc(ring,O,0,0,.053,.181,.031,24)

 disc(ring,G,0,0,.085,.112,.031,8)

 for(let z=0;z<16;z++){

 let v=pi*z/8

 let pad=plate(ring,z%4?B:G,.281*Math.cos(v),.281*Math.sin(v),.063,.135,.073,.051,.013)

 pad.rotation.z=v

 }

 muscleHub13.push(n=>{ring.rotation.z=2.5*(r.shin.rotation.x-.326)})

 let rotor=group(cam,'Indexed hub')

 for(let j=0;j<12;j++){

 let a=pi*j/6

 let tooth=plate(rotor,j%3?B:G,.128,.273*Math.cos(a),.273*Math.sin(a),.04,.074,.083,.009)

 tooth.rotation.x=a

 }

 muscleHub13.push(n=>{rotor.rotation.x=pi*(.75*clampAt(389,438)+1.5*clampAt(439,487)+.5*clampAt(552,621)+.25*clampAt(660,831))})



}

const arcFlash=fire(core,0,0,.164,1.25,.931)

arcFlash.material.color.setHex(0x3785ff)

function precision11(n){

 for(let {rootPlate,si,k,hinge,jets48,stand52,caps52} of ducts){
 stand52.rotation.x=-pi*.575*(1-clampAt(362,384))
 caps52.forEach((leaf,i)=>leaf.rotation.y=-1.81*clampAt(1210+i*5,1230+i*5))


 let t=clampAt(395+k*3,423+k*4),fold=clampAt(443+k*4,507+k*3)

 hinge.position.set(0,.641+.126*t-.117*fold-.624*clampAt(508,583),.283+2.481*t-2.71*fold)

 hinge.position.z+=1.55*(1-clampAt(399,424))+.42*(clampAt(400,423)-clampAt(450,484))+1.64*clampAt(464,503)-.73*clampAt(715,762)
 hinge.position.z-=.11*clampAt(750,817)+.71*(clampAt(516,550)-clampAt(708,755))
 hinge.position.y+=.74*clampAt(512,597)
 rootPlate.rotation.x=-1.18*(1-t)-.16*t+.14*fold

 rootPlate.position.y=.084*k-.255*(1-t)
 let open45=clampAt(447,477),up45=clampAt(452,493),stow45=clampAt(488,515)
 hinge.position.x=(si?1:-1)*(1.49*open45+.255*up45)
 hinge.position.y+= (2.65-hinge.position.y)*up45
 hinge.position.z=2.67+.69*clampAt(383,422)-.63*clampAt(451,477)-1.91*stow45-.73*clampAt(545,620)
 hinge.rotation.z=(si?1:-1)*1.571*clampAt(471,495)
 rootPlate.rotation.x*=1-up45
 const slide48=clampAt(448,482),roll48=clampAt(486,511)
 hinge.position.x=(si?1:-1)*(1.22*slide48-.64*roll48)
 hinge.position.y=.68+2.24*(1-clampAt(372,402))+.43*(1-clampAt(375,391))+.68*(clampAt(398,406)-clampAt(413,429))+.12*clampAt(414,442)+5.78*clampAt(444,493)-3.01*clampAt(580,623)
 hinge.position.z=3.58+1.80*clampAt(419,448)-6.99*clampAt(491,566)-1.56*(1-clampAt(353,388))+.321*(1-clampAt(361,378))-1.095*(clampAt(397,407)-clampAt(412,432))+.81*(clampAt(444,456)-clampAt(479,495))
 hinge.rotation.set(0,(si?1:-1)*pi*.5*roll48,(si?1:-1)*pi*.5*clampAt(457,484),'YXZ')
 rootPlate.rotation.x=-.075*(1-clampAt(395,434))
 const acc48=(a,b)=>clampAt(a,b,current-3)+clampAt(a,b,current+3)-2*clampAt(a,b)
 let force48=new V((si?1:-1)*(1.22*acc48(448,482)-.64*acc48(486,511)),-2.24*acc48(372,402)-.43*acc48(375,391)+.68*(acc48(398,406)-acc48(413,429))+.12*acc48(414,442)+5.78*acc48(444,493)-3.01*acc48(580,623),1.80*acc48(419,448)-6.99*acc48(491,566)+1.56*acc48(353,388)-.321*acc48(361,378)-1.095*(acc48(397,407)-acc48(412,432))+.81*(acc48(444,456)-acc48(479,495)))
 force48.applyQuaternion(hinge.quaternion.clone().invert());force48.x*=si?1:-1;force48.applyQuaternion(rootPlate.quaternion.clone().invert())
 for(let {plume,dir} of jets48){
 let w=Math.min(1,Math.sqrt(Math.max(0,-force48.dot(dir))*14))
 plume.visible=w>.04
 plume.scale.set(w,w*(.91+.09*Math.sin(current*2)),w)
 }
 }
 arcFlash.material.opacity=clampAt(1116,1125)*(1-clampAt(1158,1169))*(1.262+.142*Math.sin(n*1.35))

}



for(let r of rigs){

 const half=r.leg.parent, slide=group(half,'Hip traverse'),lift=group(slide,'Hip carriage'),pitch=group(lift,'Hip pitch')

 const socket=group(half,'Shoulder carriage'),swing=group(socket,'Shoulder gimbal')

 Object.assign(r,{slide,lift,pitch,socket,swing})

 pitch.add(r.leg);swing.add(r.arm)

 let cap=group(swing,'Shoulder bowl');cap.scale.setScalar(1.023)

 r.crown=cap
 // The paired ears follow the existing flat facet between the two loft vertices.
 const block=group(cap,'Pauldron saddle')
 const edge=y=>(.867+(y+.364)*.03/.429)*Math.pow(Math.cos(pi/20),.57)+.00015
 const inner=y=>dockX+((dockY-y)*Math.cos(dockTilt)-.0723)/Math.sin(dockTilt)
 const axis=new V(.35,-.188,0).applyAxisAngle(zAxis,-dockTilt).add(new V(dockX,dockY,0))
 const {x:cx,y:cy}=axis
 const pivot=group(block,'Pauldron pivot',cx,cy,0)
 const bed=group(pivot,'Landing rail',dockX-cx,dockY-cy,0)
 r.pauldronBed=bed
 bed.rotation.z=-dockTilt
 plate(bed,D,0,-.036,0,.748,.072,.424,.026)
 const axle=group(block,'Acromion axle',cx,cy,0)
 disc(axle,B,0,0,0,.052,.413,24)
 bearingRing(pivot,N,-.103,.0526,.1158,.206,24)
 for(const sign of [-1,1]){
   const cheek=group(block,'Acromion cheek',0,0,sign*.152)
   const web=new T.Shape(),bore=new T.Path()
   web.moveTo(edge(-.337),-.337)
   web.lineTo(cx-.109,cy)
   web.absarc(cx,cy,.109,pi,2*pi,false)
   web.lineTo(inner(-.306),-.306);web.lineTo(inner(.002),.002)
   web.lineTo(edge(.002),.002);web.closePath()
   bore.absarc(cx,cy,.0526,0,2*pi,true);web.holes.push(bore)
   obj(cheek,new T.ExtrudeGeometry(web,{depth:.096,curveSegments:12,bevelEnabled:false}),N,0,0,-.048,24)
   disc(axle,O,0,0,sign*.221,.099,.029,24)
   disc(axle,D,0,0,sign*.245,.072,.019,16)
   disc(axle,G,0,0,sign*.261,.043,.013,6)
   plate(bed,O,0,-.037,sign*.219,.62,.045,.014,.01)
   for(const i of [-1,1])disc(bed,G,i*.247,-.037,sign*.23,.019,.008,8)
 }
 // Replace the blank forward trunnion with a one-to-one elevation dial.
 // The rear flange follows the actual flat facets of the shoulder loft.
 const dial=group(cap,'Shoulder inclinometer')
 const dialRadius=.21016
 const depths=[[-.364,.816],[.065,.832],[.129,.836],[.151,.836],[.191,.831],[.219,.794]]
 const rows=depths.map(([y])=>y).filter(y=>Math.abs(y)<dialRadius)
 for(let i=0;i<=24;i++)rows.push(-dialRadius*Math.cos((.02+.96*i/24)*pi))
 rows.sort((a,b)=>a-b)
 const verts=[],indices=[]
 for(const y of rows){
   const upper=depths.findIndex(([v])=>v>=y)
   const [y0,d0]=depths[upper-1],[y1,d1]=depths[upper]
   const z=(d0+(d1-d0)*(y-y0)/(y1-y0))*Math.cos(pi/20)**.57+.00005
   const x=Math.sqrt(dialRadius**2-y*y),h=verts.length
   verts.push([-x,y,z],[x,y,z],[x,y,.8465],[-x,y,.8465])
   if(h)for(let j=0;j<4;j++){
     const a=h+j,b=h+(j+1)%4
     indices.push(a-4,a,b-4,b-4,a,b)
   }
 }
 const end=verts.length-4
 indices.push(0,1,2,0,2,3,end,end+2,end+1,end,end+3,end+2)
 obj(dial,geo(verts,indices),A,0,0,0,24)
 disc(dial,D,0,0,.8626,.177,.032,36)
 disc(dial,K,0,0,.8857,.157,.014,48)
 bearingRing(dial,B,.8787,.158,.174,.03,48)
 bearingRing(dial,N,.9088,.149,.174,.013,48)
 bearingRing(dial,0xca712d,.9219,.149,.154,.003,48)
 for(let j=0;j<6;j++){
   const a=(j+.5)*pi/3
   disc(dial,B,.19*Math.sin(a),.19*Math.cos(a),.85,.012,.0068,8)
 }
 for(let j=0;j<=12;j++){
   const mark=group(dial,'Elevation tick')
   mark.rotation.z=j*pi/12
   const major=j%3===0
   box(mark,major?G:B,0,major?-.125:-.133,.896,major?.014:.008,major?.035:.018,.0064,0)
 }
 // A single shaft drives the pointer. The central pilot lamp indicates
 // a seated auxiliary cup independently of the elevation reading.
 const needle=group(dial,'Elevation pointer')
 disc(needle,D,0,0,.901,.056,.0164,32)
 disc(needle,G,0,0,.9143,.077,.01,32)
 const tip=new T.Shape([[-.017,-.014],[-.012,-.112],[0,-.14],[.012,-.112],[.017,-.014]].map(v=>new T.Vector2(...v)))
 obj(needle,new T.ExtrudeGeometry(tip,{depth:.005,bevelEnabled:false}),W,0,0,.9194,0)
 disc(needle,N,0,0,.93025,.049,.0115,24)
 disc(needle,B,0,0,.9386,.037,.005,12)
 const pilot=disc(needle,K,0,0,.944,.026,.0056,16)
 pilot.name='Shoulder seat lamp'
 pilot.material=pilot.material.clone()
 pilot.material.emissive.setHex(0x44cdff)

 let pieces=r.arm.children.slice(0,7)

 for(let p of pieces)cap.add(p)

 // Two orthogonal axes meet at the femoral head.

 // Body-mounted transverse runner and sliding nested vertical guides.
 const frame48=group(half,'Pelvic rail bed',1.526,-.475,-.869)
 plate(frame48,D,0,0,0,1.996,.677,.153,.061)
 for(let k of [-1,1]){
  box(frame48,B,0,.228*k,.104,1.942,.051,.055)
  for(let x of [-.926,.926])disc(frame48,G,x,.228*k,.137,.037,.022,8)
 }
 // Two orthogonal ways carry the entire crossbeam, without resizing it.
 const ways=group(half,'Pelvic ways',.362,-.462,-.733)
 box(ways,N,-.045,0,.115,.118,.276,.788)
 for(const h of [-.098,.098])box(ways,B,.032,h,0,.062,.049,.854)
 const saddle=group(ways,'Pelvic saddle')
 box(saddle,D,.088,0,0,.05,.293,.191)
 for(const z of [-.104,.104]){
  box(saddle,B,.092,.3,z,.077,1.16,.052)
  for(const y of [-.244,.844])disc(saddle,G,.092,y,z+.029,.024,.012,8)
 }
 plate(frame48,N,-1.02,0,0,.142,.364,.151,.031)
 for(const z of [-.104,.104])box(frame48,D,-1.012,0,z,.094,.303,.052)
 const fixed48=group(slide,'Hip guide',.324,-.468,-.689)
 plate(fixed48,N,0,0,-.025,.449,1.172,.123,.052)
 for(let k of [-1,1]){
  plate(fixed48,D,.183*k,0,.103,.082,1.14,.167,.021)
  box(fixed48,B,.183*k,0,.191,.055,1.08,.014)
  for(let y of [-.513,.513])disc(fixed48,G,.183*k,y,.2,.027,.015,8)
 }
 const inner48=group(fixed48,'Telescopic channel')
 plate(inner48,B,0,0,.076,.267,1.126,.061,.025)
 for(let k of [-1,1]){
  box(inner48,D,k*.109,0,.146,.039,1.098,.079)
  box(inner48,0xc1692d,k*.109,0,.191,.018,1.069,.009)
 }
 const runner48=group(lift,'Hip roller shoe',.324,0,-.534)
 plate(runner48,N,0,0,0,.164,.382,.082,.025)
 plate(runner48,D,.009,0,.099,.364,.361,.105,.045)
 plate(runner48,O,.017,0,.186,.261,.259,.071,.028)
 for(let k of [-1,1]){
  disc(runner48,D,.177*k,0,.107,.099,.089,20)
  disc(runner48,G,.177*k,0,.161,.057,.023,12)
 }
 // Shaft face runs on a second pair of rollers along the outward side.
 let rim48=group(lift,'Hip runner cheek',.683,0,-.342)
 rim48.position.set(.572,0,-.431)
 plate(rim48,D,0,0,0,.147,.226,.143,.035)
 plate(rim48,O,.022,0,.078,.09,.188,.013,.019)
 disc(rim48,N,.012,0,.09,.056,.012,16)
 disc(rim48,G,.012,0,.102,.037,.012,8)
 plate(runner48,D,.251,0,.008,.189,.229,.116,.023)
 const shaft=group(lift,'Hip axle')
 rod(shaft,N,[-.364,0,0],[.58,0,0],.175,.175,96)
 rod(shaft,N,[.58,0,0],[.647,0,0],.309,.309,28)

 let cheek=group(lift,'Outer bearing',.647,0,0)

 cheek.rotation.y=pi/2

 disc(cheek,B,0,0,.022,.311,.0438,24)

 disc(cheek,K,0,0,.0565,.284,.0248,24)

 let race=group(pitch,'Pitch race',.647,0,0)

 race.rotation.y=pi/2

 disc(race,O,0,0,.086,.236,.034,20)

 disc(race,G,0,0,.117,.148,.028,12)

 disc(race,D,0,0,.146,.098,.03,6)
 for(let j=0;j<10;j++){
 let t=j*pi*.2
 disc(race,j%2?N:G,.192*Math.cos(t),.192*Math.sin(t),.108,.016,.01,8)
 }

 box(race,N,0,.185,.108,.033,.064,.014)

 disc(pitch,N,0,0,.353,.373,.144,24)

 disc(pitch,B,0,0,.445,.324,.04,24)

 disc(pitch,K,0,0,.473,.28,.016,24)

 // Pitch is carried by a transverse bearing block. Two short journals
 // on its front and rear faces give the fork an independent Z axis.
 const block22=group(pitch,'Hip cross bearing')
 const cross=new T.Shape(),bore22=new T.Path()
 for(const [i,[u,v]] of [[-.218,-.165],[-.165,-.211],[.165,-.211],[.218,-.165],
       [.218,.165],[.165,.211],[-.165,.211],[-.218,.165]].entries()){
   if(i)cross.lineTo(u,v);else cross.moveTo(u,v)
 }
 cross.closePath()
 bore22.absarc(0,0,.1754,0,2*pi,true);cross.holes.push(bore22)
 obj(block22,new T.ExtrudeGeometry(cross,{depth:.424,curveSegments:48,bevelEnabled:false}),D,-.212,0,0,25).rotation.y=pi/2
 const abduct=group(pitch,'Hip abduction')
 const yoke22=group(abduct,'Femoral load fork')
 for(const k of [-1,1]){
   const journal=group(block22,'Hip cross pin')
   const ear=group(yoke22,'Femoral cheek')
   journal.rotation.y=ear.rotation.y=k>0?0:pi
   disc(journal,B,0,0,.2495,.119,.0628,96)
   const cheek=new T.Shape(),bore=new T.Path()
   cheek.moveTo(-.171,-.3839);cheek.lineTo(-.198,-.261)
   cheek.lineTo(-.182,0);cheek.absarc(0,0,.182,pi,0,true)
   cheek.lineTo(.198,-.261);cheek.lineTo(.171,-.3839);cheek.closePath()
   bore.absarc(0,0,.1194,0,2*pi,true);cheek.holes.push(bore)
   obj(ear,new T.ExtrudeGeometry(cheek,{depth:.0626,curveSegments:24,bevelEnabled:false}),N,0,0,.2182,28)
   if(k<0){
     disc(journal,N,0,0,.292,.15,.022,24)
     disc(journal,O,0,0,.308,.106,.01,16)
     disc(journal,D,0,0,.32,.07,.014,6)
   }
   for(const s of [-1,1]){
     const rib=group(ear,'Fork rib')
     rib.scale.x=s
     const path=new T.Shape([[.09,-.38],[.104,-.364],[.183,-.333],[.201,-.346],[.171,-.383]].map(a=>new T.Vector2(...a)))
     obj(rib,new T.ExtrudeGeometry(path,{depth:.106,bevelEnabled:false}),D,0,0,.2809,24)
     disc(rib,G,.149,-.363,.391,.014,.008,8)
   }
 }
 const spindle=group(abduct,'Femoral swivel housing')
 spindle.rotation.x=pi/2
 // The lower race belongs to the twisting thigh and inherits its scale.
 // The centre pin is retained by a head between the cheeks.
 bearingRing(spindle,D,.384,.145,.337,.023,48)
 bearingRing(spindle,B,.407,.145,.38,.021,48)
 const rotor=group(r.leg,'Femoral swivel')
 rotor.rotation.x=pi/2
 disc(rotor,D,0,0,.3469,.167,.036,32)
 disc(rotor,N,0,0,.4174,.137,.1048,48)
 bearingRing(rotor,O,.4072,.1371,.353,.031,48)
 bearingRing(rotor,N,.4383,.1371,.357,.0316,48)
 for(let j=0;j<16;j++){
   const key=group(rotor,'Swivel key')
   key.rotation.z=j*pi/8
   box(key,j%4?B:G,0,.36,.453,.046,.0058,.02,0)
 }
 const dialFrame=group(abduct,'Hip face')
 dialFrame.scale.copy(r.leg.scale)
 abduct.add(r.leg)
 let dial49=group(dialFrame,'Femoral dial')
 disc(dial49,A,0,0,.478,.239,.035,24)

 disc(dial49,O,0,0,.516,.191,.041,16)

 disc(dial49,G,0,0,.549,.113,.025,8)

 disc(dial49,D,0,0,.57,.069,.017,6)

 const tab50=group(dialFrame,'Hip pointer');plate(tab50,D,0,-.349,.48,.192,.216,.039,.036)

 plate(tab50,N,0,-.348,.5025,.151,.176,.0058,.024)
 box(tab50,G,0,-.323,.509,.078,.092,.007,0)
 for(const x of [-.046,.046])disc(tab50,B,x,-.406,.508,.014,.005,8)
 // Abduction marks are fixed to the pitch casing. The tab above the
 // swivel follows the fork, independent of the axial rotation keys.
 const marks=group(pitch,'Hip index ring')
 bearingRing(marks,N,.4651,.281,.296,.005,48)
 for(let j=0;j<6;j++){
   const a=j*pi/3
   const mark=group(marks,'Hip index')
   mark.rotation.z=a
   for(const k of [-1,1])box(mark,B,k*.048,.296,.474,.016,.029,.007,0)
 }


 for(let j=0;j<6;j++){

 let a=j*pi/3

 disc(pitch,G,.308*Math.sin(a),.308*Math.cos(a),.471,.011,.0118,8)

 }

 // The shoulder cap follows elevation, the humerus twists in its own race.

 rod(cap,N,[0,-.533,0],[0,-.829,0],.646,.573,32)

 for(let [y,c,rad] of [[-.566,0x964323,.681],[-.625,B,.628],[-.781,G,.604]]){

 rod(cap,c,[0,y,0],[0,y-.042,0],rad,rad,32)}

 rod(r.arm,D,[0,-.67,0],[0,-.757,0],.61,.61,32)

 for(let j=0;j<6;j++){

 let a=j*pi/3

 box(r.arm,G,.612*Math.sin(a),-.715,.612*Math.cos(a),.113,.044,.017).rotation.y=a

 }

 for(let k of [-1,1]){

 if(k>0)continue
 let boss=group(cap,'Shoulder trunnion',0,0,k*.808)
 boss.scale.set(.74,.74,1)

 boss.rotation.y=k<0?pi:0

 disc(boss,A,0,0,.012,.284,.077,24)

 disc(boss,N,0,0,.074,.244,.047,24)

 disc(boss,B,0,0,.11,.184,.025,24)

 let turn=group(boss,'Counter race')

 disc(turn,O,0,0,.141,.142,.037,18)

 disc(turn,G,0,0,.169,.087,.019,8)

 box(turn,K,0,0,.183,.096,.025,.01)

 }

 // Twin slotted forks hold the knee pin. Both shoes share the shin axis.
 const fork=group(r.leg,'Knee guide',0,-2.409,0)
 const shoe=group(fork,'Knee slide')
 rod(shoe,N,[-.898,0,0],[.898,0,0],.091,.091,24)
 for(const sign of [-1,1]){
   const rail=group(fork,'Knee slot',sign*.792,0,-.68)
   rail.rotation.y=sign*pi/2
   for(const y of [-.174,.174]){
     plate(rail,D,0,y,0,1.648,.139,.142,.043)
     plate(rail,N,0,y,.079,1.4,.069,.016,.018)
     box(rail,B,0,y,.091,1.26,.023,.008)
   }
   for(const end of [-1,1]){
     plate(rail,D,end*.82,0,0,.082,.28,.14,.021)
     disc(rail,G,end*.82,0,.08,.031,.022,8)
   }
   const hub=group(shoe,'Knee slide cap',sign*.898,0,0)
   hub.rotation.y=sign*pi/2
   disc(hub,N,0,0,.025,.157,.05,20)
   disc(hub,O,0,0,.063,.12,.026,20)
   disc(hub,G,0,0,.085,.061,.02,8)
 }
 // A clevis ties the lower pin to the kneecap instead of leaving
 // the armour cantilevered in space.
 const yoke=group(r.shin,'Shin clevis')
 for(const sign of [-1,1]){
  const x=.44*sign
  rod(yoke,D,[x-.116,0,0],[x+.116,0,0],.168,.168,24)
  plate(yoke,N,x,-.076,.286,.192,.264,.433,.043).rotation.x=.26
  plate(yoke,B,x,-.279,.594,.212,.454,.183,.049)
  plate(yoke,D,x,-.553,.839,.152,.073,.093,.02)
 }
 const dampers=[-1,1].map(sign=>calfDamper(r.shin,r.foot,sign))
 r.align26=()=>{

 // Apply stow offsets before solving the guided knee.
 const compact50=1-clampAt(317,349)
  r.leg.rotation.x-=.27*compact50
  r.shin.rotation.x+=.125*compact50+.365*intro39
  const tuck51=1-clampAt(314,350), toes51=1-clampAt(334,360)
  r.shin.rotation.x-=.275*tuck51+.311*intro39
  r.foot.rotation.x-=.54*toes51+.217*intro39
  r.foot.position.set(0,-3.26+.81*Math.sin(r.foot.rotation.x),.81*(1-Math.cos(r.foot.rotation.x)))
  r.shin.userData.latch()
  for(const solve of dampers)solve()
  r.shin.position.z+=.67*intro39
  r.leg.position.y=Math.min(r.leg.position.y,-.755)+.129*compact50
  r.leg.position.x+=.82*(1-clampAt(382,432))-.08*(1-clampAt(322,350))+.154*(clampAt(375,395)-clampAt(466,504))
  // Open the knee around the lower pin. Compensate at the hip so the
  // stowed foot does not swing out through the planet surface.
  const foldLimit=(176-36*clampAt(361,458))*pi/180
  const unfold=Math.max(0,r.shin.rotation.x-foldLimit)
  const pinBefore=r.shin.position.clone().multiply(r.leg.scale).applyQuaternion(r.leg.quaternion)
  r.shin.rotation.x-=unfold
  if(unfold>0)r.leg.rotateX(unfold)
  // Pivot the guides along the bisector. Pin travel is driven only by flexion.
  const flex=clampAt(.35,2.6,r.shin.rotation.x)
  const stroke=.88+.435*flex
  fork.rotation.x=(r.shin.rotation.x-pi)*.5
  shoe.position.z=-stroke
  r.shin.position.copy(shoe.position).applyQuaternion(fork.quaternion).add(fork.position)
  const correction=pinBefore.sub(r.shin.position.clone().multiply(r.leg.scale).applyQuaternion(r.leg.quaternion))
  correction.multiplyScalar(1-.8*clampAt(570,730))
  r.leg.position.add(correction)
  slide.position.set(r.leg.position.x,0,-.015-.156*compact50-.47*intro39)
  slide.position.z+=correction.z
  frame48.position.z=slide.position.z-.854
  saddle.position.z=frame48.position.z-ways.position.z

 // Engage the axial brake only on the three stationary foot plateaus.
 const hold=clampAt(917,926)-clampAt(1301,1310)+clampAt(1390,1399)-clampAt(1469,1478)+clampAt(1501,1510)
 for(const lug of r.shin.getObjectByName('Ankle fork').children){
  if(lug.name==='Ankle bearing')lug.getObjectByName('Ankle brake').position.z=-.0572-.014*hold
 }
 // Constant-length crossbeam and pivot. The vertical shoe follows the
 // hip centre, with a short inner rail for the lower part of its stroke.
 // The latched calf needs extra clearance under the stowed hip guide.
 const bedY=-.475+.904*(1-clampAt(310,360,shellFrame52))
 frame48.position.y=fixed48.position.y=bedY
 lift.position.y=r.leg.position.y
 inner48.position.y=Math.min(0,lift.position.y-bedY+.355)
 // Factor the solved orientation before adding axial rotation. The knee
 // correction can already contain a small twist during compact poses.
 const hipAngles=new T.Euler().setFromQuaternion(r.leg.quaternion,'XZY')
 pitch.rotation.x=hipAngles.x
 abduct.rotation.z=hipAngles.z
 const toeOut=8*pi/180*(clampAt(932,997)-clampAt(1475,1512))
 r.leg.position.set(0,0,0)
 r.leg.rotation.set(0,hipAngles.y+toeOut,0)

 socket.position.copy(r.arm.position);r.arm.position.set(0,0,0)

 let q=r.arm.quaternion.clone()

 let tw=new Q(0,q.y,0,q.w).normalize()

 swing.quaternion.copy(q).multiply(tw.clone().invert())

 r.arm.quaternion.copy(tw)

 // The humerus points down local Y. Ignore twist and measure the
 // three-dimensional angle to torso down, even in a forward reach.
 needle.rotation.z=Math.acos(T.MathUtils.clamp(1-2*(q.x*q.x+q.z*q.z),-1,1))
 pilot.material.emissiveIntensity=current>=1193?1.65:0

 for(let c of cap.children)if(c.name==='Shoulder trunnion'&&c.position.z<0)c.children[3].rotation.z=(c.position.z>0?-1:1)*Math.atan2(-2*(q.x*q.y-q.z*q.w),1-2*(q.x*q.x+q.z*q.z))

 }

}



let muscle11=[]

for(let si=0;si<2;si++){

 let s=si?1:-1,r=rigs[si],pad=group(trunk,'Articulated side frame')

 pad.scale.x=s

 // Local X runs from the torso toward the shoulder.  The outermost sleeve

 // carries two driven gears. The smaller stages slide inside its open end.

 const drive=group(pad,'Shoulder gearbox')

 let shells=[],wheel=[],count=8,L=.945,step=.031

 // Concentric hydraulic cylinders with annular bores.

 function tube16(parent,cy,cz,outer,inner,color){

 let v=[],ix=[]

 for(let k=0;k<4;k++)for(let j=0;j<24;j++){

 let theta=j*pi/12,rad=k<2?outer:inner

 v.push([k==1||k==2?L/2:-L/2,cy+rad*Math.cos(theta),cz+rad*Math.sin(theta)])

 let f=k*24+j,b=k*24+(j+1)%24,c=(b+24)%96,d=(f+24)%96

 ix.push(f,b,c,f,c,d)

 }

 const sleeve37=obj(parent,geo(v,ix),color,0,0,0,0)
 sleeve37.userData.ink37={cy,cz,outer,L,color}

 }

 for(let i=0;i<count;i++){

 let part=group(drive,i?'Hydraulic bank '+i:'Reduction case')
 if(!i){
 // Bearing block normal to the sleeve axis. The five bores stay open.
 const ports=[[0,0,.319],[.515,.088,.184],[-.515,.088,.184],[.256,-.351,.095],[-.256,-.351,.095]]
 let sh=new T.Shape()
 sh.moveTo(-.57,-.756);sh.lineTo(.57,-.756);sh.lineTo(.57,.756);sh.lineTo(-.57,.756);sh.closePath()
 for(let [y,z,rad47] of ports){
 let hole=new T.Path();hole.absarc(-z,y,rad47+.006,0,2*pi,true);sh.holes.push(hole)
 }
 let carrier=obj(part,new T.ExtrudeGeometry(sh,{depth:.074,bevelEnabled:false,curveSegments:24}),0x394f66,-L/2,0,0,0)
 carrier.rotation.y=pi/2
 for(let [y,z,rad47] of ports){
 let lip=put(part,new T.Mesh(new T.RingGeometry(rad47+.006,rad47+.029,32),materials.get(D)),-L/2-.002,y,z)
 lip.rotation.y=-pi/2
 }
 for(let y of [-.65,.65])for(let z of [-.45,.45])rod(part,B,[-L/2,y,z],[-L/2-.012,y,z],.036,.036,6,0)
 }


 if(!i){

 for(let a of [-1,1]){

 box(part,N,0,a*.7685,0,L,.021,1.186)

 box(part,D,0,0,a*.5825,L,1.516,.021)

 }

 }else{

 // Three isolated cylinders join the same two end castings.

 let j=i-1,polish=[0x354256,0x778ca0,0x9badbb,0x99a9b6,0x8298aa,0x8499a9,0x788c9d][j]

 for(let side of [-1,1]){

 let radius=.184-j*.014

 tube16(part,side*.515,.088,radius,radius-.009,i==1?0xb75624:polish)

 }

 tube16(part,0,0,.319-j*.026,.301-j*.026,i==1?0x283747:0x51687d)

 for(let a of [-1,1])tube16(part,a*.256,-.351,.095-j*.009,.089-j*.009,0xb17c3e)

 }

 shells.push(part)

 }

 let head16=shells[7]

 plate(head16,N,-.508,0,.044,.068,1.366,.813,.022)



 

 let saddle=group(head16,'Swivel yoke',-.542,0,.044)

 plate(saddle,D,-.153,.158,0,.306,.814,.646,.096)

 plate(saddle,N,-.154,.561,0,.305,.248,.496,.035)

 for(let side of [-1,1]){

 disc(saddle,N,-.157,.062,side*.341,.183,.036,24)

 disc(saddle,O,-.157,.062,side*.378,.144,.038,24)

 disc(saddle,G,-.157,.062,side*.407,.084,.02,8)

 disc(saddle,N,-.157,.062,side*.425,.043,.016,6)

 plate(saddle,B,-.151,.386,side*.341,.196,.204,.036,.028)

 }

 let rocker16=group(shells[0],'Floating rocker'),arms16=[]

 function bearing21(parent,x,z0,z1){

 rod(parent,N,[x,0,z0],[x,0,z1],.045,.045,16)

 disc(parent,D,x,0,z1+.012,.086,.024,16)

 disc(parent,G,x,0,z1+.031,.054,.014,8)

 }

 plate(rocker16,N,-.542,0,.617,.135,.276,.283,.027)

 bearing21(rocker16,-.55,.758,.934)

 for(let i=0;i<2;i++){

 let a=group(rocker16,'Crank'),z=.878+.133*i

 let profile=new T.Shape()

 profile.moveTo(0,.094);profile.lineTo(-.52,.094)

 profile.absarc(-.52,0,.094,pi/2,3*pi/2,false);profile.lineTo(0,-.094);profile.absarc(0,0,.094,-pi/2,pi/2,false)

 for(let x of [0,-.52]){

 let bore=new T.Path();bore.absarc(x,0,.049,0,2*pi,true);profile.holes.push(bore)}

 obj(a,new T.ExtrudeGeometry(profile,{depth:.067,bevelEnabled:false,curveSegments:12}),i?O:D,0,0,z-.0335)

 plate(a,i?G:B,-.26,0,z+.039,.287,.076,.01,.017)

 arms16.push(a)

 }

 bearing21(arms16[1],0,.831,1.061)

 let joint16=group(rocker16,'Sliding bearing')

 disc(joint16,D,0,0,.425,.078,.202,16)

 disc(joint16,B,0,0,.539,.081,.026,16)

 bearing21(joint16,0,.552,1.061)

 let part=shells[0]

 plate(part,0x182739,0,0,.636,.931,1.486,.072,.079)

 for(let k of [-1,1]){

 plate(part,O,k*.386,0,.734,.141,1.297,.116,.037)

 plate(part,G,k*.386,0,.807,.078,1.096,.029,.017)

 for(let j=0;j<7;j++)box(part,A,k*.386,-.445+.148*j,.825,.065,.044,.006,0)

 plate(part,D,0,k*.59,.707,.589,.189,.061,.035)

 for(let j=-3;j<=3;j++)box(part,j%2?K:B,.074*j,k*.59,.746,.045,.132,.016,0)

 }

 const teeth=16,R=.213,rb=R*Math.cos(pi/9),tip=R*1.125,base=R*(1-2.5/teeth)

 function flank(t){let a=Math.acos(rb/t);return pi/(2*teeth)-.005+Math.tan(pi/9)-pi/9-Math.tan(a)+a}

 let outline13=[]

 for(let j=0;j<teeth;j++){

 let u=j*2*pi/teeth

 function pt(r,a){outline13.push(new T.Vector2(r*Math.cos(u+a),r*Math.sin(u+a)))}

 pt(base,-flank(rb))

 for(let k=0;k<=7;k++){let r=rb+(tip-rb)*k/7;pt(r,-flank(r))}

 for(let k=7;k>=0;k--){let r=rb+(tip-rb)*k/7;pt(r,flank(r))}

 pt(base,flank(rb))

 }

 let profile=new T.Shape(outline13),bore=new T.Path()

 bore.absarc(0,0,.066,0,2*pi,true);profile.holes.push(bore)

 let teethGeom=new T.ExtrudeGeometry(profile,{depth:.089,bevelEnabled:false,curveSegments:24})

 for(let dir of [-1,1]){

 let gear=group(part,'Involute pinion',0,dir*R,.684)

 obj(gear,teethGeom,dir===1?G:0xc0cedb,0,0,0,38)

 disc(part,D,0,dir*R,.752,.062,.159,40)

 disc(part,G,0,dir*R,.846,.084,.028,8)

 for(let i=0;i<6;i++){let a=pi*i/3;disc(gear,N,.124*Math.cos(a),.124*Math.sin(a),.098,.032,.016,8)}

 wheel.push(gear)

 }

 drive.scale.setScalar(.61);drive.userData.profile=outline13

 // A pair of rigid knuckles share an elbow journal. Both lengths are invariant.

 // End casting bridges the cylinder bank to the fixed journal.
 plate(part,D,.47375,0,0,.0025,1.514,1.14,.001)
 for(const y of [-.54,.54]){
  rod(part,N,[.475,y,.08],[.508,y,.08],.153,.153,16)
  rod(part,B,[.508,y,.08],[.523,y,.08],.115,.115,12)
  rod(part,G,[.523,y,.08],[.537,y,.08],.06,.06,6)
 }
 plate(part,N,.604,0,0,.258,.734,.573,.056)

 plate(part,A,.749,0,0,.029,.631,.492,.013)

 // Fixed journal and coaxial roll bearing. The cross pin is carried by its rotating fork.
 rod(part,D,[.764,0,0],[.897,0,0],.202,.202,24,0)
 rod(part,O,[.79,0,0],[.832,0,0],.212,.212,24,0)
 const roll54=group(pad,'Gearbox roll fork')
 rod(roll54,N,[-.20,0,0],[-.156,0,0],.116,.116,24,0)
 rod(roll54,G,[-.193,0,0],[-.18,0,0],.119,.119,24,0)
 for(let sign of [-1,1]){
  plate(roll54,D,-.081,0,sign*.094,.205,.142,.061,.026)
  disc(roll54,B,0,0,sign*.094,.095,.064,20)
 }
 // A fixed annular T rail and concentric C shoe share the gimbal axis.
 // The shoe wraps both flanges, leaving clearance at the web and tread.
 const guide47=group(r.swing,'Shoulder race',0,.355,0)
 const slide47=group(guide47,'Race carriage')
 function section57(parent,c,profile,sweep=pi){
  const points=profile.concat([profile[0]]).map(([r,y])=>new T.Vector2(r,y))
  const mesh=new T.LatheGeometry(points,sweep===pi?96:10,pi/2-sweep,2*sweep)
  if(sweep!==pi){
   const indices=mesh.index.array,faces=Array.from(indices),last=10*points.length
   for(const [a,b,d] of T.ShapeUtils.triangulateShape(points.slice(0,-1),[])){
    faces.push(a,b,d,last+d,last+b,last+a)
   }
   mesh.setIndex(faces)
  }
  const flat=mesh.toNonIndexed()
  flat.computeVertexNormals()
  obj(parent,flat,c,0,0,0,sweep===pi?0:27)
 }
 // A second pick-up takes the front load to the torso crossmember.
 const fore=group(guide47,'Clavicle carriage')
 const shoes=[[.816,-.1],[.945,-.1],[.958,-.088],[.958,.088],[.945,.1],[.816,.1],
  [.816,.032],[.839,.032],[.839,.0553],[.903,.0553],[.903,-.0553],[.839,-.0553],[.839,-.032],[.816,-.032]]
 section57(fore,N,shoes,.165)
 section57(fore,O,[[.958,-.058],[.969,-.058],[.969,.058],[.958,.058]],.144)
 // Spherical backing shoe, bored to match the shoulder sphere.
 const stud=group(fore,'Clavicle ball',1.185,0,0)
 const backing=group(fore,'Ball backing',1.185,0,0)
 const neck=[new T.Vector2(0,-.216),new T.Vector2(.056,-.216),new T.Vector2(.115,-.191)]
 for(let h=12;h>=0;h--){
   const r=.115*h/12
   neck.push(new T.Vector2(r,-Math.sqrt(.20965**2-r*r)))
 }
 obj(backing,new T.LatheGeometry(neck,48),D,0,0,0,0).rotation.z=-pi/2
 // Machine the exposed, non-bearing face flat. The shoe, the backing
 // and the upper retainer must all remain on the spherical land.
 const faceNormal=new V(.36,.135,-.924).normalize()
 const cutAngle=.802,land=.209*Math.cos(cutAngle)
 const ballLand=obj(stud,new T.SphereGeometry(.209,96,56,0,2*pi,cutAngle,pi-cutAngle),0x37485e,0,0,0,0)
 ballLand.quaternion.setFromUnitVectors(up,faceNormal)
 const cheek=group(stud,'Shoulder end casting')
 cheek.quaternion.setFromUnitVectors(zAxis,faceNormal)
 disc(cheek,N,0,0,land+.001,.209*Math.sin(cutAngle),.002,96)
 plate(cheek,D,0,0,land+.009,.244,.231,.014,.046)
 plate(cheek,N,0,0,land+.019,.225,.211,.006,.04)
 bearingRing(cheek,B,land+.022,.068,.091,.011,32)
 bearingRing(cheek,O,land+.033,.071,.087,.005,32)
 disc(cheek,K,0,0,land+.026,.0678,.008,32)
 disc(cheek,B,0,0,land+.034,.054,.008,6)
 disc(cheek,N,0,0,land+.040,.029,.004,6)
 for(const x of [-1,1])for(const y of [-1,1]){
   disc(cheek,G,x*.079,y*.073,land+.024,.011,.004,8)
   disc(cheek,K,x*.079,y*.073,land+.027,.006,.002,6)
 }
 // The secondary seat opens towards the arm. Short ways leave room
 // for the fork to slide inboard as the rocker tips outboard.
 const cant=26*pi/180, armLength=.288
 const frontZ=.659
 const stay=group(pad,'Clavicle stay',1.7073,2.62,frontZ)
 const head=group(stay,'Clavicle head')
 const rocker=group(head,'Auxiliary rocker')
 const cradle=group(rocker,'Open shoulder cup',0,armLength,0)
 const rail=group(stay,'Socket guide')
 box(rail,D,.059,-.047,0,.118,.018,.25)
 for(const z of [-.134,.134])box(rail,B,.059,0,z,.118,.078,.018)
 // Split the socket into a fixed liner, a captured curved slide and a
 // saddle. The undercut on each side keeps the slide from lifting out.
 const bed=group(cradle,'Shoulder bearing bed')
 const latch=group(cradle,'Shoulder keeper')
 const deg=pi/180
 const seatRadius=z=>Math.sqrt(.20975**2-z*z)
 function arcBlock(parent,color,start,end,profile){
  const pts=[],tri=[],steps=Math.ceil((end-start)/2),m=profile.length
  for(let i=0;i<=steps;i++){
   const a=(start+(end-start)*i/steps)*deg
   for(let j=0;j<m;j++){
    let [r,z]=profile[j]
    if(r===null)r=.248/Math.max(.957,Math.cos(a))
    pts.push([-r*Math.sin(a),-r*Math.cos(a),z])
    const b=i*m+j,c=i*m+(j+1)%m
    if(i)tri.push(b-m,c-m,c,b-m,c,b)
   }
  }
  const cap=profile.map(([r,z])=>new T.Vector2(r??.248,z))
  const last=steps*m
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(cap,[]))tri.push(a,b,c,last+c,last+b,last+a)
  const shape=geo(pts,tri).toNonIndexed()
  shape.computeVertexNormals()
  return obj(parent,shape,color,0,0,0,36)
 }
 const faceRow=(a,b,n)=>Array.from({length:n+1},(_,j)=>{
  const z=a+(b-a)*j/n
  return [seatRadius(z),z]
 })
 arcBlock(bed,B,-49,49,[...faceRow(-.071,.071,16),[.215,.071],[.215,-.071]])
 arcBlock(bed,N,-49,49,[[.2361,-.086],[.2361,-.069],[.2405,-.069],[.2405,.069],[.2361,.069],[.2361,.086],[.244,.086],[.242,.0678],[null,.035],[null,-.035],[.242,-.0678],[.244,-.086]])
 for(const sign of [-1,1]){
  const side=group(bed,'Keeper guide')
  side.scale.z=sign
  arcBlock(side,D,-49,49,[...faceRow(.071,.17,14),[.14,.17],[.19,.146],[.237,.096],[.244,.086],[.2229,.086],[.2229,.0712],[.215,.0712],[.215,.071]])
 }
 // A steel tongue carries a concave nose across the inboard pole.
 arcBlock(latch,O,-51,59,[[.2153,-.071],[.2153,.071],[.223,.071],[.223,.0859],[.2357,.0859],[.2357,-.0859],[.223,-.0859],[.223,-.071]])
 arcBlock(latch,B,49.2,59,[...faceRow(-.071,.071,16),[.2152,.071],[.2152,-.071]])
 // An exposed indexing stripe and two bronze edge bands follow the shoe.
 arcBlock(latch,N,-51,59,[[.23582,-.05],[.23582,.05],[.2385,.05],[.2385,-.05]])
 for(const z of [-.063,.053])arcBlock(latch,G,-51,59,[[.23582,z],[.23582,z+.01],[.2385,z+.01],[.2385,z]])
 for(let a=10;a<59;a+=7)arcBlock(latch,B,a,a+2,[[.2386,-.038],[.2386,.038],[.240,.038],[.240,-.038]])
 // The fork and rocker share a through-pin.
 plate(head,N,-.101,0,0,.106,.075,.246,.012)
 function lug(parent,z,depth,ear){
   const path=new T.Shape(), bore=new T.Path()
   if(ear){
     path.moveTo(-.048,-.037);path.lineTo(.068,-.037)
     path.lineTo(.081,-.024);path.lineTo(.081,.005)
     path.lineTo(.053,.021);path.lineTo(.016,.037);path.lineTo(-.048,.037)
   }else{
     path.moveTo(-.037,.04);path.lineTo(-.037,0)
     path.absarc(0,0,.037,pi,2*pi,false);path.lineTo(.037,.04)
   }
   path.closePath();bore.absarc(0,0,.0211,0,2*pi,true);path.holes.push(bore)
   obj(parent,new T.ExtrudeGeometry(path,{depth,curveSegments:16,bevelEnabled:false}),ear?D:O,0,0,z-depth/2)
 }
 // The outboard heel rests on a crosspiece spanning both fixed cheeks.
 // Its face is perpendicular to the cup axis at the deployed stop.
 const heel=group(head,'Shoulder heel stop')
 heel.rotation.z=-cant
 box(heel,D,.054,.01995,0,.024,.0399,.13598)
 lug(rocker,0,.134,false)
 disc(head,N,0,0,0,.0208,.232,32)
 for(const sign of [-1,1]){
   lug(head,sign*.092,.048,true)
   disc(head,G,0,0,sign*.12,.034,.008,16)
   disc(head,N,0,0,sign*.126,.019,.004,6)
 }
 // The body trunnion stays fixed. Six nested hollow tubes span the
 // distance to the moving journal without changing their lengths.
 const link26=group(pad,'Clavicle brace')
 const ways26=[]
 const anchor26=group(link26,'Brace anchor',1.7673,2.69,-.40)
 box(anchor26,D,-.053,0,0,.014,.108,.132)
 const lug26=group(rail,'Brace bell crank',.06,0,-.175)
 disc(rail,D,.06,0,-.148,.031,.00998,16)
 const end26=group(lug26,'Brace journal',0,0,-.183)
 rod(lug26,N,[0,-.03,0],[0,.03,0],.022,.022,18)
 disc(end26,D,0,0,.0826,.021,.089,16)
 disc(end26,O,0,0,.14395,.022,.0335,16)

 obj(end26,new T.SphereGeometry(.038,20,16),G,0,0,0,0)
 const base26=group(link26,'Brace trunnion')
 obj(base26,new T.SphereGeometry(.046,24,16),B,0,0,0,0)
 const span26=group(link26,'Brace ram')
 for(let j=0;j<6;j++){
   const tube=group(span26,'Brace stage')
   const outer=.044-.004*j
   bearingRing(tube,j===0?N:j%2?B:O,0,outer-.003,outer,.452,24)
   if(j===0 || j===5)disc(tube,N,0,0,j?.45:.002,outer-.0031,.004,24)
   ways26.push(tube)
 }
 const aim26=()=>{
   const load=clampAt(1182,1193)
   lug26.rotation.y=1.36*clampAt(1492,1519)
   const target=end26.position.clone().applyQuaternion(lug26.quaternion).add(lug26.position).applyQuaternion(stay.quaternion).add(stay.position)
   target.lerp(new V(1.7673,2.715,.166),1-load)
   base26.position.copy(anchor26.position)
   const line=target.sub(base26.position),reach=line.length()
   span26.quaternion.setFromUnitVectors(zAxis,line.normalize())
   span26.position.copy(base26.position).addScaledVector(line,.0461)
   for(const [i,tube] of ways26.entries())tube.position.z=i*(reach-.0842-.452)/5
 }
 const resolveStay=()=>{
   latch.rotation.z=-74*deg*clampAt(1193,1209)
   const parked=1-clampAt(1158,1168)
   const deploy=clampAt(1177,1193)
   const angle=cant*deploy
   rocker.rotation.z=-.12*parked-angle
   stay.position.z=frontZ-1.63*(1-clampAt(1160,1181))
   stay.position.z+=.105*(clampAt(1080,1105)-clampAt(1160,1175))
   const center=new V(0,.355,0).applyQuaternion(r.swing.quaternion).add(r.socket.position)
   const a=-xAxis.clone().applyQuaternion(r.swing.quaternion).z,b=zAxis.clone().applyQuaternion(r.swing.quaternion).z
   const az=Math.asin(T.MathUtils.clamp((frontZ-center.z)/(1.185*Math.hypot(a,b)),-1,1))-Math.atan2(a,b)
   const index=clampAt(1079,1108)-clampAt(1479,1496)
   fore.rotation.y=(-1.5-1.44*clampAt(493,618)-.36*(clampAt(770,907)-clampAt(1079,1108))-3.19*(1-clampAt(350,371)))*(1-index)+(az-pi)*index
   const carriageAngle=-2.53+.84*clampAt(1483,1497)-.46*clampAt(1497,1530)
   fore.rotation.y+=(carriageAngle-fore.rotation.y)*clampAt(1481,1483)
   const ball=new V(1.185,0,0).applyQuaternion(fore.quaternion).applyQuaternion(r.swing.quaternion).add(center)
   const lift=clampAt(1100,1120)
   const seat=clampAt(1182,1193)
   // Solve the hinge position from the rotated pivot-to-sphere offset.
   // The centre of the cup follows the ball through the loaded interval.
   stay.position.y=2.54+lift*(ball.y-armLength*Math.cos(angle)-(.115+.027*(clampAt(1168,1176)-clampAt(1179,1182)))*(1-seat)-2.54)

   stay.position.x=1.7073
   head.position.x=.224+deploy*(ball.x-stay.position.x-.224)-armLength*Math.sin(angle)
   // Follow the picked-up shoe as the shoulder leaves its upright pose.
   const flight=clampAt(1477,1481)
   stay.quaternion.identity()
   if(flight){
     const carrier=r.swing.quaternion.clone().multiply(fore.quaternion)
     // Inverse orientation of the carriage at pickup in the body frame.
     const orient=carrier.multiply(new Q(.14497,-.94163,.05853,-.29813).normalize())
     stay.quaternion.slerp(orient,flight)
     head.position.x+=(.165-head.position.x)*flight
     stay.position.copy(ball).sub(new V(head.position.x+armLength*Math.sin(cant),armLength*Math.cos(cant),0).applyQuaternion(stay.quaternion))
   }
 }
 const track=group(guide47,'Shoulder T rail')
 section57(track,N,[[.743,-.123],[.783,-.123],[.799,-.105],[.799,.105],[.783,.123],[.743,.123]])
 section57(track,D,[[.799,-.024],[.847,-.024],[.847,.024],[.799,.024]])
 section57(track,B,[[.847,-.055],[.884,-.055],[.896,-.043],[.896,.043],[.884,.055],[.847,.055]])
 section57(track,K,[[.896,-.024],[.899,-.024],[.899,.024],[.896,.024]])
 section57(track,G,[[.899,-.011],[.902,-.011],[.902,.011],[.899,.011]])
 const shoe=group(slide47,'Captured saddle')
 section57(shoe,N,[[.816,-.103],[.952,-.103],[.962,-.093],[.962,.093],[.952,.103],[.816,.103],
  [.816,.033],[.838,.033],[.838,.064],[.913,.064],[.913,-.064],[.838,-.064],[.838,-.033],[.816,-.033]],.295)
 // Opposed thrust pads bear against both flanks of the fixed T rail.
 // The centre shoe takes radial load. All three ride in the same pocket.
 const tread=group(shoe,'Radial shoe')
 section57(tread,B,[[.9025,-.022],[.9128,-.022],[.9128,.022],[.9025,.022]],.174)
 for(const k of [-1,1]){
  const pad=group(shoe,'Thrust pad',0,k*.0552,0)
  section57(pad,0xba7039,[[.849,0],[.882,0],[.882,k*.0087],[.849,k*.0087]],.258)
  section57(shoe,O,[[.856,k*.103],[.928,k*.103],[.928,k*.112],[.856,k*.112]],.27)
 }
 plate(slide47,D,.9903,0,0,.0564,.228,.382,.024)
 plate(slide47,B,1.046,0,0,.057,.207,.331,.021)
 const peg49=group(slide47,'Race pin')
 rod(peg49,N,[1.074,0,0],[1.159,0,0],.155,.127,16,0)
 rod(peg49,O,[1.159,0,0],[1.178,0,0],.13,.119,16,0)
 rod(peg49,B,[1.178,0,0],[1.218,0,0],.098,.074,16,0)
 put(slide47,new T.Mesh(new T.SphereGeometry(.138,24,18),materials.get(D)),1.335,0,0)
 for(let k of [-1,1]){
  plate(slide47,N,1.024,0,k*.182,.123,.171,.062,.029)
  disc(slide47,G,1.024,0,k*.218,.049,.013,8)
  disc(slide47,N,1.024,0,k*.226,.026,.005,6)
 }
 let clevis=group(pad,'Shoulder clevis'),links14=[]

 for(let j=0;j<2;j++){

 let link=group(clevis,'Folding web')

 for(let k of [-1,1]){

 let z=k*(j?.159:.281)

 // Both cheeks have real through-bores on the common journal.
 const cheek=new T.Shape(),hole=new T.Path()
 const from=j?.3836:.0175
 cheek.moveTo(from,-.093);cheek.lineTo(from+.03,-.122)
 cheek.lineTo(.98,-.122);cheek.absarc(.98,0,.122,-pi/2,pi/2,false)
 cheek.lineTo(from+.03,.122);cheek.lineTo(from,.093);cheek.closePath()
 hole.absarc(.98,0,.0795,0,2*pi,true);cheek.holes.push(hole)
 obj(link,new T.ExtrudeGeometry(cheek,{depth:.089,curveSegments:20,bevelEnabled:false}),j?O:D,0,0,z-.0445,24)
 plate(link,j?G:B,j?.61:.49,0,z+k*.049,j?.421:.67,.154,.009,.028)

 box(link,N,j?.644:.459,.014,z+k*.057,.368,.028,.004)

 }

 links14.push(link)

 }

 for(let i=0;i<2;i++){

 if(i===1){
   // A ball stud at the shoulder replaces the through-pin.
   const seat=group(links14[i],'Ball cup')
   // A concave bronze seat bears against the spherical stud throughout swing.
   const profile=[]
   for(let j=0;j<=10;j++){
    const theta=.46*j/10
    profile.push(new T.Vector2(.1386*Math.sin(theta),.1386*Math.cos(theta)))
   }
   profile.push(new T.Vector2(.079,.146),new T.Vector2(.088,.216),new T.Vector2(0,.216))
   obj(seat,new T.LatheGeometry(profile,28),N,0,0,0,24).rotation.z=-pi/2

   rod(seat,G,[.216,0,0],[.239,0,0],.105,.113,20)
   rod(seat,D,[.239,0,0],[.312,0,0],.114,.127,20)
   plate(seat,N,.347,0,0,.073,.258,.228,.035)
   for(let k of [-1,1]){
    plate(seat,D,.294,0,k*.146,.177,.179,.062,.044)
    disc(seat,O,.278,0,k*.188,.077,.021,16)
    disc(seat,B,.278,0,k*.206,.052,.015,12)
    disc(seat,G,.278,0,k*.219,.031,.011,6)
   }
   continue
 }
 let d=.281

 rod(links14[i],N,[0,0,-.348],[0,0,.348],.061,.061,16)
 for(let k of [-1,1]){
  disc(links14[i],D,0,0,k*d,.124,.092,20)
  disc(links14[i],O,0,0,k*.333,.089,.016,16)
 }

 for(let dir of [-1,1]){

 let cap=group(links14[i],'Clevis pivot',0,0,dir*(d+.071))

 cap.rotation.y=dir>0?0:pi

 disc(cap,N,0,0,0,.082,.022,16)

 disc(cap,G,0,0,.017,.063,.012,12)

 disc(cap,D,0,0,.027,.037,.008,6)

 }}

 let journal=group(clevis,'Elbow bearing')

 for(let k of [-1,1]){

 disc(journal,N,0,0,k*.334,.119,.016,32)

 disc(journal,O,0,0,k*.349,.101,.013,32)

 disc(journal,G,0,0,k*.362,.067,.012,8)}

 disc(journal,D,0,0,0,.076,.652,32)
 bearingRing(journal,N,-.114,.077,.113,.228,32)
 for(const k of [-1,1])bearingRing(journal,B,k*.22-.016,.077,.121,.032,32)


 // A single port on each dorsal cheek. The arm unit stays in one piece.
 const port49=group(pad,'Dorsal port',2.056,1.80,-2.018)
 const collar49=group(saddle,'Docking collar',-.306,.062,0)
 const axial49=(p,x1,x2,r,c,n=24)=>rod(p,c,[x1,0,0],[x2,0,0],r,r,n,0)
 plate(port49,D,-.185,0,0,.254,.661,.54,.081)
 // Recessed female coupling. The annular seating face stays at X=0.
 const flange=group(port49,'Dorsal socket')
 flange.rotation.y=pi/2
 bearingRing(flange,N,-.0579,.137,.251,.023,32)
 bearingRing(flange,B,-.0348,.161,.238,.018,32)
 bearingRing(flange,O,-.0167,.158,.196,.0167,32)
 bearingRing(flange,G,-.0167,.197,.204,.015,32)
 bearingRing(flange,D,-.0348,.122,.159,.008,32)
 disc(flange,K,0,0,-.055,.136,.005,32)
 disc(flange,B,0,0,-.043,.091,.018,12)
 disc(flange,G,0,0,-.027,.064,.014,6)
 disc(flange,N,0,0,-.016,.038,.008,6)
 for(let i=0;i<12;i++){
   const tooth=group(flange,'Socket lug')
   tooth.rotation.z=(i+.5)*pi/6
   box(tooth,i%3===0?G:B,0,.139,-.016,.038,.033,.021)
   disc(tooth,N,0,.221,-.012,.013,.009,8)
   disc(tooth,G,0,.221,-.005,.008,.005,6)
 }
 axial49(collar49,-.078,-.052,.214,N)
 axial49(collar49,-.052,-.037,.194,O)
 axial49(collar49,-.037,0,.176,B)
 for(let k of [-1,1]){
  plate(port49,N,-.054,.286*k,0,.098,.067,.358,.019)
  disc(port49,G,-.054,.286*k,.184,.032,.012,8)
 }
 const jets49=[]
 for(let a=0;a<3;a++)for(let sign of [-1,1]){
  let dir=new V().setComponent(a,sign)
  let pos=[[-.306,-.16,0],[-.151,sign===1?.685:-.249,0],[-.154,.386,.359*sign]][a]
  if(a===0&&sign>0)pos=[.068,-.51,-.296]
  let jet=group(saddle,'Maneuvering port',...pos)
  jet.quaternion.setFromUnitVectors(up,dir)
  for(let [h,m,r,c] of [[0,.027,.09,N],[.027,.04,.082,G],[.04,.047,.061,K]])
   rod(jet,c,[0,h,0],[0,m,0],r,r,12,0)
  let plume=group(jet,'Exhaust',0,.047,0)
  for(let [r,h,c,o] of [[.062,.72,0x268cff,.5],[.043,.54,0x6edaff,.86],[.026,.41,0xffffff,1]]){
   put(plume,new T.Mesh(new T.ConeGeometry(r,h,10),new T.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending})),0,h*.5,0)
  }
  jets49.push({dir,plume})
 }
 let drive13=n=>{

 let end=r.socket.position.clone()

 let tuck=clampAt(540,589),rush=clampAt(1491,1514)

 end.y-=.686*tuck+.278*(clampAt(564,602)-clampAt(636,677))

 end.z+=-.448*clampAt(603,660)-.519*(clampAt(618,637)-clampAt(682,718))+.652*rush

 let start=new V(1.72+.774*(clampAt(388,409)-clampAt(444,479))-.62*clampAt(501,585),.828+.833*clampAt(684,729)-.47*(clampAt(530,588)-clampAt(617,642)),.677-1.147*clampAt(607,647))

 

 let skirt24=1-clampAt(657,716)

 start.x+=(2.24+.45*(1-clampAt(387,414))-start.x)*skirt24

 start.y+=(1.09+.56*clampAt(625,665)-start.y)*skirt24

 start.x+=.44*(clampAt(539,556)-clampAt(597,616));end.x+=1.386*(1-clampAt(391,414))+.65*(clampAt(586,623)-clampAt(655,714))

 let park30=clampAt(642,712)

 end.y+=.654*park30

 start.y+=.707*park30

 end.x+=.377*park30

 start.x+=.296*park30

 end.y+=.29*(clampAt(678,699)-clampAt(706,726));let nose=.923+.233*(1-clampAt(487,539));let lock30=clampAt(625,677)

 let y30=1.96+.08*rush

 let berth30=-1.431+.984*rush

 let origin30=new V(2.028,y30,berth30)

 start.lerp(origin30,lock30)

 end.lerp(new V(3.771,y30,berth30),lock30)

 let bend31=clampAt(355,388)-clampAt(504,540)

 let h31=.22+1.146*bend31

 start.x+=h31-.22+.435*bend31+.74*(clampAt(588,609)-clampAt(636,651));start.z-=.85*bend31

 end.x+=1.19*(clampAt(395,416)-clampAt(505,533))+.22*(clampAt(410,424)-clampAt(433,450))

 let delta=end.clone().sub(start),min=nose+.774

 if(current<371){
 let gap48=min*min-delta.x*delta.x-delta.y*delta.y
 let reach48=Math.sqrt(.5*(gap48+Math.hypot(gap48,.125)))
 start.z=end.z-.5*(delta.z+reach48+Math.hypot(delta.z-reach48,.085))
 }else if(delta.length()<min)start.z=end.z-Math.sqrt(min*min-delta.x*delta.x-delta.y*delta.y)

 delta.copy(end).sub(start)

 let distance=delta.length(),x=delta.normalize(),normal=new V().crossVectors(x,up).normalize()

 let y=new V().crossVectors(normal,x)

 drive.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,normal))

 drive.position.copy(end).addScaledVector(x,-nose-.72*L/2)

 let travel=((1.743-.923)/.72-L)/(count-1)

 let extent=travel*(count-1)

 let deployed=0

 for(let i=1;i<count;i++){

 let t=extent-.012*(count-1)-.846*(i-1)

 let d=.012+Math.max(0,Math.min(.846,t))

 deployed+=d;shells[i].position.x=-deployed

 }

 let reach16=-shells[1].position.x+.18

 let theta16=Math.acos(reach16/1.04)

 arms16[0].position.x=-.55

 arms16[0].rotation.z=-theta16

 arms16[1].position.set(-.55-reach16/2,.52*Math.sin(theta16),0)

 arms16[1].rotation.z=theta16

 joint16.position.x=-.55-reach16



 let phase=(distance-2.179)/R+Math.atan2(x.z,x.x)

 wheel[0].rotation.z=phase;wheel[1].rotation.z=pi/teeth-phase

 drive.userData.travel=travel

 let pivot=drive.position.clone().addScaledVector(x,.747)

 let local47=pivot.clone().sub(r.socket.position).applyQuaternion(r.swing.quaternion.clone().invert())
 const fixed49=port49.position.clone().sub(new V(-.926-deployed,.062,.044).multiplyScalar(.61).applyQuaternion(drive.quaternion)).addScaledVector(x,.747)
 local47.lerp(fixed49.clone().sub(r.socket.position).applyQuaternion(r.swing.quaternion.clone().invert()),clampAt(1444,1479))
 let phi47=Math.atan2(local47.z,local47.x)
 let park48=1-clampAt(327,375)
 phi47=(1-park48)*(.35+(phi47-.35)*clampAt(347,357))+(3.1+.085*intro39)*park48
 
 phi47+=.24*(clampAt(1493,1502)-clampAt(1506,1514))
 slide47.rotation.y=-phi47
 resolveStay()
 aim26()
 let normal47=new V(Math.cos(phi47),0,Math.sin(phi47)).applyQuaternion(r.swing.quaternion)
 let mount47=new V(0,.355,0).applyQuaternion(r.swing.quaternion).add(r.socket.position).addScaledVector(normal47,1.335)
 pivot.lerp(mount47.clone().addScaledVector(normal47,1.06+.083*intro39),park48)
 let push47=Math.max(0,.74+.11*(1-clampAt(333,361))+.109*(clampAt(353,364)-clampAt(370,384))+.09*(clampAt(594,617)-clampAt(630,652))+.308*(clampAt(330,338)-clampAt(374,388))+.13*(clampAt(606,621)-clampAt(638,653))-pivot.clone().sub(mount47).dot(normal47))
 pivot.addScaledVector(normal47,push47)

 let to=mount47.clone().sub(pivot),len=to.length()
 if(len>1.951){len=1.951;pivot.copy(mount47).addScaledVector(to.clone().normalize(),-len)}
 const seat49=clampAt(630,676)
 const contact49=new V(-.926-deployed,.062,.044).multiplyScalar(.61).applyQuaternion(drive.quaternion)
 let target49=port49.position.clone().sub(contact49).addScaledVector(x,.747)
 pivot.lerp(target49,seat49)
 pivot.addScaledVector(new V(.68,-.24,-.52),clampAt(328,340)-clampAt(344,354))
 pivot.x+=.28*(clampAt(631,650)-clampAt(650,676))
 to.copy(mount47).sub(pivot);len=to.length()
 if(len>1.951){len=1.951;pivot.copy(mount47).addScaledVector(to.clone().normalize(),-len)}
 // Stow the shoulder drive along the free sector of the socket.
 drive.quaternion.multiply(new Q().setFromAxisAngle(zAxis,-.5*(1-clampAt(332,350))))
 x.set(1,0,0).applyQuaternion(drive.quaternion)
 drive.position.copy(pivot).addScaledVector(x,-.747)
 const delta49=drive.position.clone().add(contact49).sub(port49.position)
 drive.userData.dockError=delta49.length()
 const accel49=new V()
 for(let [a,b,i,j,k] of [[326,364,1.85,-.61,1.6],[358,398,1,-1.29,0],[395,450,-.54,0,-.38],[518,573,-.66,-1.2,.6],[575,620,-.42,.13,-.28],[610,656,-.96,1.73,-1.7],[650,676,-.6,0,0]]){
  let power=clampAt(a,b,current-3)+clampAt(a,b,current+3)-2*clampAt(a,b)
  accel49.addScaledVector(new V(i,j,k),power)
 }
 accel49.applyQuaternion(drive.quaternion.clone().invert())
 for(let {dir,plume} of jets49){
  let w=Math.min(1,Math.sqrt(Math.max(0,-accel49.dot(dir))*36))*(1-clampAt(670,676))
  plume.scale.set(w,w*(.91+.09*Math.sin(current*2)),w)
 }
 // Resolve roll about the drive shaft, then pitch about the shared cross pin.
 // The forward elbow solution keeps the first bar away from the housing.
 const axis=to.normalize()
 const side=axis.clone().cross(x).normalize()
 const radial=side.clone().cross(axis).normalize()
 roll54.position.copy(pivot)
 roll54.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,side.clone().cross(x),side))
 clevis.position.copy(pivot)

 clevis.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(axis,radial,side))

 let angle=Math.acos(Math.min(1,len/1.96))

 links14[0].rotation.z=angle

 links14[1].position.set(len,0,0)

 links14[1].rotation.z=pi-angle

 journal.position.set(len/2,.98*Math.sin(angle),0)

 clevis.userData.span=len


 }



 muscle11.push(n=>drive13(n))
}
const fixedAxes=[]

for(let a of stacks){

 let lip=group(a.carriage,'Armor liner')

 if(['chest','shin','wrist'].includes(a.kind))continue

 let surf=a.sectors.at(-1).m

 let P=surf.geometry.attributes.position

 let normal=(u,v)=>new V().fromBufferAttribute(P,v*21+u)

 let mid=normal(10,7),h=normal(10,14).distanceTo(normal(10,0)),w=normal(20,7).distanceTo(normal(0,7))

 // The internal frame stays on its original mounting circle.
 if(['back','calf','sole','collar','hip'].includes(a.kind)){
  const depth=a.sectors.at(-1).R
  const span=Math.asin(w/(2*Math.sqrt(4.48**2-mid.y**2)))
  h*=depth/4.48
  w*=depth/4.48*Math.sin(span-.0005)/Math.sin(span)
 }
 let sidewall=group(surf,'Armored return web')

 sidewall.position.copy(mid)

 let offset=surf.userData.wall||.057

 let back=-offset-.043
 if(a.kind==='shoulder'){
  a.jets=rocketRack(sidewall,back-.0686)
 }
 if(a.kind==='calf'||a.kind==='back'){
  const radius=mid.length(), halfDiagonal=Math.hypot(w*.354,h*.378)
  const recess=radius-Math.sqrt(radius*radius-halfDiagonal*halfDiagonal)
  back=Math.min(back,-recess-.095)
  // Key the recessed web to the center of the curved skin.
  if(-back>offset+.065)box(sidewall,N,0,0,(back+.065-offset)/2,w*.22,h*.16,-offset-back-.065)
 }

 if(a.kind==='flank'){
   // Machine the two ribs and flat shoe seat from the actual inner mesh.
   // Use the same triangle diagonal as the shell to preserve clearance.
   function pad(x0,x1,y0,y1,base){
     const vertices=[],faces=[],width=x1-x0+1
     for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
       const v=new V().fromBufferAttribute(P,21*15+21*y+x).sub(mid)
       const j=vertices.length
       vertices.push([v.x,v.y,v.z-.0001],[v.x,v.y,base])
       const edge=(u,v)=>faces.push(u,v,u+1,v,v+1,u+1)
       if(x>x0 && y>y0){
         const h=j-2*width,l=h-2
         faces.push(l,l+2,j,l,j,h,l+1,j+1,l+3,l+1,h+1,j+1)
       }
       if(x>x0 && y===y0)edge(j,j-2)
       if(x>x0 && y===y1)edge(j-2,j)
       if(y>y0 && x===x0)edge(j-2*width,j)
       if(y>y0 && x===x1)edge(j,j-2*width)
     }
     obj(sidewall,geo(vertices,faces),D,0,0,0,24)
   }
   pad(7,13,6,8,-.1391)
   for(const k of [-1,1]){
     pad(4,16,6+3*k,8+3*k,-.178)
     plate(sidewall,N,0,k*.316,-.2001,w*.54,.124,.044,.018)
   }
   continue
 }
 plate(sidewall,0x303a4c,0,0,back,w*.708,h*.756,.137,.05)

 // The rear planet plate carries two fixed shoes between its central ribs.
 if(a.kind==='calf')for(const k of [-1,1]){
   const foot=group(sidewall,'Calf standoff',k*.316206,0,-1.1332)
   const span=back-.0685-foot.position.z
   plate(foot,D,0,0,.046,.254,.198,.092,.027)
   plate(foot,N,0,0,(span+.092)/2,.193,.157,span-.092,.02)
   for(const j of [-1,1])box(foot,O,j*.0985,0,.37,.004,.087,.42)
 }
 if(a.kind==='shoulder')continue
 let brace=kit(sidewall,'Internal rib stack')

 for(let j=0;j<8;j++){

 let y=h*(j-3.5)*.086

 brace.piece(0,y,back-.103,w*.703,.051,.108,j%2?D:N)

 brace.piece(0,y+.018,back-.159,w*.589,.014,.014,B)

 }

 brace.finish()

}



const cams11=[]

function gear11(parent,x,y,z,teeth,unit,color,phase=0){

 let R=teeth*unit/2,base=R*Math.cos(.3491),hi=R+.93*unit,lo=R-1.22*unit

 let inv=r=>{let t=Math.acos(Math.min(1,base/r));return Math.tan(t)-t}

 let tooth=r=>pi/(2*teeth)+inv(R)-inv(r)-.019/teeth

 let pts=[]

 function push(r,a){pts.push(new T.Vector2(r*Math.cos(a),r*Math.sin(a)))}

 for(let k=0;k<teeth;k++){

 let a=2*pi*k/teeth

 push(lo,a-pi/teeth);push(lo,a-tooth(base))

 for(let j=0;j<=4;j++){let r=Math.max(base,lo)+(hi-Math.max(base,lo))*j/4;push(r,a-tooth(r))}

 for(let j=4;j>=0;j--){let r=Math.max(base,lo)+(hi-Math.max(base,lo))*j/4;push(r,a+tooth(r))}

 push(lo,a+tooth(base))}

 let wheel=group(parent,'Pinion '+teeth,x,y,z)

 let sh=new T.Shape(pts)

 obj(wheel,new T.ExtrudeGeometry(sh,{depth:.032,bevelEnabled:false}),color,0,0,0,0)

 disc(wheel,N,0,0,.032,lo*.774,.012,24)

 disc(wheel,B,0,0,.044,lo*.368,.024,12)

 for(let j=0;j<4;j++){let a=j*pi*.5;box(wheel,color,lo*.591*Math.cos(a),lo*.591*Math.sin(a),.043,.63*lo,.021,.012,0).rotation.z=a}

 wheel.rotation.z=phase;return wheel

}

for(let [i,r] of rigs.entries()){

 let house=group(stacks[i*12+1].carriage,'Iris housing',.016,-.047,-.547);house.scale.x=-1

 house.rotation.y=pi

 let center=-.058,cy=-.084

 let profile=new T.Shape([[-.826,-.861],[.677,-.861],[.854,-.696],[.863,.667],[.601,.949],[-.656,.944],[-.810,.784]].map(p=>new T.Vector2(...p)))

 let hole=new T.Path();hole.absarc(center,cy,.461,0,pi*2,true);profile.holes.push(hole)

 // A genuine diagonal slideway between two separate plates. The
 // captive shoes ride in radial slots outside the rotating gear cage.
 const tray=group(house,'Iris pocket')
 const cover=profile.clone()
 for(let k=0;k<4;k++){
   const angle=k*pi/2,slot=new T.Path()
   const coord=(u,v)=>new T.Vector2((u-v)*Math.SQRT1_2,(u+v)*Math.SQRT1_2)
     .rotateAround(new T.Vector2(),angle).add(new T.Vector2(center,cy))
   const corners=[[.47,-.029],[1.004,-.029],[1.004,.029],[.47,.029]]
   slot.setFromPoints(corners.map(p=>coord(...p)))
   slot.closePath();profile.holes.push(slot)
   const post=coord(.62,.375)
   disc(tray,D,post.x,post.y,.121,.029,.028,16)
 }
 for(const [shape,z,depth,color] of [[cover,-.028,.099,N],[profile,.071,.036,B],[cover,.135,.019,0xcad3d8]]){
   obj(tray,new T.ExtrudeGeometry(shape,{depth,curveSegments:36,bevelEnabled:false}),color,0,0,z,27)
 }

 const back50=group(house,'Iris backing')
 plate(back50,N,0,0,-.1675,1.255,1.49,.079,.125)
 for(let y of [-.646,.646]){
  plate(back50,B,0,y,-.17,1.24,.163,.072,.035)
  for(let k of [-1,1])plate(back50,G,k*.497,y,-.17,.082,.176,.076,.016)
 }
 let rim30=group(house,'Inset frame')

 for(let [rear30,depth30,shrink30,col30] of [[-.128,.063,.966,N],[-.065,.037,.989,B]]){

 let wall30=new T.Shape(profile.getPoints().map(p=>p.multiplyScalar(shrink30)))

 let opening30=new T.Path();opening30.absarc(center,cy,.466,0,pi*2,true);wall30.holes.push(opening30)

 obj(rim30,new T.ExtrudeGeometry(wall30,{depth:depth30,curveSegments:36,bevelEnabled:false}),col30,0,0,rear30,24)

 }

 let pod=group(house,'Rotary well',center,cy,0)

 disc(pod,0x162435,0,0,-.022,.454,.053,56)

 let gearA=gear11(pod,-.102,0,.013,24,.0147,B),gearB=gear11(pod,.193,0,.013,16,.0147,0xbe8647,pi/16)

 let lockDisk=group(pod,'Cam plate')

for(let j=0;j<10;j++){

 let t=j*.2*pi

 let sector=group(lockDisk,'Arc shoe')

 sector.rotation.z=t

 plate(sector,j%2?N:D,.385,0,.055,.112,.194,.071,.025)

 box(sector,B,.395,.014,.098,.009,.128,.013,0)

 box(sector,0x243449,.347,-.012,.097,.022,.114,.011,0)

}

for(let j of [-1,1]){

 let guide=group(house,'Guide block',.625,j*.301,.186)

 plate(guide,B,0,0,0,.111,.179,.064,.015)

 for(let i=0;i<4;i++)box(guide,N,0,(i-1.5)*.032,.036,.078,.011,.016,0)

}

for(let j of [0,1,2,3,4,5]){

 let slot=group(house,'Valve slot',-.436+.082*j,-.731,.164)

 plate(slot,N,0,0,0,.065,.108,.021,.009)

 box(slot,B,0,0,.016,.037,.085,.008,0)

}

for(let [x0,y0] of [[-.728,.833],[.507,.789],[.659,-.679],[-.732,-.689],[.473,.433],[-.582,.422]]){

 disc(house,D,x0,y0,.162,.023,.009,8)

 box(house,N,x0,y0,.169,.034,.006,.008,0)}

for(let j=0;j<7;j++){

 let l=group(house,'Surface groove',-.722+j*.21,-.792,.157)

 line(l,D,[0,0,.001],[.101,0,.001],[.125,.041,.001],[.155,.041,.001])

}



 let cage=group(pod,'Rotating carrier')

 let petals=[]

 for(let k=0;k<4;k++){

 let hinge=group(cage,'Quarter hinge')

 hinge.rotation.z=k*pi/2

 const shutter=group(hinge,'Sector',0,0,.1072)
 const v=new T.Shape()
 // A move followed by an arc loses the centre point in Three.js.
 // Draw both radial edges explicitly, including the shared centre.
 v.moveTo(0,0);v.lineTo(.465,0)
 v.absarc(0,0,.465,0,.69,false)
 v.lineTo(.395,.325);v.lineTo(.325,.395)
 v.absarc(0,0,.465,pi/2-.69,pi/2,false)
 v.lineTo(0,0)
 v.closePath()
 obj(shutter,new T.ExtrudeGeometry(v,{depth:.025,bevelEnabled:false}),k%2?0x596f89:0x637a93,0,0,0,26)
 line(shutter,D,[.077,.011,.026],[.077,.171,.026],[.129,.197,.026],[.129,.388,.026])
 const key=group(shutter,'Iris guide shoe',.348,.348,-.018)
 box(key,G,0,0,0,.036,.056,.0358).rotation.z=pi/4

 petals.push(shutter)

 }

 let trim=obj(pod,new T.TorusGeometry(.459,.015,6,72),N,0,0,.154,0)

 plate(house,N,.395,.658,.156,.258,.535,.004,.016)
 for(let j of [-1,1])box(house,B,.395+j*.126,.658,.183,.008,.517,.05)
 let tab=group(house,'Gold slide',.395,.594,.195)

 plate(tab,G,0,0,0,.235,.437,.151,.023)

 plate(tab,O,0,.022,.093,.174,.251,.051,.011)

 for(let j=0;j<3;j++)box(tab,A,.011,.036-j*.039,.123,.126,.013,.008,0)

 let vents=[]

 for(let j=0;j<7;j++){

 let f=box(house,D,-.528+j*.071,.619,.215,.049,.181,.088,0)

 vents.push(f)}

 box(house,K,-.317,.618,.158,.532,.203,.011,0)

 for(let [x,y,w,h] of [[.618,.033,.173,.456],[.591,-.557,.27,.331],[-.629,.271,.139,.326],[-.634,-.583,.172,.366],[.127,.538,.087,.195]]){

 line(house,D,[x-w/2,y-h/2,.157],[x+w/2,y-h/2,.157],[x+w/2,y+h/2,.157],[x-w/2,y+h/2,.157],[x-w/2,y-h/2,.157])

 box(house,B,x,y+h*.25,.158,w*.598,.016,.012,0)}

 line(house,N,[-.816,.396,.158],[.849,.396,.158])

 line(house,B,[.127,.941,.158],[.127,.743,.158],[.206,.694,.158],[.206,.398,.158])

 cams11.push(n=>{

 lockDisk.rotation.z=1.87*clampAt(843,877);let drive=clampAt(844,886)

 gearA.rotation.z=drive*2.313;gearB.rotation.z=pi/16-drive*3.4695

 // The visible cam turns, the four shoes stay keyed to the frame.

 for(let [j,o] of petals.entries()){

 let k=1-clampAt(355+j*3,394+j*3)+clampAt(865+j*3,903+j*3)

 o.position.x=o.position.y=.323*(1-k)

 o.position.z=.1072

 }

 house.position.z=-.604+.09*intro39
 house.position.x=.016+.056*(1-clampAt(330,356,shellFrame52))

 tab.position.z=.303-.069*clampAt(860,882)

 tab.position.y=.619+.084*clampAt(843,860)

 for(let [j,f] of vents.entries())f.rotation.y=-1.211*(1-clampAt(848+j,878+j))

 })

}

let centerBay=group(trunk,'Telescoping sternum',0,2.064,1.967)

// The amber carriage and light well travel through a permanently open portal.
const cassette48=group(centerBay,'Sternum elevator')
for(let k of [-1,1]){
 plate(centerBay,N,k*.404,-.032,-.177,.053,1.992,.112,.014)
 box(centerBay,B,k*.404,-.054,-.115,.019,1.858,.014)
 plate(cassette48,D,k*.354,-.071,-.1,.046,.846,.124,.015)
}
plate(cassette48,D,0,-.035,-.11,.662,1.008,.26,.067)
plate(cassette48,N,0,-.059,.038,.573,.931,.096,.054)
let axle11=group(cassette48,'Central cylinder',0,.014,.098)

rod(axle11,B,[0,-.406,0],[0,.413,0],.112,.112,16)

for(let h of [-1,1]){rod(axle11,D,[0,h*.217,0],[0,h*.326,0],.131,.131,12);box(axle11,R,0,.248*h,.134,.084,.062,.031)}

let lid11=group(cassette48,'Folding sternum cover',0,-.446,.309)

plate(lid11,0x485f78,0,.378,0,.694,.772,.087,.057)

for(let j of [0,1,2])box(lid11,N,0,.109+j*.088,.047,.494,.033,.018)

let cowl11=group(centerBay,'Sliding crest',0,.592,.278)

plate(cowl11,N,0,0,0,.812,.569,.138,.067)
for(const k of [-1,1]){
 // A travelling shoe at the lower corner of the crest follows each upright.
 const bracket=group(cowl11,'Crest runner',k*.404,-.228,0)
 plate(bracket,B,0,0,-.228,.046,.096,.314,.009)
 plate(bracket,N,-k*.029,0,-.052,.104,.091,.038,.012)
}

function crest31(color,pts,z,d){

 let p=new T.Shape(pts.map(v=>new T.Vector2(...v)))

 return obj(cowl11,new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:false}),color,0,0,z,26)

}

for(let k of [-1,1]){

 let wing=(col,p,z,d)=>crest31(col,p.map(([x,y])=>[k*x,y]),z,d)

 wing(0x95a9bb,[[.009,.234],[.313,.234],[.391,.167],[.391,-.035],[.293,-.009],[.182,.101],[.009,.101]],.069,.044)

 wing(0xde8126,[[.01,-.11],[.197,.061],[.383,-.011],[.34,-.127],[.014,-.258]],.069,.051)

 wing(0xffcd73,[[.012,-.164],[.285,-.062],[.328,-.089],[.012,-.219]],.12,.014)

 for(let j=0;j<3;j++)box(cowl11,D,k*(.207+.044*j),.164,.119,.021,.064,.013)

 disc(cowl11,G,.36*k,.123,.125,.021,.026,10)

}

plate(cowl11,K,0,-.035,.132,.404,.184,.056,.076)

plate(cowl11,0x1c576c,0,-.035,.166,.314,.112,.016,.05)

let gem31=plate(cowl11,0x68dbfc,0,-.035,.18,.233,.056,.012,.022)

gem31.material=gem31.material.clone()

cams11.push(n=>gem31.material.emissive.setRGB(.02,.21,.31).multiplyScalar(1+6*(clampAt(903,919)-clampAt(921,946))+3*(clampAt(1158,1169)-clampAt(1172,1198))))

cams11.push(n=>{

 centerBay.position.z=1.328+.548*(clampAt(787,842)-clampAt(925,981))

 axle11.rotation.y=4.628*clampAt(848,879)

 lid11.rotation.x=1.87*(clampAt(779,840)-clampAt(861,897))

 const release48=clampAt(1026,1062)
 cassette48.scale.y=.59; cassette48.position.y=-.687*release48
 cowl11.position.y=.948-.302*clampAt(888,917)+.303*release48-.587*clampAt(1194,1218)

})



const throat11=[]

for(let i=-1;i<=1;i++){

 let p=group(trunk,'Central ram')

 p.scale.set(.532,.41,.51)
 const bed49=group(trunk,'Dorsal slide',i*.444,2.011,-1.654)
 plate(bed49,N,0,0,-.02,.339,1.755,.04,.043)
 for(let sign of [-1,1]){
  box(bed49,B,.132*sign,0,-.058,.043,1.728,.036)
  box(bed49,G,.132*sign,0,-.078,.012,1.627,.005)
 }
 plate(p,D,0,0,-.435,.58,.604,.148,.04)
 const hinge49=group(p,'Heel joint',0,-1.649,.511)
 let shoe=group(hinge49,'Tapered return')
 rod(hinge49,N,[-.312,0,0],[.312,0,0],.078,.078,16)
 rod(hinge49,B,[-.266,0,0],[.266,0,0],.086,.086,16)
 

 let width=i==0?.779:.714

 let lean=i==0?0:-.167*i

 plate(p,0x25374c,0,-.757,.013,.727,1.944,.722,.109)

 plate(p,A,0,-1.483,.108,.762,.383,.769,.063)

 for(let k=0;k<4;k++)box(p,O,0,-1.598+.07*k,.502,.553,.044,.048)

 plate(p,0x394f69,0,1.129,-.013,.691,1.237,.538,.069)

 for(let k=0;k<6;k++)box(p,B,0,1.312+.064*k,.283,.517,.039,.026)

 plate(p,0x293c52,0,.147,0,width,2.663,.597,.076)

 plate(p,0x506581,0,.37,.27,width-.099,1.662,.211,.053)

 plate(p,0x334a65,0,.202,.398,width-.123,.538,.109,.047)

 for(let j=0;j<7;j++){

 plate(p,B,0,.617+.101*j,.393,width-.132,.075,.081,.019)

 box(p,N,0,.597+.101*j,.435,width-.196,.014,.016,0)}

 for(let s of [-1,1]){

 rod(p,K,[s*.297,-.51,.312],[s*.297,1.275,.312],.032,.032,10,0)

 plate(p,D,s*.262,.368,.384,.048,.644,.109,.014)}

 disc(p,K,0,-.002,.468,.109,.064,16)

 disc(p,N,0,-.002,.508,.069,.027,12)

 plate(shoe,O,0,-.348,.036,width-.083,.81,.446,.054)

 plate(shoe,G,0,-.42,.261,width-.131,.547,.064,.025)

 plate(shoe,A,0,-.709,.306,.252,.081,.023,.016)

 throat11.push(n=>{

 // Locked runners never cross the wall, even while the latches rotate.
 const phase49=5*Math.abs(i)
 const raise49=clampAt(368+phase49,418+phase49)-clampAt(470+phase49,538+phase49)
 const lock49=clampAt(742+phase49,830+phase49)
 p.position.set(i*.444,1.987-.051*Math.abs(i)+.184*raise49+.073*lock49,-1.988)
 p.rotation.y=pi
 hinge49.rotation.x=-1.35*(1-clampAt(373+phase49,417+phase49))-.89*clampAt(486+phase49,548+phase49)-.44*lock49
 })
}
for(let side of [-1,1]){

 let bank=group(trunk,'Portal side',0,0,0)

 bank.scale.x=side

 let deck=group(bank,'Light well rail')

 // Captive, overlapping sleeves with fixed lengths and annular bores.
 function strut12(name,x,y,base,length,count,radius){
  const rail=group(deck,name,x,y,base)
  const tubes=[]
  for(let i=0;i<count;i++){
   const r=radius*(1-i*.083)
   const tube=group(rail,'Chest sleeve')
   bearingRing(tube,i%2?B:N,0,r-radius*.064,r,length,16)
   tubes.push(tube)
  }
  return end=>{
   const travel=end-base-length
   for(let i=0;i<count;i++)tubes[i].position.z=travel*i/(count-1)
  }
 }
 const upper=strut12('Amber support',.185,2.495,.7772,.178,7,.044)
 const lower=strut12('Reactor support',.18,2.012,.7772,.178,7,.073)
 const jacks=[1.64,2.42].map(y=>strut12('Sternum jack',.404,y,.9292,.154,8,.025))
 let cover=group(deck,'Amber cover')
 cover.scale.set(1,.81,.52)

 plate(cover,O,0,0,0,.35,.353,.256,.031)

 plate(cover,G,0,0,.132,.327,.299,.041,.012)

 for(let i=0;i<4;i++)box(cover,A,.068,.073-.051*i,.153,.157,.019,.016)

 // Fixed hinge jamb, seated against the .929 bulkhead. Keep the breastplate pocket empty.
 const post=group(bank,'Inner hinge jamb',.472,1.665,.929)
 plate(post,N,0,0,.041,.063,1.161,.082,.012)
 for(let j=1;j<9;j++)box(post,j%3===0?G:B,0,.502-j*.125,.09,.045,.067,.016,0)
 const spindle=group(bank,'Door spindle',.472,0,0)
 rod(spindle,D,[0,1.101,0],[0,2.12,0],.016,.016,12)
 const actuators=[]
 for(const y of [1.087,2.134]){
   const strut=group(bank,'Spindle guide',.472,y,1.0112)
   for(let i=0;i<5;i++){
     const tube=group(strut,'Spindle tube')
     bearingRing(tube,i%2?B:D,0,.036-.005*i,.04-.005*i,.188,16)
     actuators.push([tube,i])
   }
   rod(spindle,B,[0,y-.014,0],[0,y+.014,0],.028,.028,12)
 }
 cams11.push(n=>{
 spindle.position.z=chestPivot(n)
 for(const [tube,i] of actuators)tube.position.z=i*(spindle.position.z-1.0112-.0282-.188)/4
 let reveal=clampAt(1064,1124)-clampAt(1162,1185)

 cover.position.set(.185,2.58,1.031+.676*reveal)
 upper(cover.position.z-.06675)
 lower(core.position.z-.0512)
 for(const drive of jacks)drive(centerBay.position.z-.2332)

 })

}



const knees17=[]

for(let [i,r] of rigs.entries()){

 let base=group(r.shin,'Patella bridge',0,-.344,.963)

 plate(base,N,0,0,.193,1.195,.233,.43,.074)

 rod(base,B,[-.644,0,.413],[.644,0,.413],.084,.084,12)

 let parent=base

 for(let j=0;j<4;j++){

 let width=[1.19,1.23,1.03,.77][j],len=[.296,.349,.263,.212][j]

 let joint=group(parent,'Knee link '+j,0,0,j?0:.413)

 let metal=j==0?0x657e98:j==1?0x8799b0:j==2?0x506881:0x384960

 plate(joint,metal,0,-len*.5,0,width,len-.018,.088,.054)

 if(j!==1){
 let w=(width-.324)/3
 box(joint,0x243144,0,-len*.5,.046,3*w,len-.116,.004)
 for(let k=-1;k<=1;k++)flat42(joint,k*w,-len*.5,.049,w,len-.122,k?metal:0x51637a,.102+.051*(k===0),882+6*j+4*k,k+2)
 }
 let tip=group(joint,'Return',0,-len,0)

 rod(tip,N,[-width*.45,0,0],[width*.45,0,0],.043,.043,10)

 let wings=[]

 for(let side of [-1,1]){

 let p=group(joint,'Cheek',side*width/2,-len/2,0)

 rod(p,N,[0,-len*.37,0],[0,len*.37,0],.038,.038,10)

 plate(p,D,side*.133,0,0,.232,len-.045,.069,.035)

 box(p,j===1?G:B,side*.127,0,.037,.115,.036,.009)

 wings.push([side,p])

 disc(joint,N,side*(width*.5-.092),-len*.5,.05,.034,.017,8)

 disc(joint,B,side*(width*.5-.092),-len*.5,.061,.019,.009,6)

 line(joint,N,[side*.07,-len*.68,.046],[side*width*.22,-len*.68,.046],[side*width*.29,-len*.37,.046])

 }

 if(j==1){plate(joint,K,0,-.123,.055,.512,.101,.028,.024);for(let a of [-1,0,1])box(joint,a?G:O,a*.143,-.123,.073,.111,.042,.015)}

 knees17.push(n=>{

 let t=790+i*15+j*12

 let store=1-clampAt(580,690)



 joint.rotation.x=-((j===0?1.39:.466)*(1-store)+(j===0?.085:1.49)*store)*(1-clampAt(t,t+38))+(j==0?-.148:j===1?.056:.053)*clampAt(t,t+38)

 for(let [side,p] of wings)p.rotation.y=side*(.04+.83*clampAt(864+i*11+j*6,884+i*11+j*6))

 })

 parent=tip

 }

}





const pulses17=[]

{

let c=document.createElement('canvas');c.width=c.height=128

let ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)

for(let [u,v] of [[0,'#ffffff'],[.14,'#ffffffee'],[.38,'#ffffff66'],[1,'#ffffff00']])g.addColorStop(u,v)

ctx.fillStyle=g;ctx.fillRect(0,0,128,128)

let tex=new T.CanvasTexture(c)

function pulse(p,x,y,z,f,w,col){

 for(let [a,b,color,intensity] of [[1,.81,col,.67],[1.18,.09,col,1.2],[.49,.054,0xffffff,1.48]]){

 let m=fire(p,x,y,z,a*w,b*w);m.material.map=tex;m.material.color.setHex(color)

 pulses17.push(n=>{let u=clampAt(f-6,f,n)-clampAt(f+1,f+13,n);m.material.opacity=intensity*u;m.visible=u>0})

 }}

for(let [i,r] of rigs.entries()){

 pulse(r.elbow,0,-2.213,.839,711+94*i,1.95,0x71faff)

 pulse(r.elbow,0,-2.229,0,392+i*5,1.49,0xffac38)

 let joint=r.shin.getObjectByName('Patella bridge').getObjectByName('Knee link 0').getObjectByName('Knee link 1')

 pulse(joint,0,-.123,.09,885+i*13,1.83,0x4cffff)

 pulse(trunk,(i?1:-1)*.484,1.729,2.06,1124+i*3,1.91,0x519fff)

}

}



for(let sign of [-1,1]){

 let brace=group(neck15,'Clavicle return');brace.scale.x=sign

 let jaw=group(brace,'Split neck bearing')

 for(let [rad,ri,y,h,color] of [[.664,.415,2.78,.293,N],[.622,.421,2.993,.096,B],[.561,.418,3.081,.063,0xb96b2c]]){

 let path=new T.Shape()

 path.absarc(0,0,rad,-1.548,1.548,false)

 path.absarc(0,0,ri,1.548,-1.548,true)

 path.closePath()

 let ring=obj(jaw,new T.ExtrudeGeometry(path,{depth:h,curveSegments:20,bevelEnabled:false}),color,0,y-h/2,.292,35)

 ring.rotation.x=-pi/2

 }

 // The two split collar halves ride on the neck hatch guides.
 let collar=group(brace,'Throat shell')
 function race52(r,R,y,h,c){
  let sh=new T.Shape(),a=1.547
  sh.absarc(0,0,R,-a,a,false);sh.absarc(0,0,r,a,-a,true);sh.closePath()
  let m=obj(collar,new T.ExtrudeGeometry(sh,{depth:h,curveSegments:12,bevelEnabled:false}),c,0,y,.292,28)
  m.rotation.x=-pi/2
 }
 race52(.263,.409,3.130,.014,0x596f90)
 race52(.263,.369,3.144,.058,N)
 race52(.263,.383,3.202,.017,0xe5903c)
 race52(.263,.337,3.219,.02,D)
 for(let z of [-.112,.112]){
  box(collar,D,.400364,3.169,.292+z,.11473,.05,.082)
 }
 plate(collar,D,.581,3.235001,.365,.221,.106,.313,.034)
 plate(collar,N,.581,3.234,.533,.159,.063,.023,.014)
 for(let j=0;j<3;j++)box(collar,j===0?G:B,.536+.044*j,3.234,.55,.023,.029,.011)
 cams11.push(n=>{
   let d=doors15[sign>0?3:0].door
   collar.position.set((d.position.x-.769)*.91,0,d.parent.position.z)
 })
 plate(jaw,D,.499,2.882,.802,.828,.33,.281,.073)

 plate(jaw,N,.515,2.885,.95,.632,.207,.039,.032)

 for(let k=0;k<4;k++)plate(jaw,k===0?G:B,.313+k*.13,2.889,.975,.074,.119,.021,.009)

 plate(jaw,0x526681,1.066,2.789,.471,.308,.384,1.029,.08)

 for(let j=0;j<2;j++){

 rod(jaw,j?B:D,[.751,2.842-j*.15,1.01],[1.518,2.842-j*.15,1.01],.069,.069,12)

 rod(jaw,j?A:G,[1.113,2.842-j*.15,1.01],[1.212,2.842-j*.15,1.01],.086,.086,12)

 }

 let flank=group(brace,'Shoulder socket lining')

 // Keep the neck guide behind the horn sweep. The bearing rises on its front face.
 plate(flank,N,.56,1.947,-1.415,.242,1.69,.15,.028)
 box(flank,B,.56,1.96,-1.327,.083,1.59,.026)
 const shoe=group(brace,'Neck bearing shoe')
 plate(shoe,D,0,0,-1.239,.205,.325,.148,.022)
 box(shoe,N,0,0,-1.014,.116,.118,.306)
 cams11.push(n=>{
  const t=clampAt(1147,1178)
  const rise=clampAt(1116,1143)
  jaw.position.set(.446*(1-t)-.36*(1-clampAt(371,415)),-.512*(1-t)-.68*(1-rise),-.536*(1-clampAt(1169,1184)))
  shoe.position.set(.56,2.78+jaw.position.y,0)
  // Extend the slide only as the bearing closes around the neck.
  const tip=jaw.position.z+.292-Math.sqrt(.66**2-(.56-jaw.position.x)**2)
  const beam=shoe.children[1]
  beam.scale.z=(tip+1.165)/.306
  beam.position.z=(tip-1.165)/2
 })

}



let jointView25=0,gearView23=false,drives23=[]

for(let i=0;i<2;i++){

 const src=stacks[i*12+1].carriage.getObjectByName('Iris housing')

 const mount=group(root,'Servo carrier');mount.matrixAutoUpdate=false

 const base=group(mount,'Indexing drive',.19,-.682,.154)

 plate(base,N,.145,0,.012,.544,.25,.024,.035)

 for(let k of [-1,1]){

 plate(base,B,.28,k*.093,.041,.233,.028,.034,.008)

 box(base,G,.346,k*.093,.061,.069,.009,.006,0)

 plate(base,D,.327,k*.047,.049,.148,.025,.05,.006)

 }

 let a=gear11(base,0,0,.026,18,.011,0xe8a048),b=gear11(base,.166,0,.026,12,.011,0x91a6bb)

 disc(a,G,0,0,.091,.024,.018,6)

 disc(b,G,.035,0,.078,.011,.052,12)

 const link=group(base,'Pitman'),shoe=group(base,'Latch')

 plate(link,W,.074,0,.113,.178,.028,.018,.008)

 for(let x of [0,.148]){disc(link,K,x,0,.125,.012,.006,16);disc(link,G,x,0,.13,.007,.005,8)}

 plate(shoe,O,0,0,.058,.084,.059,.066,.009)

 disc(shoe,B,0,0,.097,.013,.013,12)

 drives23.push({src,run(n){

 mount.matrix.copy(root.matrixWorld).invert().multiply(src.matrixWorld)

 let u=clampAt(812,861)+.5*clampAt(862,895)

 a.rotation.z=2*pi*u;b.rotation.z=pi/12-1.5*a.rotation.z

 let x=.166+.035*Math.cos(b.rotation.z),y=.035*Math.sin(b.rotation.z)

 link.position.set(x,y,0);link.rotation.z=-Math.asin(y/.148)

 shoe.position.x=x+.148*Math.cos(link.rotation.z)

 mount.updateMatrixWorld(true)

 }})

}



function draw37({cy,cz,outer,L,color}){
 const gold=color===0xb17c3e||color===0xb75624
 const center=cy===0
 const pal=gold?[0x703319,0xae501f,0xe88b31,0xffc262]:center?[0x18263c,0x2b3f5c,0x506787,0x7991af]:[0x223550,0x425777,0x7993b5,0xb6cae1]
 return new T.ShaderMaterial({
 uniforms:{shape37:{value:new T.Vector4(cy,cz,outer,L/2)},tones:{value:pal.map(c=>new T.Color(c))},edgeTone:{value:new T.Color(gold?0x442023:0x101a30)}},
 vertexShader:`
 uniform vec4 shape37;
 varying vec3 normal37,view37;
 varying vec2 coord37;
 void main(){
 vec4 eye=modelViewMatrix*vec4(position,1.);
 normal37=normalMatrix*vec3(0.,position.yz-shape37.xy);
 view37=-eye.xyz;
 coord37=vec2(position.x, length(position.yz-shape37.xy));
 gl_Position=projectionMatrix*eye;
 }`,
 fragmentShader:`
 uniform vec4 shape37;
 uniform vec3 tones[4],edgeTone;
 varying vec3 normal37,view37;
 varying vec2 coord37;
 float level(float a,float b){float h=clamp(fwidth(a)*.54,.002,.16);return smoothstep(b-h,b+h,a);}
 void main(){
 vec3 n=normalize(normal37),v=normalize(view37);
 float bright=dot(n,normalize(vec3(-.32,.92,.22)));
 vec3 paint=mix(tones[0],tones[1],level(bright,-.52));
 paint=mix(paint,tones[2],level(bright,.09));
 paint=mix(paint,tones[3],level(bright,.72));
 float rim=dot(n,v);
 float edge=1.-level(rim,clamp(.08+fwidth(rim)*.64,.12,.39));
 float gap=shape37.w-abs(coord37.x);
 float joint=(1.-smoothstep(.001,.014,gap))*.52;
 if(coord37.y<shape37.z-.0005)paint=tones[0];
 gl_FragColor=vec4(mix(paint,edgeTone,max(joint,edge)),1.);
 #include <colorspace_fragment>
 }`
 })
}

const coats31=new Map()

function finish31(src,mode){

 if(!src||!src.isMeshStandardMaterial||src===eyes)return src

 let key=src.uuid+mode

 if(coats31.has(key))return coats31.get(key)

 let mat=mode?src.clone():src

 coats31.set(key,mat)

 let params=[

 [.38,.48,.22,0], // enamel

 [.92,.22,.84,1], // polished actuator

 [.74,.32,.57,2], // brass

 [.54,.38,.24,3], // frame

 [.39,.48,.18,4], // face

 [.7,.27,.61,5], // orbit

 [.46,.39,.36,6], // raised plating

 [.16,.77,.05,7] // recess

 ][mode]

 mat.userData.finishIndex=mode;mat.metalness=params[0];mat.roughness=params[1]

 mat.onBeforeCompile=shader=>{

 shader.uniforms.coat31={value:new T.Vector2(params[2],mode)}

 shader.fragmentShader='uniform vec2 coat31;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`

 vec3 nn=normalize(normal),vv=normalize(vViewPosition);

 vec3 ray31=reflect(-vv,nn);

 float up31=dot(nn,normalize(vec3(.45,.84,.37)));

 float L31=dot(nn,normalize(vec3(-.86,.45,.32)));

 float k31=coat31.y, gloss=coat31.x;

 float rimA=1.-clamp(dot(nn,vv),0.,1.);

 vec3 ink31=diffuseColor.rgb;

 float warm=smoothstep(.018,.17,ink31.r-ink31.b);

 float gold31=smoothstep(.18,.52,ink31.g)*warm;

 float value31=max(max(ink31.r,ink31.g),ink31.b);

 vec3 base31=ink31;

 if(k31==1.)base31=mix(ink31,vec3(.44,.56,.71),.48);

 if(k31==2.)base31=mix(ink31,vec3(.86,.411,.085),.49);

 if(k31==3.)base31*=vec3(.56,.61,.73);

 if(k31==4.)base31=mix(ink31,vec3(.85,.83,.94),.19);

 if(k31==5.)base31=mix(ink31*vec3(1.05,.7,.43),vec3(.94,.325,.06),.18);

 if(k31==7.)base31*=.39;

 vec3 shade31=mix(vec3(.69,.69,1.05),vec3(.94,.49,.44),warm);

 vec3 noon31=mix(vec3(.82,.975,1.185),vec3(1.17,.99,.74),warm);

 float cut31=smoothstep(-.06,-.032,up31);

 float shade=.31+.235*smoothstep(-.52,-.493,up31)+.462*cut31+.193*smoothstep(.65,.677,up31);

 vec3 cel=base31*shade*mix(shade31,noon31,.2+.8*cut31);

 vec3 hi=mix(vec3(.55,.768,1.),vec3(1.,.628,.18),warm);

 hi=mix(hi,vec3(1.,.835,.481),gold31*.82);

 float tape=dot(ray31,normalize(vec3(-.22,.83,.5)))+.075*sin(vViewPosition.x*1.6+vViewPosition.y*.94);

 float stripe=smoothstep(.46,.507,tape)-smoothstep(.65,.684,tape);

 float edge31=smoothstep(.516,.546,tape)-smoothstep(.55,.581,tape);

 float r31=smoothstep(.54,.82,rimA);

 float catch31=dot(ray31,normalize(vec3(.48,.69,.47)));

 float gleam31=.27*smoothstep(.857,.879,catch31)+.46*smoothstep(.975,.99,catch31);

 float dark31=(smoothstep(-.47,-.41,tape)-smoothstep(-.17,-.142,tape));

 cel*=1.-.46*dark31*gloss;

 float bright31=gloss*(.49*stripe+.52*edge31+gleam31+.32*smoothstep(.79,.823,L31));

 cel+=hi*(bright31+(.095+.43*gloss)*r31)*(.23+.77*smoothstep(.014,.49,value31));

 cel+=vec3(.008,.012,.026)*(1.-cut31);

 if(k31==4.)cel=mix(cel,base31*vec3(.88,.93,1.056),.25);

 outgoingLight=mix(cel,outgoingLight,.052)+totalEmissiveRadiance*.948;

 #include <opaque_fragment>

 `)

 }

 return mat

}

root.traverse(o=>{

 if(!o.isMesh)return

 let names=''

 for(let p=o;p&&p!==root;p=p.parent)if(p.name)names+=p.name+'/'

 function choose(m){

 if(!m?.isMeshStandardMaterial)return m

 const c=m.color.getHex(),red=m.color.r>m.color.b*1.3,black=c===K||c===0x101927||c===0x182739

 let k=0

 if(black)k=7

 else if(/Mask/.test(names)&&!red&&m.color.r>.21)k=4

 else if(/Orbital spar|Orbital ribs|Ring saddle|Ring bearing|Load strut|Wing strut|Ring main arm|Ring cross arm/.test(names)&&red)k=5

 else if(/Hydraulic bank|Hip motor|Pelvic slider| slide|Humeral support|Return link/.test(o.parent.name)&&o.geometry.attributes.position.count>15)k=red?2:1

 else if(/Pinion|Pitman|Drive face|Reduction case|Pivot|Bearing|bearing|Rocker|Trunnion|Crank/.test(names))k=red?2:(m.color.b>.18?1:3)

 else if(/Knee slot|Shin clevis|Central ram|Side rib|Hip traverse|Hip carriage|Clavicle return|Throat frame|socket lining|Upper leg|Dorsal return|Shoulder clevis/.test(names)&&!red&&!m.map)k=3

 else if(m.map||/Horn|Crown|Forearm|Brachial shield|Iris housing|Wrist bezel/.test(names))k=6

 return finish31(m,k)

 }

 o.material=o.userData.ink37?draw37(o.userData.ink37):Array.isArray(o.material)?o.material.map(choose):choose(o.material)

})



let seeds=426

function rand11(){seeds=(Math.imul(seeds,1664525)+1013904223)>>>0;return seeds/4294967296}

let sky=document.createElement('canvas');sky.width=1920;sky.height=1080

let sk=sky.getContext('2d');sk.fillStyle='#030514';sk.fillRect(0,0,1920,1080)

for(let i=0;i<316;i++){

 let x=rand11()*1920,y=rand11()*1080,r=36+rand11()*187

 let g=sk.createRadialGradient(x,y,0,x,y,r)

 g.addColorStop(0,i%3?'#0d255625':'#19275e19');g.addColorStop(1,'#03041600')

 sk.fillStyle=g;sk.fillRect(x-r,y-r,2*r,2*r)}

for(let i=0;i<1930;i++){

 let a=rand11()**7;sk.fillStyle='rgba(180,205,255,'+(.073+.56*a)+')';sk.fillRect(rand11()*1920,rand11()*1080,.61+1.16*a,.61+1.16*a)}

S.background=new T.CanvasTexture(sky);S.background.colorSpace=T.SRGBColorSpace



const globe=group(S,'Orbital foundries')

{

let seed=741,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)

let make=()=>{let c=document.createElement('canvas');c.width=4096;c.height=2048;return c.getContext('2d')}

let g=make(),e=make()

function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}

rect(g,0,0,4096,2048,'#101729');rect(e,0,0,4096,2048,'black')

let palette=['#46536a','#37435d','#293148','#56627a','#293b56','#324259','#736251','#343954']

for(let i=0;i<4800;i++){

 let x=r()*4096,y=r()*2048,w=18+r()*91,h=12+r()*64,c=palette[Math.floor(r()*8)]

 rect(g,x-3,y-2,w+6,h+5,'#101727');rect(g,x,y,w,h,c);rect(g,x,y,w,2,'#8194a3')

 rect(g,x+4,y+6,w*.34,h*.54,'#141d2c77')

 if(i%3==0)for(let k=0;k<4;k++)rect(g,x+w*.62,y+4+k*3,w*.31,1.6,'#131931')

}

for(let i=0;i<185;i++){

 let x=r()*4096,y=r()*2048,col=i%4?'#75dcff':'#ffc079'

 for(let j=0;j<80;j++){

 let a=x+Math.pow(2*r()-1,3)*180,b=y+Math.pow(2*r()-1,3)*104

 for(let k=0;k<4;k++)rect(e,a+4*k,b,2,1+r()*2,col)

 }

}

for(let [y,w] of [[961,114],[727,19],[1360,38]]){

 rect(g,0,y,4096,w,'#080d19')

 for(let k of [0,w-5])rect(g,0,y+k,4096,4,'#95a7b2')

 for(let i=0;i<4096;i+=16){

 rect(g,i,y+6,12,w-12,'#263044')

 rect(e,i,y+w*.52,11,2.8,i%80?'#429dcd':'#ffc175')

 if(i%128==0)rect(g,i,y-6,24,w+12,'#677283')

 }}

let tex=c=>{let t=new T.CanvasTexture(c.canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

let map=tex(g)

put(globe,new T.Mesh(new T.SphereGeometry(16.4,160,96),new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.18,emissive:0xffffff,emissiveMap:tex(e),roughness:.79,metalness:.34})))

let city=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.74}),9500),dummy=new T.Object3D(),idx=0

globe.add(city)

function block(a,b,w,h,d,c,z=16.35){

 dummy.rotation.set(-b,a,0,'YXZ');dummy.position.set(0,0,z+d/2).applyQuaternion(dummy.quaternion);dummy.scale.set(w,h,d);dummy.updateMatrix()

 city.setMatrixAt(idx,dummy.matrix);city.setColorAt(idx++,new T.Color(c))}

for(let i=0;i<6500;i++){

 let a=r()*pi*2,b=(r()-.5)*2.75

 if(Math.abs(b)<.11)continue

 let peak=Math.sin(a*11+b*4)*Math.cos(b*16)

 block(a,b,.09+r()*.49,.1+r()*.32,.08+r()**3*(peak>.47?.86:.19),palette[i%8])

}

for(let i=0;i<360;i++)for(let s of [-1,1])block(i*pi/180,.11*s,.276,.31,i%10?.25:.51,i%10?0x465672:0x9c7852)

city.count=idx

for(let [a,b,radius] of [[2.88,.38,2.64],[3.67,-.27,1.53],[2.46,-.57,1.21],[3.98,.56,1.96],[3.18,-.81,.91]]){

 let hub=group(globe,'Dock');hub.rotation.set(-b,a,0,'YXZ');hub.translateZ(16.22);hub.scale.set(radius,radius,1)

 disc(hub,N,0,0,.18,1,.55,12);disc(hub,B,0,0,.48,.91,.11,12);disc(hub,K,0,0,.55,.76,.08)

 for(let i=0;i<12;i++){

 let p=group(hub,'Buttress');p.rotation.z=i*pi/6

 plate(p,i%3?D:0xad804c,0,.816,.65,.24,.38,.21)

 box(p,0x7facc2,0,.45,.62,.069,.31,.08)

 }

 disc(hub,D,0,0,.65,.355,.24,8);disc(hub,0x67ccf8,0,0,.79,.197,.05,8)

}

let haze=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);f=1.-max(0.,dot(normalMatrix*normal,normalize(-p.xyz)));gl_Position=projectionMatrix*p;}',fragmentShader:'varying float f;void main(){gl_FragColor=vec4(.29,.68,1.,.73*pow(f,3.));}'})

put(globe,new T.Mesh(new T.SphereGeometry(16.54,144,80),haze))

globe.rotation.z=.38

}



const lens17=[[316.0, -0.08577, -0.05852, -0.14314, 0.60247, 21.40728], [319.0, -0.08092, -0.05341, -0.1432, 0.6032, 21.40875], [322.0, -0.0762, -0.04837, -0.1432, 0.60397, 21.41053], [325.0, -0.07163, -0.04342, -0.1431, 0.60475, 21.41265], [328.0, -0.06721, -0.03855, -0.14287, 0.60552, 21.41521], [331.0, -0.06295, -0.03377, -0.14247, 0.60624, 21.41833], [334.0, -0.05885, -0.02908, -0.14188, 0.60687, 21.42215], [337.0, -0.05437, -0.02449, -0.1411, 0.60742, 21.42682], [340.0, -0.04774, -0.01999, -0.14011, 0.60786, 21.43245], [343.0, -0.03882, -0.01561, -0.13894, 0.60818, 21.43912], [346.0, -0.02761, -0.01133, -0.13762, 0.60838, 21.44683], [349.0, -0.01413, -0.00716, -0.13617, 0.60846, 21.45549], [352.0, 0.0015, -0.00311, -0.13461, 0.60843, 21.46492], [355.0, 0.01751, 0.00082, -0.13295, 0.60827, 21.47484], [358.0, 0.0333, 0.00463, -0.13119, 0.60795, 21.48494], [361.0, 0.04888, 0.00831, -0.12928, 0.60742, 21.49481], [364.0, 0.06423, 0.01186, -0.1272, 0.60661, 21.50406], [367.0, 0.07935, 0.01527, -0.12489, 0.60542, 21.51238], [370.0, 0.09425, 0.01857, -0.1223, 0.60375, 21.51951], [373.0, 0.1089, 0.02173, -0.11941, 0.60151, 21.52527], [376.0, 0.1233, 0.02474, -0.11621, 0.59861, 21.52955], [379.0, 0.13744, 0.02759, -0.11274, 0.595, 21.53228], [382.0, 0.15131, 0.03028, -0.10906, 0.59069, 21.54571], [385.0, 0.16491, 0.03281, -0.10525, 0.58572, 21.53335], [388.0, 0.17823, 0.03517, -0.10143, 0.58019, 21.53184], [391.0, 0.19146, 0.03736, -0.0977, 0.57426, 21.52914], [394.0, 0.2041, 0.03938, -0.09418, 0.56811, 21.52544], [397.0, 0.21439, 0.04121, -0.09095, 0.56193, 21.52099], [400.0, 0.22222, 0.04287, -0.08811, 0.55593, 21.51611], [403.0, 0.22757, 0.04433, -0.0857, 0.5503, 21.51118], [406.0, 0.23045, 0.0456, -0.08374, 0.54516, 21.50658], [409.0, 0.231, 0.04668, -0.08226, 0.54062, 21.50267], [412.0, 0.23099, 0.04756, -0.08123, 0.53675, 21.49981], [415.0, 0.23079, 0.04823, -0.08068, 0.53356, 21.49825], [418.0, 0.23032, 0.0487, -0.08059, 0.53103, 21.49813], [421.0, 0.2296, 0.04895, -0.08094, 0.52908, 21.4995], [424.0, 0.22863, 0.049, -0.08173, 0.52763, 21.5023], [427.0, 0.22741, 0.049, -0.08298, 0.52655, 21.50637], [430.0, 0.22596, 0.049, -0.08468, 0.52576, 21.51149], [433.0, 0.22426, 0.049, -0.08683, 0.52513, 21.51738], [436.0, 0.22188, 0.049, -0.08946, 0.52455, 21.52377], [439.0, 0.21737, 0.049, -0.09257, 0.52392, 21.53039], [442.0, 0.21061, 0.049, -0.09614, 0.52325, 21.53705], [445.0, 0.20161, 0.049, -0.10013, 0.52257, 21.54359], [448.0, 0.19038, 0.049, -0.10447, 0.52202, 21.54986], [451.0, 0.17694, 0.049, -0.10907, 0.52179, 21.55716], [454.0, 0.1618, 0.049, -0.11381, 0.52214, 21.5662], [457.0, 0.14638, 0.049, -0.11858, 0.52331, 21.5773], [460.0, 0.13076, 0.049, -0.12324, 0.52551, 21.5918], [463.0, 0.11494, 0.049, -0.12769, 0.5289, 21.61142], [466.0, 0.09893, 0.049, -0.13182, 0.53373, 21.63818], [469.0, 0.08273, 0.049, -0.13555, 0.54016, 21.6743], [472.0, 0.06634, 0.049, -0.13881, 0.54813, 21.72199], [475.0, 0.04978, 0.049, -0.14156, 0.55748, 21.78317], [478.0, 0.03305, 0.049, -0.14377, 0.568, 21.85904], [481.0, 0.019, 0.049, -0.14545, 0.57954, 21.94983], [484.0, 0.01051, 0.049, -0.14659, 0.5922, 22.05453], [487.0, 0.00758, 0.049, -0.14722, 0.60603, 22.17078], [490.0, 0.01052, 0.049, -0.14736, 0.62101, 22.29505], [493.0, 0.01745, 0.049, -0.14703, 0.63704, 22.42257], [496.0, 0.02444, 0.049, -0.14626, 0.65381, 22.54676], [499.0, 0.03166, 0.049, -0.14507, 0.67078, 22.6631], [502.0, 0.04062, 0.049, -0.14348, 0.68716, 22.76663], [505.0, 0.05146, 0.049, -0.14152, 0.70199, 22.85303], [508.0, 0.06419, 0.049, -0.13922, 0.71424, 22.91892], [511.0, 0.07881, 0.049, -0.13664, 0.72295, 22.96193], [514.0, 0.09534, 0.049, -0.13386, 0.72743, 23.20039], [517.0, 0.11332, 0.049, -0.13099, 0.7274, 22.9796], [520.0, 0.13132, 0.049, -0.12815, 0.72305, 22.94409], [523.0, 0.14922, 0.049, -0.12547, 0.71503, 22.89027], [526.0, 0.1646, 0.049, -0.12308, 0.70435, 22.81512], [529.0, 0.1742, 0.049, -0.12112, 0.69219, 22.72155], [532.0, 0.17799, 0.049, -0.11968, 0.67973, 22.61335], [535.0, 0.17597, 0.049, -0.11883, 0.66802, 22.49517], [538.0, 0.16944, 0.049, -0.11858, 0.65775, 22.37161], [541.0, 0.16251, 0.049, -0.11891, 0.64935, 22.24854], [544.0, 0.15551, 0.049, -0.11974, 0.64289, 22.13184], [547.0, 0.14846, 0.049, -0.12098, 0.63816, 22.02591], [550.0, 0.14134, 0.049, -0.12251, 0.63471, 21.93449], [553.0, 0.13416, 0.049, -0.12415, 0.63181, 21.8604], [556.0, 0.12694, 0.049, -0.12575, 0.6287, 21.80558], [559.0, 0.11966, 0.049, -0.12718, 0.62474, 21.77119], [562.0, 0.11227, 0.049, -0.12825, 0.61917, 21.75787], [565.0, 0.10471, 0.049, -0.12882, 0.61121, 21.7657], [568.0, 0.09711, 0.049, -0.12878, 0.60003, 21.79439], [571.0, 0.08947, 0.049, -0.12802, 0.58477, 21.84309], [574.0, 0.08181, 0.049, -0.12648, 0.5649, 21.91037], [577.0, 0.07412, 0.049, -0.12414, 0.54017, 21.9941], [580.0, 0.06641, 0.049, -0.1211, 0.5105, 22.09173], [583.0, 0.05868, 0.049, -0.11754, 0.47606, 22.20062], [586.0, 0.05095, 0.049, -0.11374, 0.43728, 22.31577], [589.0, 0.0432, 0.049, -0.11014, 0.39479, 22.43361], [592.0, 0.03545, 0.049, -0.10729, 0.3494, 22.55095], [595.0, 0.0277, 0.049, -0.1058, 0.30203, 22.66512], [598.0, 0.01996, 0.049, -0.10636, 0.25364, 22.77426], [601.0, 0.01222, 0.049, -0.10966, 0.20516, 22.87745], [604.0, 0.0045, 0.049, -0.11627, 0.15744, 22.97457], [607.0, -0.0032, 0.049, -0.12663, 0.11117, 23.06631], [610.0, -0.01103, 0.049, -0.141, 0.06688, 23.15389], [613.0, -0.0209, 0.049, -0.15944, 0.02484, 23.2388], [616.0, -0.03341, 0.049, -0.18187, -0.01486, 23.32255], [619.0, -0.04854, 0.049, -0.20805, -0.05237, 23.40657], [622.0, -0.0663, 0.049, -0.23775, -0.08799, 23.49194], [625.0, -0.08668, 0.049, -0.2707, -0.12215, 23.57932], [628.0, -0.10966, 0.049, -0.30671, -0.15539, 23.66938], [631.0, -0.13367, 0.049, -0.34575, -0.18831, 23.76257], [634.0, -0.15763, 0.049, -0.38789, -0.22146, 23.85914], [637.0, -0.18152, 0.049, -0.43334, -0.25537, 23.95923], [640.0, -0.20534, 0.049, -0.48247, -0.29046, 24.06302], [643.0, -0.2291, 0.049, -0.53564, -0.32708, 24.17071], [646.0, -0.25278, 0.049, -0.59326, -0.36549, 24.28232], [649.0, -0.27638, 0.049, -0.65567, -0.40588, 24.39774], [652.0, -0.2999, 0.049, -0.7231, -0.44835, 24.51672], [655.0, -0.32334, 0.049, -0.79562, -0.49298, 24.63885], [658.0, -0.34669, 0.049, -0.87312, -0.53982, 24.76365], [661.0, -0.36997, 0.049, -0.95524, -0.58885, 24.89059], [664.0, -0.39314, 0.049, -1.04139, -0.64005, 25.01911], [667.0, -0.41621, 0.049, -1.13067, -0.69337, 25.14879], [670.0, -0.43917, 0.049, -1.22202, -0.74863, 25.27939], [673.0, -0.46202, 0.049, -1.31421, -0.80567, 25.41091], [676.0, -0.48467, 0.049, -1.40588, -0.8643, 25.54362], [679.0, -0.50533, 0.049, -1.49571, -0.9243, 25.67801], [682.0, -0.52319, 0.049, -1.58249, -0.98533, 25.81473], [685.0, -0.53825, 0.049, -1.66515, -1.04703, 25.95442], [688.0, -0.55052, 0.049, -1.74287, -1.10896, 26.09761], [691.0, -0.55998, 0.049, -1.81517, -1.17063, 26.24468], [694.0, -0.56663, 0.049, -1.88178, -1.23154, 26.39564], [697.0, -0.5718, 0.049, -1.94271, -1.29118, 26.55008], [700.0, -0.57682, 0.049, -1.99817, -1.34908, 26.70731], [703.0, -0.58168, 0.049, -2.04848, -1.40483, 26.86649], [706.0, -0.58638, 0.049, -2.09405, -1.45816, 27.02665], [709.0, -0.59092, 0.049, -2.13527, -1.50891, 27.18699], [712.0, -0.59528, 0.049, -2.17255, -1.55705, 27.34647], [715.0, -0.59947, 0.049, -2.20615, -1.60268, 27.50397], [718.0, -0.60348, 0.049, -2.2362, -1.646, 27.65847], [721.0, -0.6073, 0.049, -2.26279, -1.6873, 27.80906], [724.0, -0.61094, 0.049, -2.28586, -1.72685, 27.95494], [727.0, -0.61438, 0.049, -2.30525, -1.76495, 28.09539], [730.0, -0.61763, 0.049, -2.32072, -1.80184, 28.22977], [733.0, -0.62067, 0.049, -2.33193, -1.83771, 28.35776], [736.0, -0.62351, 0.049, -2.33845, -1.87271, 28.47927], [739.0, -0.62614, 0.049, -2.33977, -1.90693, 28.59454], [742.0, -0.62856, 0.049, -2.33532, -1.94043, 28.70405], [745.0, -0.63076, 0.049, -2.32463, -1.97322, 28.80848], [748.0, -0.63273, 0.049, -2.30735, -2.00532, 28.90872], [751.0, -0.63447, 0.049, -2.28339, -2.03675, 29.0057], [754.0, -0.63598, 0.049, -2.25298, -2.06753, 29.10028], [757.0, -0.63726, 0.049, -2.21663, -2.09773, 29.19322], [760.0, -0.6383, 0.049, -2.17521, -2.12735, 29.28517], [763.0, -0.6391, 0.049, -2.12983, -2.15641, 29.37659], [766.0, -0.63964, 0.049, -2.08178, -2.18494, 29.46767], [769.0, -0.63994, 0.049, -2.0324, -2.21298, 29.5584], [772.0, -0.64, 0.049, -1.98294, -2.24055, 29.64846], [775.0, -0.64, 0.049, -1.9344, -2.26765, 29.73729], [778.0, -0.64, 0.049, -1.8876, -2.29428, 29.82408], [781.0, -0.64, 0.049, -1.84292, -2.32038, 29.90783], [784.0, -0.64, 0.049, -1.80056, -2.34587, 29.98753], [787.0, -0.64, 0.049, -1.77445, -2.37061, 30.06209], [790.0, -0.63996, 0.049, -1.72223, -2.39444, 30.13042], [793.0, -0.63983, 0.049, -1.68531, -2.41713, 30.19158], [796.0, -0.63961, 0.049, -1.649, -2.4384, 30.24491], [799.0, -0.63931, 0.04895, -1.61253, -2.45794, 30.29026], [802.0, -0.63893, 0.04884, -1.57521, -2.47541, 30.32786], [805.0, -0.63847, 0.04867, -1.53644, -2.49044, 30.358], [808.0, -0.63793, 0.04845, -1.49578, -2.50267, 30.38115], [811.0, -0.63731, 0.04817, -1.4531, -2.51177, 30.39792], [814.0, -0.63661, 0.04784, -1.40859, -2.51744, 30.42277], [817.0, -0.63584, 0.04745, -1.36271, -2.51945, 30.4336], [820.0, -0.635, 0.047, -1.31621, -2.51767, 30.43848], [823.0, -0.63408, 0.04651, -1.27002, -2.51203, 30.41635], [826.0, -0.63309, 0.04596, -1.22516, -2.50257, 30.40875], [829.0, -0.63203, 0.04535, -1.18253, -2.4894, 30.38877], [832.0, -0.63091, 0.0447, -1.14281, -2.4727, 30.36773], [835.0, -0.62971, 0.044, -1.10641, -2.45273, 30.33928], [838.0, -0.62845, 0.04325, -1.07345, -2.42978, 30.30248], [841.0, -0.62713, 0.04245, -1.04381, -2.40414, 30.25651], [844.0, -0.62575, 0.0416, -1.01717, -2.37616, 30.20062], [847.0, -0.62431, 0.04071, -0.99311, -2.34613, 30.1343], [850.0, -0.62282, 0.03978, -0.97114, -2.31436, 30.05729], [853.0, -0.62127, 0.0388, -0.95081, -2.28113, 29.96962], [856.0, -0.61966, 0.03777, -0.93174, -2.24665, 29.87153], [859.0, -0.618, 0.0367, -0.91362, -2.21115, 29.76345], [862.0, -0.61629, 0.03559, -0.89628, -2.1748, 29.64595], [865.0, -0.61452, 0.03444, -0.87954, -2.13775, 29.51963], [868.0, -0.6127, 0.03325, -0.86335, -2.10014, 29.38506], [871.0, -0.61083, 0.03201, -0.84756, -2.06207, 29.2429], [874.0, -0.60892, 0.03074, -0.83211, -2.02366, 29.09378], [877.0, -0.60696, 0.02943, -0.81696, -1.98501, 28.93831], [880.0, -0.60495, 0.02808, -0.80212, -1.94622, 28.77712], [883.0, -0.6029, 0.02669, -0.78756, -1.90744, 28.61096], [886.0, -0.60081, 0.02526, -0.77328, -1.8688, 28.44073], [889.0, -0.59867, 0.0238, -0.75925, -1.83048, 28.26758], [892.0, -0.5965, 0.0223, -0.74547, -1.79267, 28.09306], [895.0, -0.59429, 0.02077, -0.73194, -1.7556, 27.91885], [898.0, -0.59204, 0.0192, -0.71866, -1.71951, 27.7469], [901.0, -0.58975, 0.0176, -0.70564, -1.68465, 27.57939], [904.0, -0.58743, 0.01597, -0.69288, -1.65125, 27.41864], [907.0, -0.58508, 0.01431, -0.68036, -1.61955, 27.267], [910.0, -0.5827, 0.01261, -0.6681, -1.58975, 27.12663], [913.0, -0.58028, 0.01089, -0.65608, -1.56208, 26.99947], [916.0, -0.57784, 0.00914, -0.64429, -1.53673, 26.88706], [919.0, -0.57536, 0.00735, -0.63275, -1.51391, 26.79045], [922.0, -0.57283, 0.00551, -0.62144, -1.4938, 26.71017], [925.0, -0.57028, 0.00365, -0.6104, -1.47657, 26.64621], [928.0, -0.5677, 0.00176, -0.59966, -1.46239, 26.59805], [931.0, -0.56511, -0.00015, -0.58927, -1.45135, 26.56473], [934.0, -0.56249, -0.00209, -0.57933, -1.4435, 26.54489], [937.0, -0.55975, -0.00406, -0.56994, -1.43881, 26.53687], [940.0, -0.55659, -0.00605, -0.56121, -1.43715, 26.53886], [943.0, -0.55298, -0.00806, -0.55325, -1.43831, 26.54897], [946.0, -0.54892, -0.0101, -0.54617, -1.44198, 26.56531], [949.0, -0.54442, -0.01216, -0.54004, -1.44778, 26.58614], [952.0, -0.53947, -0.01423, -0.53488, -1.45529, 26.60989], [955.0, -0.53408, -0.01633, -0.53066, -1.46409, 26.63523], [958.0, -0.52825, -0.01845, -0.52732, -1.47374, 26.66102], [961.0, -0.52198, -0.02059, -0.52473, -1.48386, 26.68642], [964.0, -0.51527, -0.02274, -0.52272, -1.49409, 26.71086], [967.0, -0.50813, -0.02492, -0.52112, -1.50413, 26.734], [970.0, -0.50054, -0.0271, -0.51974, -1.51372, 26.75565], [973.0, -0.49253, -0.02931, -0.51841, -1.52265, 26.77574], [976.0, -0.48408, -0.03153, -0.51697, -1.53076, 26.79428], [979.0, -0.4752, -0.03376, -0.51531, -1.5379, 26.81137], [982.0, -0.4659, -0.03601, -0.51333, -1.54397, 26.82718], [985.0, -0.4565, -0.03827, -0.51097, -1.54888, 26.84188], [988.0, -0.44709, -0.04054, -0.50821, -1.55261, 26.85561], [991.0, -0.4377, -0.04282, -0.50502, -1.55515, 26.86849], [994.0, -0.42831, -0.04511, -0.50142, -1.55654, 26.88061], [997.0, -0.41892, -0.04741, -0.49741, -1.55684, 26.89202], [1000.0, -0.40955, -0.04972, -0.493, -1.55614, 26.90273], [1003.0, -0.40019, -0.05204, -0.48823, -1.55457, 26.91271], [1006.0, -0.39085, -0.05437, -0.48312, -1.55227, 26.92192], [1009.0, -0.38152, -0.0567, -0.4777, -1.54939, 26.93028], [1012.0, -0.3722, -0.05904, -0.47199, -1.5461, 26.93776], [1015.0, -0.3629, -0.06138, -0.46602, -1.54254, 26.94431], [1018.0, -0.35362, -0.06373, -0.45981, -1.53884, 26.94992], [1021.0, -0.34436, -0.06608, -0.45338, -1.53514, 26.95463], [1024.0, -0.33512, -0.06844, -0.44675, -1.53152, 26.95848], [1027.0, -0.3259, -0.07079, -0.43995, -1.52807, 26.96154], [1030.0, -0.31671, -0.07315, -0.43298, -1.52485, 26.9639], [1033.0, -0.30754, -0.07551, -0.42588, -1.52191, 26.96565], [1036.0, -0.2984, -0.07786, -0.41865, -1.51929, 26.96688], [1039.0, -0.28929, -0.08022, -0.41131, -1.51701, 26.96809], [1042.0, -0.28021, -0.08257, -0.40388, -1.51508, 26.96963], [1045.0, -0.27117, -0.08492, -0.39636, -1.51351, 26.96963], [1048.0, -0.26215, -0.08727, -0.38877, -1.51232, 26.96812], [1051.0, -0.25317, -0.08961, -0.38113, -1.5115, 26.96704], [1054.0, -0.24423, -0.09195, -0.37344, -1.51106, 26.9659], [1057.0, -0.23532, -0.09428, -0.3657, -1.51099, 26.96425], [1060.0, -0.22645, -0.09661, -0.35793, -1.51131, 26.96201], [1063.0, -0.21762, -0.09893, -0.35013, -1.512, 26.95906], [1066.0, -0.20884, -0.10124, -0.3423, -1.51307, 26.9553], [1069.0, -0.20009, -0.10354, -0.33446, -1.51451, 26.9506], [1072.0, -0.19139, -0.10583, -0.32662, -1.51632, 26.94486], [1075.0, -0.18274, -0.10811, -0.31878, -1.5185, 26.93799], [1078.0, -0.17413, -0.11038, -0.31096, -1.52104, 26.92989], [1081.0, -0.16558, -0.11263, -0.30318, -1.52394, 26.9205], [1084.0, -0.15707, -0.11488, -0.29547, -1.52718, 26.90978], [1087.0, -0.14861, -0.11711, -0.28786, -1.53075, 26.89769], [1090.0, -0.14021, -0.11933, -0.28038, -1.53463, 26.8842], [1093.0, -0.13186, -0.12153, -0.27309, -1.5388, 26.86933], [1096.0, -0.12357, -0.12371, -0.26604, -1.54325, 26.8531], [1099.0, -0.11533, -0.12588, -0.25928, -1.54793, 26.83553], [1102.0, -0.1074, -0.12803, -0.25286, -1.55284, 26.8167], [1105.0, -0.09996, -0.13017, -0.24682, -1.55794, 26.79666], [1108.0, -0.09302, -0.13228, -0.24121, -1.56319, 26.77551], [1111.0, -0.08656, -0.13437, -0.23606, -1.56857, 26.75335], [1114.0, -0.08061, -0.13645, -0.23139, -1.57405, 26.73027], [1117.0, -0.07515, -0.1385, -0.22721, -1.57961, 26.7064], [1120.0, -0.07019, -0.14053, -0.22351, -1.58521, 26.68186], [1123.0, -0.06573, -0.14254, -0.22029, -1.59083, 26.65677], [1126.0, -0.06177, -0.14452, -0.21753, -1.59646, 26.63124], [1129.0, -0.05833, -0.14645, -0.21522, -1.60208, 26.6054], [1132.0, -0.05539, -0.14837, -0.21333, -1.60768, 26.57935], [1135.0, -0.05295, -0.15025, -0.21183, -1.61325, 26.5532], [1138.0, -0.05102, -0.15211, -0.21069, -1.61878, 26.52703], [1141.0, -0.04959, -0.15395, -0.20988, -1.62428, 26.50095], [1144.0, -0.04868, -0.15576, -0.20936, -1.62975, 26.47501], [1147.0, -0.04818, -0.15754, -0.2091, -1.63519, 26.44928], [1150.0, -0.04778, -0.15929, -0.20906, -1.64061, 26.4238], [1153.0, -0.04746, -0.16101, -0.20923, -1.64602, 26.39859], [1156.0, -0.04722, -0.1627, -0.20956, -1.65142, 26.37368], [1159.0, -0.04707, -0.16436, -0.21006, -1.65682, 26.34907], [1162.0, -0.047, -0.16598, -0.21072, -1.66222, 26.32476], [1165.0, -0.047, -0.16758, -0.21157, -1.66761, 26.30077], [1168.0, -0.047, -0.16914, -0.21264, -1.67298, 26.27709], [1171.0, -0.047, -0.17066, -0.214, -1.67832, 26.25373], [1174.0, -0.047, -0.17215, -0.21574, -1.6836, 26.23071], [1177.0, -0.047, -0.17361, -0.21797, -1.68879, 26.20808], [1180.0, -0.047, -0.17503, -0.22084, -1.69385, 26.18592], [1183.0, -0.047, -0.17641, -0.22449, -1.69874, 26.1643], [1186.0, -0.04703, -0.17776, -0.22909, -1.7034, 26.14333], [1189.0, -0.04749, -0.17907, -0.23478, -1.7078, 26.12313], [1192.0, -0.0485, -0.18035, -0.24172, -1.71187, 26.10385], [1195.0, -0.05006, -0.18159, -0.25001, -1.71556, 26.08567], [1198.0, -0.05217, -0.18279, -0.25975, -1.71883, 26.06877], [1201.0, -0.05483, -0.18395, -0.27097, -1.72163, 26.05338], [1204.0, -0.05804, -0.18506, -0.28369, -1.72392, 26.03973], [1207.0, -0.0618, -0.18613, -0.29788, -1.72569, 26.02806], [1210.0, -0.06611, -0.18715, -0.31346, -1.72692, 26.01863], [1213.0, -0.07097, -0.18813, -0.33035, -1.7276, 26.01168], [1216.0, -0.07638, -0.18906, -0.3484, -1.72774, 26.00742], [1219.0, -0.08234, -0.18994, -0.36745, -1.72737, 26.00605], [1222.0, -0.08885, -0.19078, -0.38731, -1.72649, 26.00774], [1225.0, -0.09592, -0.19157, -0.4078, -1.72515, 26.01261], [1228.0, -0.1034, -0.1923, -0.4287, -1.72338, 26.02069], [1231.0, -0.1109, -0.19299, -0.44981, -1.72121, 26.03197], [1234.0, -0.11841, -0.19362, -0.47096, -1.71868, 26.04642], [1237.0, -0.12592, -0.1942, -0.49199, -1.71583, 26.06404], [1240.0, -0.13342, -0.19473, -0.51278, -1.71267, 26.08467], [1243.0, -0.14093, -0.19521, -0.53323, -1.70925, 26.10816], [1246.0, -0.14843, -0.19563, -0.55333, -1.70557, 26.13427], [1249.0, -0.15594, -0.196, -0.57327, -1.70165, 26.16262], [1252.0, -0.16345, -0.19631, -0.59313, -1.69752, 26.19279], [1255.0, -0.17095, -0.19656, -0.61304, -1.69318, 26.22423], [1258.0, -0.17846, -0.19676, -0.63323, -1.68864, 26.25636], [1261.0, -0.18596, -0.1969, -0.654, -1.68392, 26.28854], [1264.0, -0.19347, -0.19698, -0.67569, -1.67903, 26.32017], [1267.0, -0.20098, -0.197, -0.69868, -1.67397, 26.35068], [1270.0, -0.20848, -0.197, -0.72335, -1.66878, 26.37964], [1273.0, -0.21599, -0.197, -0.75007, -1.66345, 26.40673], [1276.0, -0.2235, -0.197, -0.77907, -1.65801, 26.43182], [1279.0, -0.231, -0.197, -0.81048, -1.65248, 26.4549], [1282.0, -0.23851, -0.197, -0.84418, -1.64688, 26.47615], [1285.0, -0.24601, -0.197, -0.87987, -1.64122, 26.49587], [1288.0, -0.25352, -0.197, -0.91699, -1.63552, 26.51443], [1291.0, -0.26103, -0.197, -0.95481, -1.6298, 26.53225], [1294.0, -0.26853, -0.197, -0.99249, -1.62407, 26.54971], [1297.0, -0.27604, -0.197, -1.02917, -1.61834, 26.56721], [1300.0, -0.28355, -0.197, -1.06411, -1.61262, 26.58498], [1303.0, -0.29105, -0.197, -1.09678, -1.60693, 26.60315], [1306.0, -0.29856, -0.197, -1.12687, -1.60127, 26.62167], [1309.0, -0.30606, -0.197, -1.15442, -1.59565, 26.6404], [1312.0, -0.31357, -0.197, -1.17974, -1.59009, 26.65915], [1315.0, -0.32108, -0.197, -1.20339, -1.5846, 26.67775], [1318.0, -0.32858, -0.197, -1.22613, -1.5792, 26.69603], [1321.0, -0.33609, -0.197, -1.24879, -1.57391, 26.71384], [1324.0, -0.3436, -0.197, -1.27222, -1.56876, 26.73109], [1327.0, -0.3511, -0.197, -1.2972, -1.56376, 26.74781], [1330.0, -0.35861, -0.197, -1.32439, -1.55895, 26.76401], [1333.0, -0.36585, -0.197, -1.35421, -1.55437, 26.77973], [1336.0, -0.37255, -0.197, -1.38683, -1.55003, 26.79493], [1339.0, -0.37869, -0.197, -1.4223, -1.54596, 26.80952], [1342.0, -0.38429, -0.197, -1.46042, -1.54219, 26.82333], [1345.0, -0.38933, -0.197, -1.50068, -1.53873, 26.83613], [1348.0, -0.39383, -0.197, -1.54232, -1.5356, 26.84769], [1351.0, -0.39777, -0.197, -1.58446, -1.5328, 26.85774], [1354.0, -0.40116, -0.197, -1.62615, -1.53034, 26.86614], [1357.0, -0.40401, -0.197, -1.66639, -1.5282, 26.87278], [1360.0, -0.4063, -0.197, -1.70426, -1.52637, 26.87762], [1363.0, -0.40804, -0.197, -1.73897, -1.52484, 26.8885], [1366.0, -0.40924, -0.197, -1.76993, -1.52358, 26.89412], [1369.0, -0.40988, -0.197, -1.7968, -1.52257, 26.88142], [1372.0, -0.41, -0.197, -1.81946, -1.52177, 26.87916], [1375.0, -0.41, -0.197, -1.83801, -1.52115, 26.87519], [1378.0, -0.41, -0.197, -1.85275, -1.52069, 26.86953], [1381.0, -0.41, -0.197, -1.8641, -1.52036, 26.86226], [1384.0, -0.41, -0.197, -1.87257, -1.52012, 26.85349], [1387.0, -0.41, -0.197, -1.87869, -1.51995, 26.84346], [1390.0, -0.41, -0.197, -1.88295, -1.51984, 26.8325], [1393.0, -0.41, -0.197, -1.88581, -1.51977, 26.82105], [1396.0, -0.41, -0.197, -1.88765, -1.51973, 26.8096], [1399.0, -0.41, -0.197, -1.88877, -1.5197, 26.79863], [1402.0, -0.41, -0.197, -1.88941, -1.51969, 26.78867], [1405.0, -0.41, -0.197, -1.88975, -1.51968, 26.78026], [1408.0, -0.41, -0.197, -1.8899, -1.51968, 26.774], [1411.0, -0.41, -0.197, -1.88997, -1.51968, 26.77047], [1414.0, -0.41, -0.197, -1.89002, -1.51967, 26.7703], [1417.0, -0.41, -0.197, -1.89009, -1.51965, 26.77426], [1420.0, -0.41, -0.197, -1.89025, -1.51961, 26.78279], [1423.0, -0.41, -0.197, -1.89057, -1.51952, 26.79667], [1426.0, -0.41, -0.197, -1.89113, -1.51937, 26.81701], [1429.0, -0.41, -0.197, -1.89207, -1.51912, 26.84475], [1432.0, -0.41, -0.197, -1.89356, -1.51871, 26.88078], [1435.0, -0.41, -0.197, -1.89586, -1.51809, 26.92591], [1438.0, -0.41, -0.197, -1.89897, -1.51715, 26.98065], [1441.0, -0.41, -0.197, -1.90272, -1.51577, 27.04561], [1444.0, -0.41, -0.197, -1.90695, -1.51383, 27.1202], [1447.0, -0.41, -0.197, -1.91141, -1.51117, 27.20343], [1450.0, -0.41, -0.197, -1.91569, -1.50754, 27.29388], [1453.0, -0.4114, -0.197, -1.91913, -1.50234, 27.38966], [1456.0, -0.41559, -0.197, -1.921, -1.49501, 27.48868], [1459.0, -0.42258, -0.197, -1.92, -1.48522, 27.58876], [1462.0, -0.43236, -0.197, -1.91375, -1.4726, 27.6879], [1465.0, -0.44494, -0.197, -1.90039, -1.45645, 27.78437], [1468.0, -0.46032, -0.197, -1.87796, -1.43578, 27.87682], [1471.0, -0.47849, -0.197, -1.8449, -1.40976, 27.96423], [1474.0, -0.49946, -0.197, -1.8001, -1.37762, 28.04589], [1477.0, -0.52322, -0.197, -1.74277, -1.33867, 28.12132], [1480.0, -0.54978, -0.197, -1.67256, -1.29241, 28.19015], [1483.0, -0.57913, -0.19697, -1.58948, -1.23857, 28.25203], [1486.0, -0.61128, -0.19657, -1.49367, -1.17718, 28.30655], [1489.0, -0.64622, -0.19569, -1.38536, -1.10869, 28.353], [1492.0, -0.68396, -0.19432, -1.26486, -1.03367, 28.38979], [1495.0, -0.7245, -0.19248, -1.13269, -0.95314, 28.41503], [1498.0, -0.76652, -0.19015, -0.98982, -0.86794, 28.42578], [1501.0, -0.80855, -0.18734, -0.83795, -0.7787, 28.44987], [1504.0, -0.85058, -0.18405, -0.67977, -0.68598, 28.52337], [1507.0, -0.8926, -0.18028, -0.5191, -0.5903, 28.50545], [1510.0, -0.93463, -0.17602, -0.36079, -0.49222, 28.36665], [1513.0, -0.97665, -0.17129, -0.21003, -0.39254, 28.08906], [1516.0, -1.01868, -0.16607, -0.07243, -0.29238, 27.89468], [1519.0, -1.06071, -0.16038, 0.04683, -0.19332, 27.63847], [1522.0, -1.10273, -0.15456, 0.14359, -0.09732, 27.31443], [1525.0, -1.14476, -0.14873, 0.21505, -0.00661, 26.92038], [1528.0, -1.18679, -0.1429, 0.26029, 0.07655, 26.45903], [1531.0, -1.22881, -0.13707, 0.28061, 0.15019, 25.9396], [1534.0, -1.27084, -0.13125, 0.27911, 0.21281, 25.37712], [1537.0, -1.31286, -0.12542, 0.26047, 0.26358, 24.79176], [1540.0, -1.35489, -0.11959, 0.23037, 0.30229, 24.20693], [1543.0, -1.39692, -0.11376, 0.1951, 0.32971, 23.64694], [1546.0, -1.43894, -0.10794, 0.16061, 0.34741, 23.13422], [1549.0, -1.48097, -0.10211, 0.1319, 0.35703, 22.68689], [1552.0, -1.523, -0.09628, 0.11389, 0.36009, 22.31696], [1555.0, -1.56502, -0.09045, 0.10997, 0.35795, 22.02949], [1558.0, -1.60705, -0.08463, 0.12223, 0.35207, 21.82279], [1561.0, -1.64907, -0.0788, 0.15121, 0.34348, 21.68946], [1564.0, -1.6911, -0.07297, 0.19594, 0.33277, 21.61812], [1567.0, -1.73313, -0.06714, 0.25443, 0.32016, 21.59536], [1570.0, -1.77515, -0.06132, 0.32402, 0.30553, 21.6075], [1573.0, -1.81718, -0.05549, 0.40152, 0.28853, 21.64211], [1576.0, -1.85921, -0.04966, 0.48368, 0.26876, 21.68894], [1579.0, -1.90123, -0.04383, 0.56742, 0.24564, 21.74047], [1582.0, -1.94326, -0.03801, 0.64988, 0.21882, 21.79117], [1585.0, -1.98528, -0.03218, 0.72858, 0.18773, 21.83777], [1588.0, -2.02731, -0.02635, 0.8014, 0.15196, 21.87871], [1591.0, -2.06934, -0.02052, 0.86663, 0.11146, 21.91252], [1594.0, -2.11136, -0.0147, 0.92296, 0.06647, 21.93842], [1597.0, -2.15339, -0.00887, 0.9695, 0.0175, 21.95769], [1600.0, -2.19542, -0.00304, 1.0055, -0.03469, 21.97164], [1603.0, -2.23744, 0.00279, 1.03094, -0.08917, 21.98129], [1606.0, -2.27947, 0.00861, 1.0462, -0.14485, 21.98883], [1609.0, -2.32149, 0.01444, 1.05194, -0.20063, 21.99099], [1612.0, -2.36284, 0.02022, 1.04913, -0.25541, 21.99199], [1615.0, -2.40151, 0.0256, 1.03895, -0.30821, 21.99067], [1618.0, -2.43738, 0.0305, 1.02278, -0.35816, 22.00249], [1621.0, -2.47046, 0.03491, 1.00205, -0.4046, 21.98083], [1624.0, -2.50075, 0.03885, 0.97822, -0.44706, 21.97145], [1627.0, -2.52824, 0.0423, 0.95265, -0.48524, 21.95847], [1630.0, -2.55293, 0.04527, 0.92658, -0.51902, 21.94152], [1633.0, -2.57483, 0.04776, 0.90103, -0.54846, 21.92025], [1636.0, -2.59393, 0.04976, 0.87684, -0.57364, 21.89446], [1639.0, -2.61024, 0.05129, 0.85465, -0.59484, 21.86421], [1642.0, -2.62375, 0.05233, 0.83483, -0.61241, 21.82979], [1645.0, -2.63447, 0.05289, 0.81756, -0.62672, 21.7918], [1648.0, -2.64239, 0.053, 0.80291, -0.63815, 21.75113], [1651.0, -2.64752, 0.053, 0.79077, -0.64712, 21.70884], [1654.0, -2.64984, 0.053, 0.78096, -0.65401, 21.66612], [1657.0, -2.65, 0.053, 0.77321, -0.65918, 21.62419], [1660.0, -2.65, 0.053, 0.76729, -0.66298, 21.58422], [1663.0, -2.65, 0.053, 0.76288, -0.66571, 21.54718], [1666.0, -2.65, 0.053, 0.75968, -0.66763, 21.51384], [1669.0, -2.65, 0.053, 0.75742, -0.66895, 21.4847]]

let abdomenCam22=false,handCam21=false,jointCam20=false,feetView=false,support17=null,flex17=0,kneeView=false;let current=261,locked=true,delta=0,tilt=0,magnify=1

const phases=[[728,'Planet'],[969,'Shell opening'],[1074,'Arms extending'],[1227,'Chest lock'],[1437,'First hand'],[1550,'Second hand'],[1670,'Knee rotation'],[1830,'Leg deployment'],[1876,'Core opening'],[1975,'Core ignition'],[2023,'Head rising'],[2217,'Fist lock'],[2305,'Full body'],[2465,'Flight']]

function transform(n){for(let fn of knees17)fn(n);for(let fn of pulses17)fn(n);

 F=clock6(n);abdomen10(n);for(let f of retract42)f(n);for(let f of detail16)f(n)

 let rise15=clampAt(1104,1147),lock15=clampAt(1147,1166)

 for(let {door,j} of doors15){

 let a=clampAt(1077+j*4,1103+j*3),b=clampAt(1150+j*3,1173+j*2)

 door.position.x=j===0?.769+1.07*(a-clampAt(1157,1183)):.269+.522*j+(1.57-.522*j)*a-(1.073-.522*j+(j===2?.143:0))*b

 }

 const clearance52=.117*clampAt(1476,1512)
 head.position.y=clearance52+2.071+1.731*rise15+.061*Math.sin(lock15*pi)

 head.position.z=-.196+.488*clampAt(1132,1166)

 head.rotation.x=.196*(1-rise15)-.255*(clampAt(1124,1147)-clampAt(1150,1185))-.205*q(2465,2509)

 carrier58.position.copy(head.position)
 shoe58.position.y=-clearance52
 // Clear the lower seat, lift, then vector aft and counter-thrust into the split seat.
 const climb58=clampAt(1105,1115)-clampAt(1136,1148)
 const advance58=clampAt(1131,1139)-clampAt(1142,1151)
 const brake58=clampAt(1149,1158)-clampAt(1159,1166)
 const hold58=clampAt(1141,1147)-clampAt(1173,1182)
 for(const {jet,sx,sz} of jets58){
  const drive=climb58+.55*(sz<0?advance58:brake58)+.26*hold58
  const power=Math.min(1,drive)*(.94+.06*Math.cos(n*1.79+sx*sz))
  jet.quaternion.setFromUnitVectors(new V(0,1,0),new V(.13*sx*climb58,-1,.12*sz*climb58-.63*advance58+.66*brake58).normalize())
  jet.scale.set(Math.sqrt(power),power,Math.sqrt(power))
  jet.visible=power>0
 }
 yaw51.children[0].scale.y=(.054-waist16.position.y)/.054;yaw51.children[0].position.y=1.073+waist16.position.y*.5

 const stroke=clampAt(1106,1125)-clampAt(1155,1171)
 core.position.z=1.016+.845*stroke
 const lock=clampAt(1125,1148)
 rotor12.rotation.z=pi/3*lock
 for(const key of dogs12)key.position.y=.166-.026*clampAt(1141,1154)
 glass11.material.emissive.setRGB(.027,.75,1).multiplyScalar(.06+1.35*lock)

 glow.intensity=.99*(clampAt(1116,1125)-clampAt(1158,1169))

 for(let m of redEyes11)m.material.opacity=clampAt(1164,1173)-clampAt(1186,1196)

 eyes.emissive.setHex(n>=1169&&n<1217?0xff1031:0x243301)
 let peak38=spark38?clampAt(1442,1448)-clampAt(1450,1464):0
 let flash38=spark38?clampAt(1445,1448)-clampAt(1449,1456):0
 if(peak38>0)eyes.emissive.setRGB(.14+1.05*peak38,.2+1.36*peak38,.005+.75*flash38)
 for(let {m,w,h,strength} of flare38){
 let line=h<.1||w<.1,q=line?flash38:peak38
 m.visible=q>0
 m.material.opacity=strength*q
 m.scale.set(w*(.67+.33*q),h,1)
 }


 for(let [i,r] of rigs.entries()){

 r.leg.position.z=-.015;r.run();r.arm.position.x+=.34*(clampAt(641,697)-clampAt(1475,1524))+1.53*(clampAt(336,357)-clampAt(373,391))

 let fold28=1-clampAt(336,357)

 if(fold28>0){

 let q=r.arm.quaternion.clone(),joint=r.elbow.position.clone().multiplyScalar(r.arm.scale.y)

 let rot=new Q().setFromAxisAngle(new V(0,1,0),-Math.asin(.781*fold28))

 r.arm.quaternion.premultiply(rot)

 r.arm.position.add(joint.clone().applyQuaternion(q)).sub(joint.applyQuaternion(r.arm.quaternion))

 r.elbow.quaternion.premultiply(r.arm.quaternion.clone().invert().multiply(q))

 }

 let u=clampAt(1310,1390)-clampAt(1478,1501)

 let bend=u*(.058+flex17*.328)

 r.leg.rotation.z-=.08*(1-clampAt(316,346))
 r.leg.rotation.x-=bend

 r.shin.rotation.x+=bend*1.92

 r.foot.rotation.x-=bend*.92+.09*u



 let fold30=1-clampAt(469,543)

 r.leg.rotation.x-=.084*fold30

 r.leg.position.x-=.56*fold30+.124*(clampAt(354,376)-clampAt(410,427));r.leg.position.y-=1.21*(clampAt(350,375)-clampAt(411,437))

 r.leg.position.x-=.303*(1-clampAt(368,377))+.213*(clampAt(378,385)-clampAt(389,397));r.leg.position.x+=.284*(clampAt(395,417)-clampAt(525,579))
 r.leg.position.y-=1.12*(1-clampAt(350,375));r.shin.rotation.x+=.61*(1-clampAt(338,378));r.leg.position.y-=.48*(1-clampAt(495,544))+.28*(clampAt(533,567)-clampAt(635,683))
 r.arm.position.x+=.78*(clampAt(330,357)-clampAt(385,395));r.arm.position.y+=.864*(1-clampAt(338,367))+.11*(1-clampAt(316,338));r.arm.position.x+=.595*(1-clampAt(330,356));r.arm.position.z-=.301*(1-clampAt(325,348))
 const tuck48=1-clampAt(316,355)
 r.leg.rotation.x+=.46*tuck48
 r.shin.rotation.x+=.202*tuck48
 r.leg.position.y-=.185*tuck48
 const axis48=new V(1,0,0).applyQuaternion(r.arm.quaternion.clone().invert())
 r.elbow.quaternion.premultiply(new Q().setFromAxisAngle(axis48,.591*tuck48))
 r.elbow.quaternion.premultiply(new Q().setFromAxisAngle(up.clone().applyQuaternion(r.arm.quaternion.clone().invert()),-.16*tuck48))
 r.shin.rotation.x+=.01*fold30; r.leg.position.y+=2.097*(1-clampAt(495,544))+.175*(clampAt(445,469)-clampAt(482,507))

 let knee29=.682*clampAt(.32,2.56,r.shin.rotation.x)

 r.shin.position.set(0,-2.409-knee29*Math.sin(r.shin.rotation.x),-knee29*(1-Math.cos(r.shin.rotation.x)))

 

 for(let c of r.arm.children)if(c.name==='Brachial shield'||c.name==='Elbow socket'){

 let retreat=.133*(clampAt(348,386)-clampAt(480,509))+.178*(clampAt(1185,1240)-clampAt(1330,1396))

 c.position.y=(c.name==='Brachial shield'?-.968:-1.203)-.045+retreat+.093*clampAt(1490,1522)

 }

 r.elbow.rotateX(-u*(.075+.438*flex17))

 r.hand.rotation.y+=(i?1:-1)*u*.179*flex17

 r.arm.rotateZ(.177*(clampAt(1190,1250)-clampAt(1331,1383)))

 // The wrist armour is fixed. Fold each elbow across the equator,
 // then draw both arms clear of the chest before swinging them forward.
 const unfold=clampAt(340,366,shellFrame52)
 if(unfold<1){
   const az=.183
   const face=new Q().setFromAxisAngle(up,az)
   const elbowAt=new V(wristOffset,0,wristDepth).applyQuaternion(face).add(origin)
   const fore=face.clone().multiply(basis(up.clone(),xAxis.clone())).multiply(new Q().setFromAxisAngle(xAxis,wristPitch))
   const shoulder=new Q().setFromEuler(new T.Euler(0,-1.81,pi/2-.368,'YXZ'))
   const reach=r.elbow.position.clone().multiplyScalar(r.arm.scale.y)
   const goal=r.arm.position.clone().add(reach.clone().applyQuaternion(r.arm.quaternion))
   const out=elbowAt.lerp(goal,unfold)
   const arc=clampAt(334,351,shellFrame52)-clampAt(351,366,shellFrame52)
   out.z+=1.2*arc
   out.x+=.29*arc+.17*(clampAt(328,339,shellFrame52)-clampAt(341,351,shellFrame52))
   out.y+=.142*arc
   fore.slerp(r.arm.quaternion.clone().multiply(r.elbow.quaternion),unfold)
   r.arm.quaternion.slerp(shoulder,1-unfold)
   r.arm.position.copy(out).sub(reach.applyQuaternion(r.arm.quaternion))
   r.elbow.quaternion.copy(r.arm.quaternion).invert().multiply(fore)
 }
 r.arm.rotateZ(u*(.045+.094*flex17));r.align26()

 }



 root.position.set(0,0,0);root.rotation.set(0,0,0)

 root.updateMatrixWorld(true)

 for(let [m,d] of cached)m.matrixWorld.decompose(d.p,d.r,d.s)

 

 for(let fn of plates)fn()

 for(let fn of root.userData.pad33)fn();for(let fn of gate)fn();for(let fn of rings)fn();for(let fn of sliders15)fn();precision11(n);for(let h of muscleHub13)h(n);for(let fn of muscle11)fn(n);for(let fn of cams11)fn(n);for(let fn of throat11)fn(n)

 let launch=clampAt(1500,1542),land=clampAt(1675,1719)

 root.rotation.x=.793*q(2465,2509)+.695*launch-1.277*land

 root.rotation.y=-.239*q(2465,2509)+.289*launch-.481*land

 root.rotation.z=.204*launch-.494*land

 head.rotation.x-=.773*launch-.83*land

 if(n===1440){

 let floor=new V()

 for(let r of rigs)floor.addScaledVector(r.foot.localToWorld(new V(0,-.56,.431)),.5)

 if(!flex17)support17=floor

 else if(support17)root.position.subVectors(support17,floor)

 }

 root.updateMatrixWorld(true)

for(let d of drives23)d.run(n)

}

const inspection=new T.Scene(),camera13=new T.PerspectiveCamera(29,1,.04,80)

inspection.background=new T.Color(0x101927)

put(inspection,new T.HemisphereLight(0xfff4d9,0x87acc8,1.64))

put(inspection,new T.DirectionalLight(0xffe6ca,2.61),4,5,7)

let driveSource=root.getObjectByName('Shoulder gearbox'),demo=driveSource.clone(),inspecting=false

let jointSource=driveSource.parent.getObjectByName('Shoulder clevis'),jointDemo=jointSource.clone()

inspection.add(jointDemo)

inspection.add(demo);demo.position.set(0,0,0);demo.scale.setScalar(1);demo.quaternion.identity()

function inspectDrive(){

 let relative=new T.Matrix4().copy(driveSource.matrixWorld).invert().multiply(jointSource.matrixWorld)

 relative.decompose(jointDemo.position,jointDemo.quaternion,jointDemo.scale)

 for(let i=0;i<jointDemo.children.length;i++){

 jointDemo.children[i].position.copy(jointSource.children[i].position)

 jointDemo.children[i].quaternion.copy(jointSource.children[i].quaternion)

 }

 for(let j=0;j<8;j++)demo.children[j].position.copy(driveSource.children[j].position)

 let rock=driveSource.getObjectByName('Floating rocker'),copy=demo.getObjectByName('Floating rocker')

 rock.children.forEach((a,i)=>{copy.children[i].position.copy(a.position);copy.children[i].rotation.copy(a.rotation)})

 for(let i=0;i<demo.children[0].children.length;i++)demo.children[0].children[i].quaternion.copy(driveSource.children[0].children[i].quaternion)

 let ctr=new V(-.31,0,.22)

 camera13.aspect=C.aspect;camera13.updateProjectionMatrix()

 camera13.position.set(0,0,7.44*magnify).applyEuler(new T.Euler(-.182+tilt,.31+delta,0,'YXZ')).add(ctr)

 camera13.lookAt(ctr);print38(inspection,camera13)

}

function inspectionToggle(v){

 inspecting=v;delta=tilt=0;magnify=1

 el('#inspect').textContent=v?'Close drive':'Shoulder drive'

}

el('#inspect').onclick=()=>{

 pause();inspectionToggle(!inspecting)

 if(inspecting)seek(420);else show(current)

}

for(let btn of document.querySelectorAll('#arms,#flight,#start,#mode,#abs,#joint,#robot'))btn.addEventListener('click',()=>{if(inspecting)inspectionToggle(false)},true)



const fog30=group(S,'Pressure release')

let bursts30=[],cloud30=[],profile30=document.createElement('canvas')

profile30.width=profile30.height=128

{

 let g=profile30.getContext('2d'),d=g.createRadialGradient(64,64,0,64,64,63)

 d.addColorStop(0,'#ffffff');d.addColorStop(.4,'#edf7ffdc');d.addColorStop(.69,'#cbddff7e');d.addColorStop(1,'#9dcfff00')

 g.fillStyle=d;g.fillRect(0,0,128,128)

}

const mistMap30=new T.CanvasTexture(profile30)

for(let i=0;i<120;i++){

 let sp=new T.Sprite(new T.SpriteMaterial({map:mistMap30,transparent:true,depthWrite:false,depthTest:true,toneMapped:false}))

 sp.visible=false;fog30.add(sp);cloud30.push(sp)

}

for(let [i,r] of rigs.entries()){

 let sign=i?1:-1

 function vent(frame,node,point,axis,power){bursts30.push({frame,node,point,axis,power})}

 vent(411+i*2,r.elbow,[.61,-.92,.51],[1,-.32,.4],1.57)

 vent(650+i*3,r.swing,[.24,.86,.31],[.28,1,.35],1.76)

 vent(785+i*2,r.shin,[.65,-.29,.84],[1,-.17,.24],1.58)

 vent(1160+i*2,stacks[i*12+1].carriage,[-.72,.89,-.587],[-.55,.96,-.25],1.39)

 vent(1499+i*2,r.tip48,[.72,1.07,-.21],[.68,.68,-.28],2.12)

}

function pressure30(n){

 let used=0

 for(let b of bursts30){

 let t=n-b.frame

 if(t<0||t>24)continue

 if(!b.samples){

 b.samples=[]

 for(let j=0;j<=7;j++){

 current=b.frame+j;transform(current)

 b.samples.push([b.node.localToWorld(new V(...b.point)),new V(...b.axis).transformDirection(b.node.matrixWorld)])

 }

 }

 for(let i=0;i<55;i++){

 let delay=7*i/55,a=t-delay,life=11+5*Math.sin(i*23)**2

 if(a<0||a>=life)continue

 let [p,v]=b.samples[Math.floor(delay)],q=a/life,sp=cloud30[used++]

 let drift=b.power*(1-Math.exp(-a*.114)),spread=drift*(.06+.23*q)

 sp.position.copy(p).addScaledVector(v,drift*(1.98+.53*Math.sin(17*i)))

 sp.position.x+=spread*Math.sin(i*19.3+a*.17)

 sp.position.y+=spread*Math.cos(37.4*i+a*.23)+.28*q*q

 sp.position.z+=spread*Math.sin(14.1*i)

 let radius=b.power*(.121+1.03*q+.55*q*Math.sin(i*15)**2)

 sp.scale.setScalar(radius)

 sp.material.opacity=.54*(1-q)**1.61*(1-.61*delay/7)

 sp.material.color.setHex(i%4===0?0xa3c4e2:0xedfaff)

 sp.visible=true

 }

 }

 for(let i=used;i<cloud30.length;i++)cloud30[i].visible=false

}



// Frame, focus xyz, distance, continuous yaw, elevation and bank (radians).
// A new take cuts on the action. Within a take use the same time derivative
// on both sides of every key, even when the intervals differ.
const cameraTakes=[
 [ // Establish the planet, crane over the opening shell into the forearms.
  [261,0,.62,0,26.3,-.55,.23,-.025],
  [325,0,.56,.2,22.8,-.14,.04,0],
  [380,.25,.48,.85,22.5,.31,-.12,.026],
  [445,1.36,.73,4.9,16.3,.76,.08,.045],
  [509,1.63,.91,5.55,14.2,1.07,.34,.02]
 ],
 [ // Track down the leg and pull back as the arms span out.
  [510,.95,-1.93,1,13.6,.64,-.27,-.03],
  [589,1.16,-2.72,.95,17,.32,-.12,0],
  [670,0,-1.72,0,26.6,-.16,.04,.023],
  [748,0,-1.52,0,28.9,-.61,.31,.04]
 ],
 [ // Pass across the back of the wing hub.
  [749,.75,1.62,-2.6,19.2,2.45,.39,-.02],
  [813,0,1.31,-2.73,16.7,3.16,.14,0],
  [894,-.86,.45,-2.3,21.5,3.94,-.18,.04]
 ],
 [ // Follow the knees up to the chest lock, then reveal the head.
  [895,-.48,-4.6,.38,14.6,-.77,.06,.02],
  [985,-.32,-1.8,.55,15.5,-.4,-.12,0],
  [1080,0,.88,.64,13.2,-.05,-.015,0],
  [1160,.47,1.82,.52,12.4,.35,.08,-.018],
  [1255,.48,3.14,.6,12.9,.54,-.09,-.02],
  [1350,0,1.66,0,19.6,.16,-.31,0],
  [1465,0,-1.53,0,28.8,-.51,-.21,.018],
  [1518,0,-.45,.24,29.6,-.97,.05,.09],
  [1585,0,0,1.82,24.7,-1.72,.38,.14],
  [1650,0,0,.61,29.8,-2.53,.32,.08],
  [1700,0,0,0,40.6,-2.94,.16,0]
 ]
]
function cinemaFrame(n){
 const take=cameraTakes.findLast(keys=>n>=keys[0][0])
 const i=Math.min(take.length-2,take.findLastIndex(key=>key[0]<=n))
 const a=take[i],b=take[i+1],prev=take[i-1]||a,next=take[i+2]||b
 const span=b[0]-a[0],t=(n-a[0])/span
 return a.slice(1).map((v,j)=>{
  const k=j+1
  const left=(b[k]-prev[k])*span/(b[0]-prev[0])
  const right=(next[k]-v)*span/(next[0]-a[0])
  return v+(b[k]-v)*t*t*(3-2*t)+t*(1-t)*((1-t)*left-t*right)
 })
}
let cinema=new URLSearchParams(location.search).get('camera')==='cinema'
let intro39=0,shellFrame52;var view42=-1;function show(n){intro39=1-clampAt(289,336,n);

 pressure30(n)

 // Pre-roll holds the body at F316. The outer shell follows the actual playhead.
 let display=n; shellFrame52=n; n=Math.max(n,316)

 if(!locked){

 

 if(n>=1008&&n<=1059)n=1008+3*Math.floor((n-1008)/3)

 }

 current=Math.min(n,1669);if(redrawing<0)transform(current);current=n

 let target=new V(),dist,az,alt,roll=0

 function frame(x,y,z,d,a,b,r=0){target.set(x,y,z);dist=d;az=a;alt=b;roll=r}

 if(cinema)frame(...cinemaFrame(display))
 else if(locked){let t=(display-316)/3,j=Math.max(0,Math.min(Math.floor(t),lens17.length-2)),v=k=>lens17[j][k]+(t-j)*(lens17[j+1][k]-lens17[j][k]);az=v(1);alt=v(2);dist=v(5)+1.25*(Math.max(0,316-display)/55)**2+15*clampAt(1550,1669)+3.9*clampAt(1669,1712);target.set(v(3),v(4),0).applyEuler(new T.Euler(-alt,az,0,'YXZ'))}

 else if(abdomenCam22&&n>=1008&&n<=1186){

 let pan=clampAt(1008,1186)

 frame(0,.397,1.07,4.136+.7*pan,-.32+.945*pan,.085+.06*pan)

 }

 else if(jointCam20&&n>=500&&n<622){

 let u=clampAt(500,621)

 let pivot=stacks[14].carriage.getObjectByName('Pauldron magazine')

 target=pivot.getWorldPosition(new V()).lerp(rigs[1].arm.getWorldPosition(new V()),.14)

 dist=7.87-1.83*clampAt(501,532)+1.68*clampAt(577,621)

 az=-.46-.65*u;alt=-.23-.07*u

 }

 else if(feetView&&n>=738&&n<=965){

 let slide=clampAt(738,963)

 target=rigs[0].foot.localToWorld(new V(0,-.23,.628))

 dist=8.36-.76*slide;az=-1.04+.59*slide;alt=-.23+.396*slide

 }

 else if(kneeView&&n>=783&&n<918){

 let u=clampAt(783,917)

 target=rigs[0].shin.localToWorld(new V(0,-.714,1.05));dist=5.04;az=-.836+.56*u;alt=.138-.257*u

 }

 else if(n<367)frame(.51,1.245,1.2,14.62,-.521,-.38,-.277)

 else if(n<439)frame(0,.62,0,19.697*1.26,.208,-.046,-.247)

 else if(n<487){

 target=rigs[0].elbow.localToWorld(new V(.175,-1.456+.433*clampAt(439,485),-.644))

 az=-.127-.45*clampAt(439,456);alt=.93+.32*clampAt(439,474);dist=5.74-.52*clampAt(439,487);roll=-.178

 }

 else if(n<561)frame(.15,.807+.29*clampAt(487,561),6.33,3.616+.942*clampAt(487,561),pi,0)

 else if(n<657){

 target=rigs[1].elbow.localToWorld(new V(.01,-1.14,.14))

 dist=4.91+.47*clampAt(561,657);az=-.24;alt=.089;roll=-.057

 }

 else if(n<843){

 let right=n<747,h=rigs[right?0:1].hand,f=right?clampAt(657,741):clampAt(747,835)

 target=h.localToWorld(new V(0,-.22-.63*f,.021))

 dist=4.734+.45*f;az=right?-.612-.365*f:.437+.94*f;alt=right?.069:.676;roll=right?.026:.548

 }

 else if(n<918)frame(-.578,2.461,1.914,3.965,-.333,-.139,.152)

 else if(n<946)frame(0,-1.904,0,23.96,.643-.9*clampAt(918,1008),-.227,-.145)

 else if(n<1008){

 let sweep=clampAt(946,1007)

 target=hipMask16.localToWorld(new V(-.196+.196*sweep,-.034,.136))

 dist=1.779+.421*sweep;az=-.428+.225*sweep;alt=-.175+.044*sweep;roll=-.146+.096*sweep

 }

 else if(n>=1076&&n<1095){

 let arc15=clampAt(1076,1095)

 frame(0,2.904,-.213,5.186,.43-.27*arc15,1.05-.24*arc15,-.124)

 }

 else if(n<1125){

 let u=clampAt(1008,1059)

 frame(0,.354-.17*u,1.25,1.66-.085*u,0,-.063-.379*u)

 }

 else if(n<1187)frame(0,3.496-.37*clampAt(1125,1187),1.019,5.108,0,-.715+.238*clampAt(1125,1187))

 else if(n<1214)frame(0,3.77,.737,1.021+1.96*clampAt(1187,1214),0,-.044)

 else if(n<1280)frame(-.032,3.229,0,9.375,-.403,-.151,-.14)

 else if(n<1308){target=rigs[0].hand.localToWorld(new V(0,-.746,.11));dist=4.126;az=-.611;alt=.093;roll=.235}

 else if(n<1378)frame(-.465,2.46+.769*clampAt(1308,1377),.96,9.61-2.016*clampAt(1308,1377),-.32,-.267,.14)

 else if(n<1400)frame(-1.197,2.251,1.673,1.523-.679*clampAt(1378,1400),-.247,-.262,.051)

 else if(n<1422)frame(0,3.49+.329*clampAt(1400,1414),.83,3.972,-.336,-.187,.096)

 else if(n<1478)frame(0,2.86-2.514*q(2402,2459),.88,6.26+13.64*q(2402,2459),-.283,-.44+.039*q(2402,2465),.177)

 else frame(0,.265+2.325*q(2465,2509),.88+1.34*q(2465,2509),19.9-10.741*q(2465,2509),-.283+.533*q(2465,2509),-.401+.587*q(2465,2509),.177*(1-q(2465,2494)))

 if(!locked&&n>1513){

 let shot=[[1513,0,2.59,2.22,9.159,.25,.186,0],[1525,1.1,1,3.13,11,.55,.27,-.19],[1540,2.17,.66,3.89,13,.43,.236,-.26],[1550,1.45,.79,3.34,9,.38,.242,-.25],[1560,0,.85,3.56,4.1,.18,.34,-.21],[1570,0,1.32,2.18,3.8,.21,.55,-.27],[1590,0,1.37,-.52,4.48,.48,.78,-.39],[1610,0,1.3,-2,6.6,1.31,.92,-.71],[1630,0,0,-.5,8.53,2.46,.28,-.36],[1650,0,0,0,11.2,2.89,.14,-.22],[1670,-1,.1,0,17.9,3.13,-.03,-.18],[1690,-2.1,0,0,22,3.32,-.17,-.16],[1719,-3,0,0,33.1,3.42,-.31,-.09]]

 frame(...[1,2,3,4,5,6,7].map(i=>keyed(n,shot.map(t=>[t[0],t[i]]))))

 }

 globe.visible=n>1513

 globe.position.set(locked?-1:-11,locked?0:4,92-63*clampAt(1540,1673))

 globe.rotation.y=.004*(n-1719);globe.position.z-=Math.max(0,n-1669)*.122



 if(!locked&&n>1480&&n<1630){

 let u=clampAt(1480,1510)-clampAt(1590,1630)

 let set=[[1480,0,1,0,19,-.28,-.45,.17],[1496,0,1.4,0,17,-.25,.1,.16],[1513,0,2.86,.55,10,.27,.98,.07],[1525,1.22,3.15,.38,11,.25,1.14,.145],[1540,2.14,3.36,.27,11.76,.054,1.356,.36],[1550,1.77,3.12,.42,10.3,.04,1.37,.32],[1560,0,3.78,.62,4.35,.15,1.08,.18],[1570,0,2.35,1.42,4.7,.24,.49,.29],[1590,0,-.53,1.36,4.65,.32,.12,.31],[1630,0,-3,0,8,.23,-.52,-.34]]

 let val=i=>keyed(n,set.map(t=>[t[0],t[i]]))

 let pos=new V(val(1),val(2),val(3)).applyQuaternion(root.quaternion)

 let offset=new V(0,0,1).applyEuler(new T.Euler(-val(6),val(5),0,'YXZ')).applyQuaternion(root.quaternion)

 target.lerp(pos,u);dist+=(val(4)-dist)*u;az+=(Math.atan2(offset.x,offset.z)-az)*u;alt+=(Math.asin(offset.y)-alt)*u;roll+=(val(7)-roll)*u

 }

 C.fov=!locked&&!jointCam20&&n>=487&&n<561?78+3*clampAt(487,561):33;if(!locked&&n>=367&&n<439)C.fov=Math.atan(Math.tan(pi*33/360)/1.26)*360/pi;C.updateProjectionMatrix()

 C.position.set(0,0,dist*magnify*Math.max(1,(locked?16/9:1.44)/C.aspect)).applyEuler(new T.Euler(-alt+tilt,az+delta,0,'YXZ')).add(target)

 C.up.set(0,1,0)

 if(handCam21&&!locked&&((n>=678&&n<=747)||(n>=1240&&n<1330))){

 let h=rigs[0].hand,u=n<747?clampAt(678,747):clampAt(1240,1329)

 let a=(n<=747?-.94+2.46*u:2.29-2.933*u)+delta

 target=h.localToWorld(new V(0,-.914,-.071))

 C.position.copy(h.localToWorld(new V(0,0,4.84*magnify*Math.max(1,1.3/C.aspect)).applyEuler(new T.Euler(.29+tilt,a,0,'YXZ')).add(new V(0,-.914,-.071))))

 C.up.copy(new V(0,1,0).transformDirection(h.matrixWorld))

 }

 if(gearView23&&n>=806&&n<=919){

 let h=drives23[0].src,center=new V(.23,-.467,.173)

 target=h.localToWorld(center.clone())

 C.position.copy(h.localToWorld(new V(0,0,1.8*magnify*Math.max(1,1.4/C.aspect)).applyEuler(new T.Euler(.08+tilt,-.27+.54*clampAt(806,919)+delta,0,'YXZ')).add(center)))

 C.up.copy(new V(0,1,0).transformDirection(h.matrixWorld));roll=0

 }

 if((jointView25===3&&n>=712&&n<=974)||(jointView25===4&&n>=1155&&n<=1400)){

 let isHip=jointView25===3,u=isHip?clampAt(712,974):clampAt(1155,1400)

 let center=isHip?new V(0,-1.18,.24):rigs[1].socket.getWorldPosition(new V()).add(new V(-.44,-.39,.05))

 let eye=isHip?new V(.35+1.15*u,.21,7.51-1.88*u):new V(.65+1.96*u,.18,7.07-1.51*u)

 C.position.copy(eye.multiplyScalar(magnify).applyEuler(new T.Euler(-tilt,delta,0,'YXZ')).add(center))

 target=center;C.up.set(0,1,0);roll=0

 }

 if((jointView25===1&&n>=549&&n<=673)||(jointView25===2&&n>=650&&n<=799)){

 let foot25=jointView25===2,h=foot25?rigs[0].foot:trunk

 let focus=foot25?new V(.08,-1.24,.35):new V(0,.695,.2)

 let eye=foot25?new V(3.4-2*clampAt(650,799),-6.55,4.44):new V(-.85+1.55*clampAt(549,673),.67,9.9)

 C.fov=33;C.updateProjectionMatrix()

 C.position.copy(h.localToWorld(eye.sub(focus).multiplyScalar(magnify).applyEuler(new T.Euler(-tilt,delta,0,'YXZ')).add(focus)))

 target=h.localToWorld(focus)

 C.up.copy(new V(0,1,0).transformDirection(h.matrixWorld));roll=0

 }

 C.lookAt(target);C.rotateZ(roll);if(!locked&&n>=367&&n<439){C.projectionMatrix.elements[8]=.273;C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}let begin42=[636,685,829,871][view42]
 if(view42>=0&&n>=begin42&&n<begin42+60){
 let id=view42,r=rigs[1],o=[r.elbow,r.arm,r.leg,r.shin][id]
let target=[[.72,-1.27,.63],[0,-1.02,.68],[0,-1.32,.71],[0,-.81,1.57]][id]
let offset=[[2.43,-.55,1.76],[1.3,.15,1.33],[2.14,.19,2.67],[1.65,-.16,2.49]][id]
let focus=o.localToWorld(new V(...target))
C.position.copy(focus).add(new V(...offset).multiplyScalar(magnify).applyEuler(new T.Euler(tilt,delta,0)).applyQuaternion(o.getWorldQuaternion(new Q())))
C.up.set(0,1,0).applyQuaternion(o.getWorldQuaternion(new Q()))
C.lookAt(focus);print38(S,C);C.up.set(0,1,0)
 }else{
 if(view42>=0){view42=-1;el('#surface42').value=''}
 if(inspecting)inspectDrive();else if(quad)quadRender(display);else print38(S,C)
 }

 n=current=display;el('input').value=n;el('em').textContent='F'+n+'  '+(n<350?'Planet':n>=790&&n<918?'Knee armor':phases.findLast(a=>a[0]<=F)[1])+'  '+((n-261)/25).toFixed(1)+' s'

}

const audio=new Audio('data:audio/mp4;base64,__ORBIT_MIX__')

function pause(){audio.pause();el('#go').textContent='Play'}

function seek(n){queuedSeek=null;audio.currentTime=(n-261)/25;show(n)}

// Coalesce pointer/input bursts and sample the audio clock just once per tick.
let dirty=-1,redrawing=-1,queuedSeek=null
function requestView(i){dirty=dirty===-1||dirty===i?i:4}
function loop(){
 const frame=queuedSeek??(audio.paused?current:Math.min(1700,261+Math.floor(audio.currentTime*25)))
 if(queuedSeek!==null){audio.currentTime=(frame-261)/25;queuedSeek=null}
 if(frame!==current)show(frame)
 else if(dirty!==-1){
  redrawing=quad&&dirty<4?dirty:-1
  try{show(current)}finally{redrawing=-1}
 }
 dirty=-1
 requestAnimationFrame(loop)
}

for(let btn of document.querySelectorAll('#start,#inspect,#flight,#mode,#robot,#joint,#abs,#pelvis,#arms,#flex'))btn.addEventListener('click',()=>{feetView=kneeView=false},true)

let test17=0

el('#flex').onclick=()=>{

 pause();if(inspecting)inspectionToggle(false);locked=true;delta=.41;tilt=.16;magnify=1.08;el('#mode').textContent='Detail view';seek(1440)

 let id=++test17,start=performance.now()

 function bend(now){

 if(test17!==id)return

 let t=Math.min(1,(now-start)/4200)

 flex17=Math.sin(pi*t)**2

 show(1440)

 if(t<1)requestAnimationFrame(bend);else flex17=0

 }

 requestAnimationFrame(bend)

}

document.querySelector('footer').addEventListener('pointerdown',()=>{test17++;if(flex17){flex17=0;show(current)}},true)

document.addEventListener('keydown',()=>{test17++;flex17=0},true)

el('#feet').onclick=()=>{pause();if(inspecting)inspectionToggle(false);feetView=true;kneeView=false;locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(738)}

el('#knee').onclick=()=>{pause();if(inspecting)inspectionToggle(false);feetView=false;kneeView=true;locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(783)}

el('#go').onclick=async()=>{if(!audio.paused)return pause();if(current>=1700)seek(261);await audio.play();el('#go').textContent='Pause'}

el('#mode').onclick=()=>{locked=!locked;el('#mode').textContent=locked?'Detail view':'Full view';delta=tilt=0;magnify=1;show(current)}

el('input').oninput=e=>{pause();queuedSeek=+e.target.value}


const sound46=document.createElement('div')
sound46.id='sound46'
sound46.innerHTML='<input type="range" min="0" max="100" value="100" step="1" aria-label="Volume" id="volume46"><output for="volume46">100%</output>'
el('footer').append(sound46);sound46.prepend(el('#music'))
let level46=100
function volume46(v,muted=false){
 if(v>0)level46=v
 audio.volume=v/100;audio.muted=muted||v===0
 const actual=audio.muted?0:v
 el('#volume46').value=actual
 el('#sound46 output').textContent=actual+'%'
 el('#music').textContent=audio.muted?'Unmute':'Mute'
 el('#music').setAttribute('aria-pressed',String(audio.muted))
 try{localStorage.setItem('unicronVolume46',JSON.stringify([level46,audio.muted]))}catch{}
}
el('#volume46').oninput=e=>volume46(+e.target.value)
el('#volume46').onkeydown=e=>e.stopPropagation()
el('#music').onclick=()=>volume46(level46,!audio.muted)
try{let a=JSON.parse(localStorage.getItem('unicronVolume46'));if(a&&a[0]>0&&a[0]<=100)volume46(a[0],!!a[1])}catch{}


el('#surface42').onchange=e=>{
 pause();if(inspecting)inspectionToggle(false)
 view42=e.target.value===''?-1:+e.target.value
 locked=true;delta=tilt=0;magnify=1;el('#mode').textContent='Detail view'
 seek(view42<0?current:[636,685,829,871][view42])
}
for(let b of document.querySelectorAll('footer button:not(#go):not(#tones):not(#reset)'))b.addEventListener('click',()=>{view42=-1;el('#surface42').value=''},true)
el('#reset').onclick=()=>{delta=tilt=0;magnify=1;show(current)}

onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();pause();seek(Math.max(261,Math.min(1700,current+(e.key==='ArrowLeft'?-1:1))))}}

el('#robot').onclick=()=>{pause();delta=tilt=0;magnify=1;seek(1473)}

el('#start').onclick=()=>{pause();delta=tilt=0;magnify=1;locked=true;el('#mode').textContent='Detail view';seek(261)}

el('footer select:last-of-type').onchange=e=>audio.playbackRate=+e.target.value

audio.onended=()=>{pause();show(1700)}

let canvas=renderer.domElement

const cinemaButton=el('#cinema')
function setCinema(enabled){
 cinema=enabled
 cinemaButton.setAttribute('aria-pressed',String(cinema))
 if(cinema){
  if(inspecting)inspectionToggle(false)
  locked=true
  view42=-1
  el('#surface42').value=''
  el('#mode').textContent='Detail view'
 }
 delta=tilt=0
 magnify=1
}
setCinema(cinema)
cinemaButton.onclick=()=>{
 setCinema(!cinema)
 if(quad)multi.click()
 else show(current)
}
const multi=document.querySelector('#multi'),views=document.querySelector('#views')
let quad=false
const angles=[[0,0],[0,.06],[1.62,.18],[-2.84,.44]]
const panes=angles.map(([yaw,pitch])=>({cam:new T.PerspectiveCamera(36,1,.05,240),yaw,pitch,zoom:1}))
// Share rigid geometry and a single transform palette between the four cameras.
// Keep the original graph for animation, solo rendering and transform ownership.
function buildOrbitBatches(){
 if(!renderer.capabilities.isWebGL2||!renderer.capabilities.vertexTextures)return null
 const bins=new Map(), objects=[]
 root.updateMatrixWorld(true)
 root.traverse(m=>{
  const g=m.geometry,a=m.material,line=m.isLine
  if(!g||!a||m.isInstancedMesh||m.isSkinnedMesh||a.map||a.transparent||
     a.vertexColors||a.opacity!==1||m.layers.mask!==1||m.renderOrder!==0||
     m.name==="Compression spring"||g.morphAttributes.position||g.attributes.position.isInterleavedBufferAttribute||
     (line?!a.isLineBasicMaterial:(!m.isMesh||!a.isMeshStandardMaterial||!g.attributes.normal||
        a.emissive.getHex()!==0||a.userData.finishIndex===undefined)))return
  const key=line?'ink':a.userData.finishIndex+' '+a.side
  if(!bins.has(key))bins.set(key,{line,mat:a,parts:[],count:0})
  const b=bins.get(key),id=objects.length
  b.parts.push({m,id});objects.push(m);b.count+=g.attributes.position.count
 })
 if(!objects.length)return null
 const data=new Float32Array(512*4*Math.ceil(objects.length/128))
 const palette=new T.DataTexture(data,512,data.length/2048,T.RGBAFormat,T.FloatType)
 palette.needsUpdate=true
 const container=new T.Group()
 const vertexStart=`
  uniform highp sampler2D poseAtlas;
  attribute float componentId;
  mat4 poseMatrix(){
   int part=int(componentId);
   ivec2 p=ivec2((part%128)*4, part/128);
   return mat4(texelFetch(poseAtlas,p,0),texelFetch(poseAtlas,p+ivec2(1,0),0),
     texelFetch(poseAtlas,p+ivec2(2,0),0),texelFetch(poseAtlas,p+ivec2(3,0),0));
  }
 `
 for(const [key,b] of bins){
  let xyz=new Float32Array(b.count*3),normal=b.line?null:new Float32Array(xyz.length)
  let color=new Float32Array(xyz.length),ids=new Float32Array(b.count),idx=[],offset=0
  for(let {m,id} of b.parts){
   const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,c=m.material.color
   xyz.set(p.array,3*offset);if(normal)normal.set(n.array,3*offset)
   ids.fill(id,offset,offset+p.count)
   for(let j=offset;j<offset+p.count;j++)c.toArray(color,3*j)
   const a=g.index?.array,at=i=>offset+(a?a[i]:i),end=a?a.length:p.count
   if(b.line){
    for(let j=0;j+1<end;j+=m.isLineSegments?2:1)idx.push(at(j),at(j+1))
    if(m.isLineLoop)idx.push(at(end-1),at(0))
   }else{
    const flip=m.matrixWorld.determinant()<0
    for(let j=0;j<end;j+=3)idx.push(at(j),at(j+(flip?2:1)),at(j+(flip?1:2)))
   }
   offset+=p.count
  }
  const g=new T.BufferGeometry()
  for(let [k,a] of [['position',xyz],['normal',normal],['color',color],['componentId',ids]])if(a)g.setAttribute(k,new T.BufferAttribute(a,k==='componentId'?1:3))
  g.setIndex(idx)
  const mat=b.mat.clone()
  mat.color.set(0xffffff);mat.vertexColors=true
  mat.customProgramCacheKey=()=>'orbit-quad-'+key
  mat.onBeforeCompile=(sh,render)=>{
   b.mat.onBeforeCompile(sh,render)
   sh.uniforms.poseAtlas={value:palette}
   sh.vertexShader=vertexStart+sh.vertexShader.replace('void main() {','void main() {\n mat4 pose=poseMatrix();')
    .replace('#include <begin_vertex>','vec3 transformed=(pose*vec4(position,1.)).xyz;')
    .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
     mat3 basis=mat3(pose);
     objectNormal=basis*(objectNormal/max(vec3(1e-12),vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));`)
  }
  const combined=b.line?new T.LineSegments(g,mat):new T.Mesh(g,mat)
  combined.frustumCulled=false;combined.layers.set(1);container.add(combined)
 }
 S.add(container)
 for(const m of objects)m.layers.set(2)
 return {
  update(){
   for(let i=0;i<objects.length;i++){
    let m=objects[i],p=m
    while(p&&p.visible)p=p.parent
    if(p)data.fill(0,i*16,i*16+16)
    else m.matrixWorld.toArray(data,i*16)
   }
   palette.needsUpdate=true
  }
 }
}
let orbitBatch=null,prepared=false


function prepareQuad(){
 if(prepared)return
 orbitBatch=buildOrbitBatches()
 if(orbitBatch)C.layers.enable(2)
 prepared=true
}
function quadRender(n){
 prepareQuad()
 if(redrawing<0)orbitBatch?.update()

 const size=pen38.uniforms.res38.value
 renderer.getDrawingBufferSize(size)
 const w=Math.floor(size.x/2),h=Math.floor(size.y/2)
 source38.setSize(size.x,size.y)
 source38.scissorTest=true
 const oldGlobe=globe.visible
 const target=root.localToWorld(new V(0,-1.23*clampAt(536,860,n),.67*(clampAt(373,410,n)-clampAt(571,670,n))))
 const spin=root.getWorldQuaternion(new Q())
 const auto=S.matrixWorldAutoUpdate
 for(let i=0;i<4;i++){
  if(redrawing>=0&&redrawing!==i)continue
  const x=i%2?w:0,y=i<2?h:0,width=x?size.x-w:w,height=y?size.y-h:h
  source38.viewport.set(x,y,width,height)
  source38.scissor.set(x,y,width,height);renderer.setRenderTarget(source38)
  const {cam,yaw,pitch,zoom}=panes[i]
  if(i){
   globe.visible=false
   cam.aspect=width/height
   const reach=1+clampAt(395,500,n)*.17-.18*clampAt(1010,1200,n)
   const d=Math.max(i===1?27.5:30.5,28*reach/cam.aspect)*zoom
   cam.position.set(0,0,d).applyEuler(new T.Euler(-pitch,yaw,0,'YXZ')).applyQuaternion(spin).add(target)
   cam.up.set(0,1,0).applyQuaternion(spin);cam.lookAt(target)
   cam.setViewOffset(100,100,0,i===1?-4:9,100,100);cam.aspect=width/height;cam.updateProjectionMatrix()
  }
  const eye=i?cam:C
  if(orbitBatch){eye.layers.disable(2);eye.layers.enable(1)}
  renderer.render(S,eye)
  if(orbitBatch){eye.layers.disable(1);eye.layers.enable(2)}
  S.matrixWorldAutoUpdate=false
 }
 S.matrixWorldAutoUpdate=auto;globe.visible=oldGlobe
 source38.scissorTest=false;source38.viewport.set(0,0,size.x,size.y);source38.scissor.copy(source38.viewport);renderer.setRenderTarget(null)
 renderer.render(paper38,ortho38)
}
multi.onclick=()=>{
 if(!quad && cinema)setCinema(false)
 quad=!quad;fingers.clear();dirty=-1;renderer.setPixelRatio(Math.min(devicePixelRatio,quad?1.25:2))
 multi.setAttribute('aria-pressed',String(quad))
 multi.lastElementChild.textContent=quad?'Single View':'4 Views'
 views.hidden=!quad
 show(current)
}
const which=(x,y)=>quad?Number(x>=innerWidth/2)+2*Number(y>=innerHeight/2):0
let activePane=0
const fingers=new Map()
function gap(){let [a,b]=fingers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
function zoomBy(factor,i){
 const scale=v=>Math.min(3.3,Math.max(.16,v*factor))
 if(i)panes[i].zoom=scale(panes[i].zoom);else magnify=scale(magnify)
 requestView(i)
}
canvas.onpointerdown=e=>{
 if(!fingers.size)activePane=which(e.clientX,e.clientY)
 canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY])
}
canvas.onpointermove=e=>{
 const prev=fingers.get(e.pointerId)
 if(!prev)return
 const span=fingers.size===2?gap():0
 fingers.set(e.pointerId,[e.clientX,e.clientY])
 if(fingers.size===1){
  const dx=(e.clientX-prev[0])*.008,dy=(e.clientY-prev[1])*.008
  if(activePane){const c=panes[activePane];c.yaw-=dx;c.pitch=Math.max(-1.54,Math.min(1.54,c.pitch-dy))}
  else {delta-=dx;tilt+=dy}
  requestView(activePane)
 }else if(span>2&&gap()>2)zoomBy(span/gap(),activePane)
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>fingers.delete(e.pointerId)
canvas.onwheel=e=>{e.preventDefault();zoomBy(Math.exp(e.deltaY*.001),which(e.clientX,e.clientY))}
canvas.ondblclick=e=>{
 const i=which(e.clientX,e.clientY)
 if(i){panes[i].yaw=angles[i][0];panes[i].pitch=angles[i][1];panes[i].zoom=1}
 else{delta=tilt=0;magnify=1}
 requestView(i)
}
onresize=()=>{renderer.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;show(current)}

onresize();document.querySelector('#splash').remove();requestAnimationFrame(loop)







el('#focusPart').onchange=e=>{

 let keys=e.target.value.split(' ')

 for(let [k,mat] of Object.entries(paints)){

 mat.emissive.setHex(keys.includes(k.replace(/[0-9]+$/,''))?0x039eb4:0)

 mat.color.setHex(keys.includes(k.replace(/[0-9]+$/,''))?0x74faff:0xffffff)}

 show(current)}



el('#abs').onclick=()=>{pause();locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(1008)}

el('#hinge').onclick=()=>{pause();if(inspecting)inspectionToggle(false);jointCam20=true;feetView=kneeView=locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(575)}

for(let b of document.querySelectorAll('#start,#inspect,#flight,#mode,#robot,#joint,#abs,#pelvis,#arms,#flex,#knee,#feet'))b.addEventListener('click',()=>{jointCam20=false},true)

let color20=false

const accents20=[]

root.traverse(o=>{

 if(!o.isMesh||!o.material?.isMeshStandardMaterial)return

 let p=o,zone=''

 while(p&&p!==root){

 if(['Shoulder ball race','Shoulder rocker','Fork','Bearing cover','Return link','Humeral support','Hinge shoe','Bearing end','Brachial shield','Wrist bezel','Split race','Elbow socket','Toe housing','Hip socket','Cheek','Knee indexing clutch','Split neck bearing','Patella bridge','Clavicle return','Coaxial elbow hub','Trunnion bearing','Knee link 0','Knee link 1','Knee link 2','Knee link 3','Shoulder gearbox'].includes(p.name)){zone=p.name;break}

 p=p.parent

 }

 if(!zone)return

 let original=o.material,src=original.color.getHex()

 let hex=[D,N,0x283747,0x182739,0x25374c,0x51687d,0x384960,0x506881].includes(src)?(src===N?0x123e4b:0x27606b):[B,0x657e98,0x8799b0].includes(src)?0xc5d8dd:null

 if(hex===null)return

 let alt=original.clone();alt.onBeforeCompile=original.onBeforeCompile;alt.color.setHex(hex)

 accents20.push([o,original,alt])

})

el('#tones').onclick=()=>{

 color20=!color20

 for(let [o,base,alt] of accents20)o.material=color20?alt:base

 el('#tones').textContent=color20?'Original colors':'Teal and silver'

 show(current)

}



for(let b of document.querySelectorAll('footer button:not(#go):not(#tones):not(#reset)'))b.addEventListener('click',()=>{handCam21=false},true)

for(let [id,n] of [['#palm',678],['#grip',1240]])el(id).onclick=()=>{pause();if(inspecting)inspectionToggle(false);locked=jointCam20=feetView=kneeView=false;handCam21=true;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(n)}



el('#ruby').onclick=()=>{pause();if(inspecting)inspectionToggle(false);locked=handCam21=jointCam20=feetView=kneeView=false;abdomenCam22=true;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(1008)}

for(let b of document.querySelectorAll('footer button:not(#ruby):not(#go):not(#tones):not(#reset)'))b.addEventListener('click',()=>{abdomenCam22=false},true)



el('#gears').onclick=()=>{pause();if(inspecting)inspectionToggle(false);locked=handCam21=jointCam20=feetView=kneeView=false;gearView23=true;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(806)}

for(let b of document.querySelectorAll('footer button:not(#gears):not(#go):not(#tones):not(#reset)'))b.addEventListener('click',()=>{gearView23=false},true)



for(let b of document.querySelectorAll('footer button:not(#go):not(#reset):not(#tones)'))b.addEventListener('click',()=>jointView25=0,true)

for(let [id,cam,n] of [['#hip26',3,712],['#shoulder26',4,1155],['#rodArm',1,549],['#rodFoot',2,650]])el(id).onclick=()=>{

 pause();if(inspecting)inspectionToggle(false);locked=feetView=kneeView=jointCam20=handCam21=false

 jointView25=cam;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(n)

}


el('#pelvis').onclick=()=>{pause();if(inspecting)inspectionToggle(false);locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(946)};el('#arms').onclick=()=>{pause();locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(367)};el('#flight').onclick=()=>{pause();locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(1478)};el('#joint').onclick=()=>{pause();locked=false;delta=tilt=0;magnify=1;el('#mode').textContent='Full view';seek(843)}
