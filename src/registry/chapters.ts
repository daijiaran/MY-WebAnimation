import type { ChapterDef } from "./types";
import Coldopen from "../chapters/01-coldopen/Coldopen";
import { narrations as coldopenNarrations } from "../chapters/01-coldopen/narrations";
import MartingaleLogic from "../chapters/02-martingale-logic/MartingaleLogic";
import { narrations as martingaleLogicNarrations } from "../chapters/02-martingale-logic/narrations";
import RiskMath from "../chapters/03-risk-math/RiskMath";
import { narrations as riskMathNarrations } from "../chapters/03-risk-math/narrations";
import TimingCheck from "../chapters/04-timing-check/TimingCheck";
import { narrations as timingCheckNarrations } from "../chapters/04-timing-check/narrations";
import Guardrails from "../chapters/05-guardrails/Guardrails";
import { narrations as guardrailsNarrations } from "../chapters/05-guardrails/narrations";

/**
 * Order = order of presentation.
 *
 * Each chapter MUST provide a `narrations: Narration[]` array. Its length
 * is the chapter's step count — there is no `totalSteps` to maintain
 * separately. This guarantees the audio synthesis pipeline, the runtime
 * stepper, and the chapter `.tsx` switch on `step` cannot drift apart.
 *
 * Visual styling (color, fonts) comes entirely from the active theme —
 * chapters never hard-code palette / font names. See THEMES.md.
 */
export const CHAPTERS: ChapterDef[] = [
  {
    id: "coldopen",
    title: "自动交易不是躺赚",
    narrations: coldopenNarrations,
    Component: Coldopen,
  },
  {
    id: "martingale-logic",
    title: "亏了加仓，等反弹回本",
    narrations: martingaleLogicNarrations,
    Component: MartingaleLogic,
  },
  {
    id: "risk-math",
    title: "数字一放大，压力就露出来",
    narrations: riskMathNarrations,
    Component: RiskMath,
  },
  {
    id: "timing-check",
    title: "同一套参数，行情不同结果不同",
    narrations: timingCheckNarrations,
    Component: TimingCheck,
  },
  {
    id: "guardrails",
    title: "新手别把马丁当保底",
    narrations: guardrailsNarrations,
    Component: Guardrails,
  },
];
