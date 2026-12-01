export default function ScheduleItem({ item, onEdit, onDelete, onToggleDone }) {
  return (
    <article className={item.done ? "sched-card sched-item sched-item-done" : "sched-card sched-item"}>
      <div className="sched-item-main">
        <h3 className="sched-item-title">{item.title}</h3>
        <p className="sched-item-time">
          {item.start}–{item.end}
        </p>
        {item.notes ? <p className="sched-item-notes">{item.notes}</p> : null}
      </div>

      <div className="sched-item-side">
        {item.done ? <span className="sched-chip sched-chip-done">Done</span> : null}
        <div className="sched-item-actions">
          <label className="sched-done-toggle">
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => onToggleDone(item.id)}
              aria-label={`Mark ${item.title} as done`}
            />
            <span className="sched-done-text">Done</span>
          </label>
          <button className="sched-text-btn" type="button" onClick={() => onEdit(item.id)}>
            Edit
          </button>
          <button
            className="sched-text-btn sched-text-btn-danger"
            type="button"
            onClick={() => onDelete(item.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
