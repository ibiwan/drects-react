
import { ArrayNode, ObjectNode, ScalarNode } from "@data";
import { TableNode } from '../../data-nodes/TableNode.js';
import { FormulaNode } from '../../data-nodes/FormulaNode.js';

export const useApp = () => {
  const doc = new ObjectNode({
    name: new ScalarNode('Postern'),
    classes: new ArrayNode([
      new ObjectNode({
        name: new ScalarNode('Warrior'),
        level: new ScalarNode(10),
      }),
      new ObjectNode({
        name: new ScalarNode('Mage'),
        level: new ScalarNode(5),
      }),
    ]),
    abilities: new TableNode(
      ['Ability', 'Total', 'Mod'],
      [
        { Ability: new ScalarNode('Strength'), Total: new ScalarNode(18), Mod: new FormulaNode('=floor(div(add(../Total, -10), 2))') },
        { Ability: new ScalarNode('Dexterity'), Total: new ScalarNode(14), Mod: new FormulaNode('=floor(div(add(../Total, -10), 2))') },
        { Ability: new ScalarNode('Constitution'), Total: new ScalarNode(16), Mod: new FormulaNode('=floor(div(add(../Total, -10), 2))') },
        { Ability: new ScalarNode('Intelligence'), Total: new ScalarNode(12), Mod: new FormulaNode('=floor(div(add(../Total, -10), 2))') },
        { Ability: new ScalarNode('Wisdom'), Total: new ScalarNode(8), Mod: new FormulaNode('=floor(div(add(../Total, -10), 2))') },
        { Ability: new ScalarNode('Charisma'), Total: new ScalarNode(10), Mod: new FormulaNode('=floor(div(add(../Total, -10), 2))') },
      ],
    ),
  });

  console.log({ doc })

  return { doc }
}
