import type { schema } from '@data-client/endpoint';

import { getUrlTokens } from './RestHelpers.js';

/** Adds the url params to a delete's `response` when they name the deleted item and it doesn't.
 *
 * Servers often answer with nothing, or something like `{ message: 'Deleted' }`, so the url is what has the pk.
 * Returns `response` itself when it needs nothing, or when the params can't be trusted to help.
 */
export function fillDeletedPk(
  invalidate: InstanceType<typeof schema.Invalidate>,
  path: string,
  response: any,
  params: any,
) {
  const body =
    typeof response === 'object' && !Array.isArray(response) ? response : {};
  const filled = { ...body };
  for (const key in params) filled[key] ??= params[key];

  const type = invalidate.inferSchema(filled, undefined, undefined);
  const bodyType = invalidate.inferSchema(body, undefined, undefined);
  // the response decides which type of a Union was deleted, unless it says nothing
  if (Object.keys(body).length && bodyType && bodyType !== type)
    return response;

  // the last param names the item; those before it name its parents
  const parentParams: any = {};
  for (const name of [...getUrlTokens(path)].slice(0, -1))
    parentParams[name] = params?.[name];

  const possibleTypes: any[] =
    type ? [type] : Object.values((invalidate as any).schema);
  return (
      possibleTypes.some(
        entity =>
          tryPk(entity, body, params) !== tryPk(entity, filled, params) &&
          // in /users/:id/avatars/:name, `id` is the user's, so it can't be the avatar's pk
          tryPk(entity, params, params) !==
            tryPk(entity, parentParams, parentParams),
      )
    ) ?
      filled
    : response;
}

/** The pk Invalidate.normalize() gives `value` (pkOf() in @data-client/endpoint);
 * undefined when process() or pk() can't handle a `value` with members missing */
function tryPk(entity: any, value: any, params: any): string | undefined {
  const args = [params];
  try {
    return `${entity.pk(entity.process(value, undefined, undefined, args) ?? value, undefined, undefined, args)}`;
  } catch {
    return undefined;
  }
}
