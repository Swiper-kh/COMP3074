// Pure calculation logic kept separate from the UI so it is easy to read and test.

const REGULAR_HOURS = 40;
const OVERTIME_MULTIPLIER = 1.5;

export function calculatePay(hours, hourlyRate, taxRate) {
  let pay;
  let overtimePay;

  if (hours <= REGULAR_HOURS) {
    pay = hours * hourlyRate;
    overtimePay = 0;
  } else {
    pay = REGULAR_HOURS * hourlyRate;
    overtimePay = (hours - REGULAR_HOURS) * hourlyRate * OVERTIME_MULTIPLIER;
  }

  const totalPay = pay + overtimePay;
  const tax = pay * taxRate; // per assignment rules: tax = pay x tax_rate

  return { pay, overtimePay, totalPay, tax };
}

// Turns text from a TextInput into a number, or null if it is not a valid non-negative number.
export function parseInput(text) {
  const trimmed = text.trim();
  if (trimmed === '') return null;
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}
