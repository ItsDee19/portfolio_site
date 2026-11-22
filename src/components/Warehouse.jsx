// Project a small warehouse model onto the two axes of the drawing.
function project(x, y, z) {
  return [209 + x * 1.05 - y * 0.94, 229 + x * 0.47 + y * 0.5 - z]
}

function points(vertices) {
  return vertices.map((vertex) => project(...vertex).join(',')).join(' ')
}

const iron = ['#888b80', '#575c54', '#cad0bf']
const deck = ['#b3b4a5', '#74786c', '#e4e5d7']
const parcel = ['#dad7c3', '#bab8a7', '#f7f5e7']
const orange = ['#ed6934', '#c74a24', '#ff9964']

function Box({ x, y, z, w, d, h, colors, labelled = false }) {
  const end = x + w
  const front = y + d
  const top = z + h
  return (
    <g>
      <polygon points={points([[x,front,z],[end,front,z],[end,front,top],[x,front,top]])} fill={colors[0]} />
      <polygon points={points([[end,y,z],[end,front,z],[end,front,top],[end,y,top]])} fill={colors[1]} />
      <polygon points={points([[x,y,top],[end,y,top],[end,front,top],[x,front,top]])} fill={colors[2]} />
      {labelled && <>
        <polygon strokeWidth=".7" fill="#68695c" points={points([[x+w*.44,y,top],[x+w*.56,y,top],[x+w*.56,front,top],[x+w*.44,front,top]])} />
        <polygon strokeWidth=".6" fill="#fffced" points={points([[x+4,front,z+5],[x+15,front,z+5],[x+15,front,z+13],[x+4,front,z+13]])} />
        {[6, 8, 11, 13].map(offset => <Edge key={offset} a={[x+offset,front,z+7]} b={[x+offset,front,z+11]} />)}
      </>}
    </g>
  )
}

function Edge({ a, b, ...props }) {
  const [x1,y1] = project(...a)
  const [x2,y2] = project(...b)
  return <line x1={x1} y1={y1} x2={x2} y2={y2} {...props} />
}

function Shelf({ height, top }) {
  return (
    <g>
      <Box x={-3} y={-3} z={height} w={197} d={90} h={5} colors={deck} />
      {Array.from({length: 16}, (_, i) => <Edge key={i} a={[i*12,0,height+5]} b={[i*12,84,height+5]} stroke="#828577" strokeWidth=".65" />)}
      <Box x={0} y={81} z={height-3} w={190} d={4} h={9} colors={iron} />
      {!top && <>
        {[6, 70, 133].map((x,i) => (
          <g key={x}>
            <Box x={x} y={12} z={height+5} w={45} d={32} h={32} colors={parcel} labelled />
            <Box x={x+3} y={46} z={height+5} w={44} d={32} h={i === 1 ? 30 : 36} colors={(i + height) % 3 === 0 ? orange : parcel} labelled />
          </g>
        ))}
      </>}
    </g>
  )
}

function Rack() {
  return (
    <g>
      {[0,95,186].map(x => <Box key={x} x={x} y={0} z={0} w={4} d={4} h={195} colors={iron} />)}
      {[8,70,132].map(z => <g key={z}>
        <Edge a={[0,0,z]} b={[186,0,z+55]} strokeWidth="2"/>
        <Edge a={[186,0,z]} b={[0,0,z+55]} strokeWidth="2"/>
      </g>)}
      <Shelf height={9} /><Shelf height={71} /><Shelf height={133} />
      <Shelf height={192} top />
      {[0,95,186].map(x => <g key={x}>
        <Box x={x} y={83} z={0} w={4} d={4} h={199} colors={iron} />
        {Array.from({length:20}, (_,i) => <Edge key={i} a={[x+1,87,i*9+8]} b={[x+3,87,i*9+8]} stroke="#d4d5c6" strokeWidth="1.2" />)}
      </g>)}
    </g>
  )
}

function Conveyor() {
  return (
    <g>
      {[5,102,194].map(x => <g key={x}>
        <Box x={x} y={110} z={0} w={5} d={5} h={31} colors={iron} />
        <Box x={x} y={149} z={0} w={5} d={5} h={31} colors={iron} />
      </g>)}
      <Box x={0} y={107} z={30} w={207} d={49} h={6} colors={iron} />
      {Array.from({length:34},(_,i) => <g key={i}>
        <Edge a={[i*6+3,110,37]} b={[i*6+3,153,37]} strokeWidth="5.5" />
        <Edge a={[i*6+3,110,37.5]} b={[i*6+3,153,37.5]} stroke="#dbdace" strokeWidth="3.4" />
      </g>)}
      <Box x={0} y={153} z={31} w={207} d={4} h={7} colors={orange} />
      <g className="travelling-parcel"><Box x={40} y={114} z={38} w={39} d={30} h={28} colors={orange} labelled /></g>
    </g>
  )
}

export default function Warehouse() {
  return (
    <figure className="warehouse">
      <svg viewBox="0 0 520 427" role="img" aria-labelledby="warehouse-title">
        <title id="warehouse-title">Isometric illustration of a warehouse storage rack, stacked parcels and dispatch conveyor</title>
        <defs>
          <pattern id="draft-dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#adafa1" /></pattern>
          <pattern id="floor-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(63)"><path d="M0 0V4" stroke="#828979" strokeWidth="1" /></pattern>
        </defs>
        <rect x="1" y="1" width="518" height="420" fill="url(#draft-dots)" opacity=".64"/>
        <g stroke="#858779" strokeWidth="1" fill="none">
          <path d="M2 13V2h11m494 0h11v11M2 408v11h11m494 0h11v-11" />
        </g>
        <g stroke="#969a8e" strokeWidth=".7" fill="none">
          {[-30,20,70,120,170,220].map(x=><Edge key={x} a={[x,-14,0]} b={[x,178,0]} />)}
          {[-10,40,90,140,180].map(y=><Edge key={y} a={[-31,y,0]} b={[225,y,0]} />)}
        </g>
        <polygon points={points([[-12,4,0],[200,4,0],[200,98,0],[-12,98,0]])} fill="url(#floor-hatch)" />
        <g stroke="#35382e" strokeWidth="1.15" strokeLinejoin="round">
          <Rack /><Conveyor />
        </g>
        <g className="callouts" fill="none" stroke="#5a5c52" strokeWidth=".9">
          <path d="M347 98l25-36h58M155 321l-21 42H49" /><circle cx="347" cy="98" r="2.5" fill="#373930"/><circle cx="155" cy="321" r="2.5" fill="#373930"/>
        </g>
        <g className="plate-type"><text x="372" y="55">STORAGE</text><text x="49" y="377">DISPATCH</text></g>
      </svg>
      <figcaption><span>Fig. 01</span> Warehouse execution <i aria-hidden="true" /> Isometric study</figcaption>
    </figure>
  )
}
