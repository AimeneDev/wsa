import { workerFetch } from "@/lib/houdini-worker";

function proxyAsset(jobId: string, suffix: string): string {
  return `/api/kitchen/assets/${jobId}${suffix}`;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  try {
    const res = await workerFetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json()) as Record<string, unknown>;
    if (!res.ok) {
      return Response.json(data, { status: res.status });
    }

    const jobId = String(data.jobId ?? "");
    return Response.json({
      ...data,
      // Rewrite worker-relative asset URLs to Next proxy
      glbUrl: jobId ? proxyAsset(jobId, ".glb") : data.glbUrl,
      debitageUrl: jobId
        ? proxyAsset(jobId, "_debitage.json")
        : data.debitageUrl,
      guideUrl: jobId ? proxyAsset(jobId, "_guide.png") : data.guideUrl,
      renderUrl: jobId ? proxyAsset(jobId, "_render.png") : data.renderUrl,
    });
  } catch (err) {
    return Response.json(
      {
        error: "Houdini worker unreachable",
        detail: err instanceof Error ? err.message : String(err),
        hint: "Start houdini-worker: cd houdini-worker && .venv/bin/python server.py",
      },
      { status: 503 },
    );
  }
}
