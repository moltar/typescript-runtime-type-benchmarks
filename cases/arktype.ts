import { type } from 'arktype';
import { createCase } from '../benchmarks';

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

createCase('arktype', 'parseSafe', () => {
  return data => tSafe.assert(data);
});

createCase('arktype', 'parseStrict', () => {
  return data => tStrict.assert(data);
});

createCase('arktype', 'assertLoose', () => {
  return data => {
    if (t.allows(data)) return true;
    throw new Error('Invalid');
  };
});

createCase('arktype', 'assertStrict', () => {
  return data => {
    if (tStrict.allows(data)) return true;
    throw new Error('Invalid');
  };
});
