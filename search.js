import { compileRegex } from './validators.js';

export function safeCompile(input, flags) {
  return compileRegex(input, flags);
}

export function highlight(text, re) {
  if (!re) return text;
  return text.replace(re, m => `<mark>${m}</mark>`);
}
