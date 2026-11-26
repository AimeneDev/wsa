import { workerFetch } from "@/lib/houdini-worker";

export async function GET() {
  try {
    const res = await workerFetch("/params");
    const data = await res.json();
    return Response.json(data, { status: res.status });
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
