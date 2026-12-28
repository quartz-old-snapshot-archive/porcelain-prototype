// Centerlines in hundredths of an em. The baseline is 71.
const glyphs=new Map()
function g(c,w,d){glyphs.set(c,{w,d})}
g(' ',29,'')
// Lowercase bowls lean slightly forward. Give the descending forms a
// little more width below the waist than the ascending pair.
g('o',59,'M30 21 C17 21 8.5 31 8.5 45 C8.5 59 16 68 29 68 C42 68 50.5 58 50.5 44 C50.5 30 43 21 30 21 Z')
g('b',59,'M10 -4 L10 71 M10 36 C14 26 21 21 31 21 C43 21 50 30 50 44 C50 59 42 68 30 68 C21 68 14 64 10 55')
g('d',59,'M49 -4 L49 71 M49 34 C45 25 39 21 29 21 C17 21 9 31 9 46 C9 60 16 68 28 68 C38 68 45 62 49 53')
g('p',59,'M10 18 L10 92 M10 36 C14 26 21 21 31 21 C43 21 50 30 50 44 C50 59 42 68 29 68 C20 68 14 64 10 55')
g('q',59,'M49 18 L49 92 M49 34 C45 25 38 21 29 21 C17 21 9 31 9 45 C9 60 16 68 28 68 C38 68 45 62 49 53')
g('g',59,'M49 18 L49 68 C49 82 41 89 27 89 C20 89 13 87 8 83 M49 34 C45 25 38 21 29 21 C17 21 9 31 9 45 C9 58 16 66 28 66 C38 66 45 60 49 51')
g('a',54,'M10 27 C15 23 21 21 28 21 C39 21 44 27 44 38 L44 71 M44 41 C20 41 8 45 8 56 C8 64 14 68 22 68 C32 68 40 62 44 54')
g('c',51,'M45 27 C41 23 36 21 30 21 C17 21 8.5 31 8.5 45 C8.5 59 16 68 29 68 C36 68 42 65 46 61')
g('e',55,'M9 44 L47 43 C47 29 40 21 29 21 C17 21 8.5 31 8.5 45 C8.5 60 17 68 30 68 C37 68 43 65 47 61')
g('f',35,'M13 71 L13 16 C13 3 20 -3 34 1 M2 22 L32 22')
g('h',57,'M10 -4 L10 71 M10 37 C14 27 21 21 31 21 C42 21 47 28 47 40 L47 71')
g('n',57,'M10 18 L10 71 M10 37 C14 27 22 21 31 21 C42 21 47 28 47 40 L47 71')
g('m',85,'M10 18 L10 71 M10 36 C14 26 20 21 28 21 C38 21 42 28 42 39 L42 71 M42 36 C46 26 52 21 61 21 C71 21 75 28 75 39 L75 71')
g('u',57,'M47 18 L47 71 M47 52 C43 62 36 68 26 68 C15 68 10 61 10 49 L10 18')
g('i',21,'M10 18 L10 71 M10 -1 L10 8')
g('j',23,'M13 18 L13 73 C13 84 8 90 -4 88 M13 -1 L13 8')
g('k',52,'M10 -4 L10 71 M10 50 L47 15 M25 36 C32 47 39 61 49 74')
g('l',27,'M10 -4 L10 57 C10 65 14 69 23 67')
g('r',37,'M10 18 L10 71 M10 41 C14 27 22 19 35 22')
g('s',48,'M40 27 C36 23 30 21 24 21 C15 21 9 25 9 32 C9 46 40 41 40 56 C40 63 34 68 24 68 C17 68 11 65 6 61')
g('t',37,'M14 6 L14 54 C14 66 20 71 33 66 M2 22 L32 22')
g('v',51,'M3 15 L25.5 69 L48 15')
g('w',75,'M4 15 L20 69 L38 20 L55 69 L71 15')
g('x',50,'M4 15 L46 74 M45 15 L4 74')
g('y',51,'M4 15 L26 68 M48 15 L25 71 C20 84 14 91 3 88')
g('z',48,'M6 22 L42 22 L7 67 L44 67')

// Short letters need their own silhouettes at a fixed pitch.
const monoForms={
  f:'M23 71 L23 16 C23 2 33 -4 51 2 M7 22 L48 22',
  i:'M12 22 L31 22 L31 67 M10 67 L50 67 M31 -1 L31 8',
  j:'M14 22 L38 22 L38 70 C38 85 30 92 10 87 M38 -1 L38 8',
  l:'M11 0 L27 0 L27 51 C27 65 34 70 50 66',
  r:'M12 18 L12 71 M12 44 C16 26 28 17 48 23',
  t:'M23 5 L23 50 C23 66 32 72 51 65 M6 22 L49 22',
  m:'M7 18 L7 71 M7 34 C10 26 14 21 20 21 C27 21 30 27 30 37 L30 71 M30 34 C33 26 37 21 43 21 C50 21 53 27 53 37 L53 71',
  I:'M10 4 L50 4 M30 4 L30 67 M10 67 L50 67'
}

// Caps share the baseline. Curved shoulders overshoot it slightly.
g('A',67,'M3 75 L33.5 2 L64 75 M15 47 L52 47')
g('B',62,'M10 71 L10 4 L30 4 C44 4 51 9 51 19 C51 28 44 33 33 33 L10 33 M32 33 C46 33 54 39 54 50 C54 61 46 67 31 67 L10 67')
const cap='M36 3 C19 3 8 16 8 36 C8 55 18 68 35 68 C52 68 63 55 63 35 C63 16 53 3 36 3 Z'
g('O',71,cap)
g('Q',72,cap+' M39 54 C49 56 55 76 71 75')
const arc='M58 12 C52 6 46 3 36 3 C19 3 8 16 8 36 C8 56 19 68 36 68'
g('C',65,arc+' C46 68 53 64 59 58')
g('G',70,arc+' C46 68 54 65 60 61 L60 38 L39 38')
g('D',69,'M10 4 L27 4 C48 4 60 15 60 35 C60 55 47 67 26 67 L10 67 Z')
g('E',55,'M49 4 L10 4 L10 67 L51 67 M10 34 L44 34')
g('F',52,'M49 4 L10 4 L10 71 M10 35 L43 35')
g('H',68,'M10 0 L10 71 M58 0 L58 71 M10 34 L58 34')
g('I',30,'M3 4 L27 4 M15 4 L15 67 M3 67 L27 67')
g('J',44,'M34 0 L34 47 C34 61 29 68 17 68 C11 68 6 66 2 62')
g('K',61,'M10 0 L10 71 M10 45 L56 -3 M28 27 L59 74')
g('L',50,'M10 0 L10 67 L48 67')
g('M',82,'M9 71 L12 0 L41 61 L70 0 L73 71')
g('N',69,'M10 71 L10 1 L59 70 L59 0')
const stem='M10 71 L10 4 L29 4 C45 4 53 11 53 22 C53 34 44 41 29 41 L10 41'
g('P',59,stem)
g('R',63,stem+' M29 41 C41 41 44 63 59 69')
g('S',57,'M49 12 C44 6 37 3 29 3 C17 3 9 9 9 18 C9 38 49 30 49 51 C49 61 41 68 28 68 C18 68 10 64 5 58')
g('T',57,'M1 4 L56 4 M28.5 4 L28.5 71')
g('U',68,'M10 0 L10 42 C10 59 19 68 34 68 C49 68 58 59 58 42 L58 0')
g('V',65,'M3 -4 L32.5 69 L62 -4')
g('W',91,'M4 -3 L24 69 L45.5 5 L67 69 L87 -3')
g('X',61,'M4 -3 L57 74 M56 -3 L4 74')
g('Y',59,'M2 -3 L29.5 40 L57 -3 M29.5 39 L29.5 71')
g('Z',58,'M6 4 L53 4 L7 67 L55 67')

// Keep tabular advances. The 6 and 9 have open, sweeping terminals.
g('0',58,'M30 3 C16 3 8 15 8 36 C8 56 15 68 28 68 C42 68 50 56 50 35 C50 15 43 3 30 3 Z')
g('1',58,'M11 17 L30 4 L32 4 L32 67 M12 67 L51 67')
g('2',58,'M8 14 C13 7 20 3 29 3 C41 3 48 10 48 20 C48 34 36 44 9 66 L9 67 L51 67')
g('3',58,'M9 12 C14 6 21 3 29 3 C40 3 47 9 47 18 C47 28 39 34 25 34 L20 34 M20 34 L25 34 C41 34 50 39 50 50 C50 61 41 68 28 68 C19 68 11 64 6 58')
g('4',58,'M39 0 L6 48 L54 48 M39 0 L39 71')
g('5',58,'M48 4 L15 4 L12 32 C17 30 22 29 28 29 C41 29 49 36 49 48 C49 60 40 68 27 68 C19 68 12 65 7 59')
g('6',58,'M44 3 C24 5 9 21 9 44 C9 59 17 68 30 68 C42 68 50 60 50 48 C50 37 42 29 31 29 C21 29 13 35 9 44')
g('7',58,'M6 4 L50 4 L50 5 C35 26 23 50 20 72')
g('8',58,'M29 34 C17 31 11 26 11 18 C11 9 19 3 29 3 C40 3 47 9 47 18 C47 26 41 31 29 34 Z M29 34 C15 38 8 43 8 52 C8 62 17 68 29 68 C41 68 50 62 50 52 C50 43 43 38 29 34 Z')
g('9',58,'M14 68 C35 65 49 51 49 27 C49 12 41 3 28 3 C16 3 8 11 8 23 C8 34 16 42 27 42 C37 42 45 36 49 27')
// Operators share an axis at 39. Keep punctuation dots on the baseline.
g('.',23,'M11 61 L11 71')
g(',',24,'M14 61 C14 69 11 76 7 82')
g(':',25,'M12 21 L12 31 M12 58 L12 68')
g(';',25,'M12 21 L12 31 M14 58 C14 67 11 74 7 80')
g('!',26,'M13 0 L13 49 M13 61 L13 71')
g('?',49,'M6 12 C11 6 17 3 25 3 C36 3 43 9 43 18 C43 32 23 32 23 46 L23 49 M23 61 L23 71')
g('-',38,'M4 43 L34 43')
g('_',55,'M0 81 L55 81')
g('=',56,'M6 29 L50 29 M6 49 L50 49')
g('+',56,'M6 39 L50 39 M28 17 L28 61')
g('>',56,'M8 20 L47 39 L8 58')
g('<',56,'M48 20 L9 39 L48 58')
g('/',40,'M36 -3 L4 81')
g('\\',40,'M4 -3 L36 81')
g('|',25,'M12 -4 L12 82')
g('(',34,'M28 -4 C16 8 10 23 10 39 C10 55 16 70 28 82')
g(')',34,'M6 -4 C18 8 24 23 24 39 C24 55 18 70 6 82')
g('[',34,'M30 -1 L11 -1 L11 79 L30 79')
g(']',34,'M4 -1 L23 -1 L23 79 L4 79')
g('{',40,'M35 -1 C22 -1 20 4 20 15 L20 24 C20 34 16 39 5 39 M5 39 C16 39 20 44 20 54 L20 63 C20 74 22 79 35 79')
g('}',40,'M5 -1 C18 -1 20 4 20 15 L20 24 C20 34 24 39 35 39 M35 39 C24 39 20 44 20 54 L20 63 C20 74 18 79 5 79')
g("'",20,'M10 0 L10 22')
g('"',36,'M9 0 L9 22 M27 0 L27 22')
g('#',64,'M25 1 L14 71 M50 1 L39 71 M7 23 L60 23 M4 49 L57 49')
g('*',46,'M23 0 L23 21 M4 14 L23 21 L42 14 M11 37 L23 21 L35 37')
g('·',24,'M12 34 L12 44')
g('…',62,'M10 61 L10 71 M31 61 L31 71 M52 61 L52 71')
g('→',78,'M4 39 L71 39 M47 15 L71 39 L47 63')
g('×',56,'M9 20 L47 58 M47 20 L9 58')
g('–',53,'M3 43 L50 43')
g('—',92,'M3 43 L89 43')
g('−',56,'M6 39 L50 39')
g('^',52,'M5 34 L26 6 L47 34')
g('~',61,'M6 45 C18 21 42 57 55 33')
g('$',59,glyphs.get('S').d+' M29 -7 L29 78')
g('%',82,'M66 0 L16 71 M19 3 C3 3 3 32 19 32 C35 32 35 3 19 3Z M63 39 C47 39 47 68 63 68 C79 68 79 39 63 39Z')
g('&',67,'M58 35 C54 55 44 68 27 68 C15 68 8 61 8 51 C8 33 43 31 43 16 C43 -1 15 -1 15 17 C15 30 43 58 62 70')
g('@',90,'M57 22 L54 48 C52 68 82 56 82 34 C82 -9 9 -10 9 40 C9 71 40 82 66 70 M55 36 C55 14 26 21 26 43 C26 64 54 61 55 36Z')
g(String.fromCharCode(96),28,'M6 -2 L22 14')

// Code punctuation fills more of the cell. Keep each operator independently editable.
Object.assign(monoForms,{
  '-':'M9 39 L51 39',
  '*':'M30 16 L30 62 M10 27 L50 51 M10 51 L50 27',
  '(':'M43 -4 C26 9 20 24 20 39 C20 54 26 69 43 82',
  ')':'M17 -4 C34 9 40 24 40 39 C40 54 34 69 17 82',
  '[':'M46 -1 L17 -1 L17 79 L46 79',
  ']':'M14 -1 L43 -1 L43 79 L14 79',
  '"':'M19 0 L19 23 M41 0 L41 23',
  '/':'M51 -3 L9 81',
  '\\':'M9 -3 L51 81',
  '→':'M5 39 L53 39 M32 18 L53 39 L32 60'
})

// Expand each stroke into a contour. Use opposite winding for counters.
function outline(path, width) {
  const contours=[]
  function save(ps) {
    const area=ps.reduce((a,[x,y],i)=>{const [u,v]=ps[(i+1)%ps.length];return a+x*v-y*u},0)
    if(area<0)ps.reverse()
    contours.push(ps)
  }
  for(const part of path.split('M').slice(1)){
    let p=[],tokens=part.match(/-?\d+(?:\.\d+)?|[LCZ]/g),i=0
    const pair=()=>[+tokens[i++],+tokens[i++]]
    p.push(pair())
    while(i<tokens.length){
      let op=tokens[i++]
      if(op==='L')p.push(pair())
      if(op==='C'){
        const a=p.at(-1),b=pair(),c=pair(),d=pair()
        for(let n=1;n<=18;n++){
          let t=n/18,u=1-t
          p.push([0,1].map(k=>a[k]*u**3+3*b[k]*t*u*u+3*c[k]*t*t*u+d[k]*t**3))
        }
      }
    }
    const closed=tokens.at(-1)==='Z'
    if(closed&&p.at(-1).every((v,j)=>v===p[0][j]))p.pop()
    const normal=(a,b)=>{
      let x=a[1]-b[1],y=b[0]-a[0],l=Math.hypot(x,y)
      return [x/l,y/l]
    }
    function side(r){
      return p.map((v,j)=>{
        const n=p.length
        let a=normal(p[(j+n-1)%n],v),b=normal(v,p[(j+1)%n])
        if(!closed&&j===0)a=b
        if(!closed&&j===n-1)b=a
        const f=r/Math.max(.095,1+a[0]*b[0]+a[1]*b[1])
        return [v[0]+f*(a[0]+b[0]),v[1]+.94*f*(a[1]+b[1])]
      })
    }
    const left=side(width/2),right=side(-width/2).reverse()
    if(closed)contours.push(left.reverse(),right.reverse())
    else save([...left,...right])
  }
  return contours
}
// Trim pointed joins at the cap line and baseline for a small flat facet.
function trim(points, edge, sign){
  const out=[]
  let prev=points.at(-1)
  for(const p of points){
    const inside=sign*(p[1]-edge)>=0
    if(inside !== (sign*(prev[1]-edge)>=0)){
      const t=(edge-prev[1])/(p[1]-prev[1])
      out.push([prev[0]+t*(p[0]-prev[0]),edge])
    }
    if(inside)out.push(p)
    prev=p
  }
  return out
}

function font(mono,bold){
  const family='Silica '+(mono?'Mono':'Sans'), style=bold?'SemiBold':'Regular'
  const weight=bold?600:400,name=family+' '+style
  const chars=[...glyphs.keys()].sort((a,b)=>a.codePointAt(0)-b.codePointAt(0))
  const count=chars.length+1
  const u=n=>[n>>8&255,n&255],long=n=>[...u(n>>>16),...u(n)]
  const words=(...ns)=>ns.flatMap(u),zero=n=>Array(n).fill(0)
  function pad(b){while(b.length%4)b.push(0);return b}
  function sum(b){
    let s=0
    for(let i=0;i<b.length;i+=4)s=(s+(b[i]<<24)+(b[i+1]<<16)+(b[i+2]<<8)+b[i+3])>>>0
    return s
  }
  function search(n,size){
    const k=Math.floor(Math.log2(n))
    return words(size*2**k,k,size*(n-2**k))
  }
  let glyf=[],loca=[],hmtx=[],maxp=0,maxc=0
  for(const ch of [null,...chars]){
    let {w,d}=glyphs.get(ch)||{w:56,d:'M9 4 L47 4 L47 67 L9 67Z'}
    if(mono){
      if(ch==='0')d+=' M19 52 L39 20'
      if(monoForms[ch]){d=monoForms[ch];w=60}
    }
    const extra = ({i:15,j:10,l:4,t:-14,r:-10,f:-6,k:-9,v:-10,w:-10,x:-8,y:-8})[ch] ?? 0
    const advance=mono?620:Math.round(w*10.45)+extra+(bold?62:39)
    const sx=mono?Math.min(1.04,60/w):1.045
    const weight=bold?10.4:7.8
    // Pull flat crossbars inside the cap line as their weight increases.
    if (/^[A-Z0-9]$/.test(ch)) {
      const inset=weight*.47
      d=d.replace(/ (-?\d+(?:\.\d+)?)(?= [MLCZ]|$)/g,(text,y)=>
        +y===4?' '+inset:+y===67?' '+(71-inset):text)
    }
    const dotted = 'ij.!?:;…·'.includes(ch)
    const dots=[]
    if(dotted)d=d.replace(/M(-?[0-9]+) (-?[0-9]+) L([0-9]+) ([0-9]+)/g,(path,x,y,u,v)=>{
      if(x!==u || v-y>11)return path
      const r=weight*('ij'.includes(ch)?.65:.72)
      dots.push(Array.from({length:24},(_,i)=>[+x+r*Math.cos(i*Math.PI/12),(+y + +v)/2+r*Math.sin(i*Math.PI/12)]))
      return ''
    })
    let parts=outline(d,mono && ch==='w'?weight*1.22:weight).concat(dots)
    if(ch===','||ch===';'){
      const y=ch===','?66:63
      parts.push(Array.from({length:24},(_,i)=>[13+weight*.69*Math.cos(i*Math.PI/12),y+weight*.69*Math.sin(i*Math.PI/12)]))
    }
    if(ch==='Z'||ch==='z'){
      const top=ch==='Z'?0:18, l=5, r=w-5, t=weight*.94
      parts=[[[l,top],[r,top],[r,top+t*.86],[l+t*1.32,71-t],[r+1,71-t],[r+1,71],[l-1,71],[l-1,71-t*.86],[r-t*1.32,top+t],[l,top+t]]]
    }
    if('AKMNVWXYkvwxy47'.includes(ch)){
      const top='kvwxy'.includes(ch)?18:0
      parts=parts.map((path,i)=>{
        if(ch==='k' && i===0)return path
        return trim(trim(path,top,1),ch==='y'?93:71,-1)
      })
    }
    // Cut a short flat at the valley of M and a shared top for the 4.
    if(ch==='M'){
      parts=parts.map(path=>path.flatMap((p,i)=>{
        if(p[0]!==41 || p[1]<65)return [p]
        const atFlat=q=>[41+(q[0]-41)*(66-p[1])/(q[1]-p[1]),66]
        return [atFlat(path[i-1]),atFlat(path[i+1])]
      }))
    }
    if(ch==='4'){
      const x=39+weight/2, y=48-weight*.47
      parts=[[[x-weight,0],[x,0],[x,y],[54,y],[54,96-y],[x,96-y],
        [x,71],[x-weight,71],[x-weight,96-y],[3,96-y],[3,y]],
        [[x-weight,y],[x-weight,bold?13:11],[bold?14:12,y]]]
    }
    // Center on visible ink. Keep open forms a little right of center.
    const ink=parts.flat()
    let center=w/2, scale=sx
    if(mono && ink.length){
      const xs=ink.map(p=>p[0])
      const left=Math.min(...xs),right=Math.max(...xs)
      const shift=({r:1,f:0,t:0,c:1,l:0,j:-1,k:1,"(":4,")":-4,"[":3,"]":-3,"{":2,"}":-2,",":-1})[ch] ?? 0
      center=(left+right)/2-shift
      const target=({m:54,w:55,i:41,l:40,j:39,f:43,t:44,r:40,s:44,z:45})[ch] ?? 48
      scale=ch==='_'?62/(right-left):/^[a-z]$/.test(ch)?(target+(bold?2:0))/(right-left):Math.min(1.04,54/(right-left))
    }
    const pts=ink.map(([x,y])=>[Math.round((x-center)*10*scale+advance/2),Math.round((71-y)*10)])
    loca.push(...long(glyf.length))
    let xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1])
    let xmin=pts.length?Math.min(...xs):0
    hmtx.push(...words(advance,xmin))
    if(!pts.length)continue
    maxp=Math.max(maxp,pts.length);maxc=Math.max(maxc,parts.length)
    let end=-1
    const delta=a=>a.map((v,i)=>v-(a[i-1]||0))
    glyf.push(...words(parts.length,xmin,Math.min(...ys),Math.max(...xs),Math.max(...ys)),
      ...words(...parts.map(a=>end+=a.length),0),65,...Array(pts.length-1).fill(1),
      ...words(...delta(xs),...delta(ys)))
    pad(glyf)
  }
  loca.push(...long(glyf.length))
  const ids=[...chars.map(c=>c.charCodeAt(0)),65535],n=ids.length
  const cmap=[...words(0,1,3,1),...long(12),...words(4,16+8*n,0,2*n),...search(n,2),
    ...words(...ids,0,...ids,...ids.map((id,i)=>id===65535?1:i+1-id)),...zero(2*n)]
  let records=[],strings=[]
  for(const [id,s] of [[1,family+(bold?' SemiBold':'')],[2,'Regular'],[3,name+' 0.5'],[4,name],[5,'Version 0.5'],[6,family.replace(' ','')+'-'+style],[16,family],[17,style]]){
    records.push(...words(3,1,1033,id,s.length*2,strings.length))
    strings.push(...words(...[...s].map(c=>c.charCodeAt(0))))
  }
  const one=long(65536)
  const tables={
    'OS/2':[...words(4,mono?620:550,weight,5,0,650,600,0,75,650,600,0,350,50,260,0),...zero(10),...long(3),...zero(12),81,82,84,90,...words(192,32,ids.at(-2),960,-260,0,960,260),...long(1),...long(0),...words(535,710,0,32,1)],
    cmap,glyf,
    head:[...one,...long(32768),...long(0),...long(0x5f0f3cf5),...words(3,1000),...zero(16),...words(-160,-240,1050,870,0,8,2,1,0)],
    hhea:[...one,...words(960,-260,0,1100,-160,-160,1050,1,0,0,0,0,0,0,0,count)],
    hmtx,loca,
    maxp:[...one,...words(count,maxp,maxc,0,0,1,0,0,0,0,0,0,0,0)],
    name:[...words(0,records.length/12,6+records.length),...records,...strings],
    post:[...long(196608),...long(0),...words(-95,55),...long(+mono),...zero(16)]
  }
  if(!mono){
    const pairs = {
      AV:-75, AW:-55, AY:-70, AT:-55, FA:-45, LT:-66, LV:-65, LY:-75,
      PA:-52, Ta:-62, Te:-70, To:-70, Tr:-40, Tu:-42, Ty:-40,
      VA:-75, Va:-46, Ve:-48, Vo:-48, WA:-54, Wa:-32, Wo:-32,
      YA:-70, Ya:-65, Ye:-70, Yo:-70, Yu:-52, rt:24, ft:24, tt:18, ff:14, rf:26, rv:14, ry:12, tz:-12, 'r.':-44,
      'v.':-52, 'w.':-40, 'y.':-48, 'T.':-70, 'V.':-64
    }
    const keys=Object.keys(pairs).sort()
    const data=keys.flatMap(key=>[chars.indexOf(key[0])+1,chars.indexOf(key[1])+1,pairs[key]])
    tables.kern=[...words(0,1,0,14+6*keys.length,1,keys.length),...search(keys.length,6),...words(...data)]
  }
  const tags=Object.keys(tables).sort()
  let directory=[...one,...u(tags.length),...search(tags.length,16)],offset=12+16*tags.length,blocks=[],check
  for(const tag of tags){
    const bytes=tables[tag]
    if(tag==='head')check=offset+8
    const len=bytes.length
    directory.push(...[...tag].map(c=>c.charCodeAt(0)),...long(sum(pad(bytes))),...long(offset),...long(len))
    blocks.push(bytes);offset+=bytes.length
  }
  const file=Uint8Array.from(directory.concat(...blocks))
  new DataView(file.buffer).setUint32(check,0xb1b0afba-sum(file))
  return {file, family, weight, filename:family.replace(' ','')+'-'+style+'.ttf'}
}
for (const mono of [false,true])for (const bold of [false,true]){
  const face=font(mono,bold)
  if(typeof document==='undefined'){
    require('node:fs').writeFileSync(face.filename,face.file)
  }else{
    const f=new FontFace(face.family,face.file,{weight:String(face.weight)})
    document.fonts.add(f)
    f.load().catch(()=>document.body.dataset.error='Font load failed')
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([face.file],{type:'font/ttf'}))
    a.download=face.filename
    a.textContent=face.family+' '+face.weight+' ↓'
    document.querySelector('footer.downloads')?.append(a)
  }
}
