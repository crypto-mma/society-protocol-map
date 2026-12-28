import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import * as content from '../src/content'

const { ACTION_COPY, DEFINITION, ENERGY, SOURCES_SLIDE, SPLIT, STATUS } = content

const source = readdirSync('src', { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.tsx?$/.test(file))
  .map((file) => readFileSync(`src/${file}`, 'utf8'))
  .join('\n')
const readerText = `${source}\n${readFileSync('README.md', 'utf8')}\n${readFileSync('index.html', 'utf8')}`
const plain = (text: string) => text.replaceAll('\u2060', '')

describe('copy that must stay true to the official sources', () => {
  it('describes the shared record as an aim, with its dates', () => {
    expect(`${DEFINITION.lead} ${DEFINITION.tail}`).toBe(
      'Society Protocol is an open-source project aiming to give communities one shared record of rules, work, and ownership, so no middleman can quietly change the game.',
    )
    expect(DEFINITION.slideNote).toBe('Long-term Web4 goal (2027-2034). See what is live today on slide 3.')
    expect(plain(STATUS.planned.join(' '))).toBe('Planned 2027-2034: shared Web4 record')
    expect(STATUS.live.join(' ')).toBe('Live today: Web3 Outpost on Ethereum')
  })

  it('calls Web4 planned, not under construction', () => {
    expect(SPLIT.title).toBe('What exists today vs. what is planned next')
  })

  it('lists only what works today on the live card', () => {
    expect(SPLIT.live.items).toEqual([
      ['Persistent accounts', 'Create a permanent on-chain profile with an Ethereum wallet (small gas fee).'],
      [
        'Verifiable badges',
        'Proof of roles and work. Non-transferable by default, while community badges can set custom rules.',
      ],
      ['Early communities', 'Join early groups and organize on the Outpost.'],
    ])
  })

  it('says the slide numbers are examples and links initials to names', () => {
    expect(plain(ENERGY.slideMadeUp)).toBe(
      'Illustrative numbers only: Maya (M), Sam (S), and Lee (L) are made-up members starting at 34%, 33%, and 33%. Each example resets from there.',
    )
  })

  it('covers every Value Function in the reward line', () => {
    expect(ACTION_COPY.work.result).toContain('contributions the rules reward')
  })

  it('keeps the last slide complete without a post around it', () => {
    expect(SOURCES_SLIDE.sub).toBe('Read the official sources below and verify the claims yourself.')
  })

  it.each([/still being built/i, /link is in this post/i, /verified work/i, /\bSPEC\b/, /\bICO\b/, /\bbuy(?:ing)?\b/i])(
    'never says %s',
    (phrase) => expect(readerText).not.toMatch(phrase),
  )
})
