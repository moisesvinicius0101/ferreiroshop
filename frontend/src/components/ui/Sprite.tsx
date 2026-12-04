import type { Category } from '../../types'
const PAL: Record<string, string> = { o: '#1a1226', h: '#f4efe0', g: '#8b5a2b', r: '#e0383e', t: '#d9d2c0' }
// Sprites 10x10: '#' usa a cor principal; '.' é vazio.
const ART: Record<Category, string[]> = {
  espadas: ['........oo', '.......o#h', '......o#h.', '.....o#h..', '....o#h...', '.o.o#h....', '.oo#h.....', '..ogo.....', '.og.og....', 'o.........'],
  machados: ['..ooo.....', '.o###o....', 'o##hh#o.g.', 'o#hh##og..', 'o###ogg...', '.ooggo....', '...gg.....', '..gg......', '.gg.......', 'gg........'],
  arcos: ['oo........', 'o#o.....t.', '.o#o...t..', '..o#o.t...', '..o#ot....', '..o#ot....', '..o#o.t...', '.o#o...t..', 'o#o.....t.', 'oo........'],
  armaduras: ['oo......oo', 'o#o....o#o', 'o##oooo##o', '.o######o.', '.o#h####o.', '.o#h####o.', '.o######o.', '.o##oo##o.', '.o#o..o#o.', '..oo..oo..'],
  capacetes: ['...oooo...', '..o####o..', '.o#hh###o.', '.o#h####o.', '.o######o.', '.o#oooo#o.', '.o#o..o#o.', '.o#o..o#o.', '.o##..##o.', '..oo..oo..'],
  escudos: ['.oooooooo.', '.o######o.', '.o#hhg##o.', '.o#hgg##o.', '.o#hgg##o.', '.o######o.', '..o####o..', '..o####o..', '...o##o...', '....oo....'],
  pocoes: ['...oooo...', '....gg....', '....oo....', '...o##o...', '..o#hh#o..', '.o#rrrr#o.', '.o#rrrr#o.', '.o#rrrr#o.', '..o####o..', '...oooo...'],
}
export default function Sprite({ category, color, className = '' }: { category: Category; color: string; className?: string }) {
  return (
    <svg viewBox="0 0 10 10" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {ART[category].flatMap((row, y) => [...row].map((c, x) => c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={c === '#' ? color : PAL[c]} />))}
    </svg>
  )
}
