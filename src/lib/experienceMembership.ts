const JOIN_KEY = "nssf-experience-joined";
export const EXPERIENCE_JOINED_EVENT = "nssf-experience-joined";

export function hasJoinedExperience(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(JOIN_KEY) === "true";
}

export function joinExperience(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(JOIN_KEY, "true");
  window.dispatchEvent(new Event(EXPERIENCE_JOINED_EVENT));
}

export function subscribeExperienceMembership(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;

  const handler = () => onStoreChange();
  window.addEventListener(EXPERIENCE_JOINED_EVENT, handler);
  window.addEventListener("storage", handler);

  return () => {
    window.removeEventListener(EXPERIENCE_JOINED_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function getExperienceMembershipSnapshot(): boolean {
  return hasJoinedExperience();
}
