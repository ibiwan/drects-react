import { isObject } from '../util/types.js'

export class ObjectNode {
  constructor(value) {
    if (!isObject(value)) {
      throw new Error('ObjectNode value must be an object')
    }
    this.value = value
  }
  kvMap(fn) {
    return Object.entries(this.value).map(([key, value]) => fn(key, value))
  }
}
