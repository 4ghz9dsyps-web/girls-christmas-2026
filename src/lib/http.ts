import { StorageError } from "@/lib/store";

const NO_STORE = { "Cache-Control": "no-store" };

export function json(data: unknown, status = 200): Response {
  return Response.json(data, { status, headers: NO_STORE });
}

export function storageResponse(error: unknown): Response {
  if (error instanceof StorageError) {
    return json({ error: error.message }, error.status);
  }
  return json({ error: "Something went sideways. Try again." }, 500);
}
