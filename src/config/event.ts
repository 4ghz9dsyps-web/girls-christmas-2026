/**
 * Party details for the invitation site.
 * Change the copy here — the page reads from this file.
 * Dishes are not listed here. The sign-up list starts empty,
 * and the host claims her own dish on the live site.
 */

export const storageKeyPrefix = "girls-christmas-2026";

export const claimsStorageKey = `${storageKeyPrefix}:claims`;

export const event = {
  title: "GIRLS CHRISTMAS",
  host: "Ali",
  wear: "Christmas jammies",
  isoStart: "2026-12-12T16:00:00-06:00",

  poster: {
    kicker: "A MERRY LITTLE",
    script: "Girls Night",
    tagline: "LET'S GET A TINI BIT JOLLY",
    shortDate: "Dec 12th",
    shortTime: "4:00 P.M.",
  },

  when: {
    weekday: "Saturday",
    date: "December 12, 2026",
    time: "4:00 PM",
  },

  where: {
    address: "11212 Ensle Dr., Evansville, IN 47725",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=11212+Ensle+Dr%2C+Evansville%2C+IN+47725",
  },

  plan: [
    { time: "4:00", detail: "Arrive, pre-drinks" },
    { time: "4:30", detail: "Permanent Jewelry" },
    { time: "5:30ish", detail: "Dinner & Drinks" },
    {
      time: "7:00ish",
      detail: "Dirty Santa",
      note: "bring a $50ish gift of your choice",
    },
    {
      time: "Rest of the night",
      detail: "games, shenanigans, UNKNOWN 💃",
    },
  ],

  dirtySanta: {
    title: "Dirty Santa",
    reminder: "Bring a $50ish gift of your choice.",
    when: "It kicks off around 7:00.",
  },

  dishes: {
    /**
     * `target` is how many claimed dishes make a category feel covered.
     * The "what we still need" hint uses these counts. 0 never nags.
     */
    categories: [
      { id: "Appetizers", target: 2, empty: "A nibble to pass" },
      { id: "Sides", target: 2, empty: "Something for the plate" },
      { id: "Desserts", target: 2, empty: "A little sweet" },
      { id: "Drinks", target: 2, empty: "Something bubbly or spiked" },
      { id: "Other", target: 0, empty: "Plates, ice, or a wildcard" },
    ],
    maxSignups: 80,
    limits: {
      guestName: 40,
      dishName: 60,
      note: 140,
    },
  },
} as const;

export type DishCategory = (typeof event.dishes.categories)[number]["id"];

const categoryIds: readonly string[] = event.dishes.categories.map(
  (category) => category.id,
);

export function isDishCategory(value: string): value is DishCategory {
  return categoryIds.includes(value);
}
