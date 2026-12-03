import { event, isDishCategory, type DishCategory } from "@/config/event";

export type DishInput = {
  guestName: string;
  dishName: string;
  category: DishCategory;
  note: string;
};

export type DishRecord = DishInput & {
  id: string;
  token: string;
  createdAt: string;
  updatedAt: string;
};

export type PublicDish = {
  id: string;
  guestName: string;
  dishName: string;
  category: DishCategory;
  note: string;
  createdAt: string;
};

export type ValidateResult =
  | { ok: true; honeypot: true }
  | { ok: true; honeypot: false; value: DishInput }
  | { ok: false; error: string };

export function toPublic(dish: DishRecord): PublicDish {
  return {
    id: dish.id,
    guestName: dish.guestName,
    dishName: dish.dishName,
    category: dish.category,
    note: dish.note,
    createdAt: dish.createdAt,
  };
}

export function isDishRecord(value: unknown): value is DishRecord {
  if (!value || typeof value !== "object") return false;
  const dish = value as Partial<DishRecord>;
  return (
    typeof dish.id === "string" &&
    typeof dish.guestName === "string" &&
    typeof dish.dishName === "string" &&
    typeof dish.category === "string" &&
    isDishCategory(dish.category) &&
    typeof dish.note === "string" &&
    typeof dish.token === "string" &&
    typeof dish.createdAt === "string" &&
    typeof dish.updatedAt === "string"
  );
}

function cleanLine(value: string, max: number): string {
  let text = "";
  for (const char of value) {
    text += char.charCodeAt(0) < 32 ? " " : char;
  }
  return text.replace(/ +/g, " ").trim().slice(0, max);
}

function readLine(
  value: unknown,
  label: string,
  max: number,
  required: boolean,
): { ok: true; value: string } | { ok: false; error: string } {
  if (value == null || value === "") {
    if (!required) return { ok: true, value: "" };
    return { ok: false, error: `Add ${label}.` };
  }
  if (typeof value !== "string") {
    return { ok: false, error: `${label} needs to be text.` };
  }
  const cleaned = cleanLine(value, max + 1);
  if (!cleaned) {
    if (!required) return { ok: true, value: "" };
    return { ok: false, error: `Add ${label}.` };
  }
  if (cleaned.length > max) {
    return { ok: false, error: `Keep ${label} under ${max} characters.` };
  }
  return { ok: true, value: cleaned };
}

function honeypotTripped(value: unknown): boolean {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return true;
}

export function validateDishBody(body: unknown): ValidateResult {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "That didn’t come through. Try again." };
  }
  const raw = body as Record<string, unknown>;
  if (honeypotTripped(raw.hp_field)) {
    return { ok: true, honeypot: true };
  }

  const guestName = readLine(
    raw.guestName,
    "your name",
    event.dishes.limits.guestName,
    true,
  );
  if (!guestName.ok) return guestName;

  const dishName = readLine(
    raw.dishName,
    "the dish",
    event.dishes.limits.dishName,
    true,
  );
  if (!dishName.ok) return dishName;

  const note = readLine(raw.note, "the note", event.dishes.limits.note, false);
  if (!note.ok) return note;

  if (typeof raw.category !== "string" || !isDishCategory(raw.category)) {
    return { ok: false, error: "Pick a category." };
  }

  return {
    ok: true,
    honeypot: false,
    value: {
      guestName: guestName.value,
      dishName: dishName.value,
      category: raw.category,
      note: note.value,
    },
  };
}

export function readToken(body: unknown): string | null {
  if (!body || typeof body !== "object") return null;
  const token = (body as Record<string, unknown>).token;
  if (typeof token !== "string") return null;
  const trimmed = token.trim();
  if (trimmed.length < 16 || trimmed.length > 200) return null;
  return trimmed;
}

export function normalizeDishName(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/ +/g, " ");
}

export function findSimilarDishes(
  dishName: string,
  dishes: PublicDish[],
  exceptId?: string,
): PublicDish[] {
  const needle = normalizeDishName(dishName);
  if (needle.length < 3) return [];
  return dishes.filter((dish) => {
    if (dish.id === exceptId) return false;
    const hay = normalizeDishName(dish.dishName);
    if (!hay) return false;
    if (hay === needle) return true;
    if (hay.length >= 4 && needle.length >= 4 && (hay.includes(needle) || needle.includes(hay))) {
      return true;
    }
    return false;
  });
}

function gapPhrase(label: string, more: number): string {
  const lower = label.toLowerCase();
  const singular = lower.endsWith("s") ? lower.slice(0, -1) : lower;
  if (more === 1) {
    const article = "aeiou".includes(singular[0] ?? "") ? "an" : "a";
    return `${article} ${singular}`;
  }
  return `${more} ${lower}`;
}

function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;
}

export function stillNeedMessage(dishes: Pick<PublicDish, "category">[]): string {
  if (dishes.length === 0) {
    return "The list is wide open. Claim the first dish.";
  }

  const counts = new Map<DishCategory, number>();
  for (const category of event.dishes.categories) counts.set(category.id, 0);
  for (const dish of dishes) {
    counts.set(dish.category, (counts.get(dish.category) ?? 0) + 1);
  }

  const gaps = event.dishes.categories.flatMap((category) => {
    if (category.target <= 0) return [];
    const more = category.target - (counts.get(category.id) ?? 0);
    if (more <= 0) return [];
    return [gapPhrase(category.id, more)];
  });

  if (gaps.length === 0) {
    return "Every category has something. Extra treats are always welcome.";
  }
  return `We could still use ${joinList(gaps)}.`;
}
