/** The saved account, or undefined when nobody is signed in. */
export interface SavedAccount {
  readonly token: string;
  readonly region: string;
}

const KEY = 'phrase-explorer:account';

export function readAccount(): SavedAccount | undefined {
  if (typeof localStorage === 'undefined') return undefined;
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as SavedAccount) : undefined;
}

export function writeAccount(account: SavedAccount | undefined): void {
  if (account) localStorage.setItem(KEY, JSON.stringify(account));
  else localStorage.removeItem(KEY);
}
