import assert from 'node:assert/strict'
import test from 'node:test'

import { modelSeries, rangeStart, summarize } from '../lib/aggregate.js'

const now = new Date(2026, 7, 20, 12).getTime()
const today = new Date(2026, 7, 20, 8).getTime()
const old = new Date(2026, 6, 1, 8).getTime()
const records = [
  { time: today, provider: 'provider-a', model: 'model-a', inputTokens: 10, outputTokens: 4, cacheReadTokens: 2 },
  { time: today, provider: 'provider-a', model: 'model-a', inputTokens: 3, outputTokens: 1, cacheReadTokens: 0 },
  { time: old, provider: 'provider-b', model: 'model-b', inputTokens: 99, outputTokens: 99, cacheReadTokens: 0 },
]

test('rangeStart returns the local start of today', () => {
  assert.equal(rangeStart('day', now), new Date(2026, 7, 20).getTime())
})

test('summarize filters by range and aggregates tokens', () => {
  const result = summarize(records, 'day', now)
  assert.deepEqual(result.total, {
    inputTokens: 13,
    outputTokens: 5,
    cacheReadTokens: 2,
    requests: 2,
  })
  assert.equal(result.models.length, 1)
  assert.equal(result.days.length, 1)
})

test('modelSeries includes only the requested provider and model', () => {
  const result = modelSeries(records, 'provider-a', 'model-a', 'all', now)
  assert.equal(result.total.requests, 2)
  assert.equal(result.total.inputTokens, 13)
})
