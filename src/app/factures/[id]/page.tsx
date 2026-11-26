import { Suspense } from "react";
import { InvoiceView } from "@/components/InvoiceView";

async function InvoiceInner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <InvoiceView id={id} />;
}

export default function FactureDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="muted">جاري التحميل…</p>}>
      <InvoiceInner params={params} />
    </Suspense>
  );
}
