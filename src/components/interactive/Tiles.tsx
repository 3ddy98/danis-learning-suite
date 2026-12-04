import { str, type EngineProps } from './util'
import { Build, Combine, Gcf } from './tiles/Groups'
import { Area } from './tiles/Frame'
import { Complete, Difference, Square } from './tiles/Shapes'

/* Tile Lab: algebra tiles, moved by hand. Every move goes into the ladder (the same one the worked examples use),
   a wrong move is refused with a reason, and the game ends with a check row. Configs: docs/BUILD-PLAN.md section 6
   (build, combine, area, gcf, difference, complete, square). */

const MODES = { build: Build, combine: Combine, area: Area, gcf: Gcf, difference: Difference, complete: Complete, square: Square }

export default function Tiles(props: EngineProps) {
  const Mode = MODES[str(props.cfg.params.mode, 'build') as keyof typeof MODES] ?? Build
  return <Mode {...props} />
}
