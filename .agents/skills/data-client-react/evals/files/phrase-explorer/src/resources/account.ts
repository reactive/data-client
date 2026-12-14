import { Endpoint, Entity } from '@data-client/rest';

import {
  readAccount,
  writeAccount,
  type SavedAccount,
} from '@/context/storage';

/** Who is signed in: `token` is unset while signed out. */
export class Account extends Entity {
  id = 'me';
  token?: string = undefined;
  region = 'us';
  static key = 'Account';
}

/** The saved account (signed out when nothing is saved). */
export const getAccount = new Endpoint(
  async () => ({ id: 'me', region: 'us', ...readAccount() }),
  {
    schema: Account,
    name: 'getAccount',
  },
);

/** Signs in (an account) or out (undefined). */
export const saveAccount = new Endpoint(
  async (account: SavedAccount | undefined) => {
    writeAccount(account);
    return { id: 'me', region: 'us', token: undefined, ...account };
  },
  { schema: Account, sideEffect: true, name: 'saveAccount' },
);

/** The signed-in token, read where no component is (endpoints). */
export function accountToken(): string | undefined {
  return readAccount()?.token;
}
