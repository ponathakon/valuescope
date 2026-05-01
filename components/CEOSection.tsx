import type { Executive, InsiderTrade } from "@/lib/fmp";

function tenure(since: string): string {
  if (!since) return "—";
  const years = new Date().getFullYear() - new Date(since).getFullYear();
  return `${years} yr${years !== 1 ? "s" : ""}`;
}

export default function CEOSection({
  executives,
  insiders,
}: {
  executives: Executive[];
  insiders: InsiderTrade[];
}) {
  const ceo = executives.find((e) => e.title?.toLowerCase().includes("ceo") || e.title?.toLowerCase().includes("chief executive")) ?? executives[0];
  const topExecs = executives.slice(0, 5);

  const recentTrades = insiders.slice(0, 8);
  const buys = recentTrades.filter((t) => t.acquistionOrDisposition === "A").length;
  const sells = recentTrades.filter((t) => t.acquistionOrDisposition === "D").length;

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">CEO & Management</h2>

      {ceo && (
        <div className="flex items-center gap-4 mb-5 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
          <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
            {ceo.name?.charAt(0) ?? "?"}
          </div>
          <div className="flex-1">
            <div className="font-semibold text-zinc-900 dark:text-white">{ceo.name}</div>
            <div className="text-sm text-zinc-500">{ceo.title}</div>
          </div>
          <div className="text-right text-sm">
            <div className="text-zinc-500">Tenure</div>
            <div className="font-semibold text-zinc-900 dark:text-white">{tenure(ceo.titleSince)}</div>
          </div>
          {ceo.pay > 0 && (
            <div className="text-right text-sm">
              <div className="text-zinc-500">Compensation</div>
              <div className="font-semibold text-zinc-900 dark:text-white">
                ${(ceo.pay / 1e6).toFixed(1)}M
              </div>
            </div>
          )}
        </div>
      )}

      <div className="mb-5">
        <div className="text-sm font-medium text-zinc-500 mb-2">Top Executives</div>
        <div className="space-y-2">
          {topExecs.map((e, i) => (
            <div key={i} className="flex items-center justify-between text-sm">
              <span className="text-zinc-900 dark:text-zinc-200">{e.name}</span>
              <span className="text-zinc-400 text-xs">{e.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-sm font-medium text-zinc-500 mb-2">Insider Trading (last 10 transactions)</div>
        <div className="flex gap-4 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-sm text-zinc-600 dark:text-zinc-400">{buys} Buys</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-sm text-zinc-600 dark:text-zinc-400">{sells} Sells</span>
          </div>
        </div>
        <div className="space-y-1.5 max-h-48 overflow-y-auto">
          {recentTrades.map((t, i) => (
            <div key={i} className="flex items-center justify-between text-xs bg-zinc-50 dark:bg-zinc-800 rounded-lg px-3 py-2">
              <span className="text-zinc-700 dark:text-zinc-300 font-medium">{t.reportingName}</span>
              <span className={`font-semibold px-2 py-0.5 rounded-full text-white text-xs ${t.acquistionOrDisposition === "A" ? "bg-green-500" : "bg-red-500"}`}>
                {t.acquistionOrDisposition === "A" ? "BUY" : "SELL"}
              </span>
              <span className="text-zinc-500">{t.securitiesTransacted?.toLocaleString()} shares</span>
              <span className="text-zinc-400">{t.transactionDate?.slice(0, 10)}</span>
            </div>
          ))}
          {recentTrades.length === 0 && <div className="text-xs text-zinc-400">No recent insider transactions</div>}
        </div>
      </div>
    </div>
  );
}
