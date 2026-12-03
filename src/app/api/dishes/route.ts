import { connection } from "next/server";

import { validateDishBody } from "@/lib/dishes";
import { json, storageResponse } from "@/lib/http";
import { createDish, listPublicDishes } from "@/lib/store";

export async function GET() {
  await connection();
  try {
    const dishes = await listPublicDishes();
    return json({ dishes });
  } catch (error) {
    return storageResponse(error);
  }
}

export async function POST(request: Request) {
  await connection();
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Send that again." }, 400);
  }

  const parsed = validateDishBody(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  if (parsed.honeypot) return json({ ok: true });

  try {
    const dish = await createDish(parsed.value);
    return json(
      {
        dish: {
          id: dish.id,
          guestName: dish.guestName,
          dishName: dish.dishName,
          category: dish.category,
          note: dish.note,
          createdAt: dish.createdAt,
        },
        token: dish.token,
      },
      201,
    );
  } catch (error) {
    return storageResponse(error);
  }
}
