import type { Inputs, ModelId, Result, Row } from '@/types';

const round = (n: number) => Math.round(n * 100) / 100;

const horizon = (monthly: number) =>
  Array.from({ length: 12 }, (_, i) => monthly * (1 + 0.04 * i));

const buildRows = (rows: Omit<Row, 'kind'>[], kind: Row['kind']): Row[] =>
  rows.map((r) => ({ ...r, kind }));

function outcomeModel(i: Inputs): Result {
  const capturedValue = i.customers * i.outcomesPerCustomer * i.outcomeValue;
  const revenue = capturedValue * i.captureRate;
  const variableCost = i.customers * i.costToServe;
  const totalCost = variableCost + i.fixedCost;
  const grossProfit = revenue - totalCost;
  const grossMargin = revenue > 0 ? grossProfit / revenue : 0;
  const arpu = i.customers > 0 ? revenue / i.customers : 0;
  const breakEvenCustomers =
    i.outcomesPerCustomer * i.outcomeValue * i.captureRate - i.costToServe > 0
      ? i.fixedCost /
        (i.outcomesPerCustomer * i.outcomeValue * i.captureRate - i.costToServe)
      : Infinity;

  const rows: Row[] = [
    ...buildRows(
      [
        { label: 'Captured customer value', monthly: capturedValue, perCustomer: i.outcomesPerCustomer * i.outcomeValue },
        { label: `Price (@ ${Math.round(i.captureRate * 100)}% capture)`, monthly: revenue, perCustomer: arpu },
      ],
      'revenue',
    ),
    ...buildRows(
      [
        { label: 'Variable cost to serve', monthly: variableCost, perCustomer: i.costToServe },
        { label: 'Fixed platform cost', monthly: i.fixedCost },
      ],
      'cost',
    ),
    ...buildRows([{ label: 'Gross profit', monthly: grossProfit }], 'margin'),
  ];

  return {
    model: 'outcome',
    revenue,
    totalCost,
    grossProfit,
    grossMargin,
    arpu,
    rows,
    horizon: horizon(grossProfit),
    breakEvenCustomers,
    notes: [
      `You capture ${Math.round(i.captureRate * 100)}% of the value you create for customers.`,
      arpu < i.costToServe
        ? `Average revenue per user ($${round(arpu)}) is below cost-to-serve ($${i.costToServe}) — margin compresses fast as you scale.`
        : `Each customer contributes $${round(arpu - i.costToServe)} above their direct serving cost.`,
      breakEvenCustomers === Infinity
        ? 'No break-even exists at this capture rate — contribution margin is negative.'
        : `Break-even at ~${Math.ceil(breakEvenCustomers)} customers.`,
    ],
  };
}

function consumptionModel(i: Inputs): Result {
  const totalUnits = i.customers * i.unitsPerCustomer;
  const revenue = totalUnits * i.pricePerUnit;
  const variableCost = totalUnits * i.costPerUnit + i.customers * i.costToServe;
  const totalCost = variableCost + i.fixedCost;
  const grossProfit = revenue - totalCost;
  const grossMargin = revenue > 0 ? grossProfit / revenue : 0;
  const arpu = i.customers > 0 ? revenue / i.customers : 0;
  const unitMargin = i.pricePerUnit - i.costPerUnit;
  const breakEvenCustomers =
    unitMargin * i.unitsPerCustomer - i.costToServe > 0
      ? i.fixedCost / (unitMargin * i.unitsPerCustomer - i.costToServe)
      : Infinity;

  const rows: Row[] = [
    ...buildRows(
      [
        { label: 'Consumed units', monthly: totalUnits, perCustomer: i.unitsPerCustomer },
        { label: 'Usage revenue', monthly: revenue, perCustomer: arpu },
      ],
      'revenue',
    ),
    ...buildRows(
      [
        { label: 'Unit variable cost', monthly: totalUnits * i.costPerUnit, perCustomer: i.unitsPerCustomer * i.costPerUnit },
        { label: 'Cost to serve', monthly: i.customers * i.costToServe, perCustomer: i.costToServe },
        { label: 'Fixed platform cost', monthly: i.fixedCost },
      ],
      'cost',
    ),
    ...buildRows([{ label: 'Gross profit', monthly: grossProfit }], 'margin'),
  ];

  return {
    model: 'consumption',
    revenue,
    totalCost,
    grossProfit,
    grossMargin,
    arpu,
    rows,
    horizon: horizon(grossProfit),
    breakEvenCustomers,
    notes: [
      `Unit margin is $${round(unitMargin)} on $${i.pricePerUnit} price (${Math.round((unitMargin / i.pricePerUnit) * 100)}% contribution).`,
      i.unitsPerCustomer * unitMargin < i.costToServe
        ? `Per-customer contribution ($${round(i.unitsPerCustomer * unitMargin)}) doesn't cover $${i.costToServe} serving cost.`
        : `Each customer nets $${round(i.unitsPerCustomer * unitMargin - i.costToServe)} before fixed costs.`,
      breakEvenCustomers === Infinity
        ? 'No break-even — unit economics are upside down at this price.'
        : `Break-even at ~${Math.ceil(breakEvenCustomers)} active customers.`,
    ],
  };
}

function tieredModel(i: Inputs): Result {
  const scaleShare = Math.max(0, 1 - i.baseShare - i.growthShare);
  const baseCust = i.customers * i.baseShare;
  const growthCust = i.customers * i.growthShare;
  const scaleCust = i.customers * scaleShare;

  const revenue = baseCust * i.basePrice + growthCust * i.growthPrice + scaleCust * i.scalePrice;
  const blendedArpu = i.customers > 0 ? revenue / i.customers : 0;
  const variableCost = i.customers * i.costToServe;
  const totalCost = variableCost + i.fixedCost;
  const grossProfit = revenue - totalCost;
  const grossMargin = revenue > 0 ? grossProfit / revenue : 0;
  const breakEvenCustomers =
    blendedArpu - i.costToServe > 0 ? i.fixedCost / (blendedArpu - i.costToServe) : Infinity;

  const rows: Row[] = [
    ...buildRows(
      [
        { label: `Base tier (${Math.round(i.baseShare * 100)}%)`, monthly: baseCust * i.basePrice, perCustomer: i.basePrice },
        { label: `Growth tier (${Math.round(i.growthShare * 100)}%)`, monthly: growthCust * i.growthPrice, perCustomer: i.growthPrice },
        { label: `Scale tier (${Math.round(scaleShare * 100)}%)`, monthly: scaleCust * i.scalePrice, perCustomer: i.scalePrice },
      ],
      'revenue',
    ),
    ...buildRows(
      [
        { label: 'Cost to serve (blended)', monthly: variableCost, perCustomer: i.costToServe },
        { label: 'Fixed platform cost', monthly: i.fixedCost },
      ],
      'cost',
    ),
    ...buildRows([{ label: 'Gross profit', monthly: grossProfit }], 'margin'),
  ];

  return {
    model: 'tiered',
    revenue,
    totalCost,
    grossProfit,
    grossMargin,
    arpu: blendedArpu,
    rows,
    horizon: horizon(grossProfit),
    breakEvenCustomers,
    notes: [
      `Blended ARPU is $${round(blendedArpu)} across ${Math.round(i.baseShare * 100)}/${Math.round(i.growthShare * 100)}/${Math.round(scaleShare * 100)} split.`,
      scaleShare < 0
        ? 'Tier mix exceeds 100% — adjust base/growth shares.'
        : `Scale tier carries $${round(scaleCust * i.scalePrice)} of revenue despite only ${Math.round(scaleShare * 100)}% of customers.`,
      breakEvenCustomers === Infinity
        ? 'Blended ARPU below cost-to-serve — no break-even achievable.'
        : `Break-even at ~${Math.ceil(breakEvenCustomers)} customers.`,
    ],
  };
}

export function compute(model: ModelId, i: Inputs): Result {
  if (model === 'outcome') return outcomeModel(i);
  if (model === 'consumption') return consumptionModel(i);
  return tieredModel(i);
}

export const defaultInputs: Inputs = {
  customers: 250,
  costToServe: 18,
  fixedCost: 24000,
  outcomeValue: 4000,
  outcomesPerCustomer: 1.4,
  captureRate: 0.12,
  unitsPerCustomer: 120,
  pricePerUnit: 0.42,
  costPerUnit: 0.09,
  basePrice: 99,
  baseShare: 0.6,
  growthPrice: 399,
  growthShare: 0.3,
  scalePrice: 1299,
};
