import { version } from 'react';

export const reactMajor = Number(version.split('.')[0]);

/** React 16 and 17, which have no concurrent rendering */
export const legacyReact = reactMajor === 16 || reactMajor === 17;

/** Skips on legacy React */
export const describeConcurrent = legacyReact ? describe.skip : describe;
