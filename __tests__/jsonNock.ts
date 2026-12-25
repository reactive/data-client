import nock from 'nock';

/** Intercepts any host, replying with CORS and JSON headers */
export function jsonNock(options?: nock.Options) {
  return nock(/.*/, options).defaultReplyHeaders({
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  });
}
