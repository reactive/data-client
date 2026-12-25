import { Endpoint } from '@data-client/endpoint';

import extractCollection from './extractCollection.js';
import mapCollection from './mapCollection.js';
import NetworkError from './NetworkError.js';
import { createPaginationSchema } from './paginatedCollections.js';
import paramsToString from './paramsToString.js';
import {
  getUrlBase,
  getUrlTokens,
  getPathRegex,
  isPojo,
} from './RestHelpers.js';

const textLikeRe =
  /\btext\b|\bxml\b|\bhtml\b|\bjavascript\b|\bcss\b|\bcsv\b|\burlencoded\b/;

function jsonResponse(response) {
  return response.json().catch(error => {
    error.status = 400;
    throw error;
  });
}

/** Simplifies endpoint definitions that follow REST patterns
 *
 * @see https://dataclient.io/rest/api/RestEndpoint
 */
export default class RestEndpoint extends Endpoint {
  #hasBody;
  constructor(options) {
    super(
      options.fetch ??
        async function (...args) {
          const urlParams =
            this.#hasBody && args.length < 2 ? {} : args[0] || {};
          const body = this.#hasBody ? args[args.length - 1] : undefined;
          const url = this.url(urlParams);
          const init = await this.getRequestInit(body);
          /* istanbul ignore else */
          if (process.env.NODE_ENV !== 'production') {
            if (init?.method === undefined && this.method !== 'GET') {
              console.error(
                `${this.name}: getRequestInit() returned no method, so fetch() sends GET instead of ${this.method}. Did an override spread super.getRequestInit() without await?`,
              );
            }
          }
          return this.fetchResponse(url, init)
            .then(response => this.parseResponse(response))
            .then(res => this.process(res, ...args));
        },
      options,
    );
    // we want to use the prototype chain here
    if (
      !('sideEffect' in this) ||
      ('method' in options && !('sideEffect' in options))
    ) {
      this.sideEffect =
        options.method === 'GET' || options.method === undefined ?
          undefined
        : true;
    }
    if (this.method === undefined) {
      this.method = this.sideEffect ? 'POST' : 'GET';
    }
    if (this.urlPrefix === undefined) {
      this.urlPrefix = '';
    }
    // GET never sends a body. Otherwise a declared `body` decides, and without
    // one every method but DELETE sends a body.
    this.#hasBody =
      this.method === 'GET' ? false
      : 'body' in this ? this.body !== undefined
      : this.method !== 'DELETE';

    /* istanbul ignore else */
    if (process.env.NODE_ENV !== 'production') {
      if (
        this.content &&
        this.content !== 'json' &&
        this.schema != null &&
        typeof this.schema !== 'string' &&
        typeof this.schema !== 'undefined'
      ) {
        console.error(
          `content '${this.content}' is incompatible with schema. Binary/text responses cannot be normalized. Use schema: undefined.`,
        );
      }
    }

    Object.defineProperty(this, 'name', {
      get() {
        // using 'in' to ensure inheritance lookup
        if ('__name' in this) return this.__name;
        return this.urlPrefix + this.path;
      },
    });
  }

  key(...args) {
    return `${this.method} ${this.url(
      this.#hasBody && args.length < 2 ? {} : args[0] || {},
    )}`;
  }

  /** Get the url */
  url(urlParams = {}) {
    const tokens = getUrlTokens(this.path);
    const pathParams = {};
    const searchParams = {};
    Object.keys(urlParams).forEach(k => {
      if (tokens.has(k)) {
        if (urlParams[k] !== undefined)
          pathParams[k] =
            Array.isArray(urlParams[k]) ?
              urlParams[k].map(String)
            : String(urlParams[k]);
      } else {
        searchParams[k] = urlParams[k];
      }
    });
    const urlBase = getUrlBase(this.path)(pathParams);
    if (Object.keys(searchParams).length) {
      return `${this.urlPrefix}${urlBase}?${this.searchToString(searchParams)}`;
    }
    return `${this.urlPrefix}${urlBase}`;
  }

  /** Encode the url searchParams */
  searchToString(searchParams) {
    return paramsToString(searchParams);
  }

  getHeaders(headers) {
    return headers;
  }

  /** Init options for fetch - run at fetch */
  async getRequestInit(body) {
    // plain objects and arrays are JSON; FormData, Blob, strings, etc pass through to fetch
    const bodyIsJSON = isPojo(body) || Array.isArray(body);
    if (bodyIsJSON) {
      body = JSON.stringify(body);
    }
    const init = {
      ...this.requestInit,
      method: this.method,
      signal: this.signal,
      body,
    };
    if (!body || bodyIsJSON) {
      init.headers = {
        // default to application/json but allow user explicit overrides
        'Content-Type': 'application/json',
        ...init.headers,
      };
    }
    init.headers = await this.getHeaders(init.headers);
    return init;
  }

  /** Perform network request and resolve with HTTP Response */
  fetchResponse(input, init) {
    return fetch(input, init)
      .then(response => {
        if (!response.ok) {
          throw new NetworkError(response);
        }
        return response;
      })
      .catch(error => {
        // ensure CORS, network down, and parse errors are still caught by NetworkErrorBoundary
        if (error instanceof TypeError) {
          error.status = 500;
        }
        throw error;
      });
  }

  parseResponse(response) {
    if (response.status === 204) return Promise.resolve(null);

    if (this.content) {
      /* istanbul ignore else */
      if (process.env.NODE_ENV !== 'production') {
        if (
          this.content !== 'json' &&
          this.schema != null &&
          typeof this.schema !== 'string' &&
          typeof this.schema !== 'undefined'
        ) {
          const error = new NetworkError(response);
          error.status = 400;
          error.message = `content '${this.content}' is incompatible with schema. Binary/text responses cannot be normalized. Use schema: undefined.`;
          throw error;
        }
      }
      if (this.content === 'stream') return Promise.resolve(response.body);
      return this.content === 'json' ?
          jsonResponse(response)
        : response[this.content]();
    }

    const contentType = response.headers.get('content-type');
    if (contentType?.includes('json')) return jsonResponse(response);

    const isBinary = contentType && !textLikeRe.test(contentType);

    if (
      typeof this.schema === 'string' ||
      typeof this.schema === 'undefined' ||
      this.schema === null ||
      this.process !== RestEndpoint.prototype.process
    )
      return isBinary ? response.blob() : response.text();

    if (isBinary) {
      const error = new NetworkError(response);
      error.status = 400;
      error.message = `Unexpected binary content-type for schema ${this.schema}`;
      /* istanbul ignore else */
      if (process.env.NODE_ENV !== 'production') {
        error.message = `Unexpected binary content-type "${contentType}" for schema ${this.schema}. Binary responses cannot be normalized. Use schema: undefined or set content: 'blob'.`;
      }
      throw error;
    }

    return response.text().then(text => {
      const error = new NetworkError(response);
      error.status = 404;
      error.message = `Unexpected text response for schema ${this.schema}`;
      /* istanbul ignore else */
      if (process.env.NODE_ENV !== 'production') {
        if (!(
          contentType?.includes('html') || text.startsWith('<!doctype html>')
        )) {
          if (tryParse(text) !== undefined) {
            error.message = `"content-type" header does not include "json", but JSON response found.
See https://www.rfc-editor.org/rfc/rfc4627 for information on JSON responses

Using parsed JSON.
If text content was expected see https://dataclient.io/rest/api/RestEndpoint#parseResponse`;
          }
        } else {
          error.message = `Unexpected html response for schema ${this.schema}
This likely means no API endpoint was configured for this request, resulting in an HTML fallback.

Response (first 300 characters): ${text.substring(0, 300)}`;
        }
      }
      throw error;
    });
  }

  process(value) {
    return value;
  }

  errorPolicy(error) {
    return error.status >= 500 ? 'soft' : undefined;
  }

  get pathRegex() {
    return getPathRegex(this.path);
  }

  testKey(key) {
    const prefix = this.method + ' ' + this.urlPrefix;
    if (!key.startsWith(prefix)) return false;
    let lastQuestion = key.lastIndexOf('?');
    if (lastQuestion === -1) lastQuestion = undefined;
    return this.pathRegex.test(key.substring(prefix.length, lastQuestion));
  }

  extend(options) {
    // make a constructor/prototype based off this
    // extend from it and init with options sent
    class E extends this.constructor {}

    Object.assign(E.prototype, this);

    return new E(
      //  fetch get overridden by function prototype, so we must set it explicitly every time
      { fetch: this.fetch, ...options },
    );
  }

  paginated(removeCursor) {
    if (typeof removeCursor === 'string') {
      const fieldName = removeCursor;
      removeCursor = ({ ...params }, ...body) => {
        delete params[fieldName];
        return [params, ...body];
      };
    }
    let found = false;
    const createPaginatedSchema = collection => {
      found = true;
      return createPaginationSchema(removeCursor, collection);
    };
    const newSchema = mapCollection(this.schema, createPaginatedSchema);

    if (!found) throw new Error('Missing Collection');
    const sup = this;

    return this.extend({
      schema: newSchema,
      key(...args) {
        return sup.key.call(this, ...removeCursor(...args));
      },
      name: this.name + '.getPage',
    });
  }

  get getPage() {
    return this.paginated(this.paginationField);
  }

  get push() {
    return this.extend({
      method: 'POST',
      schema: extractCollection(this.schema, s => s.push),
      name: this.name + '.create',
    });
  }

  get unshift() {
    return this.extend({
      method: 'POST',
      schema: extractCollection(this.schema, s => s.unshift),
      name: this.name + '.create',
    });
  }

  get assign() {
    return this.extend({
      method: 'POST',
      schema: extractCollection(this.schema, s => s.assign),
      name: this.name + '.create',
    });
  }

  get remove() {
    return this.extend({
      method: 'PATCH',
      schema: extractCollection(this.schema, s => s.remove),
      name: this.name + '.partialUpdate',
    });
  }

  get move() {
    const options = {
      method: 'PATCH',
      schema: extractCollection(this.schema, s => s.move),
      searchParams: undefined,
      name: this.name + '.partialUpdate',
    };
    if (this.movePath) options.path = this.movePath;
    return this.extend(options);
  }
}

const tryParse = input => {
  try {
    return JSON.parse(input);
  } catch (e) {
    return undefined;
  }
};
