import { getComponentForNode } from "../../dispatch.js";

export const ArrayComponent = ({ node }) => {
  return (
    <div>
      Array
      {node.map((childNode, index) => {
        const Component = getComponentForNode(childNode);
        return <Component key={index} node={childNode} />;
      })}
    </div>
  );
};
