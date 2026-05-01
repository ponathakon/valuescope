import type { Profile } from "@/lib/fmp";
import { fmt } from "@/lib/calculations";

export default function CompanyOverview({ profile }: { profile: Profile }) {
  const change = profile.changes ?? 0;
  const pct = profile.price ? ((change / (profile.price - change)) * 100).toFixed(2) : "0";
  const [low, high] = (profile.range ?? "").split("-");

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
      <div className="flex items-start gap-4 flex-wrap">
        {profile.image && (
          <img src={profile.image} alt={profile.companyName} className="w-16 h-16 rounded-xl object-contain bg-white border border-zinc-100 p-1" />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">{profile.companyName}</h1>
            <span className="px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm font-mono font-bold">{profile.symbol}</span>
            <span className="px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-xs">{profile.exchange}</span>
          </div>
          <div className="flex items-center gap-2 mt-1 text-sm text-zinc-500">
            <span>{profile.sector}</span>
            <span>·</span>
            <span>{profile.industry}</span>
            <span>·</span>
            <span>{profile.country}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-zinc-900 dark:text-white">${profile.price?.toFixed(2)}</div>
          <div className={`text-sm font-medium ${change >= 0 ? "text-green-600" : "text-red-500"}`}>
            {change >= 0 ? "+" : ""}{change?.toFixed(2)} ({pct}%)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-5">
        {[
          { label: "Market Cap", value: `$${fmt(profile.mktCap)}` },
          { label: "52W Range", value: `$${parseFloat(low).toFixed(0)} – $${parseFloat(high).toFixed(0)}` },
          { label: "Employees", value: parseInt(profile.fullTimeEmployees ?? "0").toLocaleString() },
          { label: "Dividend", value: profile.lastDiv ? `$${profile.lastDiv.toFixed(2)}` : "—" },
        ].map((s) => (
          <div key={s.label} className="bg-zinc-50 dark:bg-zinc-800 rounded-xl p-3">
            <div className="text-xs text-zinc-500 mb-1">{s.label}</div>
            <div className="font-semibold text-zinc-900 dark:text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {profile.description && (
        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-4">
          {profile.description}
        </p>
      )}
    </div>
  );
}
