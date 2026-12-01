export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="sched-card sched-empty">
      <h3 className="sched-empty-title">{title}</h3>
      <p className="sched-empty-text">{description}</p>
      {actionLabel ? (
        <button className="sched-btn sched-btn-primary" type="button" onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
