"use client";

import { debitageToCsv, type DebitageSheet } from "@/lib/debitage";

type Props = {
  sheet: DebitageSheet | null | undefined;
  className?: string;
};

export function DebitageTable({ sheet, className }: Props) {
  if (!sheet) {
    return (
      <div className={`debitage-table debitage-table--empty ${className ?? ""}`}>
        <p className="muted">
          لا توجد فيش ديبي بعد — ولّد المعاينة أولاً.
        </p>
      </div>
    );
  }

  function downloadCsv() {
    const csv = debitageToCsv(sheet!);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `debitage_${sheet!.jobId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={`debitage-table ${className ?? ""}`}>
      <div className="debitage-table__toolbar">
        <div className="debitage-table__summary">
          <span>
            نظام: <strong>{sheet.system_type}</strong>
          </span>
          <span>ألواح: {sheet.summary.panelCount}</span>
          <span>بروفيلات: {sheet.summary.profileCount}</span>
          <span>كواكير: {sheet.summary.hardwareLines}</span>
        </div>
        <div className="debitage-table__actions">
          <button type="button" className="btn btn--sm btn--ghost" onClick={downloadCsv}>
            تصدير CSV
          </button>
          <button
            type="button"
            className="btn btn--sm btn--ghost"
            onClick={() => window.print()}
          >
            طباعة
          </button>
        </div>
      </div>

      <h3 className="debitage-table__heading">Panneaux</h3>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Qté</th>
              <th>L (mm)</th>
              <th>l (mm)</th>
              <th>Ép (mm)</th>
              <th>Matériau</th>
              <th>Chant</th>
            </tr>
          </thead>
          <tbody>
            {sheet.panels.map((p, i) => (
              <tr key={`p-${i}`}>
                <td>{p.name}</td>
                <td>{p.qty}</td>
                <td>{p.length_mm}</td>
                <td>{p.width_mm}</td>
                <td>{p.thickness_mm}</td>
                <td>{p.material}</td>
                <td>{p.chant || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sheet.profiles.length > 0 && (
        <>
          <h3 className="debitage-table__heading">Profilés aluminium</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Qté</th>
                  <th>Longueur (mm)</th>
                  <th>Profil</th>
                  <th>Matériau</th>
                </tr>
              </thead>
              <tbody>
                {sheet.profiles.map((p, i) => (
                  <tr key={`pr-${i}`}>
                    <td>{p.name}</td>
                    <td>{p.qty}</td>
                    <td>{p.length_mm}</td>
                    <td>{p.profile}</td>
                    <td>{p.material}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {sheet.hardware.length > 0 && (
        <>
          <h3 className="debitage-table__heading">Quincaillerie</h3>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>Qté</th>
                  <th>Réf</th>
                </tr>
              </thead>
              <tbody>
                {sheet.hardware.map((h, i) => (
                  <tr key={`h-${i}`}>
                    <td>{h.name}</td>
                    <td>{h.qty}</td>
                    <td>{h.ref || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
