import { assert, isBoolean, isNumberPrimitive, isString, struct } from 'is-kit';
import { createCase } from '../benchmarks';

const rootFields = {
  number: isNumberPrimitive,
  negNumber: isNumberPrimitive,
  maxNumber: isNumberPrimitive,
  string: isString,
  longString: isString,
  boolean: isBoolean,
};

const nestedFields = {
  foo: isString,
  num: isNumberPrimitive,
  bool: isBoolean,
};

const dataTypeLoose = struct({
  ...rootFields,
  deeplyNested: struct(nestedFields),
});

const dataTypeStrict = struct(
  {
    ...rootFields,
    deeplyNested: struct(nestedFields, { exact: true }),
  },
  { exact: true },
);

createCase('is-kit', 'parseStrict', () => {
  return (data: unknown) => {
    assert(dataTypeStrict, data);
    return data;
  };
});

createCase('is-kit', 'assertStrict', () => {
  return data => {
    assert(dataTypeStrict, data);
    return true;
  };
});

createCase('is-kit', 'assertLoose', () => {
  return data => {
    assert(dataTypeLoose, data);
    return true;
  };
});
