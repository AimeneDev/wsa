import { Suspense } from "react";
import { ClientDetail } from "@/components/ClientDetail";

async function ClientDetailInner({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ClientDetail id={id} />;
}

export default function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="muted">جاري التحميل…</p>}>
      <ClientDetailInner params={params} />
    </Suspense>
  );
}
