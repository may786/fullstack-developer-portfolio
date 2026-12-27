import { cents } from './invoice.mjs';
const categories = ['Travel','Equipment','Software','Office','Other'];
export function expenseReport(input) {
  const budgetCents = cents(input.budget);
  const expenses = input.expenses;
  if (!Array.isArray(expenses) || expenses.length > 200) throw new RangeError('Use at most 200 expenses.');
  const groups = Object.fromEntries(categories.map(c=>[c,0]));
  const records = expenses.map((e, i) => {
    const description = String(e.description ?? '').trim();
    if (!description || description.length > 120) throw new RangeError('Expense ' + (i+1) + ': enter a description.');
    if (!categories.includes(e.category)) throw new RangeError('Unknown category.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.date ?? '') || !Number.isFinite(Date.parse(e.date)) || new Date(e.date).toISOString().slice(0,10) !== e.date) throw new RangeError('Expense ' + (i+1) + ': enter a valid date.');
    const amountCents = cents(e.amount);
    if (amountCents <= 0) throw new RangeError('Expense amount must be positive.');
    groups[e.category] += amountCents;
    return { date:e.date, description, category:e.category, amountCents };
  });
  const totalCents = records.reduce((s,r)=>s+r.amountCents,0);
  return { records, groups:Object.entries(groups).map(([category,amountCents])=>({category,amountCents})), budgetCents,totalCents,remainingCents:budgetCents-totalCents };
}
