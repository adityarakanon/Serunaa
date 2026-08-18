/**
 * Utility functions for formatting values
 */

export const formatCurrency = (value, isHidden = false) => {
  if (isHidden) {
    return 'Rp •••••••';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value || 0);
};

export const formatMillions = (value) => {
  return ((value || 0) / 1000000).toFixed(1);
};

/**
 * Format input string or number with Indonesian thousand separators (e.g., 1000000 -> "1.000.000")
 */
export const formatInputCurrency = (val) => {
  if (val === null || val === undefined || val === '') return '';
  const numStr = String(val).replace(/\D/g, '');
  if (!numStr) return '';
  return new Intl.NumberFormat('id-ID').format(parseInt(numStr, 10));
};

/**
 * Parse input formatted string back to integer (e.g., "1.000.000" -> 1000000)
 */
export const parseInputCurrency = (val) => {
  if (!val) return 0;
  const numStr = String(val).replace(/\D/g, '');
  return numStr ? parseInt(numStr, 10) : 0;
};

