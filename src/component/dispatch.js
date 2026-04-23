import {
  ArrayNode,
  ObjectNode,
  FormulaNode,
  TableNode,
  ScalarNode,
} from "@data";

import {
  ArrayComponent,
  ObjectComponent,
  FormulaComponent,
  TableComponent,
  ScalarComponent,
  Null
} from "@tree";

export const getComponentForNode = (node) => {
  console.log({ node })
  switch (true) {
    case node instanceof ArrayNode:
      return ArrayComponent;
    case node instanceof ObjectNode:
      return ObjectComponent;
    case node instanceof FormulaNode:
      return FormulaComponent;
    case node instanceof TableNode:
      return TableComponent;
    case node instanceof ScalarNode:
      return ScalarComponent;
    default:
      return Null;
  }
};
