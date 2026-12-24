
export function formatCurrency(value: number) {
  
const rounded = parseFloat(value.toFixed(2));
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',

  }).format(rounded);
}

