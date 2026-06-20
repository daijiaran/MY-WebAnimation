import type { ChapterStepProps } from "../../registry/types";
import "./TimingCheck.css";

const paths = [
  {
    key: "range",
    label: "震荡",
    result: "连续小赚",
    points: "70,250 190,195 310,235 430,180 550,220 670,165",
    tag: "反弹出现",
  },
  {
    key: "oneway",
    label: "单边",
    result: "连续加仓",
    points: "70,430 190,455 310,510 430,585 550,650 670,720",
    tag: "方向不回头",
  },
  {
    key: "shock",
    label: "极端",
    result: "爆仓 / 强平",
    points: "70,590 190,575 310,690 430,760 550,840 670,910",
    tag: "来不及等反弹",
  },
];

const checks = [
  {
    key: "trend",
    title: "趋势",
    ask: "是否明显朝一个方向走",
    meter: "tc-meter-trend",
    value: "方向越强，越别轻易开",
  },
  {
    key: "volatility",
    title: "波动",
    ask: "是否会快速击穿多层仓位",
    meter: "tc-meter-volatility",
    value: "波动越急，加仓越密",
  },
  {
    key: "capital",
    title: "资金",
    ask: "最坏情况能扛几层",
    meter: "tc-meter-capital",
    value: "别只盯首单",
  },
];

function TimingCheck({ step }: ChapterStepProps) {
  const clamped = Math.max(0, Math.min(step, 4));

  return (
    <section className={`tc-scene tc-step-${clamped}`} aria-label="timing check">
      <div className="tc-head">
        <p className="tc-kicker">Timing Check</p>
        <h1>同一套参数，进错行情就变脸</h1>
      </div>

      <div className="tc-main">
        <div className="tc-branch-panel">
          <div className="tc-param-ticket">
            <span>Martingale Params</span>
            <strong>同一套</strong>
            <small>加仓倍率 / 首单 / 止盈阈值不变</small>
          </div>

          <svg className="tc-branch-svg" viewBox="0 0 760 980" role="img">
            <line className="tc-axis tc-axis-y" x1="48" y1="80" x2="48" y2="930" />
            <line className="tc-axis tc-axis-x" x1="48" y1="930" x2="720" y2="930" />
            {paths.map((path, index) => (
              <g className={`tc-path-group tc-path-${path.key}`} key={path.key}>
                <polyline className="tc-path-shadow" points={path.points} />
                <polyline className="tc-price-path" points={path.points} />
                <circle className="tc-path-dot" cx="670" cy={index === 0 ? 165 : index === 1 ? 720 : 910} r="14" />
              </g>
            ))}
          </svg>

          <div className="tc-path-labels">
            {paths.map((path, index) => (
              <article className={`tc-result tc-result-${path.key}`} key={path.key}>
                <span>{path.label}</span>
                <strong>{path.result}</strong>
                <small>{path.tag}</small>
                <i>{index + 1}</i>
              </article>
            ))}
          </div>
        </div>

        <aside className="tc-check-panel">
          <div className="tc-check-title">
            <span>Pre-flight</span>
            <strong>开之前先看三件事</strong>
          </div>
          <div className="tc-check-list">
            {checks.map((item, index) => (
              <article className={`tc-check tc-check-${item.key}`} key={item.key}>
                <div className="tc-check-index">{index + 1}</div>
                <div className="tc-check-copy">
                  <span>{item.title}</span>
                  <strong>{item.ask}</strong>
                  <small>{item.value}</small>
                </div>
                <div className="tc-meter">
                  <i className={item.meter} />
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default TimingCheck;
