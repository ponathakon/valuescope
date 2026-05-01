"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

type Result = { symbol: string; name: string; exchangeShortName: string };

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (query.length < 1) { setResults([]); return; }
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        setResults(await res.json());
      } finally { setLoading(false); }
    }, 300);
  }, [query]);

  function go(symbol: string) {
    setQuery("");
    setResults([]);
    router.push(`/stock/${symbol}`);
  }

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex items-center gap-2 bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
        <svg className="w-5 h-5 text-zinc-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          className="flex-1 bg-transparent outline-none text-zinc-900 dark:text-white placeholder-zinc-400"
          placeholder="Search ticker or company name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && query.trim()) go(query.trim().toUpperCase());
          }}
        />
        {loading && <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />}
      </div>

      {results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl shadow-xl z-50 overflow-hidden">
          {results.map((r) => (
            <button
              key={r.symbol}
              onClick={() => go(r.symbol)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors text-left"
            >
              <div>
                <span className="font-semibold text-zinc-900 dark:text-white">{r.symbol}</span>
                <span className="ml-2 text-sm text-zinc-500 truncate">{r.name}</span>
              </div>
              <span className="text-xs text-zinc-400">{r.exchangeShortName}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
