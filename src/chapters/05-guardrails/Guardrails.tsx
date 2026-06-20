import type { ChapterStepProps } from "../../registry/types";
import "./Guardrails.css";

const rails = [
  {
    key: "cap",
    title: "加仓上限",
    detail: "最多加几层，提前写死",
    value: "MAX 5",
  },
  {
    key: "leverage",
    title: "低杠杆",
    detail: "马丁已经在放大仓位",
    value: "LOW",
  },
  {
    key: "first",
    title: "小首单",
    detail: "留空间，不是保命符",
    value: "1%",
  },
  {
    key: "winrate",
    title: "别只看胜率",
    detail: "一次大亏会吞掉很多小赢",
    value: "LOSS",
  },
  {
    key: "news",
    title: "消息前后别硬开",
    detail: "利率、财报、政策、突发事件",
    value: "HALT",
  },
];

const news = ["利率决议", "财报", "政策消息", "币圈突发"];

const matrix = [
  { key: "range", label: "震荡", ok: true },
  { key: "low", label: "低杠杆", ok: true },
  { key: "risk", label: "有风控", ok: true },
  { key: "oneway", label: "强单边", ok: false },
  { key: "heavy", label: "重仓硬扛", ok: false },
  { key: "lie", label: "躺赚幻觉", ok: false },
];

function Guardrails({ step }: ChapterStepProps) {
  const clamped = Math.max(0, Math.min(step, 7));

  return (
    <section className={`gd-scene gd-step-${clamped}`} aria-label="guardrails">
      <div className="gd-title">
        <p>Guardrails</p>
        <h1>新手别把马丁当保底</h1>
      </div>

      <div className="gd-layout">
        <aside className="gd-rail-board">
          {rails.map((rail, index) => (
            <article className={`gd-rail gd-rail-${rail.key}`} key={rail.key}>
              <span className="gd-rail-no">{index + 1}</span>
              <div>
                <strong>{rail.title}</strong>
                <small>{rail.detail}</small>
              </div>
              <em>{rail.value}</em>
            </article>
          ))}
        </aside>

        <main className="gd-demo">
          <div className="gd-account">
            <div className="gd-account-head">
              <span>Account Pressure</span>
              <strong>越补越重</strong>
            </div>
            <div className="gd-ladder">
              {["首单", "第 2 层", "第 3 层", "第 4 层", "第 5 层", "再加仓"].map((label, index) => (
                <div className={`gd-ladder-row gd-ladder-${index}`} key={label}>
                  <span>{label}</span>
                  <i />
                </div>
              ))}
            </div>
            <div className="gd-stop-line">
              <span>预设上限</span>
            </div>
          </div>

          <div className="gd-loss-box">
            <span>漂亮胜率</span>
            <strong>一次大亏</strong>
            <div className="gd-profit-strip">
              {Array.from({ length: 10 }, (_, index) => (
                <i key={index} />
              ))}
            </div>
          </div>

          <div className="gd-news-grid">
            {news.map((item) => (
              <div className="gd-news" key={item}>
                {item}
              </div>
            ))}
          </div>

          <div className="gd-logic">
            <span>不是稳赚模型</span>
            <strong>更大的后续仓位，换反弹后的更快回本</strong>
          </div>

          <div className="gd-matrix">
            {matrix.map((item) => (
              <div className={`gd-matrix-cell gd-matrix-${item.ok ? "ok" : "no"}`} key={item.key}>
                <span>{item.ok ? "适合" : "不适合"}</span>
                <strong>{item.label}</strong>
              </div>
            ))}
          </div>
        </main>
      </div>

      <div className="gd-final">
        <span>真正要命的是</span>
        <strong>什么时候让它跑，什么时候让它停</strong>
      </div>
    </section>
  );
}

export default Guardrails;
