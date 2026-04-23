export const ScalarComponent = ({ node }) => {
  switch (node.type) {
    case "string":
      return <div>{node.value}</div>;
    case "number":
      return <div>{node.value}</div>;
    case "boolean":
      return <div>{node.value ? "true" : "false"}</div>;
    default:
      return <div>Unsupported scalar type: {node.type}</div>;
  }
};
