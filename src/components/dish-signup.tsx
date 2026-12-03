"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";

import { event, isDishCategory, type DishCategory } from "@/config/event";
import {
  forgetClaim,
  getClaimsServerSnapshot,
  getClaimsSnapshot,
  saveClaim,
  subscribeClaims,
} from "@/lib/claims";
import { findSimilarDishes, stillNeedMessage, type PublicDish } from "@/lib/dishes";

type Banner = { tone: "ok" | "error"; text: string };

const limits = event.dishes.limits;

function duplicateCopy(matches: PublicDish[]): string {
  const names = [...new Set(matches.map((match) => match.guestName))];
  const who =
    names.length === 1
      ? names[0]
      : names.length === 2
        ? `${names[0]} and ${names[1]}`
        : `${names[0]} and ${names.length - 1} others`;
  const dish = matches[0]?.dishName ?? "that";
  if (matches.length === 1) {
    return `Heads up — ${who} already claimed “${dish}.” You can still add yours.`;
  }
  return `Heads up — ${who} already claimed something like “${dish}.” You can still add yours.`;
}

export function DishSignup() {
  const claims = useSyncExternalStore(subscribeClaims, getClaimsSnapshot, getClaimsServerSnapshot);
  const [dishes, setDishes] = useState<PublicDish[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [dishName, setDishName] = useState("");
  const [category, setCategory] = useState<DishCategory | "">("");
  const [note, setNote] = useState("");
  const [hpField, setHpField] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [banner, setBanner] = useState<Banner | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const dishRef = useRef<HTMLInputElement>(null);

  async function loadDishes() {
    const response = await fetch("/api/dishes", { cache: "no-store" });
    const data = (await response.json()) as { dishes?: PublicDish[]; error?: string };
    if (!response.ok) {
      throw new Error(data.error || "The dish list didn’t answer.");
    }
    setDishes(data.dishes ?? []);
    setLoadError(null);
  }

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/dishes", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const data = (await response.json()) as { dishes?: PublicDish[]; error?: string };
        if (!response.ok) {
          throw new Error(data.error || "The dish list didn’t answer.");
        }
        return data.dishes ?? [];
      })
      .then((next) => {
        setDishes(next);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoadError(error instanceof Error ? error.message : "The dish list didn’t answer.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const similar = findSimilarDishes(dishName, dishes, editingId ?? undefined);
  const claimed = dishes.length;

  function resetDishFields() {
    setDishName("");
    setCategory("");
    setNote("");
    setHpField("");
    setEditingId(null);
  }

  function startEdit(dish: PublicDish) {
    setEditingId(dish.id);
    setGuestName(dish.guestName);
    setDishName(dish.dishName);
    setCategory(dish.category);
    setNote(dish.note);
    setConfirmingId(null);
    setBanner(null);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      dishRef.current?.focus();
    });
  }

  async function onSubmit(eventForm: FormEvent<HTMLFormElement>) {
    eventForm.preventDefault();
    if (submitting) return;
    if (!guestName.trim() || !dishName.trim() || !isDishCategory(category)) {
      setBanner({ tone: "error", text: "Add your name, the dish, and a category." });
      return;
    }

    setSubmitting(true);
    setBanner(null);
    const payload = {
      guestName: guestName.trim(),
      dishName: dishName.trim(),
      category,
      note: note.trim(),
      hp_field: hpField,
    };

    try {
      const editing = editingId;
      const response = await fetch(editing ? `/api/dishes/${editing}` : "/api/dishes", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing ? { ...payload, token: claims[editing] ?? "" } : payload),
      });
      const data = (await response.json()) as {
        dish?: PublicDish;
        token?: string;
        error?: string;
        ok?: boolean;
      };
      if (!response.ok) {
        setBanner({ tone: "error", text: data.error || "That didn’t stick. Try again." });
        if (response.status === 404) await loadDishes().catch(() => undefined);
        return;
      }
      if (data.dish && data.token) {
        saveClaim(data.dish.id, data.token);
      } else if (editing && data.dish && claims[editing]) {
        saveClaim(data.dish.id, claims[editing]);
      }
      if (data.dish || data.ok) {
        resetDishFields();
        setBanner({
          tone: "ok",
          text: editing
            ? "Updated. It’s saved on this phone if you want to change it again."
            : "Claimed. It’s on the list, and this phone can edit it later.",
        });
        await loadDishes();
      }
    } catch {
      setBanner({ tone: "error", text: "The list didn’t answer. Check your connection and try again." });
    } finally {
      setSubmitting(false);
    }
  }

  async function removeDish(id: string) {
    const token = claims[id];
    if (!token) return;
    setSubmitting(true);
    setBanner(null);
    try {
      const response = await fetch(`/api/dishes/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = (await response.json()) as { error?: string; ok?: boolean };
      if (!response.ok) {
        setBanner({ tone: "error", text: data.error || "That didn’t come off the list." });
        if (response.status === 404) {
          forgetClaim(id);
          await loadDishes().catch(() => undefined);
        }
        return;
      }
      forgetClaim(id);
      if (editingId === id) resetDishFields();
      setConfirmingId(null);
      setBanner({ tone: "ok", text: "Removed. The spot is open again." });
      await loadDishes();
    } catch {
      setBanner({ tone: "error", text: "The list didn’t answer. Try removing it once more." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section dishes" id="dishes" aria-labelledby="dishes-heading">
      <h2 id="dishes-heading">What we&apos;re bringing</h2>
      <p className="lede">The list starts empty. Claim what you&apos;re bringing.</p>

      <noscript>
        <p className="banner error">Dish sign-up needs JavaScript. The invitation above is all here, though.</p>
      </noscript>

      {loading ? <p className="loading">Checking the table…</p> : null}
      {loadError ? (
        <p className="banner error" role="alert">
          {loadError}
        </p>
      ) : null}
      {!loading && !loadError ? (
        <p className="needs" data-testid="needs">
          {stillNeedMessage(dishes)}
          {claimed > 0 ? (
            <span className="claimed-count">
              {claimed === 1 ? "1 dish claimed." : `${claimed} dishes claimed.`}
            </span>
          ) : null}
        </p>
      ) : null}

      <div className="board" data-testid="dish-list">
        {event.dishes.categories.map((group) => {
          const items = dishes.filter((dish) => dish.category === group.id);
          return (
            <div className="category" key={group.id}>
              <h3>
                {group.id}
                <span className="count">{items.length}</span>
              </h3>
              {items.length === 0 ? (
                <p className="empty">{group.empty}</p>
              ) : (
                <ul>
                  {items.map((dish) => {
                    const mine = Boolean(claims[dish.id]);
                    return (
                      <li key={dish.id} className={mine ? "dish mine" : "dish"} data-testid="dish">
                        <div className="dish-top">
                          <p className="dish-name">{dish.dishName}</p>
                          {mine ? <span className="yours">Yours</span> : null}
                        </div>
                        <p className="dish-guest">{dish.guestName}</p>
                        {dish.note ? <p className="dish-note">{dish.note}</p> : null}
                        {mine ? (
                          <div className="dish-actions">
                            <button type="button" onClick={() => startEdit(dish)} disabled={submitting}>
                              Edit
                            </button>
                            {confirmingId === dish.id ? (
                              <span className="confirm">
                                <span>Take it off?</span>
                                <button type="button" onClick={() => removeDish(dish.id)} disabled={submitting}>
                                  Remove it
                                </button>
                                <button type="button" onClick={() => setConfirmingId(null)} disabled={submitting}>
                                  Keep it
                                </button>
                              </span>
                            ) : (
                              <button type="button" onClick={() => setConfirmingId(dish.id)} disabled={submitting}>
                                Remove
                              </button>
                            )}
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>

      <form className="dish-form" ref={formRef} onSubmit={onSubmit} data-testid="dish-form">
        <h3>{editingId ? "Edit your dish" : "Claim a dish"}</h3>
        <label htmlFor="guest-name">
          Your name
          <input
            id="guest-name"
            name="guestName"
            data-testid="guest-name"
            autoComplete="name"
            autoCapitalize="words"
            maxLength={limits.guestName}
            value={guestName}
            onChange={(input) => setGuestName(input.target.value)}
            required
          />
        </label>
        <label htmlFor="dish-name">
          Dish
          <input
            id="dish-name"
            name="dishName"
            data-testid="dish-name"
            ref={dishRef}
            autoComplete="off"
            autoCapitalize="sentences"
            maxLength={limits.dishName}
            value={dishName}
            onChange={(input) => setDishName(input.target.value)}
            required
          />
        </label>
        {similar.length > 0 ? (
          <p className="heads-up" role="status" data-testid="heads-up">
            {duplicateCopy(similar)}
          </p>
        ) : null}
        <label htmlFor="category">
          Category
          <select
            id="category"
            name="category"
            data-testid="category"
            value={category}
            onChange={(input) => {
              const next = input.target.value;
              setCategory(isDishCategory(next) ? next : "");
            }}
            required
          >
            <option value="">Pick one</option>
            {event.dishes.categories.map((group) => (
              <option key={group.id} value={group.id}>
                {group.id}
              </option>
            ))}
          </select>
        </label>
        <label htmlFor="note">
          Note <span className="optional">optional</span>
          <input
            id="note"
            name="note"
            data-testid="note"
            autoComplete="off"
            maxLength={limits.note}
            placeholder="Nuts, ice, or a pitcher"
            value={note}
            onChange={(input) => setNote(input.target.value)}
          />
        </label>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="hp-field">
            Leave blank
            <input
              id="hp-field"
              name="hp_field"
              tabIndex={-1}
              autoComplete="off"
              value={hpField}
              onChange={(input) => setHpField(input.target.value)}
            />
          </label>
        </div>
        {banner ? (
          <p className={banner.tone === "error" ? "banner error" : "banner ok"} role={banner.tone === "error" ? "alert" : "status"}>
            {banner.text}
          </p>
        ) : null}
        <button className="claim" type="submit" data-testid="claim-button" disabled={submitting}>
          {submitting ? "Saving…" : editingId ? "Save changes" : "Claim your dish"}
        </button>
        {editingId ? (
          <button
            className="cancel"
            type="button"
            onClick={() => {
              resetDishFields();
              setBanner(null);
            }}
            disabled={submitting}
          >
            Cancel
          </button>
        ) : (
          <p className="form-hint">Saved on this phone, so you can edit or remove it later.</p>
        )}
      </form>
    </section>
  );
}
