import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  BLOCKED_SIGNAL,
  COMPLETE_SIGNAL,
  implementOutcome,
} from './implement-outcome.ts';

test('COMPLETE signals a complete implement run', () => {
  assert.equal(implementOutcome(COMPLETE_SIGNAL), 'complete');
});

test('BLOCKED signals a blocked implement run', () => {
  assert.equal(implementOutcome(BLOCKED_SIGNAL), 'blocked');
});

test('no signal means the run exhausted its sessions unfinished', () => {
  assert.equal(implementOutcome(undefined), 'no-signal');
});

test('an unexpected signal is never treated as complete', () => {
  assert.equal(implementOutcome('<promise>PARTIAL</promise>'), 'no-signal');
});
