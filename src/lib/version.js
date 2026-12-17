// Build counter n: 4 -> 1.04, 99 -> 1.99, 100 -> 2.00, 101 -> 2.01 ...
export const formatVersion = (n) => `${Math.floor(n / 100) + 1}.${String(n % 100).padStart(2, '0')}`
export const istStamp = (d = new Date()) =>
  d.toLocaleString('en-IN', { timeZone: 'Asia/Calcutta', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true })
