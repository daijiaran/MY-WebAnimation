import type { CSSProperties } from "react";
import type { ChapterStepProps } from "../../registry/types";
import "./RiskMath.css";

const exposureRows = [
  { losses: "3", next: "8%", invested: "7%", total: "15%", totalValue: 15 },
  { losses: "5", next: "32%", invested: "31%", total: "63%", totalValue: 63 },
  { losses: "6", next: "64%", invested: "63%", total: "127%", totalValue: 127 },
  { losses: "8", next: "256%", invested: "255%", total: "511%", totalValue: 511 },
];

const probabilityRows = [
  { streak: "5 连亏", chance: "88.0%", width: 88 },
  { streak: "6 连亏", chance: "60.2%", width: 60.2 },
  { streak: "8 连亏", chance: "16.5%", width: 16.5 },
  { streak: "10 连亏", chance: "3.5%", width: 3.5 },
];

const setupCards = [
  { value: "1%", label: "首单占账户" },
  { value: "x2", label: "亏损后翻倍" },
  { value: "200", label: "交易样本" },
];

function stateClass(visible: boolean, active = false, danger = false) {
  return `${visible ? "rm-is-visible" : ""} ${active ? "rm-is-active" : ""} ${danger ? "rm-is-danger" : ""}`;
}

export default function RiskMath({ step }: ChapterStepProps) {
  const s = Math.max(0, Math.min(step, 9));

  return (
    <section className="rm-root">
      <div className="rm-mast">
        <span>Risk Desk</span>
        <strong>Position Math</strong>
      </div>

      <div className="rm-grid">
        <aside className="rm-left">
          <div className="rm-kicker">风险数字</div>
          <h1 className="rm-title">数字一放大，压力就露出来</h1>

          <div className="rm-setup">
            {setupCards.map((card, index) => (
              <div
                className={`rm-setup-card ${stateClass(s >= 0, s === 0 && index < 2)}`}
                key={card.label}
                style={{ "--rm-delay": `${index * 120}ms` } as CSSProperties}
              >
                <span className="rm-setup-value">{card.value}</span>
                <span className="rm-setup-label">{card.label}</span>
              </div>
            ))}
          </div>

          <div className={`rm-front-back ${stateClass(s >= 5, s === 5)}`}>
            <div className="rm-front">
              <span>前几单</span>
              <strong>看着很轻</strong>
            </div>
            <div className="rm-wall">
              <span>后面</span>
              <strong>指数级放大</strong>
            </div>
          </div>

          <div className={`rm-prob-setup ${stateClass(s >= 6, s === 6)}`}>
            <div>
              <span>胜率</span>
              <strong>55%</strong>
            </div>
            <div>
              <span>单次亏损概率</span>
              <strong>45%</strong>
            </div>
            <div>
              <span>样本</span>
              <strong>200 次</strong>
            </div>
          </div>

          <div className={`rm-verdict ${stateClass(s >= 8, s === 8)}`}>
            <span>结论</span>
            <strong>压力测试迟早会来</strong>
            <p>不是运气差才碰到，而是交易次数多了，它就会出现。</p>
          </div>
        </aside>

        <main className="rm-right">
          <div className="rm-exposure">
            <div className="rm-table-head">
              <span>连续亏损</span>
              <span>下一单</span>
              <span>已投入</span>
              <span>总占用</span>
            </div>

            {exposureRows.map((row, index) => {
              const visibleStep = index + 1;
              const active = s === visibleStep;
              const danger = row.totalValue > 100;
              return (
                <div
                  className={`rm-row ${stateClass(s >= visibleStep, active, danger && s >= visibleStep)}`}
                  key={row.losses}
                  style={
                    {
                      "--rm-delay": `${index * 90}ms`,
                      "--rm-width": `${Math.max(8, Math.min(100, row.totalValue / 5.11))}%`,
                    } as CSSProperties
                  }
                >
                  <span className="rm-losses">{row.losses} 次</span>
                  <span>{row.next}</span>
                  <span>{row.invested}</span>
                  <span className="rm-total">{row.total}</span>
                  <span className="rm-row-bar" />
                </div>
              );
            })}
          </div>

          <div className={`rm-scale-demo ${stateClass(s >= 5, s === 5)}`}>
            <div className="rm-scale-label">仓位不是线性变重</div>
            <div className="rm-scale-bars">
              {exposureRows.map((row, index) => (
                <div
                  className="rm-scale-bar"
                  key={row.losses}
                  style={
                    {
                      "--rm-height": `${Math.max(18, Math.min(100, row.totalValue / 5.11))}%`,
                      "--rm-delay": `${index * 130}ms`,
                    } as CSSProperties
                  }
                >
                  <span>{row.total}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={`rm-prob-table ${stateClass(s >= 7, s === 7)}`}>
            <div className="rm-prob-title">200 次交易里，至少出现一次</div>
            {probabilityRows.map((row, index) => (
              <div
                className="rm-prob-row"
                key={row.streak}
                style={
                  {
                    "--rm-width": `${Math.max(4, row.width)}%`,
                    "--rm-delay": `${index * 150}ms`,
                  } as CSSProperties
                }
              >
                <span>{row.streak}</span>
                <div className="rm-prob-track">
                  <i />
                </div>
                <strong>{row.chance}</strong>
              </div>
            ))}
          </div>

          <div className={`rm-transition ${stateClass(s >= 9, s === 9)}`}>
            <span>下一问</span>
            <strong>同一套参数，放进不同行情会怎样？</strong>
          </div>
        </main>
      </div>
    </section>
  );
}
