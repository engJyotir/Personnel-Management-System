export default function Table({
    columns,
    rows,
    onRowClick,
  }: {
    columns: { key: string; header: string; render?: (row: any) => React.ReactNode }[];
    rows: any[];
    onRowClick?: (row: any) => void;
  }) {
    return (
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
          <thead>
            <tr>
              {columns.map((c) => (
                <th
                  key={c.key}
                  style={{
                    textAlign: "left",
                    fontSize: 12,
                    color: "var(--muted)",
                    padding: "10px 10px",
                    borderBottom: "1px solid var(--border)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr
                key={idx}
                onClick={() => onRowClick?.(r)}
                style={{
                  cursor: onRowClick ? "pointer" : "default",
                }}
              >
                {columns.map((c) => (
                  <td
                    key={c.key}
                    style={{
                      padding: "12px 10px",
                      borderBottom: "1px solid var(--border)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {c.render ? c.render(r) : String(r[c.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} style={{ padding: 14, color: "var(--muted)" }}>
                  No rows yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }
  