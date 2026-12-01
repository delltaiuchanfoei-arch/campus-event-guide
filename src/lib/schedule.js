import { parseTime } from "./time.js";

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `item-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function createItem(input) {
  return {
    id: createId(),
    title: String(input.title || "").trim(),
    date: String(input.date || "").trim(),
    start: String(input.start || "").trim(),
    end: String(input.end || "").trim(),
    notes: String(input.notes || "").trim(),
    done: false,
  };
}

export function addItem(items, item) {
  return [...items, item];
}

export function updateItem(items, id, changes) {
  return items.map((item) => {
    if (item.id !== id) return item;
    return {
      ...item,
      title: String(changes.title ?? item.title).trim(),
      date: String(changes.date ?? item.date).trim(),
      start: String(changes.start ?? item.start).trim(),
      end: String(changes.end ?? item.end).trim(),
      notes: String(changes.notes ?? item.notes).trim(),
    };
  });
}

export function deleteItem(items, id) {
  return items.filter((item) => item.id !== id);
}

export function toggleDone(items, id) {
  return items.map((item) => (item.id === id ? { ...item, done: !item.done } : item));
}

export function validateItem(input) {
  const fieldErrors = {};
  const title = String(input.title || "").trim();
  const date = String(input.date || "").trim();
  const start = String(input.start || "").trim();
  const end = String(input.end || "").trim();

  if (!title) {
    fieldErrors.title = "Add a title.";
  } else if (title.length > 80) {
    fieldErrors.title = "Keep the title under 80 characters.";
  }

  if (!date) {
    fieldErrors.date = "Choose a date.";
  }

  const startMinutes = parseTime(start);
  const endMinutes = parseTime(end);

  if (!start) {
    fieldErrors.start = "Add a start time.";
  } else if (startMinutes === null) {
    fieldErrors.start = "Use a valid time.";
  }

  if (!end) {
    fieldErrors.end = "Add an end time.";
  } else if (endMinutes === null) {
    fieldErrors.end = "Use a valid time.";
  } else if (startMinutes !== null && endMinutes <= startMinutes) {
    fieldErrors.end = "End time must be after the start time.";
  }

  const notes = String(input.notes || "");
  if (notes.length > 200) {
    fieldErrors.notes = "Keep notes under 200 characters.";
  }

  return fieldErrors;
}

export function sortByTime(items) {
  return [...items].sort((a, b) => {
    const aStart = parseTime(a.start) ?? 0;
    const bStart = parseTime(b.start) ?? 0;
    return aStart - bStart;
  });
}

export function itemsForDate(items, dateKey) {
  return sortByTime(items.filter((item) => item.date === dateKey));
}

export function findWarnings(items, minGapMinutes = 15) {
  const ordered = sortByTime(items);
  const warnings = [];

  for (let index = 0; index < ordered.length - 1; index += 1) {
    const first = ordered[index];
    const second = ordered[index + 1];
    const firstEnd = parseTime(first.end);
    const secondStart = parseTime(second.start);

    if (firstEnd === null || secondStart === null) continue;

    const gapMinutes = secondStart - firstEnd;

    if (gapMinutes < 0) {
      warnings.push({ kind: "overlap", first, second, gapMinutes });
    } else if (gapMinutes < minGapMinutes) {
      warnings.push({ kind: "tight", first, second, gapMinutes });
    }
  }

  return warnings;
}

export function groupByDate(items) {
  const groups = new Map();
  items.forEach((item) => {
    if (!groups.has(item.date)) groups.set(item.date, []);
    groups.get(item.date).push(item);
  });

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, groupItems]) => ({ date, items: sortByTime(groupItems) }));
}
