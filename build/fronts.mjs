import sharp from 'sharp'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const N = 192, W = N * 12, H = N * 19, src = 'art-src/fronts/'
const lines = readFileSync(src + 'sheets.txt', 'utf8').trim().split(/\r?\n/)
const day = Buffer.alloc(W * H * 4), blank = Buffer.alloc(768 * 1536 * 3)
const raw = (b,width,height,channels) => sharp(b,{raw:{width,height,channels}})
const clamp = (x,a=0,b=1) => Math.max(a,Math.min(x,b))
const lin = Array.from({length:256},(_,i)=>i<=10 ? i/3294.6 : ((i/255+.055)/1.055)**2.4)
const byte = x => Math.round(255*clamp(x<.0031308 ? 12.92*x : 1.055*x**(1/2.4)-.055))
const lum = (b,i=0) => .2126*lin[b[i]]+.7152*lin[b[i+1]]+.0722*lin[b[i+2]]

// Guides measured on a 192px proof. Snap to the inside edge of each sash,
// keeping the curtains and blinds even when they are lighter than the stone.
const guides = [
 [40,39,152,158,.20,.13,[96,7],[95,3]],
 [60,29,134,158,.20,.42,[],[93,3]],
 [24,39,171,152,.20,.34,[37,1,52,1,70,4,89,1,104,1,124,4,142,1,157,1],[66,1,95,1,124,1]],
 [26,36,167,163,.35,.42,[96,7],[101,2],12],
 [36,39,157,153,.35,.34,[96,6],[96,2]],
 [41,43,152,164,.30,.42,[96,9],[107,2],25],
 [42,63,153,172,.20,.09,[96,11],[122,2],23],
 [64,42,129,156,.20,.17,[],[100,2]],
 [42,32,151,155,.24,.37,[96,10],[93,2]],
 [47,47,148,146,.30,.36,[78,3,114,3],[]],
 [55,39,137,155,.32,.42,[96,7],[104,2],-23],
 [23,30,170,131,.15,.42,[97,2],[]],
 [30,42,161,144,.18,.15,[113,3],[]],
 [41,43,155,156,.45,.40,[],[]],
 [7,47,184,168,.10,.28,[66,2,126,2],[]],
 [31,32,162,165,.20,.31,[],[]],
 [8,24,185,171,.04,.18,[53,1,96,1,140,1],[]],
 [12,27,182,184,.07,.42,[],[]],
 [21,29,171,164,.15,.08,[60,3,132,3],[]]
]
const rects = []
function mask(b,k,j) {
  const [l,t,r,d,,,xs,ys,arch] = guides[k]
  // Project brightness changes across the opening, excluding the arches.
  function edge(vertical,p,range) {
    let best=-1, at=p
    for(let u=Math.max(2,p-range);u<=Math.min(190,p+range);u++){
      let score=0
      for(let v=vertical?t+Math.abs(arch||0)+4:l+4;v<(vertical?d:r)-4;v+=2){
        const i=4*(vertical?v*N+u:u*N+v)+1, a=vertical?4:4*N
        score+=Math.min(70,Math.abs(b[i]-b[i-a])+.35*Math.abs(b[i+a]-b[i-2*a]))
      }
      score=(score+160)/(1+.045*(p-u)**2)
      if(score>best){ best=score; at=u }
    }
    return at
  }
  const L=edge(true,l,6), R=edge(true,r,6), T=arch?t:edge(false,t,7), D=edge(false,d,7)
  function bars(s,vertical){
    const a=[]
    for(let i=0;i<s.length;i+=2){
      const p=s[i], w=s[i+1], u=edge(vertical,p,4)
      a.push([w>2?p+(vertical?L+R-l-r:T+D-t-d)*.32:u,w])
    }
    return a
  }
  const X=bars(xs,true),Y=bars(ys,false)
  for(let y=T;y<D;y++) for(let x=L;x<R;x++){
    const u=x+.5,v=y+.5
    let a=Math.min(u-L,R-u,v-T,D-v)
    for(const [p,w] of X) a=Math.min(a,Math.abs(u-p)-w)
    for(const [p,w] of Y) a=Math.min(a,Math.abs(v-p)-w)
    if(arch){
      const mid=X[0][0], half=X[0][1], left=u<mid?L:mid+half,right=u<mid?mid-half:R
      const h=Math.abs(arch), f=clamp(Math.min(u-left,right-u)/Math.min(h,(right-left)/2))
      a=Math.min(a,v-T-h*(1-(arch<0?f**.68:Math.sqrt(f*(2-f)))))
    }
    if(k===7 && j===6) a=Math.min(a,Math.max(75-u,u-119,123-v))
    if(k===12 && u>113){
      a=Math.min(a,Math.abs(v-94)-2)
      if([0,4,7,11].includes(j) && v>117) a=Math.min(a,Math.abs((u-117)%6-3)-1,v-120)
    }
    b[(y*N+x)*4+3]=Math.round(255*clamp(.5+a*.65))
  }
}
function mean(b,c,weight){
  let n=0, rgb=[0,0,0]
  for(let i=0;i<b.length;i+=c){
    const w=weight(i/c,b[i+3]/255)
    n+=w
    for(let m=0;m<3;m++) rgb[m]+=lin[b[i+m]]*w
  }
  return rgb.map(x=>x/Math.max(n,.001))
}
const brightness = ([r,g,b])=>.2126*r+.7152*g+.0722*b
// Fit an exposure plane to wall samples only. Match both opposite edges
// to a common profile, across all twelve variants, in linear light.
function finish(tiles,w,h,c,target,wall){
  let n=0,s=0,sx=0,sy=0
  tiles.forEach((b,j)=>{
    for(let y=0;y<h;y++) for(let x=0;x<w;x++) if(wall(y*w+x)){
      const l=lum(b,(y*w+x)*c), u=tiles.length===1?(x+.5)/w-.5:(j%4-1.5)/4, v=tiles.length===1?(y+.5)/h-.5:(Math.floor(j/4)-1)/3
      s+=l; sx+=l*u; sy+=l*v; n++
    }
  })
  tiles.forEach((b,j)=>{
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const u=tiles.length===1?(x+.5)/w-.5:(j%4+(x+.5)/w)/4-.5,v=tiles.length===1?(y+.5)/h-.5:(Math.floor(j/4)+(y+.5)/h)/3-.5
      const gain=target*n/s/clamp(1+12*(sx*u+sy*v)/s,.68,1.32)
      for(let i=(y*w+x)*c,m=i;m<i+3;m++) b[m]=byte(lin[b[m]]*gain)
    }
  })
  for(const across of [true,false]){
    const width=across?w:h, stride=across?c:w*c
    for(let y=0;y<(across?h:w);y++) for(let m=0;m<3;m++){
      const i=y*(across?w*c:c)+m
      // Either neighbour may be mirrored, so floor edges must also match in reverse.
      const profile=p=>tiles.reduce((a,b)=>a+lin[b[p]]+lin[b[p+stride*(width-1)]],0)/(tiles.length*2)
      const avg=across||tiles.length===1 ? profile(i) : .5*(profile(i)+profile((w-1-y)*c+m))
      for(const b of tiles) for(let x=0;x<width*.06;x++) for(const p of [i+x*stride,i+(width-1-x)*stride]){
        const f=x/(width*.06), t=f*f*(3-2*f)
        b[p]=byte(avg+(lin[b[p]]-avg)*t)
      }
    }
  }
}
const walls=[]
for(const [k,line] of lines.entries()){
  const [name,,x,w,y,h]=line.split(' '), b=await sharp(src+name).removeAlpha().raw().toBuffer()
  if(k>=19){
    const tile=await raw(b,1536,1024,3).resize(768,512).raw().toBuffer()
    finish([tile],768,512,3,[.13,.42,.29][k-19],()=>1)
    tile.copy(blank,(k-19)*tile.length)
    continue
  }
  const padded=await raw(b,1536,1024,3).extend({bottom:40,right:4,extendWith:'mirror'}).raw().toBuffer()
  const tiles=[]
  for(let j=0;j<12;j++){
    const left=+x+j%4*w, top=Math.round(+y+Math.floor(j/4)*h), height=Math.round(+y+(Math.floor(j/4)+1)*h)-top
    const a=await raw(padded,1540,1064,3).extract({left,top,width:+w,height}).resize(N,N,{fit:'fill'}).ensureAlpha(0).raw().toBuffer()
    mask(a,k,j); tiles.push(a)
  }
  const [l,t,r,d,,target]=guides[k]
  rects.push([l/N,1-d/N,r/N,1-t/N])
  const wall=p=>p%N<l-4||p%N>=r+4||Math.floor(p/N)<t-4||Math.floor(p/N)>=d+4
  walls.push(wall)
  finish(tiles,N,N,4,target,wall)
  tiles.forEach((a,j)=>{for(let i=0;i<N;i++) a.copy(day,((k*N+i)*W+j*N)*4,i*N*4,(i+1)*N*4)})
}
// WebP may erase RGB where alpha is zero. Keep the opaque VP8 colour
// stream and the separate lossless ALPH chunk from the masked encode.
const alpha=await raw(day,W,H,4).webp({quality:60,alphaQuality:100}).toBuffer()
const start=alpha.indexOf('ALPH'), len=alpha.readUInt32LE(start+4)
const header=alpha.subarray(0,start+8+len+len%2)
if(start!==30) throw Error('Unexpected WebP header')
const blankPath='public/photo/blank.webp', dayPath='public/photo/day.webp'
const info=await raw(blank,768,1536,3).webp({quality:86}).toFile(blankPath)
let fits=false
for(let quality=92;quality>40;quality-=4){
  const rgb=await raw(day,W,H,4).removeAlpha().webp({quality}).toBuffer()
  const file=Buffer.concat([header,rgb.subarray(12)])
  if(file.length+info.size>3200000) continue
  file.writeUInt32LE(file.length-8,4); writeFileSync(dayPath,file)
  console.log(quality,file.length,info.size)
  fits=true; break
}
if(!fits) throw Error('The building fronts stay larger than 3.2 MB even at the lowest quality') // or the numbers below would belong to an older picture
const check=await sharp(dayPath).raw().toBuffer(), sides=await sharp(blankPath).raw().toBuffer()
const data={RECT:rects,WALL:[],MEAN:[],PANE:[],SHARE:[],DEPTH:guides.map(g=>g[4]),BLANK:[]}
for(let k=0;k<19;k++){
  const b=check.subarray(k*N*W*4,(k+1)*N*W*4)
  let a=0
  for(let i=3;i<b.length;i+=4) a+=b[i]
  data.SHARE.push(a/(255*W*N))
  data.WALL.push(mean(b,4,p=>walls[k](Math.floor(p/W)*N+p%N)))
  data.MEAN.push(mean(b,4,()=>1)); data.PANE.push(mean(b,4,(_,f)=>f))
  for(let i=0;i<b.length;i+=4){
    const f=.55*b[i+3]/255
    for(let j=0;j<3;j++) b[i+j]=b[i+j]*(1-f)+(j===0?0:255)*f
  }
}
for(let j=0;j<3;j++) data.BLANK.push(mean(sides.subarray(j*768*512*3,(j+1)*768*512*3),3,()=>1))
await raw(await raw(check,W,H,4).removeAlpha().raw().toBuffer(),W,H,3).resize(W/2,H/2).png().toFile((mkdirSync('art-src/temp', { recursive: true }), 'art-src/temp/masks.png'))
const lists=Object.entries(data).map(([name,rows])=>'  '+name+': [\n'+rows.map((v,i)=>'    ['+[v].flat().map(x=>+x.toFixed(5)).join(', ')+'], // '+lines[i+(name==='BLANK'?19:0)].split('.')[0]).join('\n')+'\n  ]').join(',\n')
writeFileSync('src/fronts.js','// BEGIN generated by build/fronts.mjs\n// measured in the photographs, one line for each kind of front: where the window is, the colours of wall, average and pane, the share of glass, how deep the windows sit\nexport const FRONTS = {\n'+lists+'\n}\n// END generated\n')

