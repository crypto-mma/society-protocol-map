import type { Action, Member } from './lib/energy'

// \u2060 (word joiner) keeps a hyphenated word or year range on one line.
export const LINKS = {
  app: 'https://app.societyprotocol.io',
  docs: 'https://docs.societyprotocol.io',
  whitepaper: 'https://societyprotocol.io/whitepaper',
  roadmap: 'https://societyprotocol.io/roadmap',
  specs: 'https://specs.societyprotocol.io',
  critiques: 'https://forum.societyprotocol.io/t/100',
  energyReply: 'https://forum.societyprotocol.io/t/energy-is-not-a-token/121/2',
  moneyReply:
    'https://forum.societyprotocol.io/t/critique-topic-energy-is-zero-sum-human-worth-is-not/109/2',
} as const

export const STEPS = ['Problem', 'Today vs Next', 'Energy Demo'] as const

export const DEFINITION = {
  lead: 'Society Protocol is an open-source project aiming to give communities one shared record of rules, work, and ownership,',
  tail: 'so no middleman can quietly change the game.',
  slideNote: 'Long-term Web4 goal (2027-2034). See what is live today on slide 3.',
}

/** Shown on screen 1 from the start, so nobody takes the shared record for a finished product. */
export const STATUS = {
  live: ['Live today:', 'Web3 Outpost on Ethereum'],
  planned: ['Planned 2027-\u20602034:', 'shared Web4 record'],
} as const

export const PROBLEM = {
  sub: 'Today, every group relies on scattered records held by platforms, banks, or admins. Whoever holds the ledger controls the rules.',
  cta: 'See what is live today vs. planned next',
  scattered: {
    button: ['Today:', 'Scattered Records'],
    caption: 'Separate copies. One hub can edit, freeze, or lock you out.',
    note: 'You may never see the old version.',
  },
  shared: {
    button: ['Society Protocol:', 'One Shared Record'],
    caption:
      'One shared state everyone sees. Like Linux: one open core, many independent communities.',
    note: 'This is the plan. It is not running yet.',
  },
} as const

export const SPLIT = {
  title: 'What exists today vs. what is planned next',
  sub: "Society Protocol is a multi-year project. Start by separating today's Ethereum app from the long-\u2060term Web4 vision.",
  cta: 'Try how Energy flows inside 100%',
  live: {
    label: 'LIVE TODAY · 2026',
    title: 'Web3 Outpost (on Ethereum)',
    items: [
      ['Persistent accounts', 'Create a permanent on-chain profile with an Ethereum wallet (small gas fee).'],
      [
        'Verifiable badges',
        'Proof of roles and work. Non-transferable by default, while community badges can set custom rules.',
      ],
      ['Early communities', 'Join early groups and organize on the Outpost.'],
    ],
    links: [
      ['Open Web3 Outpost', LINKS.app],
      ['Read Docs', LINKS.docs],
    ],
  },
  planned: {
    label: 'PLANNED · 2027-2034 ROADMAP',
    title: 'Web4 Synchronized States',
    items: [
      ['Its own Layer-1 network', 'Research 2027-\u20602030. First codebase 2027-\u20602032.'],
      ['Energy, the money inside it', 'Fixed total supply that moves between members.'],
      ['9 Value Functions', 'Community rule modules: Property, Governance, Portal, and 6 more.'],
    ],
    links: [
      ['Read Roadmap', LINKS.roadmap],
      ['View Handbook Specs', LINKS.specs],
    ],
  },
} as const

export const ENERGY = {
  tag: 'PLANNED WEB4 CONCEPT · INTERACTIVE DEMO',
  title: 'Energy works like money, with one twist: total supply stays fixed at 100%.',
  sub: 'Members can hold and trade Energy like a currency. Instead of printing new tokens, every action or trade moves shares inside the same 100% pie.',
  start: 'Press a button. Watch the shares move while the total stays at 100%.',
  madeUp: 'Members and amounts are made up for this demo.',
  slideMadeUp:
    'Illustrative numbers only: Maya (M), Sam (S), and Lee (L) are made-\u2060up members starting at 34%, 33%, and 33%. Each example resets from there.',
  stage: 'Early stage, big ambition.',
  invite: 'Read the whitepaper, forum debates, and open-source code yourself.',
} as const

export const MEMBER_NAMES: Record<Member, string> = { maya: 'Maya', sam: 'Sam', lee: 'Lee' }

export const ACTION_COPY: Record<Action, { button: string; result: string; empty: string }> = {
  work: {
    button: 'Maya finishes useful work',
    result: 'Community rules (Value Functions) shift Energy toward contributions the rules reward.',
    empty: 'Maya already holds all of it, so nothing moved.',
  },
  trade: {
    button: 'Sam trades Energy to Lee',
    result: 'Energy is still holdable and tradeable between members, just like money.',
    empty: 'Sam has no Energy left to trade, so nothing moved.',
  },
  inactive: {
    button: 'Lee stays inactive for a cycle',
    result: 'Inactive share slowly rebalances toward active contributors.',
    empty: 'Lee has no Energy left to pass on, so nothing moved.',
  },
}

export const SOURCES_SLIDE = {
  title: 'Now check the facts',
  sub: 'Read the official sources below and verify the claims yourself.',
} as const

export const PRIMARY_SOURCES = [
  ['Whitepaper', LINKS.whitepaper],
  ['Docs', LINKS.docs],
  ['Web3 Outpost', LINKS.app],
  ['Forum Critiques', LINKS.critiques],
] as const

export const SOURCE_LIST = [
  ['Whitepaper', 'The shared record idea, fixed Energy supply, and the Linux comparison.', LINKS.whitepaper],
  ['Roadmap', 'Every planned date used here, 2027 to 2034.', LINKS.roadmap],
  ['Docs', 'How accounts, badges, and communities work on the Outpost.', LINKS.docs],
  ['Web3 Outpost', 'The app that is live on Ethereum today.', LINKS.app],
  ['Handbook Specs', 'Each of the 9 Value Functions in detail.', LINKS.specs],
  ['Founder reply on Energy', 'Forum topic 121: members can hold Energy and trade it.', LINKS.energyReply],
  ['Founder reply on zero-sum', 'Forum topic 109: Energy is tradeable and serves as money.', LINKS.moneyReply],
  ['Forum Critiques', 'Open problems the project lists about itself.', LINKS.critiques],
] as const

export const DISCLAIMER =
  'An independent explainer by a community member. Not an official Society Protocol page.'
