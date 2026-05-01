"use client";

import { useState } from "react";
import { calcDCF, calcMarginOfSafety } from "@/lib/calculations";

export default function DCFCalculator({
  freeCashFlow,
  sharesOutstanding,
  currentPrice,
  suggestedGrowth,
}: {
  freeCashFlow: number;
  sharesOutstanding: number;
  currentPrice: number;
  suggestedGrowth: number;
}) {
  const [growth, setGrowth] = useState(Math.min(Math.max(suggestedGrowth, 3), 20));
  const [discount, setDiscount] = useState(10);
  const [terminal, setTerminal] = useState(3);

  const totalValue = calcDCF(freeCashFlow, growth, discount, terminal);
  const intrinsic = sharesOutstanding > 0 ? totalValue / sharesOutstanding : 0;
  const mos = calcMarginOfSafety(intrinsic, currentPrice);

  const mosColor = mos > 25 ? "text-green-600" : mos > 0 ? "text-yellow-600" : "text-red-500";
  const verdict = mos > 25 ? "Undervalued — Buy zone" : mos > 0 ? "Fairly valued" : "Overvalued — Wait";

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-5">DCF Intrinsic Value</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Growth Rate", value: growth, set: setGrowth, min: 1, max: 30, unit: "%" },
          { label: "Discount Rate", value: discount, set: setDiscount, min: 6, max: 20, unit: "%" },
          { label: "Terminal Growth", value: terminal, set: setTerminal, min: 1, max: 6, unit: "%" },
        ].map((s) => (
          <div key={s.label}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-zinc-500">{s.label}</span>
              <span className="font-semibold text-zinc-900 dark:text-white">{s.value}{s.unit}</span>
            </div>
            <input
              type="range"
              min={s.min}
              max={s.max}
              value={s.value}
              onChange={(e) => s.set(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">Intrinsic Value</div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-white">
            {intrinsic > 0 ? `$${intrinsic.toFixed(2)}` : "N/A"}
          </div>
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">Current Price</div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-white">${currentPrice.toFixed(2)}</div>
        </div>
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">Margin of Safety</div>
          <div className={`text-2xl font-bold ${mosColor}`}>{intrinsic > 0 ? `${mos.toFixed(1)}%` : "N/A"}</div>
        </div>
      </div>

      {intrinsic > 0 && (
        <div className={`mt-4 text-center text-sm font-semibold ${mosColor}`}>{verdict}</div>
      )}

      <p className="text-xs text-zinc-400 mt-3 text-center">
        Based on latest Free Cash Flow · Buffett looks for ≥25% margin of safety
      </p>
    </div>
  );
}
