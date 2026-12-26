import assert from 'node:assert/strict';
import { afterEach, it } from 'node:test';
import { TypingSession } from '../content/typing-session.ts';
import { STORAGE_KEYS } from '../shared/constants.ts';
import { computeStats } from '../shared/metrics.ts';
import { clearSavedSessions, readLiveSnapshot, writeSession } from '../shared/storage.ts';
import type { SessionRecord } from '../shared/types';

function session(id: string, text: string): SessionRecord {
  const typing = new TypingSession(0);
  typing.noteInsert(0, text.length);
  return {
    ...computeStats(typing.finish(5000, text)),
    id,
    v: 1,
    startedAt: 0,
    endedAt: 5000,
    host: 'chatgpt.com',
    text,
  };
}

afterEach(() => {
  Reflect.deleteProperty(globalThis, 'chrome');
});

function stubStorage(local: object, session?: object) {
  Object.assign(globalThis, { chrome: { storage: { local, session } } });
}

it('keeps prompt text out of storage by default', async () => {
  let saved: SessionRecord[] = [];
  stubStorage({
    get: async () => ({}),
    set: async (changes: Record<string, SessionRecord[]>) => {
      saved = changes[STORAGE_KEYS.sessions];
    },
  });
  await writeSession(session('new', 'A qualifying test prompt.'));
  assert.equal('text' in saved[0], false);
});

it('preserves the reading and previously saved text when Chrome storage fills up', async () => {
  const existing = session('old', 'A previously saved prompt.');
  const record = session('new', 'A new prompt that exceeds the remaining storage quota.');
  const attempts: SessionRecord[][] = [];
  stubStorage({
    get: async () => ({
      [STORAGE_KEYS.sessions]: [existing],
      [STORAGE_KEYS.settings]: { storeText: true },
    }),
    set: async (changes: Record<string, SessionRecord[]>) => {
      // The retry mutates the same array. Capture what Chrome received on each call.
      attempts.push(structuredClone(changes[STORAGE_KEYS.sessions]));
      if (attempts.length === 1) throw new Error('Resource::kQuotaBytes quota exceeded');
    },
  });

  const result = await writeSession(record);
  assert.equal(result.textOmitted, true);
  const { text, ...metrics } = record;
  assert.deepEqual(attempts, [
    [record, existing],
    [metrics, existing],
  ]);
});

it('reports a general storage failure without retrying as a quota failure', async () => {
  let attempts = 0;
  stubStorage({
    get: async () => ({ [STORAGE_KEYS.settings]: { storeText: true } }),
    set: async () => {
      attempts++;
      throw new Error('Storage is unavailable');
    },
  });
  await assert.rejects(writeSession(session('new', 'A qualifying test prompt.')), /unavailable/);
  assert.equal(attempts, 1);
});

it('does not restore a snapshot when a history clear is already queued', async () => {
  const tabId = 42;
  const page = 'https://chatgpt.com/c/test';
  const key = `${STORAGE_KEYS.live}:${tabId}`;
  const entries = new Map([[key, { page, snapshot: { endedAt: Date.now() } }]]);
  stubStorage(
    { set: async () => {} },
    {
      get: async (name: string | null) =>
        name === null ? Object.fromEntries(entries) : { [name]: entries.get(name) },
      remove: async (keys: string[]) => keys.forEach((name) => entries.delete(name)),
    },
  );

  const clear = clearSavedSessions();
  const reload = readLiveSnapshot(tabId, page);
  await clear;
  assert.equal(await reload, null);
});
