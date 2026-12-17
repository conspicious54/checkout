// PostHog is loaded by the snippet in index.html (same project as
// start.travismarziani.com and the waitlist page).
type PostHog = {
  capture: (event: string, props?: Record<string, unknown>) => void;
  setPersonProperties?: (set?: Record<string, unknown>, setOnce?: Record<string, unknown>) => void;
  get_distinct_id?: () => string;
};

const ph = (): PostHog | undefined => (window as unknown as { posthog?: PostHog }).posthog;

export function track(event: string, props: Record<string, unknown> = {}): void {
  try {
    ph()?.capture(event, props);
  } catch {
    // Tracking must never break checkout
  }
}

// Save properties on the PostHog person. Don't put $set inside event
// properties: posthog-js fills each event's $set with browser details
// and our keys are lost. setPersonProperties sends its own $set event.
export function setPerson(set: Record<string, unknown>, setOnce?: Record<string, unknown>): void {
  try {
    ph()?.setPersonProperties?.(set, setOnce);
  } catch {
    // Tracking must never break checkout
  }
}

export function distinctId(): string | undefined {
  try {
    return ph()?.get_distinct_id?.() || undefined;
  } catch {
    return undefined;
  }
}

// The plan ids this site sells, by name, so events read clearly in PostHog.
export const PLAN_NAMES: Record<string, string> = {
  plan_WALRqnodq9C1O: 'PPF $497 one-time',
  plan_uK5qoLTwG0ws9: 'PPF $1,497 with validated product idea',
  plan_vqBzSMMfIxkDn: 'PPF $199/mo',
};
