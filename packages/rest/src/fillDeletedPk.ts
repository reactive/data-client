import type { schema } from '@data-client/endpoint';

import { getUrlTokens } from './RestHelpers.js';

/** Adds the url params to a delete's `response` when they name the deleted item and it doesn't.
 *
 * Servers often answer with nothing, or something like `{ message: 'Deleted' }`, so the url is what has the pk.
 * Returns just the response's members when it needs nothing, or when the params can't be trusted to help.
 * A string or array counts as having none, since it could as well be a message as a pk.
 */
export function fillDeletedPk(
  invalidate: InstanceType<typeof schema.Invalidate>,
  path: string,
  response: any,
  params: any,
) {
  const body: any =
    typeof response === 'object' && !Array.isArray(response) ? response : {};
  const filled = { ...body };
  for (const key in params) filled[key] ??= params[key];

  const type = tryType(invalidate, filled);
  const bodyType = tryType(invalidate, body);
  // a response with a pk also decides which type of a Union was deleted
  if (bodyType && bodyType !== type && tryPk(bodyType, body, params))
    return body;

  // the last param sent names the item; those before it name its parents
  const parents = [...getUrlTokens(path)]
    .filter(name => params?.[name] != null)
    .slice(0, -1);
  const parentParams = { ...params };
  const filledByParents = { ...filled };
  for (const name in params) {
    if (parents.includes(name)) continue;
    delete parentParams[name];
    delete filledByParents[name];
  }

  // Invalidate looks for all types in the store when it isn't known
  const types: any[] =
    type ? [type] : Object.values((invalidate as any).schema);
  const possibleTypes = types.filter(
    entity => tryPk(entity, filled, params) !== undefined,
  );
  const paramsAddPk =
    bodyType !== type ||
    possibleTypes.some(
      entity => tryPk(entity, body, params) !== tryPk(entity, filled, params),
    );
  // in /users/:id/avatars/:name, `id` is the user's, so it can't be the avatar's pk
  const paramsNameItem = possibleTypes.every(
    entity =>
      tryPk(entity, filled, params) !==
      tryPk(entity, filledByParents, parentParams),
  );
  return paramsAddPk && paramsNameItem ? filled : body;
}

/** undefined when `value` doesn't say its type, or lacks what schemaAttribute() needs */
function tryType(invalidate: any, value: any): any {
  try {
    return invalidate.inferSchema(value, undefined, undefined);
  } catch {
    return undefined;
  }
}

/** The pk Invalidate.normalize() gives `value` (pkOf() in @data-client/endpoint);
 * undefined when there is none, or `value` lacks what process() or pk() needs */
function tryPk(entity: any, value: any, params: any): string | undefined {
  const args = [params];
  try {
    const pk = `${entity.pk(entity.process(value, undefined, undefined, args) ?? value, undefined, undefined, args)}`;
    return pk === '' || pk === 'undefined' ? undefined : pk;
  } catch {
    return undefined;
  }
}
