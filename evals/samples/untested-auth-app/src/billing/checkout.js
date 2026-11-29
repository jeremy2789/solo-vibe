// Seeded mistake: payment code with no test that covers it.
export function total(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
