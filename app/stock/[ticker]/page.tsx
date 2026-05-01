import { notFound } from "next/navigation";
import {
  getProfile, getIncomeStatements, getBalanceSheets,
  getCashFlows, getKeyMetrics, getRatios,
  getExecutives, getInsiderTrades,
  getAnalystEstimates, getAnalystRecommendations, getPriceTargets,
} from "@/lib/fmp";
import CompanyOverview from "@/components/CompanyOverview";
import CEOSection from "@/components/CEOSection";
import RevenueProfit from "@/components/RevenueProfit";
import KeyRatios from "@/components/KeyRatios";
import MoatAnalysis from "@/components/MoatAnalysis";
import GrowthAnalysis from "@/components/GrowthAnalysis";
import FuturePlan from "@/components/FuturePlan";
import RiskAnalysis from "@/components/RiskAnalysis";
import DCFCalculator from "@/components/DCFCalculator";
import GrahamNumber from "@/components/GrahamNumber";
import Link from "next/link";

export const revalidate = 3600;

export default async function StockPage({ params }: { params: Promise<{ ticker: string }> }) {
  const { ticker } = await params;
  const symbol = ticker.toUpperCase();

  const [
    profile, income, balance, cashflow,
    metrics, ratios, executives, insiders,
    estimates, recommendations, priceTargets,
  ] = await Promise.all([
    getProfile(symbol),
    getIncomeStatements(symbol),
    getBalanceSheets(symbol),
    getCashFlows(symbol),
    getKeyMetrics(symbol),
    getRatios(symbol),
    getExecutives(symbol),
    getInsiderTrades(symbol),
    getAnalystEstimates(symbol),
    getAnalystRecommendations(symbol),
    getPriceTargets(symbol),
  ]);

  if (!profile) notFound();

  const latestMetrics = metrics[0];
  const latestCashflow = cashflow[0];
  const latestBalance = balance[0];
  const suggestedGrowth = estimates[0]
    ? ((estimates[0].revenueAvg - income[0]?.revenue) / income[0]?.revenue) * 100
    : 8;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="sticky top-0 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            ← Back
          </Link>
          <span className="text-zinc-300 dark:text-zinc-600">|</span>
          <span className="font-bold text-zinc-900 dark:text-white">{symbol}</span>
          <span className="text-zinc-500 text-sm">{profile.companyName}</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <CompanyOverview profile={profile} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CEOSection executives={executives} insiders={insiders} />
          {income.length > 0 && latestMetrics && ratios && (
            <KeyRatios metrics={latestMetrics} ratios={ratios} />
          )}
        </div>

        {income.length > 0 && <RevenueProfit income={income} />}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {income.length > 0 && metrics.length > 0 && (
            <MoatAnalysis income={income} metrics={metrics} sector={profile.sector ?? ""} />
          )}
          {income.length > 0 && cashflow.length > 0 && (
            <GrowthAnalysis income={income} cashflows={cashflow} />
          )}
        </div>

        {income.length > 0 && metrics.length > 0 && balance.length > 0 && (
          <RiskAnalysis metrics={metrics} income={income} balance={balance} />
        )}

        <FuturePlan
          estimates={estimates}
          recommendations={recommendations}
          priceTargets={priceTargets}
          currentPrice={profile.price}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {latestCashflow && (
            <DCFCalculator
              freeCashFlow={latestCashflow.freeCashFlow}
              sharesOutstanding={(profile.mktCap / profile.price) || 1}
              currentPrice={profile.price}
              suggestedGrowth={suggestedGrowth}
            />
          )}
          {latestMetrics && latestBalance && (
            <GrahamNumber
              eps={latestMetrics.netIncomePerShare}
              bookValuePerShare={latestBalance.bookValuePerShare}
              currentPrice={profile.price}
            />
          )}
        </div>
      </div>
    </div>
  );
}
