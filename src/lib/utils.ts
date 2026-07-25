import { CATEGORIES, BALANCE_ADVANTAGE_DEBT_RATIO, DEBT_FROM_EQUITY_KEY } from './constants';
import type { Asset } from '@/types';

export function formatINR(value: number): string {
  if (value >= 1_00_00_000) {
    const cr = value / 1_00_00_000;
    return `₹${cr.toFixed(2)} Cr`;
  }
  if (value >= 1_00_000) {
    const lakhs = value / 1_00_000;
    return `₹${lakhs.toFixed(2)} L`;
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

export function formatINRFull(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
}

export function formatDateFull(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/**
 * Category totals for chart visualisations, where balance advantage funds (held
 * under equity) are split 70% equity / 30% debt. The debt portion is returned
 * under DEBT_FROM_EQUITY_KEY so it can be shown as its own slice/segment.
 */
export function categoryTotalsWithBaSplit(assets: Asset[]): Record<string, number> {
  const babValue = assets
    .filter((a) => a.category === 'equity' && a.subtype === 'balance_advantage_funds')
    .reduce((sum, a) => sum + a.value, 0);
  const debtShift = babValue * BALANCE_ADVANTAGE_DEBT_RATIO;

  const totals: Record<string, number> = {};
  for (const { value } of CATEGORIES) {
    totals[value] = assets.filter((a) => a.category === value).reduce((sum, a) => sum + a.value, 0);
  }
  totals.equity -= debtShift;
  totals[DEBT_FROM_EQUITY_KEY] = debtShift;
  return totals;
}
