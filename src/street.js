import * as THREE from 'three'

const add = (a,b) => a.map((v,i) => v+b[i]), sub = (a,b) => a.map((v,i) => v-b[i]), mul = (a,k) => a.map(v => v*k)
const cross = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a], unit = a => mul(a,1/Math.hypot(...a))
const {sin,cos,PI} = Math, up = [0,0,1], steel = [153,159,159,.48], silver = [192,195,189,.65], iron = [40,44,46,.36], black = [22,24,25,.18], gold = [241,163,25,.4]
// the trees at this corner, in plan coordinates: their beds are here, the trees themselves in tower.js
export const trees = [[-20,19.6],[-11,19.6],[-2,19.6],[20.8,8],[20.8,-1],[20.8,-10],[42.6,6],[42.6,-6],[42.8,46],[21,46],[21,58],[42.8,-19],[42.8,-31],[20.8,71],[42.8,59]]

export function furniture() {
  const batch = () => ({p:[],n:[],c:[],i:[],parts:[],closed:[]}), S = batch(), L = batch(), T = batch(), all = [S,L,T]
  let g = S, o = [0,0,0], u = 1, v = 0
  // Keep index offsets for inspection without splitting the draw calls.
  const road = .05 // the asphalt lies this high, see city.js
  function part(name,x=0,y=0,a=0,h=0) {
    o = [x,y,h]; u = cos(a); v = sin(a)
    for (const b of all) b.parts.push({name,start:b.i.length})
  }
  function point([x,y,z],[i,j,k],c) {
    g.p.push(o[0]+x*u-y*v,o[2]+z,-o[1]-x*v-y*u); g.n.push(i*u-j*v,k,-i*v-j*u)
    if (g===T) g.c.push(...c)
    else g.c.push(c[0],c[1],c[2],Math.round(c[3]*255))
    return g.p.length/3-1
  }
  function face(a,b,d,e,c,N) {
    const n = unit(cross(sub(b,a),sub(d,a))), j = point(a,N?.[0]??n,c)
    point(b,N?.[1]??n,c); point(d,N?.[2]??n,c); g.i.push(j,j+1,j+2)
    if (e) { point(e,N?.[3]??n,c); g.i.push(j,j+2,j+3) }
  }
  function tube(a,b,r,c,n=8,s=r,cap=true) {
    const start = g.i.length, h = sub(b,a), w = unit(h), x = unit(cross(Math.abs(w[2])>.95?[0,1,0]:up,w)), y = cross(w,x), j = g.p.length/3
    for (let i=0;i<n;i++) {
      const t = i*2*PI/n, d = add(mul(x,cos(t)),mul(y,sin(t))), m = unit(add(d,mul(w,(r-s)/Math.hypot(...h))))
      const k = point(add(a,mul(d,r)),m,c), l = j+(i+1)%n*2
      point(add(b,mul(d,s)),m,c); g.i.push(k,l,k+1,l,l+1,k+1)
    }
    if (!cap) return
    for (const f of [-1,1]) {
      const k = g.p.length/3
      for (let i=0;i<n;i++) {
        const t = f*i*2*PI/n
        point(add(f<0?a:b,mul(add(mul(x,cos(t)),mul(y,sin(t))),f<0?r:s)),mul(w,f),c)
        if (i>1) g.i.push(k,k+i-1,k+i)
      }
    }
    g.closed.push([start,g.i.length])
  }
  const post = (x,y,z,h,r,c,n=12,s=r,cap=true) => tube([x,y,z],[x,y,z+h],r,c,n,s,cap)
  // Horizontal sections allow a small chamfer without rounding every corner of a box.
  function hull(rows,c) {
    const start = g.i.length, n = rows[0].length
    for (let j=1;j<rows.length;j++) for (let i=0;i<n;i++) {
      const a = rows[j-1], b = rows[j], k = (i+1)%n
      face(a[i],a[k],b[k],b[i],c)
    }
    for (const a of [rows[0].slice().reverse(),rows.at(-1)]) for (let i=2;i<n;i++) face(a[0],a[i-1],a[i],null,c)
    g.closed.push([start,g.i.length])
  }
  function box([x,y,z],[w,d,h],c,b=0) {
    const row = (t,k) => [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*(w/2-k),y+j*(d/2-k),z+t])
    hull(b?[row(-h/2,b),row(b-h/2,0),row(h/2-b,0),row(h/2,b)]:[row(-h/2,0),row(h/2,0)],c)
  }
  // At the NW corner the specified foot fell in Leonard Street. Leave the curb ramp open too.
  for (const [x,y] of [[21.6,3.5],[-14,20.4],[21.8,-13],[41.4,20.4],[20.91,32.72],[41.6,-8],[41.6,56]]) {
    part('lamp',x,y,x<0?PI/2:x>31?PI:0)
    post(0,0,0,8.2,.1,steel,8,.055)
    post(0,0,0,.055,.226,iron,16); post(0,0,.055,.27,.21,steel,16,.187); post(0,0,.325,.105,.187,steel,16,.109)
    for (const z of [.43,7.53,7.68,8.16]) post(0,0,z,.04,z<1?.119:.073,silver)
    const bend=t=>[2.4*t,0,8.19-.6*(1-t)**3]
    const ring=(i,j)=>{
      const t=i/7, a=j*PI/4, r=.054-.003*i, d=unit([-.75*(1-t)**2,0,1])
      const n=add([0,cos(a),0],mul(d,sin(a)))
      return [add(bend(t),mul(n,r)),n]
    }
    for(let i=0;i<7;i++) for(let j=0;j<8;j++) {
      const q=[ring(i,j),ring(i,j+1),ring(i+1,j+1),ring(i+1,j)]
      face(...q.map(p=>p[0]),steel,q.map(p=>p[1]))
    }
    const oval = (z,w,d) => Array.from({length:16},(_,i)=>[2.68+w*cos(i*PI/8),d*sin(i*PI/8),z])
    hull([oval(8.12,.31,.13),oval(8.15,.35,.15),oval(8.21,.35,.15),oval(8.26,.26,.116)],steel)
    g=L; hull([oval(8.105,.23,.101),oval(8.121,.257,.113)],[255,229,185,1]); g=S
  }

  const sheet = typeof document==='undefined'?null:document.createElement('canvas')
  if (sheet) {
    sheet.width=1024; sheet.height=512
    const ctx=sheet.getContext('2d')
    ctx.textAlign='center'; ctx.textBaseline='middle'
    for (const [i,label] of ['Leonard St','Church St','ONE WAY'].entries()) {
      ctx.save(); ctx.translate(0,i*156); ctx.fillStyle=i===2?'#17191a':'#006944'; ctx.fillRect(0,0,1024,156)
      ctx.strokeStyle=ctx.fillStyle='white'; ctx.lineWidth=5; ctx.strokeRect(10,9,1004,138)
      if (i===2) {
        ctx.beginPath()
        for (const p of [[57,35],[776,35],[776,16],[979,78],[776,140],[776,121],[57,121]]) ctx.lineTo(...p)
        ctx.fill(); ctx.fillStyle='black'
      }
      ctx.scale(1.48,1); ctx.font='600 '+(i===2?80:128)+'px "Helvetica Neue", Arial, sans-serif'
      ctx.fillText(label,i===2?288:346,84,620); ctx.restore()
    }
  }
  function sign(i,x,y,z,dir) {
    const w=i===2?.455:.45, h=i===2?.15:.115
    box([x,y,z],[2*w,.018,2*h],steel)
    g=T
    for (const side of [1,-1]) {
      const j=g.p.length/3
      for (const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]) point([x+a*w*side,y-side*.010,z+b*h],[0,-side,0],[(1+a*(i===2?side*dir:1)*.997)/2,1-(156*i+78-b*77)/512])
      g.i.push(j,j+1,j+2,j,j+2,j+3)
    }
    g=S
  }
  // Keep both lower signs on the pavement. The NE pole also has to clear two crossing entrances.
  for (const church of [true,false]) {
    const d=church?-1:1
    part('signal',church?43.18:15.9,church?34.99:20.01,church?0:PI/2)
    post(0,0,0,6.2,.085,steel,16); post(0,0,0,.41,.205,steel,12,.12)
    tube([0,0,5.6],[5.5*d,0,5.6],.074,steel,12,.048)
    tube([0,0,6.14],[4.93*d,0,5.63],.016,silver)
    for (const z of [2.6,3,3.2,3.7,5.6,6.13]) post(0,0,z-.035,.07,.103,steel)
    for (const t of [5.5,3.3,-.32]) {
      const x=t*d,z=t>0?5.58:3
      if (t<0) tube([0,0,z],[x,0,z],.041,steel)
      box([x,-.048,z],[.095,.106,.18],iron,.005)
      box([x,-.133,z],[.34,.2,1.05],gold,.007)
      for (let i=0;i<3;i++) {
        const h=z+.34-i*.34, on=i===(church?2:0)
        tube([x,-.23,h],[x,-.257,h],.158,black,16)
        if (on) g=L
        tube([x,-.256,h],[x,-.271,h],.14,on?(church?[39,255,162,.7]:[255,42,21,.7]):[[63,17,15,.8],[65,41,12,.8],[11,48,40,.8]][i],20,.136)
        g=S
        const rim=(j,k)=>{ const a=(j/10-.5)*3.65; return [x+.15*sin(a),-.249-k*(.115+.1*cos(a)),h+.15*cos(a)] }
        for(let j=0;j<10;j++) {
          const a=rim(j,0), b=rim(j+1,0), p=rim(j+1,1), q=rim(j,1)
          face(a,b,p,q,black); face(q,p,b,a,black)
        }
      }
    }
    sign(church?0:1,.48*d,0,3.7,d); sign(2,.49*d,0,3.2,d)
    tube([0,0,2.6],[.174*d,0,2.6],.044,iron)
    box([.245*d,0,2.6],[.18,.42,.46],black,.006)
    box([.344*d,0,2.824],[.16,.42,.014],iron)
    g=L
    const ink=church?[255,110,14,.35]:[255,250,240,.35]
    function stroke(x,y,X,Y,r) {
      const l=Math.hypot(X-x,Y-y), a=(Y-y)*r/l,b=(x-X)*r/l
      const p=(s,t,k)=>[.337*d,d*(s+k*a),2.6+t+k*b]
      face(p(x,y,1),p(X,Y,1),p(X,Y,-1),p(x,y,-1),ink)
    }
    if (church) {
      stroke(0,-.129,0,.03,.078); stroke(-.051,-.08,-.127,.024,.022)
      for(let j=0;j<4;j++) stroke(j*.043-.065,.01,j*.043-.065,.157-.017*Math.abs(j-1),.016)
    } else {
      tube([.335,0,2.744],[.338,0,2.744],.034,ink,10)
      for (const a of [[0,.093,-.021,-.015,.028],[-.02,0,.082,-.15,.019],[-.02,0,-.09,-.155,.019],[-.01,.08,-.103,.006,.016],[0,.08,.091,.014,.016]]) stroke(...a)
    }
    g=S
  }

  function lining(z,h,r,s,c) {
    const j=S.i.length, k=S.n.length
    post(0,0,z,h,r,c,24,s,false)
    for(let i=j;i<S.i.length;i+=3) [S.i[i],S.i[i+1]]=[S.i[i+1],S.i[i]]
    for(let i=k;i<S.n.length;i++) S.n[i]*=-1
  }
  const orange=[232,85,19,.18], white=[225,221,202,.26]
  part('stack',31.4,5.5,0,road)
  box([0,0,.037],[.8,.8,.074],iron,.007)
  for (const x of [-.33,.33]) for (const y of [-.33,.33]) post(x,y,.074,.021,.033,steel,6)
  let h=.074
  for (const [z,c] of [[.29,[143,68,32,.1]],[.67,orange],[.94,white],[1.48,orange],[1.75,white],[2.29,orange],[2.56,white],[3,orange]]) {
    post(0,0,h,z-h,.19,c,24,.19,false); h=z
  }
  post(0,0,2.53,.01,.18,black,24)
  lining(3,-.46,.177,.177,iron)
  for(let i=0;i<24;i++) {
    const p=(j,r)=>[r*cos(j*PI/12),r*sin(j*PI/12),3]
    face(p(i,.177),p(i,.19),p(i+1,.19),p(i+1,.177),orange)
  }
  for(const x of [-1,1]) for(const y of [-1,1]) {
    part('cone',31.4+x*.6364,5.5+y*.6364,0,road)
    box([0,0,.024],[.394,.394,.048],black,.006)
    const r=z=>.169-.186*z
    let a=.048
    for(const z of [.28,.366,.47,.566,.7095]) {
      post(0,0,a,z-a,r(a),z===.366||z===.566?white:orange,12,r(z),z===.7095); a=z
    }
    post(0,0,.7095,.0005,.022,black)
  }
  for(const west of [false,true]) {
    part('hydrant',west?41.5:21.9,west?41.2:11.5,west?PI:0)
    for(const y of [-1,1]) {
      post(0,y,0,.887,.05,steel); post(0,y,.887,.013,.05,silver,12,.042)
    }
    post(0,0,0,.09,.19,iron,16,.178); post(0,0,.09,.44,.143,black,16)
    for(const z of [.103,.499]) post(0,0,z,.029,.161,iron,16)
    for (const [a,b,r] of [[1,0,.096],[0,1,.069],[0,-1,.069]]) {
      const axis=t=>[a*t,b*t,.346]
      tube(axis(.09),axis(.198),r,black,12); tube(axis(.19),axis(.237),r+.012,silver,12,r)
      tube(axis(.237),axis(.266),.032,steel,5)
    }
    post(0,0,.53,.039,.18,silver,16); post(0,0,.569,.096,.155,silver,16,.112); post(0,0,.665,.039,.112,silver,16,.048)
    post(0,0,.704,.046,.035,steel,5)
    for(let i=0;i<8;i++) post(.164*cos(i*PI/4),.164*sin(i*PI/4),.569,.015,.012,iron,6)
  }
  for(const [x,y] of [[21.4,19.4],[43.4,33.94],[42.2,12.6]]) {
    part('basket',x,y)
    const green=[30,83,60,.38]
    post(0,0,.018,.465,.213,black,24,.242)
    post(0,0,.483,.344,.242,black,24,.257,false)
    lining(.829,-.35,.256,.241,black)
    for(let j=0;j<24;j++) {
      const p=(z,k,r)=>{const a=j*PI/12+k*.061; return [(r+.058*z)*cos(a),(r+.058*z)*sin(a),z]}
      hull([0,.834].map(z=>[p(z,-1,.218),p(z,-1,.23),p(z,1,.23),p(z,1,.218)]),green)
    }
    for(const z of [.046,.59]) post(0,0,z,.04,.234+.058*z,green,24,.237+.058*z,false)
    // The folded bag hides the ends of the slats.
    post(0,0,.773,.082,.28,black,24,.28,false); post(0,0,.855,.025,.28,iron,24,.272,false)
    lining(.88,-.055,.272,.256,black)
  }

  part('mail',43.4,36.2,-PI/2)
  const blue=[26,62,113,.43], navy=[16,41,77,.4]
  for(const x of [-.209,.209]) for(const y of [-.209,.209]) box([x,y,.17],[.065,.067,.34],navy)
  box([0,0,.655],[.51,.53,.7],blue,.006)
  for(let i=0;i<14;i++) {
    const p=(x,j)=>[x,.265*cos(j*PI/14),1.005+.265*sin(j*PI/14)]
    const n=j=>[0,cos(j*PI/14),sin(j*PI/14)]
    face(p(-.255,i),p(-.255,i+1),p(.255,i+1),p(.255,i),blue,[n(i),n(i+1),n(i+1),n(i)])
    for(const x of [-.255,.255]) face([x,0,1.005],p(x,i+(x<0?1:0)),p(x,i+(x<0?0:1)),null,blue)
  }
  box([0,-.27,.87],[.444,.021,.25],navy)
  box([0,-.289,.853],[.42,.032,.203],blue,.005)
  for(const x of [-.117,.117]) box([x,-.33,.92],[.02,.063,.024],silver)
  tube([-.13,-.36,.92],[.13,-.36,.92],.013,silver)
  box([0,0,.33],[.52,.54,.044],navy,.005)

  part('kiosk',21.7,-4.6)
  box([0,0,1.45],[.9,.28,2.9],iron,.008)
  box([0,0,.086],[.92,.31,.172],black,.006)
  for(const s of [-1,1]) {
    box([0,s*.142,1.81],[.814,.012,1.42],black)
    g=L
    const panel=(a,b,z,t,c,y)=>face([s*a,-s*y,z],[s*b,-s*y,z],[s*b,-s*y,t],[s*a,-s*y,t],[...c,.12])
    panel(-.375,.375,1.135,2.485,[91,118,163],.15)
    panel(-.375,.375,1.135,2.14,[213,152,142],.151)
    for(let i=0;i<5;i++) panel(-.375+.15*i,-.225+.15*i,1.135,[1.64,1.84,1.53,2.02,1.76][i],i%2?[37,55,85]:[58,77,106],.152)
    panel(-.375,.375,1.135,1.42,[69,102,126],.153)
    g=S
  }
  {
    const nickel = [164,172,173,.73], rubber = [30,31,32,.07], iron = [68,73,74,.48], { sin, cos, PI } = Math
    // The original rack line ran through the sculpture clearance.
    for (const y of [-14.5,-16,-17.5]) {
      part('rack')
      for (const s of [-1,1]) {
        const x = 21.9 + s*.325
        tube([x,y,0],[x,y,.027],.065,iron,10)
        let p = [x,y,.02]
        for (let i = 0; i <= 4; i++) {
          const a = i*PI/8, q = [21.9+s*(.205+.12*cos(a)),y,.705+.12*sin(a)]
          tube(p,q,.025,nickel,8); p = q
        }
      }
      tube([21.695,y,.825],[22.105,y,.825],.025,nickel,8)
    }
    // Tilt about the contact line, then steer both the bars and fork in that tilted frame.
    function bike(x,y,dir,lean,turn,paint,guard,lock) {
      part('bike')
      const a = lean*PI/180, t = turn*PI/180, up = [sin(a),0,cos(a)], f = [0,dir,0], r = cross(f,up), at = (l,h,w=0) => add([x,y,0],add(mul(f,l),add(mul(up,h),mul(r,w))))
      const front = add(mul(f,cos(t)),mul(r,sin(t))), side = cross(front,up), stem = at(.381,.812)
      const steer = (l,h,w=0) => add(stem,add(mul(front,l),add(mul(up,h-.812+l*sin(t)*dir*Math.tan(a)),mul(side,w))))
      const crank = at(-.083,.305), seat = at(-.204,.785), rear = at(-.527,.34), axle = steer(.145,.34), fork = steer(.049,.648)
      const rod = (p,q,d=.013,c=paint,n=6) => tube(p,q,d,c,n)
      function wheel(o,u,v) {
        const rim = (d,w,h) => add(o,add(mul(v,w),mul(d,h))), radial = b => add(mul(u,cos(b)),mul(up,sin(b)))
        rod(rim(up,-.052,0),rim(up,.052,0),.024,nickel,8)
        for (let i = 0; i < 20; i++) rod(rim(up,i%2?.029:-.029,0),rim(radial(i*PI/10),0,.296),.0015,nickel,3)
        // A single section includes the rim, so the inside of the tyre costs nothing.
        const profile = [[0,.34],[.014,.333],[.0175,.32],[.011,.306],[.011,.291],[-.011,.291],[-.011,.306],[-.0175,.32],[-.014,.333]]
        const start = g.i.length, normal = (d,j) => {
          const [w,h] = sub(profile[(j+1)%9],profile[(j+8)%9])
          return unit(sub(mul(d,w),mul(v,h)))
        }
        for (let i = 0; i < 24; i++) {
          const d = radial(i*PI/12), e = radial((i+1)*PI/12)
          for (let j = 0; j < profile.length; j++) {
            const b = profile[j], c = profile[(j+1)%profile.length]
            const metal = j>=3 && j<=5
            face(rim(d,...b),rim(e,...b),rim(e,...c),rim(d,...c),metal ? nickel : rubber,metal ? undefined : [normal(d,j),normal(e,j),normal(e,j+1),normal(d,j+1)])
          }
        }
        g.closed.push([start,g.i.length])
        if (guard) for (let i=0;i<14;i++) {
          const p = radial((i-1)*PI/12), d = radial(i*PI/12)
          face(rim(p,-.026,.353),rim(d,-.026,.353),rim(d,.026,.353),rim(p,.026,.353),iron,[p,d,d,p])
          face(rim(p,.026,.353),rim(d,.026,.353),rim(d,-.026,.353),rim(p,-.026,.353),iron,[p,d,d,p].map(k => mul(k,-1)))
        }
      }
      wheel(rear,f,r); wheel(axle,front,side)
      rod(crank,seat,.017); rod(crank,fork,.021); rod(at(-.182,.697),stem,.016); rod(fork,stem,.024)
      rod(seat,at(-.237,.909),.013,nickel); rod(stem,steer(0,.977),.014,nickel)
      rod(steer(0,.977),steer(.07,1),.015,iron); rod(steer(.07,1,-.118),steer(.07,1,.118),.011,nickel)
      const leather = guard ? [99,61,43,.21] : rubber
      rod(at(-.309,.932),at(-.103,.931),.031,leather,8)
      rod(at(-.282,.93,-.068),at(-.282,.93,.068),.043,leather,8)
      rod(at(-.083,.305,-.101),at(-.083,.305,.101),.021,iron)
      rod(at(-.083,.305,.058),at(-.083,.305,.069),.085,iron,12)
      rod(at(-.527,.368,.062),at(-.083,.366,.062),.024,guard ? paint : iron)
      rod(at(-.527,.312,.062),at(-.083,.227,.062),.004,rubber,4)
      for (const s of [-1,1]) {
        const hub = at(-.527,.34,s*.043), knee = steer(.05,.602,s*.039), end = steer(.023,1.029,s*.238)
        rod(hub,seat,.009); rod(hub,crank,.01); rod(fork,knee); rod(knee,steer(.145,.34,s*.043),.012)
        rod(steer(.07,1,s*.118),end,.015,leather)
        rod(at(-.083,.305,s*.093),at(-.083+.13*s,.305+.092*s,s*.093),.012,nickel,5)
        box(at(-.083+.13*s,.305+.092*s,s*.146),[.105,.069,.022],rubber)
      }
      const l = (lock-y)*dir, pad = (s,h) => at(l+s*.054,h,s*.047)
      for (const s of [-1,1]) rod(pad(s,.636),pad(s,.887),.009,rubber,5)
      for (const h of [.636,.887]) rod(pad(-1,h),pad(1,h),h>.8?.009:.016,rubber,5)
    }
    bike(21.708,-14.34,1,6,-13,[34,38,39,.42],true,-14.5)
    bike(22.141,-15.77,1,-7,8,[29,73,59,.42],false,-16)
    bike(21.704,-17.39,1,5,16,[224,205,165,.39],true,-17.5)
    bike(22.137,-17.685,-1,-6,-7,[164,46,37,.42],false,-17.5)
  }




  for (const [i,[x,y]] of trees.entries()) {
    part(i%2?'pit':'planted',x,y,x<0?PI/2:x>31?PI:0)
    box([0,0,.015],[1.2,2.4,.03],[67,51,39,0])
    for(const s of [-1,1]) {
      box([.65*s,0,.025],[.1,2.6,.05],[142,137,127,.06])
      box([0,1.25*s,.025],[1.2,.1,.05],[142,137,127,.06])
    }
    function fence(x,y,a,b,n) {
      const p=(k,z)=>[x+a*k/n,y+b*k/n,z]
      for(const z of [.117,.336]) tube(p(0,z),p(n,z),.013,black,4,.013,false)
      for(let j=0;j<n;j++) tube(p(j,.045),p(j,.342),.011,black,3,.011,false)
      // Two-sided strips read as fine bent iron from either side of the fence.
      for(let j=0;j<n;j+=2) {
        const arc=(k,r)=>p(j+1-r*cos(k*PI/3),.336+.096*r*sin(k*PI/3))
        for(let k=0;k<3;k++) {
          const q=[arc(k,1),arc(k+1,1),arc(k+1,.88),arc(k,.88)]
          face(...q,black); face(...q.reverse(),black)
        }
      }
    }
    fence(.65,-1.25,-1.3,0,10); fence(-.65,-1.25,0,2.5,18); fence(-.65,1.25,1.3,0,10)
    tube([.65,1.25,.045],[.65,1.25,.342],.011,black,3,.011,false)
    if(!(i%2)) for(let j=0;j<32;j++) {
      const a=j*2.4+i, c=[[54,87,42,.04],[72,108,52,.04],[106,129,61,.05]][j%3]
      const root=[j%8<4?-.32:.32,(Math.floor(j/8)-1.5)*.51,.03], p=(l,t,h)=>add(root,[l*cos(a)-t*sin(a),l*sin(a)+t*cos(a),h])
      const tip=p(.24,0,.187+.088*sin(3*a)), l=p(.1,-.057,.17), r=p(.1,.057,.17), m=p(.11,0,.19)
      face(root,l,m,null,c); face(l,tip,m,null,c); face(tip,r,m,null,c); face(r,root,m,null,c)
    }
  }

  for(const [x,y] of [[29.6,12],[33,-9],[27,27.5],[35.5,40]]) {
    part('cover',x,y,0,road)
    post(0,0,0,.002,.38,[40,44,46,.10],32)
    post(0,0,.002,.0006,.35,[22,24,25,.06],32)
    for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++) if(i*i+j*j<=12) box([i*.088,j*.088,.0033],[.052,.052,.0014],[70,69,65,.15])
  }
  part('plate',30.8,-20,0,road)
  const layer=(w,d,z)=>[[-w,-d,z],[w,-d,z],[w,d,z],[-w,d,z]]
  hull([layer(.89,1.64,0),layer(.75,1.5,.023)],[52,50,47,.04])
  for(const s of [-1,1]) box([0,s*.751,.014],[1.5,1.494,.022],[83,79,73,.2],.004)

  const [solid,lit,signs] = all.map(b=>{
    const geo=new THREE.BufferGeometry()
    geo.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3)); geo.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3))
    if(b===T) geo.setAttribute('uv',new THREE.Float32BufferAttribute(b.c,2))
    else geo.setAttribute('aC',new THREE.Uint8BufferAttribute(b.c,4,true))
    geo.setIndex(b.i); geo.userData={parts:b.parts,closed:b.closed}
    return geo
  })
  return {solid,lit,signs,sheet,tops:{steam:[31.4,3,-5.5]}}
}
