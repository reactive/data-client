import nock from 'nock';

export function mockEventHandlers() {
  const eventMap: {
    [k: string]: Set<EventListener>;
  } = {};
  window.addEventListener = jest.fn((event, cb) => {
    if (!(event in eventMap)) {
      eventMap[event] = new Set();
    }
    eventMap[event].add(cb as any);
  });
  window.removeEventListener = jest.fn((event, cb) => {
    if (event in eventMap) {
      eventMap[event].delete(cb as any);
    }
  });
  const triggerEvent = (name: string, event: Event) => {
    if (eventMap[name] === undefined) return;
    for (const cb of eventMap[name]) {
      cb(event);
    }
  };
  return triggerEvent;
}

export function createEntityMeta(
  entities: Record<string, Record<string, any>>,
) {
  const entitiesMeta: any = {};
  for (const k in entities) {
    entitiesMeta[k] = {};
    for (const pk in entities[k]) {
      entitiesMeta[k][pk] = { date: 0, expiresAt: 0 };
    }
  }
  return entitiesMeta;
}

/** Intercepts any host, replying with CORS and JSON headers */
export function jsonNock(options?: nock.Options) {
  return nock(/.*/, options).defaultReplyHeaders({
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  });
}

/**
 * Registers hooks that stop errors thrown during each test (like those React
 * rethrows to boundaries) from being reported as uncaught. Applies to the scope
 * it is called in.
 */
export function silenceErrorEvents() {
  function onError(e: any) {
    e.preventDefault();
  }
  beforeEach(() => {
    if (typeof addEventListener === 'function')
      addEventListener('error', onError);
  });
  afterEach(() => {
    if (typeof removeEventListener === 'function')
      removeEventListener('error', onError);
  });
}
