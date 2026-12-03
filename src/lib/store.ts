import { randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import { event, storageKeyPrefix } from "@/config/event";
import {
  isDishRecord,
  toPublic,
  type DishInput,
  type DishRecord,
  type PublicDish,
} from "@/lib/dishes";

export class StorageError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "StorageError";
    this.status = status;
  }
}

const DATA_FILE = path.join(process.cwd(), "data", "dishes.json");

type StorageMode = "redis" | "file" | "unconfigured";

function storageMode(): StorageMode {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (url && token) return "redis";
  const hosted = process.env.VERCEL_ENV;
  if (hosted === "production" || hosted === "preview") return "unconfigured";
  return "file";
}

function dishesKey(): string {
  return `${storageKeyPrefix}:dishes`;
}

let queue: Promise<void> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function tokensMatch(stored: string, provided: string): boolean {
  const left = Buffer.from(stored);
  const right = Buffer.from(provided);
  if (left.length !== right.length || left.length === 0) return false;
  return timingSafeEqual(left, right);
}

async function redisCommand(command: (string | number)[]): Promise<unknown> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) {
    throw new StorageError("Dish sign-up isn’t connected yet.", 503);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(command),
      cache: "no-store",
    });
  } catch {
    throw new StorageError("Dish storage is unavailable.", 503);
  }

  if (!response.ok) {
    throw new StorageError("Dish storage is unavailable.", 503);
  }

  let payload: { result?: unknown; error?: string };
  try {
    payload = (await response.json()) as { result?: unknown; error?: string };
  } catch {
    throw new StorageError("Dish storage is unavailable.", 503);
  }

  if (payload.error) {
    throw new StorageError("Dish storage is unavailable.", 503);
  }
  return payload.result ?? null;
}

function parseList(value: unknown): DishRecord[] {
  const data = typeof value === "string" ? parseJson(value) : value;
  if (!Array.isArray(data)) return [];
  return data.filter(isDishRecord);
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new StorageError("Dish storage is unavailable.", 503);
  }
}

async function readFileList(): Promise<DishRecord[]> {
  try {
    const text = await readFile(DATA_FILE, "utf8");
    try {
      return parseList(JSON.parse(text) as unknown);
    } catch (error) {
      if (error instanceof StorageError) throw error;
      throw new StorageError("The local dish list could not be read.", 500);
    }
  } catch (error) {
    if (error instanceof StorageError) throw error;
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw new StorageError("The local dish list could not be read.", 500);
  }
}

async function writeFileList(dishes: DishRecord[]): Promise<void> {
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  const tmp = `${DATA_FILE}.${process.pid}.tmp`;
  await writeFile(tmp, `${JSON.stringify(dishes, null, 2)}\n`);
  await rename(tmp, DATA_FILE);
}

async function readAll(): Promise<DishRecord[]> {
  const mode = storageMode();
  if (mode === "unconfigured") {
    throw new StorageError(
      "Dish sign-up isn’t connected yet. You can still read the invitation.",
      503,
    );
  }
  if (mode === "redis") {
    return parseList(await redisCommand(["GET", dishesKey()]));
  }
  return readFileList();
}

async function writeAll(dishes: DishRecord[]): Promise<void> {
  const mode = storageMode();
  if (mode === "unconfigured") {
    throw new StorageError(
      "Dish sign-up isn’t connected yet. You can still read the invitation.",
      503,
    );
  }
  if (mode === "redis") {
    await redisCommand(["SET", dishesKey(), JSON.stringify(dishes)]);
    return;
  }
  await writeFileList(dishes);
}

export async function listPublicDishes(): Promise<PublicDish[]> {
  const dishes = await readAll();
  return dishes
    .slice()
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map(toPublic);
}

export function createDish(input: DishInput): Promise<DishRecord> {
  return enqueue(async () => {
    const dishes = await readAll();
    if (dishes.length >= event.dishes.maxSignups) {
      throw new StorageError("The list is full. Text Ali if you still want in.", 400);
    }
    const now = new Date().toISOString();
    const record: DishRecord = {
      id: randomUUID(),
      guestName: input.guestName,
      dishName: input.dishName,
      category: input.category,
      note: input.note,
      token: randomBytes(24).toString("hex"),
      createdAt: now,
      updatedAt: now,
    };
    dishes.push(record);
    await writeAll(dishes);
    return record;
  });
}

export type MutationResult = DishRecord | "missing" | "forbidden";

export function updateDish(
  id: string,
  token: string,
  input: DishInput,
): Promise<MutationResult> {
  return enqueue(async () => {
    const dishes = await readAll();
    const index = dishes.findIndex((dish) => dish.id === id);
    if (index === -1) return "missing";
    const current = dishes[index];
    if (!current || !tokensMatch(current.token, token)) return "forbidden";
    const next: DishRecord = {
      ...current,
      guestName: input.guestName,
      dishName: input.dishName,
      category: input.category,
      note: input.note,
      updatedAt: new Date().toISOString(),
    };
    dishes[index] = next;
    await writeAll(dishes);
    return next;
  });
}

export function deleteDish(id: string, token: string): Promise<"ok" | "missing" | "forbidden"> {
  return enqueue(async () => {
    const dishes = await readAll();
    const index = dishes.findIndex((dish) => dish.id === id);
    if (index === -1) return "missing";
    const current = dishes[index];
    if (!current || !tokensMatch(current.token, token)) return "forbidden";
    dishes.splice(index, 1);
    await writeAll(dishes);
    return "ok";
  });
}
