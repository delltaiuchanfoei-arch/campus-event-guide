import { useEffect, useState } from "react";
import ScheduleForm from "./components/ScheduleForm.jsx";
import ScheduleList from "./components/ScheduleList.jsx";
import TodayView from "./components/TodayView.jsx";
import GapWarnings from "./components/GapWarnings.jsx";
import EmptyState from "./components/EmptyState.jsx";
import {
  addItem,
  createItem,
  deleteItem,
  findWarnings,
  itemsForDate,
  toggleDone,
  updateItem,
} from "./lib/schedule.js";
import { todayKey } from "./lib/time.js";
import { loadItems, saveItems } from "./lib/storage.js";

function todayLabel() {
  return new Date().toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export default function App() {
  const [items, setItems] = useState(() => loadItems());
  const [editingId, setEditingId] = useState(null);
  const [view, setView] = useState("today");

  useEffect(() => {
    saveItems(items);
  }, [items]);

  const todayCount = itemsForDate(items, todayKey()).length;
  const todayWarnings = findWarnings(itemsForDate(items, todayKey()));
  const editingItem = editingId ? items.find((item) => item.id === editingId) : null;

  function handleSubmit(values, editingItemId) {
    if (editingItemId) {
      setItems((previous) => updateItem(previous, editingItemId, values));
      setEditingId(null);
      return;
    }
    setItems((previous) => addItem(previous, createItem(values)));
  }

  function handleEdit(id) {
    setEditingId(id);
    const input = document.getElementById("item-title");
    if (input) input.focus();
  }

  function handleCancelEdit() {
    setEditingId(null);
  }

  function handleDelete(id) {
    const target = items.find((item) => item.id === id);
    const label = target ? `Delete "${target.title}"?` : "Delete this item?";
    if (!window.confirm(label)) return;
    setItems((previous) => deleteItem(previous, id));
    if (editingId === id) setEditingId(null);
  }

  function handleToggleDone(id) {
    setItems((previous) => toggleDone(previous, id));
  }

  function focusTitle() {
    const input = document.getElementById("item-title");
    if (input) input.focus();
  }

  return (
    <>
      <header className="sched-header">
        <div className="sched-header-inner">
          <div className="sched-header-titles">
            <h1 className="sched-title">Schedule</h1>
            <p className="sched-caption">{todayLabel()}</p>
          </div>
          <span className="sched-count-chip">{todayCount} today</span>
        </div>
      </header>

      <main className="sched-main">
        <ScheduleForm
          onSubmit={handleSubmit}
          onCancel={handleCancelEdit}
          initialValue={editingItem}
        />

        <GapWarnings warnings={todayWarnings} />

        <div className="sched-tabs" role="tablist" aria-label="Schedule view">
          <button
            className={view === "today" ? "sched-tab sched-tab-active" : "sched-tab"}
            type="button"
            role="tab"
            aria-selected={view === "today"}
            onClick={() => setView("today")}
          >
            Today
          </button>
          <button
            className={view === "all" ? "sched-tab sched-tab-active" : "sched-tab"}
            type="button"
            role="tab"
            aria-selected={view === "all"}
            onClick={() => setView("all")}
          >
            All
          </button>
        </div>

        {items.length === 0 ? (
          <EmptyState
            title="No items yet"
            description="Add your first schedule item to see it here."
            actionLabel="Add your first item"
            onAction={focusTitle}
          />
        ) : view === "today" ? (
          <TodayView
            items={items}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleDone={handleToggleDone}
            onViewAll={() => setView("all")}
          />
        ) : (
          <ScheduleList
            items={items}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleDone={handleToggleDone}
          />
        )}

        <footer className="sched-footer">
          <p className="sched-caption">Saved in this browser only.</p>
        </footer>
      </main>
    </>
  );
}
