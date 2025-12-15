export default function Card({
    title,
    subtitle,
    right,
    children,
  }: {
    title?: string;
    subtitle?: string;
    right?: React.ReactNode;
    children: React.ReactNode;
  }) {
    return (
      <div
        style={{
          border: "1px solid var(--border)",
          borderRadius: 18,
          background: "rgba(17,26,46,0.75)",
          padding: 16,
          backdropFilter: "blur(8px)",
        }}
      >
        {(title || right) && (
          <div className="row" style={{ justifyContent: "space-between" }}>
            <div>
              {title && <div style={{ fontWeight: 800, fontSize: 16 }}>{title}</div>}
              {subtitle && <div className="muted" style={{ marginTop: 4 }}>{subtitle}</div>}
            </div>
            {right}
          </div>
        )}
        {(title || right) && <hr className="hr" />}
        {children}
      </div>
    );
  }
  