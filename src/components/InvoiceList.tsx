"use client";

import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { MODEL_LABELS } from "@/lib/constants";
import { formatDA, formatDate } from "@/lib/format";
import { paidAmount, remainingAmount } from "@/lib/types";

export function InvoiceList() {
  const { orders, ready } = useApp();

  if (!ready) return <p className="muted">جاري التحميل…</p>;

  return (
    <div className="page">
      <header className="page__header">
        <div>
          <p className="eyebrow">المستندات</p>
          <h1 className="page__title">الفواتير</h1>
        </div>
      </header>

      <section className="panel">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>رقم الفاتورة</th>
                <th>الزبون</th>
                <th>النموذج</th>
                <th>المجموع</th>
                <th>مدفوع</th>
                <th>المتبقي</th>
                <th>التاريخ</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="font-mono">{o.invoiceNumber}</td>
                  <td>{o.clientName}</td>
                  <td>{MODEL_LABELS[o.model]}</td>
                  <td className="font-mono">{formatDA(o.total)}</td>
                  <td className="font-mono">{formatDA(paidAmount(o))}</td>
                  <td className="font-mono">{formatDA(remainingAmount(o))}</td>
                  <td>{formatDate(o.orderDate)}</td>
                  <td>
                    <Link href={`/factures/${o.id}`} className="btn btn--sm btn--primary">
                      فتح
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
