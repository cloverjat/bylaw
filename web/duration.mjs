// "7 days", "2 minutes", "1 month": the largest unit that divides the time exactly (a month is 30 days, a year is 365 days).
const UNITS = [[31536000, 'year'], [2592000, 'month'], [604800, 'week'], [86400, 'day'], [3600, 'hour'], [60, 'minute']];
export function humanDuration(sec) {
  sec = Math.round(Number(sec));
  for (const [s, name] of UNITS) if (sec >= s && sec % s === 0) { const n = sec / s; return `${n} ${name}${n === 1 ? '' : 's'}`; }
  const m = Math.round((sec / 60) * 100) / 100; return `${m} minutes`;
}
