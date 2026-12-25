import { version } from 'react';

export const reactMajor = Number(version.split('.')[0]);

/** Skips on React 16 and 17, which have no concurrent rendering */
export const describeConcurrent =
  reactMajor === 16 || reactMajor === 17 ? describe.skip : describe;
