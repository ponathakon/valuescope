import { calcGrahamNumber } from "@/lib/calculations";

export default function GrahamNumber({
  eps,
  bookValuePerShare,
  currentPrice,
}: {
  eps: number;
  bookValuePerShare: number;
  currentPrice: number;
}) {
  const graham = calcGrahamNumber(eps, bookValuePerShare);
  const diff = graham > 0 ? ((graham - currentPrice) / currentPrice) * 100 : 0;
  const verdict = graham <= 0 ? null : currentPrice < graham * 0.85 ? "Strong Buy" : currentPrice < graham ? "Buy" : currentPrice < graham * 1.1 ? "Fair" : "Overvalued";
  const verdictColor: Record<string, string> = {
    "Strong Buy": "text-green-600 bg-green-100",
    Buy: "text-green-500 bg-green-50",
    Fair: "text-yellow-600 bg-yellow-100",
    Overvalued: "text-red-600 bg-red-100",
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">Graham Number</h2>
      <p className="text-xs text-zinc-400 mb-4">
        Formula: √(22.5 × EPS × Book Value/Share) — Benjamin Graham's maximum buy price
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {[
          { label: "EPS", value: eps > 0 ? `$${eps.toFixed(2)}` : "N/A" },
          { label: "Book Value/Share", value: bookValuePerShare > 0 ? `$${bookValuePerShare.toFixed(2)}` : "N/A" },
          { label: "Graham Number", value: graham > 0 ? `$${graham.toFixed(2)}` : "N/A" },
          { label: "Current Price", value: `$${currentPrice.toFixed(2)}` },
        ].map((s) => (
          <div key={s.label} className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-3 text-center">
            <div className="text-xs text-zinc-500 mb-1">{s.label}</div>
            <div className="font-bold text-zinc-900 dark:text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {verdict && (
        <div className={`flex items-center justify-between p-4 rounded-xl ${verdictColor[verdict]}`}>
          <div>
            <div className="font-bold text-lg">{verdict}</div>
            <div className="text-sm opacity-80">
              Price is {diff >= 0 ? `${diff.toFixed(1)}% below` : `${Math.abs(diff).toFixed(1)}% above`} Graham Number
            </div>
          </div>
          <div className="text-3xl font-bold">${graham.toFixed(2)}</div>
        </div>
      )}

      {!verdict && (
        <div className="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500 text-sm">
          Cannot calculate — negative EPS or book value
        </div>
      )}
    </div>
  );
}
