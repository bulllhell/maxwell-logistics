// Formats a number as Nigerian Naira, e.g. 45000 -> "N45,000"
export function formatNaira(amount) {
  return "\u20A6" + Number(amount || 0).toLocaleString("en-NG");
}