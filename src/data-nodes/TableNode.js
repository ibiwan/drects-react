import { isArray, isObject, isString } from '../util/types.js'

export class TableNode {
  constructor(columns, rows) {
    console.log({ columns, rows })
    if (!isArray(columns)) {
      throw new Error('Columns must be an array')
    }
    columns.forEach((column) => {
      if (!isString(column)) {
        throw new Error('Each column must be a string')
      }
    })
    if (!isArray(rows)) {
      throw new Error('Rows must be an array')
    }
    rows.forEach((row) => {
      if (!isObject(row)) {
        throw new Error('Each row must be an object')
      }
    })

    this.columns = columns
    this.rows = rows
  }
}
