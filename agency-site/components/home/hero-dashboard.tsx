import { Card, CardContent, CardHeader } from "@/components/ui/card";

function MiniBars() {
  const h = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88];
  return (
    <div className="flex h-24 items-end gap-0.5 px-1" aria-hidden>
      {h.map((pct, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm bg-primary/80"
          style={{ height: `${pct}%` }}
        />
      ))}
    </div>
  );
}

export function HeroDashboardMock() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div
        aria-hidden
        className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/15 via-transparent to-chart-3/20 blur-2xl"
      />
      <Card className="relative rotate-1 shadow-xl ring-1 ring-foreground/10">
        <CardHeader className="border-b border-border/80 pb-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              Account overview
            </span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
              Last 30 days
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] font-medium text-muted-foreground uppercase">
                Spend
              </p>
              <p className="text-lg font-semibold tabular-nums">€48.2k</p>
            </div>
            <div>
              <p className="text-[10px] font-medium text-muted-foreground uppercase">
                Conv. value
              </p>
              <p className="text-lg font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">
                €212k
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <p className="text-[10px] font-medium text-muted-foreground uppercase">
            Blended ROAS
          </p>
          <MiniBars />
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Meta + Google</span>
            <span className="font-semibold tabular-nums text-primary">
              4.4×
            </span>
          </div>
        </CardContent>
      </Card>
      <Card
        size="sm"
        className="absolute -right-2 -bottom-6 w-[52%] max-w-[200px] -rotate-6 shadow-lg ring-1 ring-foreground/10 sm:-right-6"
      >
        <CardContent className="py-3">
          <p className="text-[10px] font-medium text-muted-foreground">
            Top campaign
          </p>
          <p className="mt-1 text-sm font-semibold leading-tight">
            PMax · Brand + generic
          </p>
          <p className="mt-2 text-xs text-emerald-600 dark:text-emerald-400">
            +18% vs prior period
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
