import { useState } from "react";
import { trackDemoInteraction } from "@/components/portfolio-analytics";
import { DemoLinks } from "./demo-links";

const baselineForecast = [36, 38, 41, 43, 44, 47, 52];
const leadTimeDays = 14;
const safetyDays = 7;
const inventoryOnHand = 740;
const minimumOrderQuantity = 50;

export default function StockIQDemo() {
  const [averageDailyDemand, setAverageDailyDemand] = useState(43);
  const forecast = baselineForecast.map((units) =>
    Math.round((units * averageDailyDemand) / 43),
  );
  const targetStock = averageDailyDemand * (leadTimeDays + safetyDays);
  const unitsShort = Math.max(0, targetStock - inventoryOnHand);
  const reorderQuantity =
    unitsShort === 0
      ? 0
      : Math.ceil(unitsShort / minimumOrderQuantity) * minimumOrderQuantity;

  return (
    <div className="stockiq-demo">
      <div className="stockiq-controls">
        <div>
          <span className="paper-label">Inventory planning</span>
          <h3>Change the demand assumption</h3>
          <p className="demo-muted">
            Adjust average daily demand. The 7-day forecast and reorder quantity update together.
          </p>
          <label htmlFor="stockiq-demand" className="demand-label">
            Average demand <output htmlFor="stockiq-demand">{averageDailyDemand} units/day</output>
          </label>
          <input
            id="stockiq-demand"
            type="range"
            min="25"
            max="65"
            step="1"
            value={averageDailyDemand}
            onChange={event => {
              const demand = Number(event.currentTarget.value);
              if (demand === averageDailyDemand) return;
              setAverageDailyDemand(demand);
              if (event.nativeEvent.isTrusted) trackDemoInteraction("stockiq");
            }}
          />
          <div className="range-limits" aria-hidden="true">
            <span>25 units/day</span>
            <span>65 units/day</span>
          </div>
        </div>

        <div className="stockiq-chart-wrap">
          <StockForecastChart forecast={forecast} />
          <p className="chart-caption">Illustrative forecast · units per day</p>
        </div>
      </div>

      <dl className="stockiq-results" aria-live="polite">
        <div>
          <dt>Stock on hand</dt>
          <dd>{inventoryOnHand.toLocaleString("en-US")} units</dd>
        </div>
        <div>
          <dt>Lead time + safety stock</dt>
          <dd>{leadTimeDays + safetyDays} days</dd>
        </div>
        <div className="reorder-result">
          <dt>Suggested reorder</dt>
          <dd>{reorderQuantity.toLocaleString("en-US")} units</dd>
        </div>
      </dl>
      <p className="formula-note">
        Target stock = demand × 21 days. Reorders round up to a 50-unit minimum order quantity.
      </p>

      <DemoLinks caseStudyHref="/case-study/stockiq" sourceHref="https://github.com/ApexYash11/StockIQ" />
    </div>
  );
}

function StockForecastChart({ forecast }: { forecast: number[] }) {
  const chartMaximum = Math.max(60, Math.ceil(Math.max(...forecast) / 10) * 10);
  const chartPoints = forecast.map((value, index) => ({
    x: 54 + index * 84,
    y: 180 - (value / chartMaximum) * 142,
  }));
  const linePoints = chartPoints.map(({ x, y }) => `${x},${y}`).join(" ");
  const firstPoint = chartPoints[0];
  const lastPoint = chartPoints[chartPoints.length - 1];
  const areaPath = `M ${firstPoint.x} 180 L ${linePoints.replaceAll(" ", " L ")} L ${lastPoint.x} 180 Z`;

  return (
    <svg
      className="stockiq-chart"
      viewBox="0 0 640 230"
      role="img"
      aria-labelledby="stockiq-chart-title stockiq-chart-description"
    >
      <title id="stockiq-chart-title">Seven-day demand forecast</title>
      <desc id="stockiq-chart-description">
        Daily unit forecast: {forecast.map((value, index) => `day ${index + 1}, ${value} units`).join("; ")}.
      </desc>
      {[0, chartMaximum / 2, chartMaximum].map((value) => {
        const y = 180 - (value / chartMaximum) * 142;
        return (
          <g key={value} className="chart-gridline">
            <line x1="48" x2="620" y1={y} y2={y} />
            <text x="40" y={y + 4} textAnchor="end">{value}</text>
          </g>
        );
      })}
      <path d={areaPath} className="chart-area" />
      <polyline points={linePoints} className="chart-line" />
      {chartPoints.map(({ x, y }, index) => (
        <g key={index} className="chart-point">
          <circle cx={x} cy={y} r="4" />
          <text x={x} y="207" textAnchor="middle">D{index + 1}</text>
        </g>
      ))}
    </svg>
  );
}
