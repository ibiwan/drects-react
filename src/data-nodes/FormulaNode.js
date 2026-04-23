import { isFormula } from '../util/types.js'

export class FormulaNode {
  constructor(formula) {
    if (!isFormula(formula)) {
      throw new Error('FormulaNode value must be a formula string starting with "="')
    }
    this.formula = formula
    this.value = null
  }
}
