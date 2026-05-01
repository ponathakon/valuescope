import type { KeyMetrics, Ratios } from "@/lib/fmp";

type RatioCard = {
  label: string;
  value: string;
  good: boolean | null;
  hint: string;
};

function card(label: string, raw: number | undefined, format: (v: number) => string, check: (v: number) => boolean | null, hint: string): RatioCard {
  const v = raw ?? NaN;
  return {
    label,
    value: isNaN(v) ? "N/A" : format(v),
    good: isNaN(v) ? null : check(v),
    hint,
  };
}

const x = (n: number) => n.toFixed(2) + "x";
const pct = (n: number) => (n * 100).toFixed(1) + "%";
const dollar = (n: number) => "$" + n.toFixed(2);
const num = (n: number) => n.toFixed(2);

export default function KeyRatios({ metrics, ratios }: { metrics: KeyMetrics; ratios: Ratios | null }) {
  const cards: RatioCard[] = [
    card("P/E Ratio", metrics.peRatio, x, (v) => v > 0 && v < 25, "Below 25 is VI-friendly"),
    card("P/B Ratio", metrics.pbRatio, x, (v) => v > 0 && v < 3, "Below 3 is VI-friendly"),
    card("P/S Ratio", metrics.priceToSalesRatio, x, (v) => v < 3, "Lower is better"),
    card("ROE", ratios?.returnOnEquity, pct, (v) => v > 0.15, ">15% indicates competitive advantage"),
    card("ROIC", metrics.roic, pct, (v) => v > 0.12, ">12% signals a moat"),
    card("ROA", ratios?.returnOnAssets, pct, (v) => v > 0.07, ">7% is good"),
    card("Debt/Equity", ratios?.debtEquityRatio, num, (v) => v < 1, "<1 means low leverage"),
    card("Current Ratio", metrics.currentRatio, x, (v) => v >= 1.5, "≥1.5 means healthy liquidity"),
    card("Gross Margin", ratios?.grossProfitMargin, pct, (v) => v > 0.3, ">30% suggests pricing power"),
    card("Net Margin", ratios?.netProfitMargin, pct, (v) => v > 0.1, ">10% is solid"),
    card("EPS", metrics.netIncomePerShare, dollar, (v) => v > 0, "Positive EPS required"),
    card("Dividend Yield", metrics.dividendYield, pct, (v) => v >= 0 && v <= 0.06, "2-4% is Buffett-sweet-spot"),
    card("FCF/Share", metrics.freeCashFlowPerShare, dollar, (v) => v > 0, "Positive FCF is essential"),
    card("Payout Ratio", metrics.payoutRatio, pct, (v) => v >= 0 && v <= 0.6, "<60% leaves room to grow"),
    card("Interest Coverage", ratios?.interestCoverage, x, (v) => v > 3, ">3x means safe debt service"),
    card("Graham Number", metrics.grahamNumber, dollar, () => null, "Max price Graham would pay"),
  ];

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Key VI Ratios</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {cards.map((c) => (
          <div
            key={c.label}
            title={c.hint}
            className="rounded-xl p-3 border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 cursor-help"
          >
            <div className="text-xs text-zinc-500 mb-1">{c.label}</div>
            <div className="flex items-center justify-between">
              <span className="font-bold text-zinc-900 dark:text-white">{c.value}</span>
              {c.good !== null && (
                <span className={`w-2 h-2 rounded-full ${c.good ? "bg-green-500" : "bg-red-400"}`} />
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-zinc-400 mt-3">Hover each card for VI benchmark. Green = meets threshold.</p>
    </div>
  );
}
