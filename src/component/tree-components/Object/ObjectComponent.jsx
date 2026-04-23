import { getComponentForNode } from "../../dispatch.js";

export const ObjectComponent = ({ node }) => {
  return (
    <div>
      ObjectComponent
      {node.kvMap((key, value) => {
        const Component = getComponentForNode(value);
        return (
          <div key={key}>
            {key}:
            <Component node={value} />
          </div>
        );
      })}
    </div>
  );
};
