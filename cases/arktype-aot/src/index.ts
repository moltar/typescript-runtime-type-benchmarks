import { type } from 'arktype';

// Mirrors `cases/arktype.ts` so the only difference measured between `arktype`
// and `arktype-(ahead-of-time)` is runtime compilation vs `@ark/aot` build-time
// precompilation.
const t = type({
  number: 'number',
  negNumber: 'number',
  maxNumber: 'number',
  string: 'string',
  longString: 'string',
  boolean: 'boolean',
  deeplyNested: {
    foo: 'string',
    num: 'number',
    bool: 'boolean',
  },
});

const tSafe = t.onDeepUndeclaredKey('delete');
const tStrict = t.onDeepUndeclaredKey('reject');

export const parseSafe = (data: unknown) => tSafe.assert(data);

export const parseStrict = (data: unknown) => tStrict.assert(data);

export const assertLoose = (data: unknown) => {
  if (t.allows(data)) return true;
  throw new Error('Invalid');
};

export const assertStrict = (data: unknown) => {
  if (tStrict.allows(data)) return true;
  throw new Error('Invalid');
};
