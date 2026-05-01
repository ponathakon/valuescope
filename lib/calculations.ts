import type { IncomeStatement, CashFlow, KeyMetrics, BalanceSheet } from "./fmp";

export function calcCAGR(start: number, end: number, years: number): number {
  if (!start || start <= 0 || years <= 0) return 0;
  return (Math.pow(end / start, 1 / years) - 1) * 100;
}

export function calcGrahamNumber(eps: number, bookValuePerShare: number): number {
  if (eps <= 0 || bookValuePerShare <= 0) return 0;
  return Math.sqrt(22.5 * eps * bookValuePerShare);
}

export function calcDCF(
  freeCashFlow: number,
  growthRate: number,
  discountRate: number,
  terminalGrowth: number,
  years = 10
): number {
  if (!freeCashFlow || freeCashFlow <= 0) return 0;
  let totalPV = 0;
  let fcf = freeCashFlow;
  for (let i = 1; i <= years; i++) {
    fcf *= 1 + growthRate / 100;
    totalPV += fcf / Math.pow(1 + discountRate / 100, i);
  }
  const terminalValue = (fcf * (1 + terminalGrowth / 100)) / (discountRate / 100 - terminalGrowth / 100);
  totalPV += terminalValue / Math.pow(1 + discountRate / 100, years);
  return totalPV;
}

export function calcMarginOfSafety(intrinsic: number, current: number): number {
  if (!intrinsic || intrinsic <= 0) return 0;
  return ((intrinsic - current) / intrinsic) * 100;
}

export type GrowthData = {
  revenueCagr1y: number;
  revenueCagr3y: number;
  revenueCagr5y: number;
  revenueCagr10y: number;
  epsCagr1y: number;
  epsCagr3y: number;
  epsCagr5y: number;
  epsCagr10y: number;
  fcfCagr5y: number;
  revenueConsistency: number;
};

export function calcGrowthData(
  income: IncomeStatement[],
  cashflows: CashFlow[]
): GrowthData {
  const rev = [...income].reverse().map((i) => i.revenue);
  const eps = [...income].reverse().map((i) => i.eps);
  const fcf = [...cashflows].reverse().map((c) => c.freeCashFlow);

  const last = (arr: number[]) => arr[arr.length - 1] ?? 0;

  const revenueConsistency = income
    .slice(0, 9)
    .filter((_, i) => income[i].revenue < income[i + 1]?.revenue).length;

  return {
    revenueCagr1y: calcCAGR(rev[rev.length - 2], last(rev), 1),
    revenueCagr3y: calcCAGR(rev[rev.length - 4], last(rev), 3),
    revenueCagr5y: calcCAGR(rev[rev.length - 6], last(rev), 5),
    revenueCagr10y: calcCAGR(rev[0], last(rev), Math.min(rev.length - 1, 10)),
    epsCagr1y: calcCAGR(eps[eps.length - 2], last(eps), 1),
    epsCagr3y: calcCAGR(eps[eps.length - 4], last(eps), 3),
    epsCagr5y: calcCAGR(eps[eps.length - 6], last(eps), 5),
    epsCagr10y: calcCAGR(eps[0], last(eps), Math.min(eps.length - 1, 10)),
    fcfCagr5y: calcCAGR(fcf[fcf.length - 6], last(fcf), 5),
    revenueConsistency,
  };
}

export type MoatData = {
  avgGrossMargin: number;
  avgOperatingMargin: number;
  avgRoic: number;
  roicConsistency: number;
  moatStrength: "Wide" | "Narrow" | "None";
  moatType: string;
};

export function calcMoatData(
  income: IncomeStatement[],
  metrics: KeyMetrics[],
  sector: string
): MoatData {
  const grossMargins = income.map((i) => i.grossProfitRatio * 100).filter(Boolean);
  const opMargins = income.map((i) => i.operatingIncomeRatio * 100).filter(Boolean);
  const roics = metrics.map((m) => m.roic * 100).filter(Boolean);

  const avg = (arr: number[]) =>
    arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0;

  const avgGrossMargin = avg(grossMargins);
  const avgOperatingMargin = avg(opMargins);
  const avgRoic = avg(roics);
  const roicConsistency = roics.filter((r) => r > 12).length;

  let moatStrength: "Wide" | "Narrow" | "None" = "None";
  if (avgRoic > 15 && roicConsistency >= 7 && avgGrossMargin > 40) moatStrength = "Wide";
  else if (avgRoic > 10 && avgGrossMargin > 25) moatStrength = "Narrow";

  const moatTypeMap: Record<string, string> = {
    Technology: "Network Effect",
    "Consumer Defensive": "Brand",
    Healthcare: "Switching Costs",
    Financial: "Cost Advantage",
    Utilities: "Cost Advantage",
    Communication: "Network Effect",
  };
  const moatType = moatTypeMap[sector] ?? "Brand";

  return { avgGrossMargin, avgOperatingMargin, avgRoic, roicConsistency, moatStrength, moatType };
}

export type RiskData = {
  debtRisk: "Low" | "Medium" | "High";
  valuationRisk: "Cheap" | "Fair" | "Expensive";
  earningsStability: "Stable" | "Moderate" | "Volatile";
  overallRisk: "Low" | "Medium" | "High";
  summary: string;
};

export function calcRiskData(
  metrics: KeyMetrics[],
  income: IncomeStatement[],
  balance: BalanceSheet[]
): RiskData {
  const latest = metrics[0];
  const de = latest?.debtToEquity ?? 0;
  const pe = latest?.peRatio ?? 0;

  const debtRisk: "Low" | "Medium" | "High" =
    de > 2 ? "High" : de > 1 ? "Medium" : "Low";

  const valuationRisk: "Cheap" | "Fair" | "Expensive" =
    pe > 30 ? "Expensive" : pe > 15 ? "Fair" : "Cheap";

  const netIncomes = income.map((i) => i.netIncome);
  const negYears = netIncomes.filter((n) => n < 0).length;
  const earningsStability: "Stable" | "Moderate" | "Volatile" =
    negYears === 0 ? "Stable" : negYears <= 2 ? "Moderate" : "Volatile";

  const riskScore =
    (debtRisk === "High" ? 2 : debtRisk === "Medium" ? 1 : 0) +
    (valuationRisk === "Expensive" ? 2 : valuationRisk === "Fair" ? 1 : 0) +
    (earningsStability === "Volatile" ? 2 : earningsStability === "Moderate" ? 1 : 0);

  const overallRisk: "Low" | "Medium" | "High" =
    riskScore >= 4 ? "High" : riskScore >= 2 ? "Medium" : "Low";

  const parts: string[] = [];
  if (debtRisk !== "Low") parts.push(`${debtRisk.toLowerCase()} debt load`);
  if (valuationRisk === "Expensive") parts.push("elevated valuation");
  if (earningsStability !== "Stable") parts.push(`${earningsStability.toLowerCase()} earnings`);
  const summary =
    parts.length === 0
      ? "Strong balance sheet, stable earnings, reasonable valuation."
      : `Key concerns: ${parts.join(", ")}.`;

  return { debtRisk, valuationRisk, earningsStability, overallRisk, summary };
}

export function fmt(n: number, decimals = 1): string {
  if (n === undefined || n === null || isNaN(n)) return "N/A";
  if (Math.abs(n) >= 1e12) return (n / 1e12).toFixed(decimals) + "T";
  if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(decimals) + "B";
  if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(decimals) + "M";
  if (Math.abs(n) >= 1e3) return (n / 1e3).toFixed(decimals) + "K";
  return n.toFixed(decimals);
}

export function pct(n: number): string {
  if (n === undefined || n === null || isNaN(n)) return "N/A";
  return n.toFixed(1) + "%";
}
