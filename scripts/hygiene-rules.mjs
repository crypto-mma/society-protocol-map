/**
 * Text rules shared by the repository check and the rendered-page check.
 * Each rule returns the offending text, or null.
 */
const find = (pattern) => (text) => pattern.exec(text)?.[0] ?? null

/** Apply to every text file. */
export const SAFETY_RULES = [
  { name: 'em dash (U+2014)', test: find(/\u2014|&mdash;|&#8212;|&#x2014;/i) },
  { name: 'local home path', test: find(/(?:\/Users\/|\/home\/|[A-Z]:\\Users\\)[\w.-]+/) },
  { name: 'email address', test: find(/\b[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.(?:com|net|org|io|dev|ai|kr|eth)\b/i) },
  {
    name: 'secret or key',
    test: find(
      /-----BEGIN [A-Z ]*PRIVATE KEY-----|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bsk-[\w-]{20,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[\w-]{30,}|\bxox[abprs]-[\w-]{10,}|\b0x[0-9a-f]{64}\b/i,
    ),
  },
]

/** Apply to anything a reader sees. */
export const CLAIM_RULES = [
  {
    name: 'price or investment hype',
    test: find(
      /\b(?:moon(?:ing|shot)?|lambo|100x|10x|pump|presale|airdrop|profits?|roi|apy|bullish|price|undervalued|get rich|financial freedom|passive income|invest(?:ing|ment|ments|ors?)?|guaranteed)\b/i,
    ),
  },
  {
    name: 'Energy described as not tradeable',
    test: find(
      /\benergy\b[^.!?\n]{0,60}\b(?:can(?:no|')t|cannot|can not|not|isn't|never|non)\b[^.!?\n]{0,30}\b(?:trad|held\b|hold|speculat|transfer)\w*|\b(?:non-?|un)trade?able\b[^.!?\n]{0,30}\benergy\b/i,
    ),
  },
  {
    name: 'planned feature described as live',
    test: find(
      /\b(?:web4|energy|value functions?|layer-1(?: network)?)\b[^.!?\n]{0,40}\b(?:is|are|went|goes)\s+(?:now\s+|already\s+|currently\s+)?(?:live|running|available|launched)\b|\blive\s+(?:web4|energy|value functions?)\b/i,
    ),
  },
]

export function violations(text, rules) {
  return rules.flatMap((rule) => {
    const hit = rule.test(text)
    return hit === null ? [] : [`${rule.name}: ${JSON.stringify(hit)}`]
  })
}
