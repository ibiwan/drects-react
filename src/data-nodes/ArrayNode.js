import { isArray } from '../util/types.js'

export class ArrayNode {
  constructor(value) {
    if (!isArray(value)) {
      throw new Error('Value must be an array')
    }
    this.value = value
  }
  map(fn) {
    return this.value.map(fn)
  }
}
