import { Endpoint } from '@data-client/rest';

import { pacedCorpus } from '@/api/corpus';

import { accountToken } from './account';

/** Every request the app sends the corpus, at its pace (`pacedCorpus`). */
const askCorpus = pacedCorpus();

/**
 * How many phrases in `region` that start with `prefix` continue with each next word, and how
 * many start with it. It fails while nobody is signed in. Counts change slowly, so an answer is
 * kept for a day.
 */
export const getCounts = new Endpoint(
  async ({ region, prefix }: { region: string; prefix: string }) => {
    const token = accountToken();
    if (!token) throw new Error('Sign in to ask the corpus');
    const { counts, total } = await askCorpus(region, prefix, token);
    return { region, prefix, counts, total };
  },
  { name: 'getCounts', dataExpiryLength: 24 * 60 * 60 * 1000 },
);
