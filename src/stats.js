/** Sum of a list of numbers. */
export function sum(values) {
  let total = 0;
  for (const value of values) total += value;
  return total;
}

/** Average of a list of numbers. */
export function average(values) {
  if (values.length === 0) {
    throw new RangeError("Cannot average an empty array");
  }
  return sum(values) / values.length;
}
