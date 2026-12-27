const fail = (message) => { throw new RangeError(message); };
export function cents(value) {
  const text = String(value).trim();
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(text)) fail('Enter a non-negative amount with up to two decimals.');
  const [whole, decimals = ''] = text.split('.');
  return Number(whole) * 100 + Number(decimals.padEnd(2, '0'));
}
export function invoice(input) {
  const { lines, taxRate } = input;
  if (!Array.isArray(lines) || !lines.length || lines.length > 100) fail('Add between 1 and 100 invoice lines.');
  const taxBasisPoints = cents(taxRate);
  if (taxBasisPoints > 10000) fail('Tax rate must be between 0 and 100 percent.');
  const items = lines.map((line, i) => {
    const description = String(line.description ?? '').trim();
    const quantity = Number(line.quantity);
    if (!description || description.length > 120) fail('Line ' + (i+1) + ': a description is required.');
    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 10000) fail('Line ' + (i+1) + ': quantity must be 1 to 10000.');
    const unitCents = cents(line.unitPrice);
    return { description, quantity, unitCents, lineCents: quantity * unitCents };
  });
  const subtotalCents = items.reduce((total, row) => total + row.lineCents, 0);
  if (subtotalCents > 100000000000) fail('Invoice exceeds the demo total limit.');
  const taxCents = Math.round(subtotalCents * taxBasisPoints / 10000);
  return { items, subtotalCents, taxCents, totalCents: subtotalCents + taxCents };
}
