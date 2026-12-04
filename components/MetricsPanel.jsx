"use client";

import { SIMULATED_EPOCH_SERIES } from "@/data/trainingRuns";

export function TrainingCurveChart({ series = SIMULATED_EPOCH_SERIES, visibleCount }) {
  const count = visibleCount ? Math.min(visibleCount, series.length) : series.length;
  const activePoints = series.slice(0, Math.max(1, count));

  const width = 560;
  const height = 220;
  const padL = 42;
  const padR = 18;
  const padT = 18;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const maxEpoch = series.length;

  const toX = (epoch) =>
    padL + ((epoch - 1) / Math.max(1, maxEpoch - 1)) * innerW;
  const toYAcc = (val) => padT + (1 - val) * innerH;
  const toYLoss = (val) => padT + (1 - Math.min(1.2, val) / 1.2) * innerH;

  const buildPath = (pts, yFn, key) =>
    pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.epoch).toFixed(1)} ${yFn(p[key]).toFixed(1)}`)
      .join(" ");

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#10243B]">
            Simulated Training &amp; Validation Curves
          </h3>
          <p className="text-xs text-slate-500">
            Static prewritten sample metrics across {maxEpoch} epochs (no live training)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 text-[#10243B]">
            <span className="w-3 h-0.5 bg-[#299DCC] inline-block" /> Val Accuracy
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#10243B]">
            <span className="w-3 h-0.5 bg-[#10B981] inline-block" /> Train Accuracy
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#10243B]">
            <span className="w-3 h-0.5 border-t-2 border-dashed border-[#6F63C7] inline-block" /> Val Loss
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[360px] h-auto"
          role="img"
          aria-label="Simulated accuracy and loss chart over epochs"
        >
          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1].map((tick) => {
            const y = toYAcc(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="#64748B"
                >
                  {Math.round(tick * 100)}%
                </text>
              </g>
            );
          })}

          {/* Epoch ticks */}
          {series.map((p) => (
            <text
              key={p.epoch}
              x={toX(p.epoch)}
              y={height - 10}
              textAnchor="middle"
              fontSize="10"
              fill="#64748B"
            >
              E{p.epoch}
            </text>
          ))}

          {/* Curves */}
          <path
            d={buildPath(activePoints, toYAcc, "trainAcc")}
            fill="none"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d={buildPath(activePoints, toYAcc, "valAcc")}
            fill="none"
            stroke="#299DCC"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d={buildPath(activePoints, toYLoss, "valLoss")}
            fill="none"
            stroke="#6F63C7"
            strokeWidth="2.2"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />

          {/* Latest points */}
          {activePoints.map((p) => (
            <circle
              key={`va-${p.epoch}`}
              cx={toX(p.epoch)}
              cy={toYAcc(p.valAcc)}
              r="3.5"
              fill="#299DCC"
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

export function ConfusionMatrixTable({ classes, matrix }) {
  const maxVal = Math.max(1, ...matrix.flat());

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-[#10243B]">
            Sample Confusion Matrix (Validation Split)
          </h3>
          <p className="text-xs text-slate-500">
            Rows = Actual Label • Columns = Predicted Label • Simulated Data
          </p>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
          Sample Data
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm border-collapse">
          <thead>
            <tr>
              <th className="p-2 text-left text-slate-500 font-semibold border-b border-slate-200">
                Actual \ Predicted
              </th>
              {classes.map((cls) => (
                <th
                  key={cls}
                  className="p-2 text-center font-semibold text-[#10243B] border-b border-slate-200"
                >
                  {cls}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rIdx) => (
              <tr key={classes[rIdx]}>
                <th className="p-2 text-left font-semibold text-[#10243B] border-b border-slate-100">
                  {classes[rIdx]}
                </th>
                {row.map((val, cIdx) => {
                  const isDiag = rIdx === cIdx;
                  const intensity = Math.round((val / maxVal) * 100);
                  const cellClass = isDiag
                    ? intensity > 70
                      ? "bg-[#17324D] text-white font-bold"
                      : "bg-sky-100 text-[#10243B] font-bold"
                    : val >= 4
                    ? "bg-amber-100 text-amber-950 font-semibold"
                    : "bg-slate-50 text-slate-600";
                  return (
                    <td
                      key={`${rIdx}-${cIdx}`}
                      className={`p-3 text-center border border-white rounded-md ${cellClass}`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
