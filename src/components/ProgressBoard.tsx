"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { MODEL_LABELS, STAGE_LABELS, STAGES } from "@/lib/constants";
import { formatDA } from "@/lib/format";
import { remainingAmount, type WorkStage } from "@/lib/types";

export function ProgressBoard() {
  const { orders, ready, setStage } = useApp();

  if (!ready) return <p className="muted">جاري التحميل…</p>;

  function onDrop(stage: WorkStage, orderId: string) {
    setStage(orderId, stage);
  }

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="eyebrow">متابعة الإنتاج</p>
          <h1 className="page__title">الورشة</h1>
        </div>
      </header>

      <div className="kanban">
        {STAGES.map((stage) => {
          const column = orders.filter((o) => o.stage === stage);
          return (
            <section
              key={stage}
              className="kanban__col"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/order-id");
                if (id) onDrop(stage, id);
              }}
            >
              <header className="kanban__head">
                <h2>{STAGE_LABELS[stage]}</h2>
                <span>{column.length}</span>
              </header>
              <ul className="kanban__list">
                {column.map((o) => (
                  <li
                    key={o.id}
                    className="kanban__card"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/order-id", o.id);
                      e.dataTransfer.effectAllowed = "move";
                    }}
                  >
                    <Link href={`/clients/${o.id}`} className="kanban__title">
                      {o.clientName}
                    </Link>
                    <p className="muted">{MODEL_LABELS[o.model]}</p>
                    <p className="font-mono kanban__money">{formatDA(o.total)}</p>
                    {remainingAmount(o) > 0 && (
                      <p className="text-warn muted">
                        متبقي {formatDA(remainingAmount(o))}
                      </p>
                    )}
                    {o.stageNote && <p className="kanban__note">{o.stageNote}</p>}
                  </li>
                ))}
                {column.length === 0 && (
                  <li className="kanban__empty">اسحب طلباً إلى هنا</li>
                )}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
