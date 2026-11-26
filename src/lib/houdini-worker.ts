/** Server-side helpers to talk to the Python Houdini worker. */

export function workerBaseUrl(): string {
  return (
    process.env.HOUDINI_WORKER_URL?.replace(/\/$/, "") ||
    "http://127.0.0.1:8765"
  );
}

export async function workerFetch(
  path: string,
  init?: RequestInit,
): Promise<Response> {
  const url = `${workerBaseUrl()}${path.startsWith("/") ? path : `/${path}`}`;
  return fetch(url, {
    ...init,
    cache: "no-store",
  });
}
