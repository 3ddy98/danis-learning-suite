import { graphCfg } from '../scene/planeLogic'
import type { EngineProps } from './util'
import { LineLab, PointLab, TracerLab } from './graph/lines'
import { SegmentsLab, ShadeLab } from './graph/regions'
import { CurveLab, DiscriminantLab, FitLab, TraceLab } from './graph/curves'

/* Graph Lab: the coordinate plane, worked by hand. Every mode follows the engine pattern (docs/AUTHORING.md section 4):
   the picture is the plane scene with handles on top, the move log is the shared Ladder, every move is announced,
   a refused move says why, and the check row ends the game. Configs: docs/BUILD-PLAN.md section 6; Part 1's old
   { targetX, targetY } and { targetM, targetB, fixedM? } configs still work (planeLogic.graphCfg). */
export default function Graph({ cfg, lang, finish, onState }: EngineProps) {
  const c = graphCfg(cfg.params), p = { lang, finish, onState }
  switch (c.mode) {
    case 'point': return <PointLab c={c} {...p} />
    case 'line': case 'system': return <LineLab c={c} {...p} />
    case 'tracer': return <TracerLab c={c} {...p} />
    case 'segments': return <SegmentsLab c={c} {...p} />
    case 'shade': return <ShadeLab c={c} {...p} />
    case 'fit': return <FitLab c={c} {...p} />
    case 'curve': return <CurveLab c={c} {...p} />
    case 'trace': return <TraceLab c={c} {...p} />
    case 'discriminant': return <DiscriminantLab c={c} {...p} />
  }
}
