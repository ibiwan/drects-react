import { getScalarType } from '../util/types.js';

export class ScalarNode {
  constructor(value) {
    this.type = getScalarType(value);
    this.value = value;
  }
}
