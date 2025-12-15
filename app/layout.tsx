import "./globals.css";

export const metadata = {
  title: "CS631 Personnel System",
  description: "HR + Project Management (FastAPI + Postgres + Next.js)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <div className="nav">
            <div className="navLeft">
              <div className="brand">CS631 Personnel</div>
              <span className="badge">FastAPI • Postgres • Next.js</span>
            </div>
            <div className="navLinks">
              <a className="navLink" href="/">Home</a>
              <a className="navLink" href="/employees">Employees</a>
              <a className="navLink" href="/projects">Projects</a>
              <a className="navLink" href="/payroll">Payroll</a>
            </div>
          </div>

          {children}
          <div className="spacer" />
          <div className="muted" style={{ fontSize: 12, padding: "10px 2px" }}>
            Tip: Backend Swagger is at <span style={{ color: "var(--text)" }}>http://127.0.0.1:8000/docs</span>
          </div>
        </div>
      </body>
    </html>
  );
}
