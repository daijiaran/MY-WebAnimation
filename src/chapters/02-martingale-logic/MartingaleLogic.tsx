import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../registry/types";
import "./MartingaleLogic.css";

const chain = [
  { label: "亏了", sub: "loss" },
  { label: "加仓", sub: "double down" },
  { label: "等反弹", sub: "mean reversion" },
];

const orders = [
  { round: "01", amount: "100", width: 24 },
  { round: "02", amount: "200", width: 48 },
  { round: "03", amount: "400", width: 96 },
];

const rangePrices = [
  { value: "100", x: 90, y: 120 },
  { value: "98", x: 260, y: 210 },
  { value: "96", x: 430, y: 300 },
  { value: "99", x: 630, y: 170 },
];

const slidePrices = [
  { value: "100", x: 90, y: 95 },
  { value: "90", x: 255, y: 175 },
  { value: "80", x: 420, y: 255 },
  { value: "70", x: 585, y: 335 },
];

const conditions = ["震荡", "有反弹", "流动性好", "波动不过激"];

function visibilityClass(visible: boolean, active = false) {
  return `${visible ? "ml-is-visible" : ""} ${active ? "ml-is-active" : ""}`;
}

export default function MartingaleLogic({ step }: ChapterStepProps) {
  const s = Math.max(0, Math.min(step, 7));
  const pressure = [10, 18, 34, 46, 58, 62, 82, 96][s] ?? 10;

  return (
    <section className="ml-root">
      <div className="ml-rail">
        <span className="ml-section">Market Desk</span>
        <span className="ml-section">Martingale Logic</span>
      </div>

      <div className="ml-layout">
        <div className="ml-left">
          <div className="ml-kicker">核心逻辑</div>
          <h1 className="ml-title">亏了加仓，等反弹回本</h1>
          <p className="ml-deck">
            不是把风险消掉，而是把风险推到更后面，交给下一次反弹处理。
          </p>

          <div className="ml-chain">
            {chain.map((item, index) => (
              <div
                className={`ml-node ${visibilityClass(s >= 0, s === 0 && index === Math.min(s + index, index))}`}
                key={item.label}
              >
                <span className="ml-node-label">{item.label}</span>
                <span className="ml-node-sub">{item.sub}</span>
              </div>
            ))}
          </div>

          <div className="ml-orders">
            {orders.map((order, index) => (
              <div
                className={`ml-order ${visibilityClass(s >= 1, s === 1)}`}
                key={order.round}
                style={{ "--ml-bar": `${order.width}%`, "--ml-delay": `${index * 130}ms` } as CSSProperties}
              >
                <span className="ml-order-round">{order.round}</span>
                <span className="ml-order-amount">{order.amount}</span>
                <span className="ml-order-unit">元</span>
                <span className="ml-order-bar" />
              </div>
            ))}
          </div>

          <div className={`ml-contrast ${visibilityClass(s >= 2, s === 2)}`}>
            <div>
              <span className="ml-contrast-label">甜头</span>
              <strong>仓位变大，回本更快</strong>
            </div>
            <div>
              <span className="ml-contrast-label">代价</span>
              <strong>风险没有降低，只是后移</strong>
            </div>
          </div>

          <div className={`ml-conditions ${visibilityClass(s >= 5, s === 5)}`}>
            {conditions.map((item, index) => (
              <span
                className={`ml-condition ${s >= 5 ? "ml-is-visible" : ""}`}
                key={item}
                style={{ "--ml-delay": `${index * 160}ms` } as CSSProperties}
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="ml-right">
          <div className={`ml-tape ml-tape-range ${visibilityClass(s >= 3, s === 3 || s === 4)}`}>
            <div className="ml-tape-head">
              <span>区间震荡</span>
              <strong>100 → 98 → 96 → 99</strong>
            </div>
            <svg className="ml-chart" viewBox="0 0 720 390" aria-hidden="true">
              <path className="ml-grid" d="M60 80H680M60 170H680M60 260H680M60 350H680" />
              <path className="ml-line ml-line-range" d="M90 120 C180 160 210 185 260 210 C330 250 365 285 430 300 C520 250 570 205 630 170" />
              {rangePrices.map((point, index) => (
                <g
                  className={`ml-point ${s >= 4 || index < 2 ? "ml-is-visible" : ""}`}
                  key={point.value}
                  style={{ "--ml-delay": `${index * 160}ms` } as CSSProperties}
                  transform={`translate(${point.x} ${point.y})`}
                >
                  <circle r="10" />
                  <text y="-24">{point.value}</text>
                </g>
              ))}
            </svg>
            <div className={`ml-profit-stamp ${visibilityClass(s >= 4, s === 4)}`}>整体止盈</div>
          </div>

          <div className={`ml-tape ml-tape-slide ${visibilityClass(s >= 6, s === 6)}`}>
            <div className="ml-tape-head">
              <span>单边下跌</span>
              <strong>100 → 90 → 80 → 70</strong>
            </div>
            <svg className="ml-chart" viewBox="0 0 720 390" aria-hidden="true">
              <path className="ml-grid" d="M60 80H680M60 170H680M60 260H680M60 350H680" />
              <path className="ml-line ml-line-slide" d="M90 95 C165 125 210 150 255 175 C325 205 365 235 420 255 C485 285 535 315 585 335" />
              {slidePrices.map((point, index) => (
                <g
                  className={`ml-point ${s >= 6 ? "ml-is-visible" : ""}`}
                  key={point.value}
                  style={{ "--ml-delay": `${index * 150}ms` } as CSSProperties}
                  transform={`translate(${point.x} ${point.y})`}
                >
                  <circle r="10" />
                  <text y="-24">{point.value}</text>
                </g>
              ))}
            </svg>
          </div>

          <div className={`ml-pressure ${visibilityClass(s >= 7, s === 7)}`}>
            <div className="ml-pressure-label">账户压力</div>
            <div className="ml-gauge">
              <div className="ml-gauge-fill" style={{ "--ml-pressure": `${pressure}%` } as CSSProperties} />
            </div>
            <div className="ml-pressure-copy">等的不是反弹，是账户还能不能扛住</div>
          </div>
        </div>
      </div>
    </section>
  );
}
