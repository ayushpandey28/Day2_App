export const sum = (transactions) => {
  const income = transactions
    .filter(item => item.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);
  const expense = transactions
    .filter(item => item.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);
  return { income, expense };
};