import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

const regimes = [
  { label: "趋势", match: "趋势策略", tone: "direction" },
  { label: "震荡", match: "网格 / 均值回归", tone: "range" },
  { label: "高波动", match: "先看风控", tone: "risk" },
];

function PriceTape({ mode }: { mode: "idle" | "scan" | "risk" }) {
  const points =
    mode === "risk"
      ? "80,390 220,330 360,360 520,250 680,285 840,160 1000,210 1160,110"
      : mode === "scan"
        ? "80,310 220,250 360,300 520,210 680,260 840,190 1000,235 1160,175"
        : "80,300 220,285 360,296 520,278 680,290 840,276 1000,286 1160,272";

  return (
    <svg className={`co-tape co-tape-${mode}`} viewBox="0 0 1240 480" aria-hidden="true">
      <defs>
        <pattern id="co-grid" width="80" height="48" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 48" />
        </pattern>
      </defs>
      <rect className="co-grid" width="1240" height="480" />
      <polyline className="co-line co-line-shadow" points={points} />
      <polyline className="co-line" points={points} />
      {points.split(" ").map((point, index) => {
        const [cx, cy] = point.split(",");
        return <circle className="co-dot" cx={cx} cy={cy} r={index === 7 ? 12 : 7} key={point} />;
      })}
    </svg>
  );
}

function StepQuestion() {
  return (
    <div className="co-scene co-question">
      <div className="co-edition label-mono">RISK NOTE / MARTINGALE</div>
      <div className="co-question-mark">?</div>
      <h1>开了量化软件，<br />就能躺着赚钱吗</h1>
      <div className="co-subline">
        <span>自动交易</span>
        <span className="co-x">≠</span>
        <span>一直赚钱</span>
      </div>
      <PriceTape mode="idle" />
    </div>
  );
}

function StepMatch() {
  return (
    <div className="co-scene co-match">
      <div>
        <div className="kicker">THE MISREAD</div>
        <h2>关键不是<br />自动下单</h2>
      </div>
      <div className="co-switchboard">
        <div className="co-switch co-muted">
          <span>软件自动执行</span>
          <strong>只是手</strong>
        </div>
        <div className="co-arrow">→</div>
        <div className="co-switch co-active">
          <span>策略匹配行情</span>
          <strong>才是脑子</strong>
        </div>
      </div>
      <PriceTape mode="scan" />
    </div>
  );
}

function StepRegimes() {
  return (
    <div className="co-scene co-regimes">
      <div className="co-strip">
        <span className="label-mono">MARKET REGIME MAP</span>
        <span>不是一套参数跑天下</span>
      </div>
      <div className="co-regime-grid">
        {regimes.map((item, index) => (
          <div className={`co-regime co-regime-${item.tone}`} key={item.label}>
            <div className="co-index hero-num">0{index + 1}</div>
            <h3>{item.label}</h3>
            <div className="rule" />
            <p>{item.match}</p>
          </div>
        ))}
      </div>
      <div className="co-risk-stamp">风控压轴</div>
    </div>
  );
}

function StepHero() {
  return (
    <div className="co-scene co-hero">
      <div className="co-masthead">
        <span>QUANT WEEKLY</span>
        <span>STRATEGY / RISK / ENTRY</span>
      </div>
      <div className="rule" />
      <div className="co-hero-body">
        <div className="co-hero-copy">
          <div className="kicker">TODAY'S CASE</div>
          <h2>马丁型策略</h2>
          <p>常见，但很容易翻车。</p>
        </div>
        <div className="co-risk-card card">
          <span>common</span>
          <strong>高胜率错觉</strong>
          <span>danger</span>
          <strong>风险后推</strong>
        </div>
      </div>
      <PriceTape mode="risk" />
    </div>
  );
}

export default function Coldopen({ step }: ChapterStepProps) {
  if (step === 0) return <StepQuestion />;
  if (step === 1) return <StepMatch />;
  if (step === 2) return <StepRegimes />;
  return <StepHero />;
}
