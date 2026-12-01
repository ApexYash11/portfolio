import snapshot from "@/data/github-stats.json";

const levels = [
  "bg-secondary",
  "bg-[color-mix(in_srgb,var(--primary)_25%,var(--secondary))]",
  "bg-[color-mix(in_srgb,var(--primary)_48%,var(--secondary))]",
  "bg-[color-mix(in_srgb,var(--primary)_73%,var(--secondary))]",
  "bg-primary",
];

const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});
const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

export default function ContributionGraph() {
  const weeks = (snapshot.contributions?.weeks ?? []).filter(week => week.days.length);
  const midpoint = Math.ceil(weeks.length / 2);
  const bands = [weeks.slice(0, midpoint), weeks.slice(midpoint)].filter(band => band.length);

  return (
    <figure className="min-w-0 rounded-sm border border-border bg-card p-4 sm:p-6">
      <figcaption className="mb-4 text-lg font-semibold">Contribution calendar</figcaption>
      {weeks.length === 0 ? (
        <p className="text-sm text-muted-foreground">Calendar data is unavailable for this snapshot.</p>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-2">
            {bands.map(band => {
              const first = new Date(band[0].days[0].date);
              const lastWeek = band[band.length - 1];
              const last = new Date(lastWeek.days[lastWeek.days.length - 1].date);
              return (
                <div key={first.toISOString()} className="min-w-0">
                  <p className="mb-3 text-sm text-muted-foreground">{dateLabel.formatRange(first, last)}</p>
                  <div className="grid gap-[2px]" style={{ gridTemplateColumns: `2rem repeat(${band.length}, minmax(0, 1fr))` }}>
                    <div aria-hidden="true" className="grid grid-rows-[1.1rem_repeat(7,1fr)] gap-[2px] text-[10px] leading-none text-muted-foreground">
                      {["Mon", "Wed", "Fri"].map((label, i) => (
                        <span key={label} className="self-center" style={{ gridRow: 3 + 2 * i }}>{label}</span>
                      ))}
                    </div>
                    {band.map((week, index) => {
                      const monthStart = week.days.find(day => day.date.endsWith("-01"));
                      return (
                        <div key={week.days[0].date} className="grid min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-[1.1rem_repeat(7,1fr)] gap-[2px]">
                          {monthStart && index < band.length - 2 && (
                            <span aria-hidden="true" className="row-start-1 text-[10px] text-muted-foreground">{monthLabel.format(new Date(monthStart.date))}</span>
                          )}
                          {week.days.map(({ date, count }) => {
                            const label = `${dateLabel.format(new Date(date))} · ${count} contribution${count === 1 ? "" : "s"}`;
                            return (
                              <span
                                key={date}
                                role="img"
                                aria-label={label}
                                title={label}
                                className={`block aspect-square rounded-[2px] ${levels[Math.min(4, Math.ceil(count / 2))]}`}
                                style={{ gridRow: new Date(date).getUTCDay() + 2 }}
                              />
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-end gap-1 text-xs text-muted-foreground">
            <span className="mr-1">Less</span>
            {levels.map(color => <span key={color} aria-hidden="true" className={`size-3 rounded-[2px] ${color}`} />)}
            <span className="ml-1">More</span>
          </div>
        </>
      )}
    </figure>
  );
}
