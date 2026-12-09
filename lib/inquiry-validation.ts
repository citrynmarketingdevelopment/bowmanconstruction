export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidReply(value: string) {
  if (isEmail(value)) return true;

  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 20 &&
    /^[+\d\s().-]+(?:\s*(?:x|ext\.?)[\s\d]+)?$/i.test(value);
}
