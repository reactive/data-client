import { useCache } from '@data-client/react';

import { getAccount } from '@/resources/account';
import { getCounts } from '@/resources/corpus';

/** How many phrases in the account's region start with `phrase`, once the corpus has answered. */
export function PhraseCount({ phrase }: { phrase: readonly string[] }) {
  const account = useCache(getAccount);
  const counted = useCache(
    getCounts,
    account ? { region: account.region, prefix: phrase.join(' ') } : null,
  );
  return (
    <output className="phrase-count">
      {counted ? `${counted.total.toLocaleString('en-US')} phrases` : null}
    </output>
  );
}
