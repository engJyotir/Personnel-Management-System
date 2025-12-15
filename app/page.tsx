import Card from "@/components/Card";

export default function Home() {
  return (
    <div>
      <h1 className="h1">Personnel + Project Management</h1>
      <p className="sub">
        This app demonstrates a normalized SQL-backed system with HR/Payroll and Project Management workflows.
      </p>

      <div className="grid2">
        <Card
          title="HR & Payroll"
          subtitle="Create employees, run payroll, and keep monthly tax history."
        >
          <div className="muted">
            Go to <b>Employees</b> → add a few employees → then <b>Payroll</b> → Run payroll for a month.
          </div>
        </Card>

        <Card
          title="Project Management"
          subtitle="Create projects, view stats, and track milestones."
        >
          <div className="muted">
            Go to <b>Projects</b> → create a project → open it → view stats + add milestones.
          </div>
        </Card>
      </div>
    </div>
  );
}
