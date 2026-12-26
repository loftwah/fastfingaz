import assert from 'node:assert/strict';
import { it } from 'node:test';
import { TypingSession } from '../content/typing-session.ts';
import {
  buildHistory,
  buildSeries,
  compressCadence,
  computeStats,
  rollingWpm,
  shouldRecord,
} from '../shared/metrics.ts';
import type { SessionRecord } from '../shared/types';

it('holds the live pace through a long thinking gap', () => {
  const keys = [0, 100, 200, 300, 400, 500];
  assert.equal(rollingWpm(keys, 500, 8000, 2000), 120);
  assert.equal(rollingWpm(keys, 30_000, 8000, 2000), 120);
});

it('excludes a manual pause from live and finished timing', () => {
  const session = new TypingSession(0);
  session.noteKey(0);
  session.noteKey(1000);
  session.noteInsert(1000, 50);
  session.pause(2000);
  assert.equal(session.activeMs(12_000, 2000), 2000);
  session.noteKey(12_000);
  assert.equal(session.isPaused, false);
  session.noteKey(60_000);
  session.noteInsert(60_000, 50);

  const stats = computeStats(session.finish(60_000, 'a'.repeat(100)), 2000);
  assert.equal(stats.manualPauseMs, 10_000);
  assert.equal(stats.wallMs, 50_000);
  assert.equal(stats.activeMs, 4000);
  assert.equal(stats.wpm.think, 24);
});

it('records a qualifying prompt and rejects short, pasted or low-signal readings', () => {
  const prompt = {
    wallMs: 10_000,
    chars: 40,
    words: 8,
    confidence: 0.9,
    pasteRatio: 0,
    minChars: 20,
  };
  assert.equal(shouldRecord(prompt), true);
  assert.equal(shouldRecord({ ...prompt, wallMs: 2000 }), false);
  assert.equal(shouldRecord({ ...prompt, chars: 10, minChars: 0 }), false);
  assert.equal(shouldRecord({ ...prompt, pasteRatio: 0.5 }), false);
  assert.equal(shouldRecord({ ...prompt, confidence: 0.4 }), false);
});

function reading(
  id: string,
  text: string,
  startedAt: number,
  endedAt: number,
  prefilledChars = 0,
): SessionRecord {
  const session = new TypingSession(startedAt, prefilledChars);
  session.noteInsert(startedAt, text.length - prefilledChars);
  return {
    ...computeStats(session.finish(endedAt, text)),
    id,
    v: 1,
    startedAt,
    endedAt,
    host: 'chatgpt.com',
  };
}

it('weights the baseline by time and excludes resumed drafts', () => {
  const short = reading('short', 'a'.repeat(100), 0, 60_000);
  const long = reading('long', 'a'.repeat(300), 60_000, 180_000);
  const draft = reading('draft', 'a'.repeat(140), 180_000, 184_000, 100);
  const history = buildHistory([short, long, draft]);

  assert.equal(history.rolling.sessions, 2);
  assert.equal(history.rolling.thinkWpm.toFixed(2), '26.67');
  assert.equal(history.last?.id, 'long');
  assert.equal(history.best.sessionId, 'long');
});

it('preserves a personal best after its session has been trimmed', () => {
  const best = reading('best', 'a'.repeat(100), 0, 10_000);
  const slower = reading('slower', 'a'.repeat(100), 10_000, 70_000);
  const history = buildHistory([slower], buildHistory([best]));
  assert.equal(history.best.thinkWpm, 120);
  assert.equal(history.best.sessionId, 'best');
});

it('keeps long-session cadence from both ends of the receipt', () => {
  const series = buildSeries([0, 120_000, 239_999], 0, 240_000);
  const bars = compressCadence(series, 48);
  assert.equal(bars.length, 48);
  assert.deepEqual([bars[0], bars[24], bars[47]], [3.2, 0.8, 0.8]);
});
