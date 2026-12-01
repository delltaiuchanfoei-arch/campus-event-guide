export const STORAGE_KEY = "campus-event-guide:items";

function getStore() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

function isValidItem(item) {
  if (!item || typeof item !== "object") return false;
  if (typeof item.id !== "string" || item.id.trim() === "") return false;
  if (typeof item.title !== "string") return false;
  if (typeof item.date !== "string") return false;
  if (typeof item.start !== "string") return false;
  if (typeof item.end !== "string") return false;
  return true;
}

function normalizeItem(item) {
  return {
    id: item.id,
    title: String(item.title || "").trim(),
    date: String(item.date || "").trim(),
    start: String(item.start || "").trim(),
    end: String(item.end || "").trim(),
    notes: typeof item.notes === "string" ? item.notes.trim() : "",
    done: Boolean(item.done),
  };
}

export function loadItems() {
  const store = getStore();
  if (!store) return [];

  let raw = null;
  try {
    raw = store.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Schedule: could not read saved items.", error);
    return [];
  }

  if (!raw) return [];

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    console.warn("Schedule: saved items were not valid JSON. Starting empty.", error);
    return [];
  }

  if (!Array.isArray(parsed)) {
    console.warn("Schedule: saved items were not a list. Starting empty.");
    return [];
  }

  const valid = parsed.filter(isValidItem);
  if (valid.length !== parsed.length) {
    console.warn(
      `Schedule: dropped ${parsed.length - valid.length} saved item(s) with missing or invalid fields.`
    );
  }

  return valid.map(normalizeItem);
}

export function saveItems(items) {
  const store = getStore();
  if (!store) return;

  try {
    store.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.warn("Schedule: could not save items to this browser.", error);
  }
}
