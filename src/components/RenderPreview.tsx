"use client";

type Props = {
  renderUrl?: string | null;
  guideUrl?: string | null;
  className?: string;
};

export function RenderPreview({ renderUrl, guideUrl, className }: Props) {
  if (!renderUrl && !guideUrl) {
    return (
      <div className={`render-preview render-preview--empty ${className ?? ""}`}>
        <p className="muted">
          لا يوجد رندر بعد — ولّد المعاينة للحصول على الدليل الهيكلي والرندر.
        </p>
      </div>
    );
  }

  return (
    <div className={`render-preview ${className ?? ""}`}>
      {renderUrl && (
        <figure className="render-preview__fig">
          <img src={renderUrl} alt="AI render preview" />
          <figcaption>AI Render (placeholder until ComfyUI)</figcaption>
        </figure>
      )}
      {guideUrl && (
        <figure className="render-preview__fig">
          <img src={guideUrl} alt="Structural guide / depth" />
          <figcaption>Guide structure (ControlNet)</figcaption>
        </figure>
      )}
    </div>
  );
}
