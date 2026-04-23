import { getComponentForNode } from "../../dispatch.js";

export const TableComponent = ({ node }) => {
  const { columns, rows } = node;
  return (
    <div>
      <div>TableComponent</div>
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((col) => {
                const value = row[col];
                const C = getComponentForNode(value);
                return (
                  <td key={col}>
                    <C node={value} />
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
