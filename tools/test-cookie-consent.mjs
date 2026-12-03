import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KEY, REVISION, decode, choices, read, save, serviceGate } from '../assets/consent/state.js';
import { services } from '../assets/consent/services.js';

const now = 1_800_000_000_000;
const encode = (at, selection, version = REVISION) => JSON.stringify({version, at, selection});
test('defaults and malformed, stale, future and wrong-version decisions fail closed', () => {
  assert.deepEqual(choices(), {necessary:true,preferences:false,analytics:false,advertising:false});
  for (const input of [null, 'bad', '{}', encode(now, {}), encode(now+1, choices()),
    encode(now-180*86400000, choices()), encode(now, choices(), REVISION+1),
    encode(now, {...choices(), analytics:'true'})]) assert.equal(decode(input, now), null);
  assert.deepEqual(decode(encode(now, choices({analytics:true})), now), choices({analytics:true}));
});
test('persist only the explicit decision and fail safely with blocked storage', () => {
  const win = {localStorage:new Map()};
  win.localStorage.getItem = win.localStorage.get;
  win.localStorage.setItem = win.localStorage.set;
  assert.equal(read(win), null);
  assert.equal(win.localStorage.size, 0);
  assert.equal(save(choices({preferences:true}), win), true);
  assert.deepEqual(read(win), choices({preferences:true}));
  assert.deepEqual([...win.localStorage.keys()], [KEY]);
  const blocked = {get localStorage(){ throw new Error('blocked'); }};
  assert.equal(read(blocked), null);
  assert.equal(save(choices(), blocked), false);
});
test('optional categories gate activation, cleanup and future regrant', () => {
  const calls = [];
  const mock = category => ({category, start(signal) {
    calls.push(['start', category]);
    signal.addEventListener('abort', () => calls.push(['abort', category]));
    return () => calls.push(['stop', category]);
  }});
  const apply = serviceGate(['preferences','analytics','advertising','necessary','bogus'].map(mock));
  apply(null);
  apply(choices());
  assert.deepEqual(calls, []);
  apply(choices({analytics:true}));
  apply(choices({analytics:true}));
  assert.deepEqual(calls, [['start','analytics']]);
  apply(choices({preferences:true}));
  assert.deepEqual(calls.slice(1), [['start','preferences'],['abort','analytics'],['stop','analytics']]);
  apply(null);
  apply(choices({analytics:true}));
  assert.deepEqual(calls.slice(-3), [['abort','preferences'],['stop','preferences'],['start','analytics']]);
  assert.deepEqual(services, []);
});
