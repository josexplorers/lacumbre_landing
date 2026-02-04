export const formatCurrency = (num: number, decimal: number) => {
  const parts = num.toFixed(decimal).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return parts.join(".");
};
