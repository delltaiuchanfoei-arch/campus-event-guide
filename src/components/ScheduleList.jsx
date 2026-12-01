import ScheduleItem from "./ScheduleItem.jsx";
import { formatDateLabel } from "../lib/time.js";
import { groupByDate } from "../lib/schedule.js";

export default function ScheduleList({ items, onEdit, onDelete, onToggleDone }) {
  const groups = groupByDate(items);

  return (
    <div className="sched-list">
      {groups.map((group) => (
        <section className="sched-group" key={group.date} aria-label={formatDateLabel(group.date)}>
          <h2 className="sched-group-label">{formatDateLabel(group.date)}</h2>
          <div className="sched-group-items">
            {group.items.map((item) => (
              <ScheduleItem
                item={item}
                key={item.id}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggleDone={onToggleDone}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
