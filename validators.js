export const patterns = {
  description: /^\S(?:.*\S)?$/,                 
  amount: /^(0|[1-9]\d*)(\.\d{1,2})?$/,       
  date: /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
  category: /^[A-Za-z]+(?:[ -][A-Za-z]+)*$/
};


export const advanced = {
  duplicateWord: /\b(\w+)\s+\1\b/i
};

export function compileRegex(input, flags = 'i') {
  try { return input ? new RegExp(input, flags) : null; } catch { return null; }
}

export function validateRecord(r) {
  const errs = [];
  if (!patterns.description.test(r.description || '')) errs.push('Description invalid');
  if (!patterns.amount.test(String(r.amount || ''))) errs.push('Amount invalid');
  if (!patterns.date.test(r.date || '')) errs.push('Date invalid');
  if (!patterns.category.test(r.category || '')) errs.push('Category invalid');
  return errs;
}
