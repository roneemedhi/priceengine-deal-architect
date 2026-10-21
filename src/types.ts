export type ModelId = 'outcome' | 'consumption' | 'tiered';

export type Inputs = {
  /** Number of paying customers in the segment. */
  customers: number;
  /** Average monthly cost to serve a single customer (USD). */
  costToServe: number;
  /** Fixed monthly platform / infra cost (USD). */
  fixedCost: number;
  /** For outcome: baseline value captured per customer outcome (USD). */
  outcomeValue: number;
  /** For outcome: number of successful outcomes per customer per month. */
  outcomesPerCustomer: number;
  /** For outcome: share of captured value taken as price (0-1). */
  captureRate: number;
  /** For consumption: average units consumed per customer per month. */
  unitsPerCustomer: number;
  /** For consumption: price per consumed unit (USD). */
  pricePerUnit: number;
  /** For consumption: variable cost per unit (USD). */
  costPerUnit: number;
  /** For tiered: price of the base tier (USD / month). */
  basePrice: number;
  /** For tiered: share of customers on the base (0-1). */
  baseShare: number;
  /** For tiered: price of the growth tier (USD / month). */
  growthPrice: number;
  /** For tiered: share on the growth tier (0-1). */
  growthShare: number;
  /** For tiered: price of the scale tier (USD / month). */
  scalePrice: number;
};

export type Row = {
  label: string;
  monthly: number;
  /** Optional per-customer figure for context. */
  perCustomer?: number;
  kind: 'revenue' | 'cost' | 'margin';
};

export type Result = {
  model: ModelId;
  revenue: number;
  totalCost: number;
  grossProfit: number;
  grossMargin: number;
  arpu: number;
  rows: Row[];
  /** Monthly margin for a 12-month horizon, used for the sparkline. */
  horizon: number[];
  breakEvenCustomers: number;
  notes: string[];
};
