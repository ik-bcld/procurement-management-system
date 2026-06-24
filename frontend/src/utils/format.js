// Utility functions for formatting

export function formatCurrency(amount) {
  // TODO: Implement currency formatting
  return `₱${parseFloat(amount).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;
}

export function formatDate(date) {
  // TODO: Implement date formatting with date-fns
  return new Date(date).toLocaleDateString();
}
