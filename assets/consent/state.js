export const OPTIONAL = Object.freeze(['preferences', 'analytics', 'advertising']);
export const KEY = 'lumekori:cookie-consent';
export const REVISION = 1;
const LIFETIME = 180 * 24 * 60 * 60 * 1000;

export const choices = (source = {}) => ({
  necessary: true,
  ...Object.fromEntries(OPTIONAL.map(category => [category, source[category] === true])),
});

export function decode(raw, now = Date.now()) {
  try {
    const value = JSON.parse(raw);
    if (value?.version !== REVISION || !Number.isFinite(value.at) ||
        value.at > now || now - value.at >= LIFETIME ||
        value.selection?.necessary !== true ||
        OPTIONAL.some(category => typeof value.selection?.[category] !== 'boolean')) return null;
    return choices(value.selection);
  } catch {
    return null;
  }
}

export function read(win = window) {
  try { return decode(win.localStorage.getItem(KEY)); } catch { return null; }
}

export function save(selection, win = window) {
  try {
    win.localStorage.setItem(KEY, JSON.stringify({
      version: REVISION, at: Date.now(), selection: choices(selection),
    }));
    return true;
  } catch {
    return false;
  }
}

// Each optional integration must be registered here, not added via script tags,
// preconnect, pixels, iframes or independent timers. Its start function must
// honor the signal and synchronously return a cleanup function.
export function serviceGate(services, onError = console.error) {
  const active = new Map();
  return function apply(selection) {
    for (const service of services) {
      const { category, start } = service;
      if (!OPTIONAL.includes(category) || typeof start !== 'function') continue;
      if (selection?.[category] !== true && active.has(service)) {
        const { controller, stop } = active.get(service);
        active.delete(service);
        controller.abort();
        try { stop(); } catch (error) { onError(error); }
      }
      if (selection?.[category] === true && !active.has(service)) {
        const controller = new AbortController();
        try {
          const stop = start(controller.signal);
          if (typeof stop !== 'function') throw new Error('Consent service requires a cleanup function.');
          active.set(service, { controller, stop });
        } catch (error) {
          controller.abort();
          onError(error);
        }
      }
    }
  };
}
