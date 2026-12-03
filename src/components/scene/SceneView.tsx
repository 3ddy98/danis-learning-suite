import type { Lang, Scene } from '../../types'
import { BalanceScene } from './balance'
import { NumberLineScene } from './numberline'
import { AreaScene, TilesScene } from './tiles'
import { PlaneScene } from './plane'
import { FlowScene, MappingScene, TableScene } from './table'
import { BarScene } from './bar'
import { change, describe } from './logic'

/**
 * One picture of the maths: a lesson's figure, an example step's picture, a game's board.
 * The motion between two consecutive scenes is written in the scene itself (a balance's `leave`, `arrive` and
 * `groups`; new stairs, points and curves draw in), so passing the next scene animates the move; with reduced
 * motion the same final state appears at once. Unknown kinds and fields are ignored.
 * `caption` shows the scene's label (or, on a balance, what moved) under the picture.
 */
export default function SceneView({ scene, lang, caption = false }: { scene: Scene | undefined; lang: Lang; caption?: boolean }) {
  if (!scene) return null
  const alt = scene.label?.[lang] || describe(scene, lang)
  const note = caption ? scene.label?.[lang] || change(scene, lang) : ''
  const p = { lang, alt }
  let body
  switch (scene.kind) {
    case 'balance': body = <BalanceScene scene={scene} {...p} />; break
    case 'numberline': body = <NumberLineScene scene={scene} {...p} />; break
    case 'tiles': body = <TilesScene scene={scene} {...p} />; break
    case 'area': body = <AreaScene scene={scene} {...p} />; break
    case 'plane': body = <PlaneScene scene={scene} {...p} />; break
    case 'table': body = <TableScene scene={scene} {...p} />; break
    case 'flow': body = <FlowScene scene={scene} {...p} />; break
    case 'bar': body = <BarScene scene={scene} {...p} />; break
    case 'mapping': body = <MappingScene scene={scene} {...p} />; break
    default: return null
  }
  return <figure className={`scn scn-k-${scene.kind}`}>
    {body}
    {/* The picture's own label already holds this sentence for screen readers. */}
    {note && <figcaption className="scn-caption" aria-hidden="true">{note}</figcaption>}
  </figure>
}
