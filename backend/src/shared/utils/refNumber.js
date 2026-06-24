// Utility for generating reference numbers
// Example: PR-20250624-0042

export async function generateRefNumber(prefix, model, field) {
  // TODO: Implement reference number generation
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const seq = String(1).padStart(4, '0');
  return `${prefix}-${today}-${seq}`;
}
