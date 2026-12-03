import { claimsStorageKey } from "@/config/event";

const EMPTY: Record<string, string> = {};

let snapshotRaw: string | null = null;
let snapshotValue: Record<string, string> = EMPTY;

function parseClaims(raw: string): Record<string, string> {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return EMPTY;
    const claims: Record<string, string> = {};
    for (const [id, token] of Object.entries(parsed)) {
      if (typeof token === "string" && token.length >= 16) claims[id] = token;
    }
    return claims;
  } catch {
    return EMPTY;
  }
}

export function subscribeClaims(onChange: () => void): () => void {
  const notify = () => onChange();
  window.addEventListener("storage", notify);
  window.addEventListener("girls-christmas-claims", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("girls-christmas-claims", notify);
  };
}

export function getClaimsSnapshot(): Record<string, string> {
  const raw = localStorage.getItem(claimsStorageKey) ?? "";
  if (raw === snapshotRaw) return snapshotValue;
  snapshotRaw = raw;
  snapshotValue = raw ? parseClaims(raw) : EMPTY;
  return snapshotValue;
}

export function getClaimsServerSnapshot(): Record<string, string> {
  return EMPTY;
}

function writeClaims(claims: Record<string, string>) {
  localStorage.setItem(claimsStorageKey, JSON.stringify(claims));
  snapshotRaw = null;
  window.dispatchEvent(new Event("girls-christmas-claims"));
}

export function saveClaim(id: string, token: string) {
  writeClaims({ ...getClaimsSnapshot(), [id]: token });
}

export function forgetClaim(id: string) {
  const next = { ...getClaimsSnapshot() };
  delete next[id];
  writeClaims(next);
}
