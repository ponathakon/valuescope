import Link from "next/link";
import SearchBar from "@/components/SearchBar";

const FEATURED = [
  { ticker: "AAPL", name: "Apple", desc: "Consumer Tech · Wide Moat" },
  { ticker: "MSFT", name: "Microsoft", desc: "Cloud & Software · Wide Moat" },
  { ticker: "BRK-B", name: "Berkshire Hathaway", desc: "Conglomerate · Buffett's own" },
  { ticker: "KO", name: "Coca-Cola", desc: "Consumer Staples · Wide Moat" },
  { ticker: "JNJ", name: "Johnson & Johnson", desc: "Healthcare · Wide Moat" },
  { ticker: "GOOGL", name: "Alphabet", desc: "Tech · Network Effect Moat" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">VI</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-zinc-900 dark:text-white leading-none">ValueScope</h1>
            <p className="text-xs text-zinc-400">Warren Buffett Style Stock Analysis</p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center mb-10 max-w-2xl">
          <h2 className="text-4xl font-bold text-zinc-900 dark:text-white mb-3">
            Analyze Stocks Like Buffett
          </h2>
          <p className="text-zinc-500 text-lg">
            Deep fundamental analysis — Revenue, Profit, Moat, Growth, Future Plans, Risk, CEO & more.
          </p>
        </div>

        <div className="w-full max-w-xl mb-12">
          <SearchBar />
        </div>

        <div className="w-full max-w-4xl">
          <div className="text-sm font-medium text-zinc-500 mb-4 text-center">Featured Stocks</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {FEATURED.map((s) => (
              <Link
                key={s.ticker}
                href={`/stock/${s.ticker}`}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400 group-hover:text-blue-700">{s.ticker}</span>
                  <svg className="w-4 h-4 text-zinc-300 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-white">{s.name}</div>
                <div className="text-xs text-zinc-400 mt-0.5">{s.desc}</div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-4 text-center max-w-3xl w-full">
          {["Revenue & Profit", "Moat Analysis", "Growth CAGR", "Future Plans", "Risk Score"].map((f) => (
            <div key={f} className="text-xs text-zinc-500 bg-white dark:bg-zinc-900 rounded-lg px-3 py-2 border border-zinc-100 dark:border-zinc-800">
              {f}
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-4 text-center text-xs text-zinc-400">
        Data from Financial Modeling Prep · For educational purposes only · Not financial advice
      </footer>
    </div>
  );
}
