// Small shared helpers used across the app.

// Flat delivery fee (demo value)
export const DELIVERY_FEE = 1500;

// Format a number as Nigerian Naira, e.g. 24500 -> "₦24,500"
export const formatNaira = (value) => '₦' + Number(value || 0).toLocaleString('en-NG');
