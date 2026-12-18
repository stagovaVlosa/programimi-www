export function selectExpenses(items, category) {
  return items.filter((item) => category === "Të gjitha" || item.category === category);
}

export function sumExpenses(shown) {
  let total = 0;
  for (const item of shown) {
    total += item.amount;
  }
  return total;
}

export function isOver(total, budget) {
  return total > budget;
}
