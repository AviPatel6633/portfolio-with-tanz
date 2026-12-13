const fmt = (d, upper) => {
  if (!d) return '';
  const s = new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  return upper ? s.toUpperCase() : s;
};

/** "Jan 2023 — Present" style range. */
export const formatDateRange = (exp, { upper = false, present = 'Present', sep = ' — ' } = {}) => {
  const start = fmt(exp.startDate, upper);
  const end = exp.current || !exp.endDate ? present : fmt(exp.endDate, upper);
  return `${start}${sep}${end}`;
};

/** Splits "Jane Mary Doe" into { first: "Jane", rest: "Mary Doe" }; rest is "" for one-word names. */
export const splitName = (name = '') => {
  const parts = name.trim().split(/\s+/);
  return { first: parts[0] || '', rest: parts.slice(1).join(' ') };
};

export const isSafeHref = (url) => typeof url === 'string' && /^(https?:\/\/|mailto:|\/)/i.test(url);
