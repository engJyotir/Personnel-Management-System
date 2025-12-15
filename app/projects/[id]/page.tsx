"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import {
  Milestone,
  ProjectStats,
  ProjectTeamMember,
  Employee,
} from "@/lib/types";

import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import Table from "@/components/Table";
import Modal from "@/components/Modal";

export default function ProjectDetail() {
  const params = useParams();
  const router = useRouter();

  const rawId = params?.id;
  const projectId =
    typeof rawId === "string" && !isNaN(Number(rawId))
      ? Number(rawId)
      : null;

  const [stats, setStats] = useState<ProjectStats | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [team, setTeam] = useState<ProjectTeamMember[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const [mTitle, setMTitle] = useState("");
  const [mStatus, setMStatus] = useState("TODO");

  const [openTeam, setOpenTeam] = useState(false);
  const [teamForm, setTeamForm] = useState({
    employee_id: "",
    role: "",
    hours_worked: "0",
  });

  async function loadAll(pid: number) {
    setErr(null);
    try {
      const [s, ms, t, e] = await Promise.all([
        api.get(`/projects/${pid}/stats`),
        api.get(`/projects/${pid}/milestones`),
        api.get(`/projects/${pid}/team`),
        api.get("/employees"),
      ]);
      setStats(s.data);
      setMilestones(ms.data);
      setTeam(t.data);
      setEmployees(e.data);
    } catch (e: any) {
      setErr(e?.response?.data?.detail ?? "Failed to load project");
    }
  }

  useEffect(() => {
    if (projectId) loadAll(projectId);
  }, [projectId]);

  async function addMilestone() {
    if (!projectId) return;
    await api.post(`/projects/${projectId}/milestones`, {
      title: mTitle,
      status: mStatus,
    });
    setMTitle("");
    setMStatus("TODO");
    loadAll(projectId);
  }

  async function addTeamMember() {
    if (!projectId) return;
    await api.post(`/projects/${projectId}/team`, {
      employee_id: Number(teamForm.employee_id),
      role: teamForm.role,
      hours_worked: Number(teamForm.hours_worked),
    });
    setOpenTeam(false);
    setTeamForm({ employee_id: "", role: "", hours_worked: "0" });
    loadAll(projectId);
  }

  if (!projectId) {
    return (
      <Card title="Invalid Project">
        <Button onClick={() => router.push("/projects")}>
          Back to Projects
        </Button>
      </Card>
    );
  }

  return (
    <div>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <div>
          <h1 className="h1">Project #{projectId}</h1>
          <p className="sub">Statistics, team, and milestone tracking</p>
        </div>
        <a className="navLink" href="/projects">
          ← Back to Projects
        </a>
      </div>

      {err && <div className="toast">⚠️ {err}</div>}

      {/* STATISTICS */}
      <Card title="Project Statistics">
        <div className="row">
          <span className="badge">
            Employees: <b>{stats?.employee_count ?? "—"}</b>
          </span>
          <span className="badge">
            Total Hours: <b>{stats?.total_person_hours ?? "—"}</b>
          </span>
        </div>
      </Card>

      <div className="spacer" />

      {/* TEAM */}
      <Card
        title="Project Team"
        right={<Button onClick={() => setOpenTeam(true)}>+ Add Member</Button>}
      >
        <Table
          columns={[
            { key: "employee_id", header: "Employee ID" },
            { key: "role", header: "Role" },
            { key: "hours_worked", header: "Hours" },
          ]}
          rows={team}
        />
      </Card>

      <Modal open={openTeam} title="Add Team Member" onClose={() => setOpenTeam(false)}>
        <Select
          value={teamForm.employee_id}
          onChange={(e) =>
            setTeamForm({ ...teamForm, employee_id: e.target.value })
          }
        >
          <option value="">Select employee</option>
          {employees.map(e => (
            <option key={e.id} value={e.id}>
              {e.emp_number} – {e.name}
            </option>
          ))}
        </Select>

        <Input
          placeholder="Role"
          value={teamForm.role}
          onChange={(e) =>
            setTeamForm({ ...teamForm, role: e.target.value })
          }
        />

        <Button onClick={addTeamMember}>Add</Button>
      </Modal>

      <div className="spacer" />

      {/* ADD MILESTONE */}
      <Card title="Add Milestone">
        <Input
          value={mTitle}
          onChange={(e) => setMTitle(e.target.value)}
          placeholder="Design database schema"
        />
        <Select value={mStatus} onChange={(e) => setMStatus(e.target.value)}>
          <option value="TODO">TODO</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="DONE">DONE</option>
        </Select>
        <Button onClick={addMilestone}>Add Milestone</Button>
      </Card>

      <div className="spacer" />

      {/* MILESTONES LIST */}
      <Card title="Milestones">
        <Table
          columns={[
            { key: "id", header: "ID" },
            { key: "title", header: "Title" },
            { key: "status", header: "Status" },
          ]}
          rows={milestones}
        />
      </Card>
    </div>
  );
}
