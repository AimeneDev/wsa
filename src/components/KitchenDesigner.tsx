"use client";

import { useMemo, useState, useTransition } from "react";
import type { DebitageSheet } from "@/lib/debitage";
import {
  DEFAULT_KITCHEN_PARAMS,
  mergeKitchenParams,
  SYSTEM_TYPE_LABELS,
  SYSTEM_TYPES,
  type KitchenParams,
  type SystemType,
} from "@/lib/kitchen";
import { DebitageTable } from "./DebitageTable";
import { KitchenViewer } from "./KitchenViewer";
import { RenderPreview } from "./RenderPreview";

type Props = {
  orderId: string;
  initialConfig?: Partial<KitchenParams> | null;
  initialPreviewUrl?: string | null;
  initialJobId?: string | null;
  initialDebitageUrl?: string | null;
  initialDebitage?: DebitageSheet | null;
  initialGuideUrl?: string | null;
  initialRenderUrl?: string | null;
  onSaved: (patch: {
    kitchenConfig: KitchenParams;
    kitchenPreviewUrl: string;
    kitchenJobId: string;
    kitchenDebitageUrl: string;
    kitchenDebitage: DebitageSheet;
    kitchenGuideUrl: string;
    kitchenRenderUrl: string;
  }) => void;
};

type FieldDef = {
  key: keyof KitchenParams;
  label: string;
  type: "number" | "boolean";
  min?: number;
  max?: number;
  step?: number;
};

type TabId = "preview" | "debitage" | "render";

const FIELDS: FieldDef[] = [
  { key: "dist", label: "طول المطبخ (م)", type: "number", min: 1, max: 10, step: 0.1 },
  { key: "roof_height", label: "ارتفاع السقف", type: "number", min: 0, max: 10, step: 0.05 },
  {
    key: "concrete_height",
    label: "ارتفاع المنضدة",
    type: "number",
    min: 0,
    max: 2,
    step: 0.05,
  },
  {
    key: "concrete_thickness",
    label: "عمق المنضدة",
    type: "number",
    min: 0,
    max: 2,
    step: 0.05,
  },
  { key: "cabinet_count", label: "عدد الخزائن", type: "number", min: 1, max: 12, step: 1 },
  { key: "cabinet_width", label: "عرض الخزانة", type: "number", min: 0.3, max: 1.5, step: 0.05 },
  {
    key: "cabinet_height",
    label: "ارتفاع الخزانة",
    type: "number",
    min: 0.3,
    max: 2.5,
    step: 0.05,
  },
  { key: "cabinet_depth", label: "عمق الخزانة", type: "number", min: 0.3, max: 1.2, step: 0.05 },
  { key: "cabinet_type", label: "نوع الخزانة", type: "number", min: 0, max: 3, step: 1 },
  { key: "framesize", label: "سمك الإطار", type: "number", min: 0, max: 0.1, step: 0.005 },
  { key: "add_shelf", label: "إضافة رف", type: "boolean" },
  {
    key: "windows_height",
    label: "ارتفاع النوافذ",
    type: "number",
    min: 0,
    max: 10,
    step: 0.05,
  },
  {
    key: "door_placement",
    label: "موضع الباب",
    type: "number",
    min: 0,
    max: 1,
    step: 0.01,
  },
];

const TABS: { id: TabId; label: string }[] = [
  { id: "preview", label: "معاينة 3D" },
  { id: "debitage", label: "فيش ديبي" },
  { id: "render", label: "AI Render" },
];

export function KitchenDesigner({
  orderId,
  initialConfig,
  initialPreviewUrl,
  initialJobId,
  initialDebitageUrl,
  initialDebitage,
  initialGuideUrl,
  initialRenderUrl,
  onSaved,
}: Props) {
  const [params, setParams] = useState<KitchenParams>(() =>
    mergeKitchenParams(initialConfig),
  );
  const [previewUrl, setPreviewUrl] = useState(initialPreviewUrl ?? "");
  const [jobId, setJobId] = useState(initialJobId ?? "");
  const [debitageUrl, setDebitageUrl] = useState(initialDebitageUrl ?? "");
  const [debitage, setDebitage] = useState<DebitageSheet | null>(
    initialDebitage ?? null,
  );
  const [guideUrl, setGuideUrl] = useState(initialGuideUrl ?? "");
  const [renderUrl, setRenderUrl] = useState(initialRenderUrl ?? "");
  const [backend, setBackend] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [tab, setTab] = useState<TabId>("preview");
  const [pending, startTransition] = useTransition();

  const cacheBustedUrl = useMemo(() => {
    if (!previewUrl) return null;
    const sep = previewUrl.includes("?") ? "&" : "?";
    return `${previewUrl}${sep}v=${jobId || "0"}`;
  }, [previewUrl, jobId]);

  const cacheBustedGuide = useMemo(() => {
    if (!guideUrl) return null;
    return `${guideUrl}${guideUrl.includes("?") ? "&" : "?"}v=${jobId || "0"}`;
  }, [guideUrl, jobId]);

  const cacheBustedRender = useMemo(() => {
    if (!renderUrl) return null;
    return `${renderUrl}${renderUrl.includes("?") ? "&" : "?"}v=${jobId || "0"}`;
  }, [renderUrl, jobId]);

  function setNum(key: keyof KitchenParams, raw: string) {
    const n = Number(raw);
    setParams((p) => ({ ...p, [key]: Number.isFinite(n) ? n : p[key] }));
  }

  async function generate() {
    setError("");
    startTransition(async () => {
      try {
        const res = await fetch("/api/kitchen/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, params }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.detail || data.error || "فشل التوليد");
        }
        const nextUrl = String(data.glbUrl);
        const nextJob = String(data.jobId);
        const nextDebitageUrl = String(data.debitageUrl ?? "");
        const nextGuideUrl = String(data.guideUrl ?? "");
        const nextRenderUrl = String(data.renderUrl ?? "");

        let sheet: DebitageSheet | null = null;
        if (nextDebitageUrl) {
          const dRes = await fetch(nextDebitageUrl);
          if (dRes.ok) sheet = (await dRes.json()) as DebitageSheet;
        }

        setPreviewUrl(nextUrl);
        setJobId(nextJob);
        setDebitageUrl(nextDebitageUrl);
        setDebitage(sheet);
        setGuideUrl(nextGuideUrl);
        setRenderUrl(nextRenderUrl);
        setBackend(String(data.backend || ""));
        setTab("preview");

        if (sheet) {
          onSaved({
            kitchenConfig: params,
            kitchenPreviewUrl: nextUrl,
            kitchenJobId: nextJob,
            kitchenDebitageUrl: nextDebitageUrl,
            kitchenDebitage: sheet,
            kitchenGuideUrl: nextGuideUrl,
            kitchenRenderUrl: nextRenderUrl,
          });
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      }
    });
  }

  function resetDefaults() {
    setParams({ ...DEFAULT_KITCHEN_PARAMS });
  }

  return (
    <section className="panel kitchen-designer">
      <div className="panel__head">
        <h2>Conception (Houdini)</h2>
        {backend && (
          <span className="badge badge--mesure" title="محرك التوليد">
            {backend}
          </span>
        )}
      </div>

      <div className="kitchen-designer__layout">
        <form
          className="form-grid kitchen-designer__form"
          onSubmit={(e) => {
            e.preventDefault();
            generate();
          }}
        >
          <label className="field field--full">
            <span>نوع النظام</span>
            <select
              value={params.system_type}
              onChange={(e) =>
                setParams((p) => ({
                  ...p,
                  system_type: e.target.value as SystemType,
                }))
              }
            >
              {SYSTEM_TYPES.map((t) => (
                <option key={t} value={t}>
                  {SYSTEM_TYPE_LABELS[t]}
                </option>
              ))}
            </select>
          </label>

          {FIELDS.map((f) =>
            f.type === "boolean" ? (
              <label key={f.key} className="field field--check">
                <span>{f.label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(params[f.key])}
                  onChange={(e) =>
                    setParams((p) => ({ ...p, [f.key]: e.target.checked }))
                  }
                />
              </label>
            ) : (
              <label key={f.key} className="field">
                <span>{f.label}</span>
                <input
                  type="number"
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  value={Number(params[f.key])}
                  onChange={(e) => setNum(f.key, e.target.value)}
                  dir="ltr"
                />
              </label>
            ),
          )}

          <div className="kitchen-designer__actions field--full">
            <button type="submit" className="btn btn--primary" disabled={pending}>
              {pending ? "جاري التوليد…" : "توليد (GLB + ديبي + Render)"}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={resetDefaults}
              disabled={pending}
            >
              القيم الافتراضية
            </button>
          </div>

          {error && (
            <p className="kitchen-designer__error field--full" role="alert">
              {error}
            </p>
          )}
        </form>

        <div className="kitchen-designer__stage">
          <div className="kitchen-tabs" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`kitchen-tabs__btn${tab === t.id ? " is-active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "preview" && <KitchenViewer url={cacheBustedUrl} />}
          {tab === "debitage" && <DebitageTable sheet={debitage} />}
          {tab === "render" && (
            <RenderPreview
              renderUrl={cacheBustedRender}
              guideUrl={cacheBustedGuide}
            />
          )}
        </div>
      </div>
    </section>
  );
}
