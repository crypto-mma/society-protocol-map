import { describe, expect, it } from 'vitest'
import { CLAIM_RULES, SAFETY_RULES, violations } from '../scripts/hygiene-rules.mjs'

const caught = (text: string) => violations(text, [...SAFETY_RULES, ...CLAIM_RULES]).length > 0

describe('hygiene rules', () => {
  it.each([
    'one thing \u2014 another',
    ['', 'Users', 'someone', 'project'].join('/'),
    `write to ${['person', 'example.com'].join('@')}`,
    ['ghp', 'abcdefghijklmnopqrstuvwxyz0123456789'].join('_'),
    'This will moon',
    'a great investment',
    'Energy cannot be traded.',
    'Energy is not something you hold or trade',
    'non-tradeable Energy',
    'Web4 is already live today',
    'The Value Functions are live.',
  ])('catches %j', (text) => expect(caught(text)).toBe(true))

  it.each([
    'Members can hold and trade Energy like a currency.',
    'Energy is still holdable and tradeable between members, just like money.',
    'Role and contribution credentials that cannot be transferred.',
    'See what is live today vs. planned next',
    'Web4 is a plan, not a product yet',
    'Sam has no Energy left to trade, so nothing moved.',
  ])('allows %j', (text) => expect(caught(text)).toBe(false))
})
