"use client";

import { useState, type FormEvent } from "react";
import { MODEL_LABELS, STAGES, STAGE_LABELS } from "@/lib/constants";
import { todayISO } from "@/lib/format";
import type { OrderInput } from "@/context/AppContext";
import type { ProjectModel, WorkStage } from "@/lib/types";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: OrderInput) => void;
};

const empty: OrderInput = {
  clientName: "",
  phone: "",
  address: "",
  model: "cuisine",
  total: 0,
  orderDate: todayISO(),
  finishDate: "",
  stage: "commande",
  initialPayment: 0,
};

export function ClientForm({ open, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<OrderInput>(empty);

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.clientName.trim() || form.total <= 0) return;
    onSubmit(form);
    setForm({ ...empty, orderDate: todayISO() });
    onClose();
  }

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-labelledby="client-form-title">
      <button type="button" className="modal-backdrop" aria-label="إغلاق" onClick={onClose} />
      <form className="modal" onSubmit={handleSubmit}>
        <header className="modal__head">
          <h2 id="client-form-title">زبون جديد</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="إغلاق">
            ×
          </button>
        </header>

        <div className="form-grid">
          <label className="field">
            <span>اسم الزبون</span>
            <input
              required
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
              placeholder="مثال: لحراش فيصل"
            />
          </label>
          <label className="field">
            <span>الهاتف</span>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="05xxxxxxxx"
              dir="ltr"
            />
          </label>
          <label className="field field--full">
            <span>العنوان</span>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="المدينة / الحي"
            />
          </label>
          <label className="field">
            <span>النموذج</span>
            <select
              value={form.model}
              onChange={(e) => setForm({ ...form, model: e.target.value as ProjectModel })}
            >
              {(Object.keys(MODEL_LABELS) as ProjectModel[]).map((m) => (
                <option key={m} value={m}>
                  {MODEL_LABELS[m]}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>المرحلة</span>
            <select
              value={form.stage}
              onChange={(e) => setForm({ ...form, stage: e.target.value as WorkStage })}
            >
              {STAGES.map((s) => (
                <option key={s} value={s}>
                  {STAGE_LABELS[s]}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>المجموع (دج)</span>
            <input
              required
              type="number"
              min={1}
              value={form.total || ""}
              onChange={(e) => setForm({ ...form, total: Number(e.target.value) || 0 })}
              dir="ltr"
            />
          </label>
          <label className="field">
            <span>الدفعة الأولى (دج)</span>
            <input
              type="number"
              min={0}
              value={form.initialPayment || ""}
              onChange={(e) =>
                setForm({ ...form, initialPayment: Number(e.target.value) || 0 })
              }
              dir="ltr"
            />
          </label>
          <label className="field">
            <span>تاريخ الطلب</span>
            <input
              type="date"
              value={form.orderDate}
              onChange={(e) => setForm({ ...form, orderDate: e.target.value })}
              dir="ltr"
            />
          </label>
          <label className="field">
            <span>تاريخ الإنهاء المتوقع</span>
            <input
              type="date"
              value={form.finishDate}
              onChange={(e) => setForm({ ...form, finishDate: e.target.value })}
              dir="ltr"
            />
          </label>
        </div>

        <footer className="modal__foot">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            إلغاء
          </button>
          <button type="submit" className="btn btn--primary">
            حفظ
          </button>
        </footer>
      </form>
    </div>
  );
}
