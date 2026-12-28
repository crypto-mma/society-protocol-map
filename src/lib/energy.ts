export const MEMBERS = ['maya', 'sam', 'lee'] as const
export type Member = (typeof MEMBERS)[number]
export type Shares = Record<Member, number>

export const ACTIONS = ['work', 'trade', 'inactive'] as const
export type Action = (typeof ACTIONS)[number]

export const TOTAL = 100
export const START: Shares = { maya: 34, sam: 33, lee: 33 }

type Rule = {
  /** The most each member can give up. A member never gives more than they hold. */
  take: Partial<Shares>
  /** Who receives what was given up, split evenly. The first one gets the odd point. */
  give: [Member, ...Member[]]
}

const RULES: Record<Action, Rule> = {
  work: { take: { sam: 6, lee: 6 }, give: ['maya'] },
  trade: { take: { sam: 8 }, give: ['lee'] },
  inactive: { take: { lee: 8 }, give: ['maya', 'sam'] },
}

export function applyAction(shares: Shares, action: Action): Shares {
  const { take, give } = RULES[action]
  const next = { ...shares }
  let moved = 0
  for (const member of MEMBERS) {
    const amount = Math.min(take[member] ?? 0, shares[member])
    next[member] -= amount
    moved += amount
  }
  const even = Math.floor(moved / give.length)
  for (const member of give) next[member] += even
  next[give[0]] += moved - even * give.length
  return next
}

export function totalOf(shares: Shares): number {
  return MEMBERS.reduce((sum, member) => sum + shares[member], 0)
}

export function changeBetween(before: Shares, after: Shares): Shares {
  return {
    maya: after.maya - before.maya,
    sam: after.sam - before.sam,
    lee: after.lee - before.lee,
  }
}

export type DemoState = { shares: Shares; change: Shares; last: Action | null }

export const INITIAL_DEMO: DemoState = {
  shares: START,
  change: { maya: 0, sam: 0, lee: 0 },
  last: null,
}

export function demoReducer(state: DemoState, event: Action | 'reset'): DemoState {
  if (event === 'reset') return INITIAL_DEMO
  const shares = applyAction(state.shares, event)
  return { shares, change: changeBetween(state.shares, shares), last: event }
}
