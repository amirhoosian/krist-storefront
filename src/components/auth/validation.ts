export function toLatinDigits(value: string) {
  return value.replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
}

export function isMobile(value: string) {
  return /^09\d{9}$/.test(toLatinDigits(value.trim()));
}

export function isIdentifier(value: string) {
  const trimmed = value.trim();
  return isMobile(trimmed) || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
