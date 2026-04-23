import { useApp } from "./useApp.js";
import "./App.css";

import { getComponentForNode } from "../dispatch.js";

function App() {
  const { doc } = useApp();

  const Component = getComponentForNode(doc);
  return (
    <div>
      Component:
      <Component node={doc} />
    </div>
  );
}

export default App;
