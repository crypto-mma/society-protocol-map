import { describe, expect, it } from 'vitest'
import {
  ACTIONS,
  INITIAL_DEMO,
  MEMBERS,
  START,
  applyAction,
  demoReducer,
  totalOf,
  type Shares,
} from '../src/lib/energy'

function expectValid(shares: Shares) {
  expect(totalOf(shares)).toBe(100)
  for (const member of MEMBERS) {
    expect(Number.isInteger(shares[member])).toBe(true)
    expect(shares[member]).toBeGreaterThanOrEqual(0)
  }
}

describe('Energy shares', () => {
  it('starts at 34 / 33 / 33', () => {
    expect(START).toEqual({ maya: 34, sam: 33, lee: 33 })
    expectValid(START)
  })

  it('moves the documented amounts from the start', () => {
    expect(applyAction(START, 'work')).toEqual({ maya: 46, sam: 27, lee: 27 })
    expect(applyAction(START, 'trade')).toEqual({ maya: 34, sam: 25, lee: 41 })
    expect(applyAction(START, 'inactive')).toEqual({ maya: 38, sam: 37, lee: 25 })
  })

  it('holds 100% in every state any sequence of actions can reach', () => {
    const key = (s: Shares) => MEMBERS.map((m) => s[m]).join('/')
    const seen = new Set([key(START)])
    const queue = [START]
    for (let state = queue.pop(); state; state = queue.pop()) {
      for (const action of ACTIONS) {
        const next = applyAction(state, action)
        expectValid(next)
        if (!seen.has(key(next))) {
          seen.add(key(next))
          queue.push(next)
        }
      }
    }
    expect(seen.size).toBeGreaterThan(100)
  })

  it('holds 100% from every possible split, not only reachable ones', () => {
    for (let maya = 0; maya <= 100; maya++) {
      for (let sam = 0; sam <= 100 - maya; sam++) {
        for (const action of ACTIONS) {
          expectValid(applyAction({ maya, sam, lee: 100 - maya - sam }, action))
        }
      }
    }
  })

  it('gives up only what a member still holds', () => {
    expect(applyAction({ maya: 90, sam: 3, lee: 7 }, 'work')).toEqual({ maya: 99, sam: 0, lee: 1 })
    expect(applyAction({ maya: 90, sam: 5, lee: 5 }, 'trade')).toEqual({ maya: 90, sam: 0, lee: 10 })
    expect(applyAction({ maya: 90, sam: 7, lee: 3 }, 'inactive')).toEqual({ maya: 92, sam: 8, lee: 0 })
  })

  it('moves nothing when there is nothing to give', () => {
    const allMaya = { maya: 100, sam: 0, lee: 0 }
    for (const action of ACTIONS) expect(applyAction(allMaya, action)).toEqual(allMaya)
  })

  it('does not change the shares it was given', () => {
    const before = { ...START }
    applyAction(START, 'work')
    expect(START).toEqual(before)
  })
})

describe('demo state', () => {
  it('reports a change that sums to zero', () => {
    let state = INITIAL_DEMO
    for (const action of ['work', 'work', 'trade', 'inactive', 'trade', 'work'] as const) {
      state = demoReducer(state, action)
      expect(totalOf(state.change)).toBe(0)
      expect(state.last).toBe(action)
    }
  })

  it('resets to the start from any state', () => {
    let state = INITIAL_DEMO
    for (let i = 0; i < 40; i++) state = demoReducer(state, ACTIONS[i % 3]!)
    expect(state.shares).not.toEqual(START)
    expect(demoReducer(state, 'reset')).toEqual(INITIAL_DEMO)
  })
})
