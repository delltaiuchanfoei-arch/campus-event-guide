import ScheduleItem from "./ScheduleItem.jsx";
import { itemsForDate } from "../lib/schedule.js";
import { todayKey } from "../lib/time.js";

export default function TodayView({
  items,
  onEdit,
  onDelete,
  onToggleDone,
  onViewAll,
}) {
  const todayItems = itemsForDate(items, todayKey());

  if (todayItems.length === 0) {
    return (
      <div className="sched-card sched-empty">
        <h3 className="sched-empty-title">Nothing scheduled today</h3>
        <p className="sched-empty-text">Your other days still have items.</p>
        <button className="sched-btn sched-btn-ghost" type="button" onClick={onViewAll}>
          View all
        </button>
      </div>
    );
  }

  return (
    <div className="sched-group-items">
      {todayItems.map((item) => (
        <ScheduleItem
          item={item}
          key={item.id}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleDone={onToggleDone}
        />
      ))}
    </div>
  );
}
