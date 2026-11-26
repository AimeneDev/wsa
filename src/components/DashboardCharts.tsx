"use client";

import { useMemo } from "react";
import { MODEL_LABELS, STAGE_LABELS, STAGES } from "@/lib/constants";
import { formatDA } from "@/lib/format";
import {
  paidAmount,
  remainingAmount,
  type ClientOrder,
  type ProjectModel,
} from "@/lib/types";

const MODEL_KEYS = Object.keys(MODEL_LABELS) as ProjectModel[];

export function DashboardCharts({ orders }: { orders: ClientOrder[] }) {
  const stageCounts = useMemo(() => {
    return STAGES.map((stage) => ({
      stage,
      label: STAGE_LABELS[stage],
      count: orders.filter((o) => o.stage === stage).length,
    }));
  }, [orders]);

  const money = useMemo(() => {
    const collected = orders.reduce((s, o) => s + paidAmount(o), 0);
    const outstanding = orders.reduce((s, o) => s + remainingAmount(o), 0);
    const total = collected + outstanding;
    return { collected, outstanding, total };
  }, [orders]);

  const modelStats = useMemo(() => {
    const counts = MODEL_KEYS.map((model) => ({
      model,
      label: MODEL_LABELS[model],
      count: orders.filter((o) => o.model === model).length,
      revenue: orders.filter((o) => o.model === model).reduce((s, o) => s + o.total, 0),
    }));
    const max = Math.max(1, ...counts.map((c) => c.count));
    return { counts, max };
  }, [orders]);

  const maxStage = Math.max(1, ...stageCounts.map((s) => s.count));
  const collectedPct = money.total > 0 ? (money.collected / money.total) * 100 : 0;
  const outstandingPct = money.total > 0 ? (money.outstanding / money.total) * 100 : 0;

  return (
    <div className="charts-grid">
      <section className="panel">
        <div className="panel__head">
          <h2>الطلبات حسب المرحلة</h2>
        </div>
        <div className="chart-wrap">
          <div className="bar-chart" role="img" aria-label="مخطط أعمدة لمراحل العمل">
            {stageCounts.map((item, i) => {
              const height = Math.max(6, (item.count / maxStage) * 100);
              return (
                <div key={item.stage} className="bar-chart__col">
                  <span className="bar-chart__value">{item.count}</span>
                  <div className="bar-chart__track">
                    <div
                      className="bar-chart__bar"
                      data-i={i}
                      style={{ height: `${height}%` }}
                      title={`${item.label}: ${item.count}`}
                    />
                  </div>
                  <span className="bar-chart__label">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel__head">
          <h2>المدفوعات</h2>
        </div>
        <div className="donut-layout">
          <div
            className="donut"
            style={{
              background: `conic-gradient(var(--ok) 0 ${collectedPct}%, var(--warn) ${collectedPct}% ${collectedPct + outstandingPct}%, #d5dde8 ${collectedPct + outstandingPct}% 100%)`,
            }}
            role="img"
            aria-label="مخطط دائري للمدفوعات"
          >
            <div className="donut__hole">
              <strong>{formatDA(money.total)}</strong>
              <span>الإجمالي</span>
            </div>
          </div>
          <ul className="donut-legend">
            <li>
              <span>
                <span className="donut-legend__swatch" style={{ background: "var(--ok)" }} />
                محصّل
              </span>
              <strong className="font-mono text-ok">{formatDA(money.collected)}</strong>
            </li>
            <li>
              <span>
                <span className="donut-legend__swatch" style={{ background: "var(--warn)" }} />
                متبقي
              </span>
              <strong className="font-mono text-warn">{formatDA(money.outstanding)}</strong>
            </li>
          </ul>
        </div>
      </section>

      <section className="panel" style={{ gridColumn: "1 / -1" }}>
        <div className="panel__head">
          <h2>حسب نوع المشروع</h2>
        </div>
        <ul className="model-bars">
          {modelStats.counts.map((item) => (
            <li key={item.model}>
              <div className="model-bars__meta">
                <span>
                  {item.label} · {item.count}
                </span>
                <span className="font-mono">{formatDA(item.revenue)}</span>
              </div>
              <div className="model-bars__track">
                <div
                  className="model-bars__fill"
                  style={{ width: `${(item.count / modelStats.max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
