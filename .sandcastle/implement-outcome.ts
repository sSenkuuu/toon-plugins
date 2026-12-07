// Outcome of one implement run, from the completion signal its sessions sent.
//
// agent-implement-issue.ts runs the implement stage with completionSignal
// COMPLETE/BLOCKED and maxIterations 10. A run that exhausts its sessions
// without signalling is its own outcome: the tenth session ended unfinished,
// so no handoff resumes it and the work must not be presented as done.

/** The signals an implement session sends when it finishes its work or stops. */
export const COMPLETE_SIGNAL = '<promise>COMPLETE</promise>';
export const BLOCKED_SIGNAL = '<promise>BLOCKED</promise>';

export type ImplementOutcome = 'complete' | 'blocked' | 'no-signal';

/**
 * Outcome of the implement run from the completion signal it sent, if any.
 * Anything that is not a known signal — including no signal at all — is
 * 'no-signal', so unfinished work is never treated as complete.
 */
export function implementOutcome(
  completionSignal: string | undefined
): ImplementOutcome {
  if (completionSignal === BLOCKED_SIGNAL) return 'blocked';
  if (completionSignal === COMPLETE_SIGNAL) return 'complete';
  return 'no-signal';
}
