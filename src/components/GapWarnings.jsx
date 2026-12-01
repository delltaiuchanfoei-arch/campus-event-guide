function warningMessage(warning) {
  const { kind, first, second, gapMinutes } = warning;

  if (kind === "overlap") {
    return `${first.title} (${first.start}–${first.end}) overlaps ${second.title} (${second.start}–${second.end})`;
  }

  return `${first.title} ends ${first.end}, ${second.title} starts ${second.start} — ${gapMinutes} min gap`;
}

export default function GapWarnings({ warnings }) {
  if (!warnings || warnings.length === 0) return null;

  return (
    <section className="sched-warnings" aria-label="Schedule warnings">
      {warnings.map((warning) => {
        const isOverlap = warning.kind === "overlap";
        const className = isOverlap
          ? "sched-card sched-warning sched-warning-overlap"
          : "sched-card sched-warning sched-warning-tight";

        return (
          <div className={className} key={`${warning.kind}-${warning.first.id}-${warning.second.id}`}>
            <span className={isOverlap ? "sched-chip sched-chip-overlap" : "sched-chip sched-chip-tight"}>
              {isOverlap ? "Overlaps" : "Tight gap"}
            </span>
            <p className="sched-warning-text">{warningMessage(warning)}</p>
          </div>
        );
      })}
    </section>
  );
}
