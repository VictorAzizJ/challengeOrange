const STORAGE_KEY = "nssf-visitor-transmissions";
export const TRANSMISSIONS_UPDATED_EVENT = "nssf-transmissions-updated";

const MAX_STORED = 50;

export const EMPTY_VISITOR_TRANSMISSIONS: readonly string[] = [];

let cachedRaw: string | null | undefined;
let cachedSnapshot: readonly string[] = EMPTY_VISITOR_TRANSMISSIONS;

function parseStored(raw: string | null): readonly string[] {
  if (!raw) return EMPTY_VISITOR_TRANSMISSIONS;

  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : EMPTY_VISITOR_TRANSMISSIONS;
  } catch {
    return EMPTY_VISITOR_TRANSMISSIONS;
  }
}

function refreshSnapshot(): readonly string[] {
  if (typeof window === "undefined") return EMPTY_VISITOR_TRANSMISSIONS;

  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedSnapshot;

  cachedRaw = raw;
  cachedSnapshot = parseStored(raw);
  return cachedSnapshot;
}

export function getLocalTransmissions(): readonly string[] {
  return refreshSnapshot();
}

export function addLocalTransmission(text: string): void {
  if (typeof window === "undefined") return;

  const trimmed = text.trim();
  if (!trimmed) return;

  const next = [trimmed, ...getLocalTransmissions()].slice(0, MAX_STORED);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  cachedRaw = JSON.stringify(next);
  cachedSnapshot = next;
  window.dispatchEvent(new Event(TRANSMISSIONS_UPDATED_EVENT));
}

export function getLocalTransmissionsSnapshot(): readonly string[] {
  return refreshSnapshot();
}

export function subscribeLocalTransmissions(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;

  const handler = () => onStoreChange();
  window.addEventListener(TRANSMISSIONS_UPDATED_EVENT, handler);
  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(TRANSMISSIONS_UPDATED_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
