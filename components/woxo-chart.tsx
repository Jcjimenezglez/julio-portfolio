import { professionalWork } from "@/lib/site-content";

// The hero's picture is real data: WOXO's yearly expenses and revenue, read from the case study.
function toNumber(value: string) {
  return Number(value.replace(/[^0-9.]/g, ""));
}

function thousands(value: number) {
  return `$${Math.round(value / 1000)}K`;
}

export function WoxoChart() {
  const rows = professionalWork.find((project) => project.slug === "woxo")?.financials ?? [];
  const data = rows.map((row) => ({
    year: row.year,
    expenses: toNumber(row.expenses),
    revenue: toNumber(row.revenue),
    loss: Math.abs(toNumber(row.profit)),
  }));
  const max = Math.max(...data.map((row) => row.expenses));

  return (
    <figure aria-labelledby="woxo-chart-caption">
      <ol className="divide-y divide-border border-y border-border">
        {data.map((row) => (
          <li key={row.year} className="py-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-muted">{row.year}</span>
              <p className="tabular-nums">
                <span className="mr-2 text-[0.9375rem] text-muted">Lost</span>
                <span className="text-[1.75rem] font-semibold leading-none tracking-tight">
                  {thousands(row.loss)}
                </span>
              </p>
            </div>
            <div className="mt-4 space-y-2 text-[0.9375rem] tabular-nums">
              <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-3">
                <div aria-hidden="true">
                  <div
                    className="bar bg-foreground"
                    style={{ width: `${(row.expenses / max) * 100}%` }}
                  />
                </div>
                <p>
                  {thousands(row.expenses)} <span className="text-muted">spent</span>
                </p>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-3">
                <div aria-hidden="true">
                  <div
                    className="bar bar-2 bg-accent"
                    style={{ width: `${(row.revenue / max) * 100}%` }}
                  />
                </div>
                <p>
                  {thousands(row.revenue)} <span className="text-muted">earned</span>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <figcaption id="woxo-chart-caption" className="mt-4 max-w-[34rem] text-[0.9375rem] text-muted">
        WOXO is the AI video product I ran as Product Owner. These are its yearly expenses and revenue
        from 2023, the year I joined.
      </figcaption>
    </figure>
  );
}
