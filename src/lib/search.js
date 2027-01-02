// Each word narrows the result: every word must match some field (as text), or be a whole number equal to one of the prices.
export const tokens = (q) => String(q || '').toLowerCase().split(/\s+/).filter(Boolean)
const NUM = /^\d+(\.\d+)?$/
export const hit = (toks, hay, nums = []) => toks.every((t) => hay.includes(t) || (NUM.test(t) && nums.includes(Number(t))))
