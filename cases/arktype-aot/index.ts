// Import the built module explicitly (not the `./build` directory): the
// directory also contains `index.d.ts`, which some resolvers (e.g. Vitest's)
// pick ahead of `index.js`, yielding a types-only module with no runtime.
import * as built from './build/index.js';
import { addCase } from '../../benchmarks';

// The functions are read off the module once, here, so CJS export getters
// emitted by esbuild are not called on every benchmark iteration.
const { parseSafe, parseStrict, assertLoose, assertStrict } = built;

addCase('arktype-(ahead-of-time)', 'parseSafe', parseSafe);
addCase('arktype-(ahead-of-time)', 'parseStrict', parseStrict);
addCase('arktype-(ahead-of-time)', 'assertLoose', assertLoose);
addCase('arktype-(ahead-of-time)', 'assertStrict', assertStrict);
