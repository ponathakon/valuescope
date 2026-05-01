const BASE = "https://financialmodelingprep.com/api/v3";
const KEY = process.env.FMP_API_KEY ?? "demo";

async function get<T>(path: string): Promise<T> {
  const sep = path.includes("?") ? "&" : "?";
  const res = await fetch(`${BASE}${path}${sep}apikey=${KEY}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`FMP ${path} → ${res.status}`);
  return res.json();
}

export type Profile = {
  symbol: string;
  price: number;
  beta: number;
  volAvg: number;
  mktCap: number;
  lastDiv: number;
  range: string;
  changes: number;
  companyName: string;
  currency: string;
  cik: string;
  isin: string;
  exchange: string;
  exchangeShortName: string;
  industry: string;
  website: string;
  description: string;
  ceo: string;
  sector: string;
  country: string;
  fullTimeEmployees: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  dcfDiff: number;
  dcf: number;
  image: string;
  ipoDate: string;
  defaultImage: boolean;
  isEtf: boolean;
  isActivelyTrading: boolean;
};

export type IncomeStatement = {
  date: string;
  symbol: string;
  revenue: number;
  grossProfit: number;
  operatingIncome: number;
  netIncome: number;
  eps: number;
  grossProfitRatio: number;
  operatingIncomeRatio: number;
  netIncomeRatio: number;
  ebitda: number;
};

export type BalanceSheet = {
  date: string;
  totalAssets: number;
  totalDebt: number;
  totalStockholdersEquity: number;
  cashAndCashEquivalents: number;
  totalLiabilities: number;
  bookValuePerShare: number;
};

export type CashFlow = {
  date: string;
  operatingCashFlow: number;
  freeCashFlow: number;
  capitalExpenditure: number;
  dividendsPaid: number;
};

export type KeyMetrics = {
  date: string;
  revenuePerShare: number;
  netIncomePerShare: number;
  operatingCashFlowPerShare: number;
  freeCashFlowPerShare: number;
  cashPerShare: number;
  bookValuePerShare: number;
  tangibleBookValuePerShare: number;
  shareholdersEquityPerShare: number;
  interestDebtPerShare: number;
  marketCap: number;
  enterpriseValue: number;
  peRatio: number;
  priceToSalesRatio: number;
  pbRatio: number;
  ptbRatio: number;
  evToSales: number;
  enterpriseValueOverEBITDA: number;
  evToOperatingCashFlow: number;
  evToFreeCashFlow: number;
  earningsYield: number;
  freeCashFlowYield: number;
  debtToEquity: number;
  debtToAssets: number;
  netDebtToEBITDA: number;
  currentRatio: number;
  interestCoverage: number;
  incomeQuality: number;
  dividendYield: number;
  payoutRatio: number;
  salesGeneralAndAdministrativeToRevenue: number;
  researchAndDevelopementToRevenue: number;
  intangiblesToTotalAssets: number;
  capexToOperatingCashFlow: number;
  capexToRevenue: number;
  capexToDepreciation: number;
  stockBasedCompensationToRevenue: number;
  grahamNumber: number;
  roic: number;
  returnOnTangibleAssets: number;
  grahamNetNet: number;
  workingCapital: number;
  tangibleAssetValue: number;
  netCurrentAssetValue: number;
  investedCapital: number;
  averageReceivables: number;
  averagePayables: number;
  averageInventory: number;
  daysSalesOutstanding: number;
  daysPayablesOutstanding: number;
  daysOfInventoryOnHand: number;
  receivablesTurnover: number;
  payablesTurnover: number;
  inventoryTurnover: number;
  roe: number;
  capexPerShare: number;
};

export type Ratios = {
  date: string;
  currentRatio: number;
  quickRatio: number;
  cashRatio: number;
  daysOfSalesOutstanding: number;
  daysOfInventoryOutstanding: number;
  operatingCycle: number;
  daysOfPayablesOutstanding: number;
  cashConversionCycle: number;
  grossProfitMargin: number;
  operatingProfitMargin: number;
  pretaxProfitMargin: number;
  netProfitMargin: number;
  effectiveTaxRate: number;
  returnOnAssets: number;
  returnOnEquity: number;
  returnOnCapitalEmployed: number;
  netIncomePerEBT: number;
  ebtPerEbit: number;
  ebitPerRevenue: number;
  debtRatio: number;
  debtEquityRatio: number;
  longTermDebtToCapitalization: number;
  totalDebtToCapitalization: number;
  interestCoverage: number;
  cashFlowToDebtRatio: number;
  companyEquityMultiplier: number;
  receivablesTurnover: number;
  payablesTurnover: number;
  inventoryTurnover: number;
  fixedAssetTurnover: number;
  assetTurnover: number;
  operatingCashFlowPerShare: number;
  freeCashFlowPerShare: number;
  cashPerShare: number;
  payoutRatio: number;
  operatingCashFlowSalesRatio: number;
  freeCashFlowOperatingCashFlowRatio: number;
  cashFlowCoverageRatios: number;
  shortTermCoverageRatios: number;
  capitalExpenditureCoverageRatio: number;
  dividendPaidAndCapexCoverageRatio: number;
  dividendPayoutRatio: number;
  priceBookValueRatio: number;
  priceToBookRatio: number;
  priceToSalesRatio: number;
  priceEarningsRatio: number;
  priceToFreeCashFlowsRatio: number;
  priceToOperatingCashFlowsRatio: number;
  priceCashFlowRatio: number;
  priceEarningsToGrowthRatio: number;
  priceSalesRatio: number;
  dividendYield: number;
  enterpriseValueMultiple: number;
  priceFairValue: number;
};

export type Executive = {
  title: string;
  name: string;
  pay: number;
  currencyPay: string;
  gender: string;
  yearBorn: number;
  titleSince: string;
};

export type InsiderTrade = {
  symbol: string;
  filingDate: string;
  transactionDate: string;
  reportingCik: string;
  transactionType: string;
  securitiesOwned: number;
  companyCik: string;
  reportingName: string;
  typeOfOwner: string;
  acquistionOrDisposition: string;
  formType: string;
  securitiesTransacted: number;
  price: number;
  link: string;
  secLink: string;
};

export type AnalystEstimate = {
  symbol: string;
  date: string;
  revenueAvg: number;
  revenueLow: number;
  revenueHigh: number;
  ebitdaAvg: number;
  netIncomeAvg: number;
  netIncomeLow: number;
  netIncomeHigh: number;
  epsAvg: number;
  epsLow: number;
  epsHigh: number;
  numberAnalystEstimatedRevenue: number;
  numberAnalystsEstimatedEps: number;
};

export type AnalystRecommendation = {
  symbol: string;
  date: string;
  analystRatingsbuy: number;
  analystRatingsHold: number;
  analystRatingsSell: number;
  analystRatingsStrongSell: number;
  analystRatingsStrongBuy: number;
};

export type PriceTarget = {
  symbol: string;
  publishedDate: string;
  newsURL: string;
  newsTitle: string;
  analystName: string;
  priceTarget: number;
  adjPriceTarget: number;
  priceWhenPosted: number;
  newsPublisher: string;
  newsBaseURL: string;
  analystCompany: string;
};

export async function getProfile(ticker: string): Promise<Profile | null> {
  try {
    const data = await get<Profile[]>(`/profile/${ticker}`);
    return data[0] ?? null;
  } catch {
    return null;
  }
}

export async function getIncomeStatements(ticker: string): Promise<IncomeStatement[]> {
  try {
    return await get<IncomeStatement[]>(`/income-statement/${ticker}?limit=10`);
  } catch {
    return [];
  }
}

export async function getBalanceSheets(ticker: string): Promise<BalanceSheet[]> {
  try {
    return await get<BalanceSheet[]>(`/balance-sheet-statement/${ticker}?limit=10`);
  } catch {
    return [];
  }
}

export async function getCashFlows(ticker: string): Promise<CashFlow[]> {
  try {
    return await get<CashFlow[]>(`/cash-flow-statement/${ticker}?limit=10`);
  } catch {
    return [];
  }
}

export async function getKeyMetrics(ticker: string): Promise<KeyMetrics[]> {
  try {
    return await get<KeyMetrics[]>(`/key-metrics/${ticker}?limit=10`);
  } catch {
    return [];
  }
}

export async function getRatios(ticker: string): Promise<Ratios | null> {
  try {
    const data = await get<Ratios[]>(`/ratios/${ticker}?limit=1`);
    return data[0] ?? null;
  } catch {
    return null;
  }
}

export async function getExecutives(ticker: string): Promise<Executive[]> {
  try {
    return await get<Executive[]>(`/key-executives/${ticker}`);
  } catch {
    return [];
  }
}

export async function getInsiderTrades(ticker: string): Promise<InsiderTrade[]> {
  try {
    return await get<InsiderTrade[]>(`/insider-trading?symbol=${ticker}&limit=10`);
  } catch {
    return [];
  }
}

export async function getAnalystEstimates(ticker: string): Promise<AnalystEstimate[]> {
  try {
    return await get<AnalystEstimate[]>(`/analyst-estimates/${ticker}?limit=4`);
  } catch {
    return [];
  }
}

export async function getAnalystRecommendations(ticker: string): Promise<AnalystRecommendation[]> {
  try {
    return await get<AnalystRecommendation[]>(`/analyst-stock-recommendations/${ticker}?limit=1`);
  } catch {
    return [];
  }
}

export async function getPriceTargets(ticker: string): Promise<PriceTarget[]> {
  try {
    return await get<PriceTarget[]>(`/price-target?symbol=${ticker}&limit=10`);
  } catch {
    return [];
  }
}

export async function searchTickers(query: string): Promise<{ symbol: string; name: string; exchangeShortName: string }[]> {
  try {
    return await get(`/search?query=${encodeURIComponent(query)}&limit=8&exchange=NASDAQ,NYSE`);
  } catch {
    return [];
  }
}
