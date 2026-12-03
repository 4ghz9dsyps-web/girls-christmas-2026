import { connection } from "next/server";

import { readToken, toPublic, validateDishBody } from "@/lib/dishes";
import { json, storageResponse } from "@/lib/http";
import { deleteDish, updateDish } from "@/lib/store";

type Context = { params: Promise<{ id: string }> };

function validId(id: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object";
}

function honeypotTripped(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return true;
}

async function readBody(request: Request): Promise<unknown | Response> {
  try {
    return await request.json();
  } catch {
    return json({ error: "Send that again." }, 400);
  }
}

export async function PATCH(request: Request, context: Context) {
  await connection();
  const { id } = await context.params;
  if (!validId(id)) return json({ error: "That dish is already off the list." }, 404);

  const body = await readBody(request);
  if (body instanceof Response) return body;

  const parsed = validateDishBody(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  if (parsed.honeypot) return json({ ok: true });

  const token = readToken(body);
  if (!token) {
    return json({ error: "That edit needs the pass saved on this phone." }, 403);
  }

  try {
    const result = await updateDish(id, token, parsed.value);
    if (result === "missing") {
      return json({ error: "That dish is already off the list." }, 404);
    }
    if (result === "forbidden") {
      return json({ error: "This phone can’t edit that dish." }, 403);
    }
    return json({ dish: toPublic(result) });
  } catch (error) {
    return storageResponse(error);
  }
}

export async function DELETE(request: Request, context: Context) {
  await connection();
  const { id } = await context.params;
  if (!validId(id)) return json({ error: "That dish is already off the list." }, 404);

  const body = await readBody(request);
  if (body instanceof Response) return body;
  if (isRecord(body) && honeypotTripped(body.hp_field)) return json({ ok: true });

  const token = readToken(body);
  if (!token) {
    return json({ error: "That edit needs the pass saved on this phone." }, 403);
  }

  try {
    const result = await deleteDish(id, token);
    if (result === "missing") {
      return json({ error: "That dish is already off the list." }, 404);
    }
    if (result === "forbidden") {
      return json({ error: "This phone can’t edit that dish." }, 403);
    }
    return json({ ok: true });
  } catch (error) {
    return storageResponse(error);
  }
}
