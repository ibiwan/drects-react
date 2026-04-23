export const isObject = (value) => {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export const isArray = (value) => {
  return Array.isArray(value)
}

export const isString = (value) => {
  return typeof value === 'string' && !value.startsWith('=')
}

export const isFormula = (value) => {
  return typeof value === 'string' && value.startsWith('=')
}

export const isNumber = (value) => {
  return typeof value === 'number'
}

export const isBoolean = (value) => {
  return typeof value === 'boolean'
}

export const isFunction = (value) => {
  return typeof value === 'function'
}

export const isNull = (value) => {
  return value === null
}

export const isUndefined = (value) => {
  return value === undefined
}

export const isScalar = (value) => {
  return (
    isString(value) ||
    isNumber(value) ||
    isBoolean(value) ||
    isNull(value) ||
    isUndefined(value)
  )
}

export const getScalarType = (value) => {
  if (isString(value)) return 'string';
  if (isNumber(value)) return 'number';
  if (isBoolean(value)) return 'boolean';
  if (isNull(value)) return 'null';
  if (isUndefined(value)) return 'undefined';
  throw new Error('Value is not a scalar');
}

