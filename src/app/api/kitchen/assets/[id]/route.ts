import { readFile } from "fs/promises";
import path from "path";
import { workerBaseUrl, workerFetch } from "@/lib/houdini-worker";

type Ctx = { params: Promise<{ id: string }> };

/** Allow jobId.glb, jobId_debitage.json, jobId_guide.png, jobId_render.png */
function safeName(id: string): string | null {
  const name = id.includes(".") ? id : `${id}.glb`;
  if (!/^[a-zA-Z0-9._-]+$/.test(name)) return null;
  if (!/\.(glb|json|png)$/i.test(name)) return null;
  return name;
}

function contentType(name: string): string {
  if (name.endsWith(".glb")) return "model/gltf-binary";
  if (name.endsWith(".json")) return "application/json";
  if (name.endsWith(".png")) return "image/png";
  return "application/octet-stream";
}

export async function GET(_request: Request, context: Ctx) {
  const { id } = await context.params;
  const name = safeName(id);
  if (!name) {
    return Response.json({ error: "Invalid asset id" }, { status: 400 });
  }

  // Prefer proxying the running worker
  try {
    const res = await workerFetch(`/assets/${name}`);
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      return new Response(buf, {
        headers: {
          "Content-Type": contentType(name),
          "Cache-Control": "public, max-age=60",
        },
      });
    }
  } catch {
    // fall through to local disk
  }

  const outputDir =
    process.env.HOUDINI_OUTPUT_DIR ||
    path.join(process.cwd(), "houdini-worker", "output");
  const filePath = path.join(outputDir, name);
  try {
    const buf = await readFile(filePath);
    return new Response(buf, {
      headers: {
        "Content-Type": contentType(name),
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch {
    return Response.json(
      {
        error: "Asset not found",
        worker: workerBaseUrl(),
        name,
      },
      { status: 404 },
    );
  }
}
