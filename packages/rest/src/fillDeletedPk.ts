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
  const filled = fill(body, params);

  const type = tryType(invalidate, filled);
  const bodyType = tryType(invalidate, body);
  // A response with a pk also decides which type of a Union was deleted. It has one when
  // the pk would differ without its members. pk() can read the params too, so it's also
  // tried without each one, as a param with the same value would hide the difference.
  const bodyHasPk = () =>
    [undefined, ...Object.keys(params)].some(name => {
      const args = name ? omit(params, [name]) : params;
      const pk = tryPk(bodyType, body, args);
      return pk !== undefined && pk !== tryPk(bodyType, {}, args);
    });
  if (bodyType && bodyType !== type && bodyHasPk()) return body;

  // the last path param sent names the item; those before it name its parents
  const sentNames = [...getUrlTokens(path)].filter(
    name => params?.[name] != null,
  );
  const itemName = sentNames[sentNames.length - 1];
  const ownParams = omit(params, sentNames.slice(0, -1));
  const otherItem = { [itemName]: otherId(params?.[itemName]) };

  // Invalidate looks for all types in the store when it isn't known
  const possibleTypes: any[] =
    type ? [type] : Object.values((invalidate as any).schema);
  // and then doesn't take a pk that is only from the args, so `body` alone has to have it
  const bodyArgs = type ? params : {};
  // an empty response says nothing about the item, so the params are all there is
  const isEmpty = !Object.keys(response).length; // false for a message like 'Deleted'
  const paramsHelp =
    isEmpty ||
    possibleTypes.some(entity => {
      const pk = tryPk(entity, filled, params);
      return (
        pk !== undefined &&
        (bodyType !== type || pk !== tryPk(entity, body, bodyArgs))
      );
    });
  // in /users/:id/avatars/:name, `id` is the user's, so it can't be the avatar's pk:
  // the pk changes without it, but not with another `name` or none
  const usesParentPk = possibleTypes.some(entity => {
    const pk = tryPk(entity, filled, params);
    if (pk === tryPk(entity, fill(body, ownParams), ownParams)) return false;
    const otherPks = [
      stringPk(
        entity,
        { ...filled, ...otherItem },
        { ...params, ...otherItem },
      ),
      stringPk(entity, omit(filled, [itemName]), omit(params, [itemName])),
      // process() can reject the item it gets here, which then says nothing
    ].filter(otherPk => otherPk !== undefined);
    // when it rejects both, only an empty response needs the params, if it takes those
    if (!otherPks.length) return pk === undefined || !isEmpty;
    return otherPks.every(otherPk => usable(otherPk) === pk);
  });
  return paramsHelp && !usesParentPk ? filled : body;
}

/** Adds the `params` that `body` doesn't have */
function fill(body: any, params: any) {
  const filled = { ...body };
  for (const key in params) filled[key] ??= params[key];
  return filled;
}

/** An id in the same format, as process() can check that, that differs in every part,
 * as pk() can use just one: 5-Title -> 4-Sjskf. Never 0, which isn't an id everywhere. */
function otherId(id: any) {
  // the last alternative is an id that is only punctuation
  const other = `${id}`.replace(/[^\W_]|[^\0-\x7f]|^[\W_]+$/g, char => {
    const digit = parseInt(char, 36);
    const otherChar = isNaN(digit) ? 'a' : (digit ^ 1 || 2).toString(36);
    return char === char.toUpperCase() ? otherChar.toUpperCase() : otherChar;
  });
  return typeof id === 'number' ? +other : other;
}

function omit(from: any, names: string[]) {
  const rest = { ...from };
  for (const name of names) delete rest[name];
  return rest;
}

/** undefined when `value` doesn't say its type, or lacks what schemaAttribute() needs */
function tryType(invalidate: any, value: any): any {
  try {
    return invalidate.inferSchema(value, value, undefined);
  } catch {
    return undefined;
  }
}

/** The pk Invalidate.normalize() gives `value` (pkOf() in @data-client/endpoint);
 * undefined when there is none, or `value` lacks what process() or pk() needs */
function tryPk(entity: any, value: any, params: any): string | undefined {
  return usable(stringPk(entity, value, params));
}

/** undefined only when process() or pk() throws; a missing pk is 'undefined' */
function stringPk(entity: any, value: any, params: any): string | undefined {
  const args = [params];
  try {
    // process() may change its input, which has still to be normalized.
    // normalize() gives the response as its own parent
    const input = { ...value };
    return `${entity.pk(entity.process(input, input, undefined, args) ?? input, input, undefined, args)}`;
  } catch {
    return undefined;
  }
}

function usable(pk: string | undefined) {
  return pk && pk !== 'undefined' && pk !== 'null' ? pk : undefined;
}
