"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import { Project, Employee } from "@/lib/types";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Modal from "@/components/Modal";
import Input from "@/components/Input";
import Select from "@/components/Select";
import Table from "@/components/Table";

type FormState = {
  project_number: string;
  name: string;
  budget: string;
  department_id: string;
  manager_employee_id: string;
  start_date: string;
  end_date: string;
};

const emptyForm: FormState = {
  project_number: "",
  name: "",
  budget: "10000",
  department_id: "1",
  manager_employee_id: "",
  start_date: "",
  end_date: "",
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);

  // ----------------------------
  // LOAD PROJECTS + EMPLOYEES
  // ----------------------------
  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const [p, e] = await Promise.all([
        api.get("/projects"),
        api.get("/employees"),
      ]);
      setProjects(p.data);
      setEmployees(e.data);
    } catch (e: any) {
      setErr(e?.message ?? "Failed to load data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  // ----------------------------
  // CREATE
  // ----------------------------
  async function createProject() {
    setErr(null);
    try {
      await api.post("/projects", {
        project_number: form.project_number,
        name: form.name,
        budget: Number(form.budget || 0),
        department_id: Number(form.department_id),
        manager_employee_id: Number(form.manager_employee_id),
        start_date: form.start_date || null,
        end_date: form.end_date || null,
      });
      setOpen(false);
      setForm(emptyForm);
      await load();
    } catch (e: any) {
      setErr(e?.response?.data?.detail ?? "Create failed");
    }
  }

  // ----------------------------
  // UPDATE
  // ----------------------------
  async function updateProject() {
    if (!editing) return;
    setErr(null);
    try {
      await api.put(`/projects/${editing.id}`, {
        name: form.name,
        budget: Number(form.budget || 0),
        department_id: Number(form.department_id),
        manager_employee_id: Number(form.manager_employee_id),
        start_date: form.start_date || null,
        end_date: form.end_date || null,
      });
      setOpen(false);
      setEditing(null);
      setForm(emptyForm);
      await load();
    } catch (e: any) {
      setErr(e?.response?.data?.detail ?? "Update failed");
    }
  }

  // ----------------------------
  // DELETE
  // ----------------------------
  async function deleteProject(p: Project) {
    if (!confirm(`Delete project ${p.name}?`)) return;
    try {
      await api.delete(`/projects/${p.id}`);
      await load();
    } catch {
      alert("Delete failed (project may have assigned employees)");
    }
  }

  // ----------------------------
  // OPEN MODALS
  // ----------------------------
  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setOpen(true);
  }

  function openEdit(p: Project) {
    setEditing(p);
    setForm({
      project_number: p.project_number,
      name: p.name,
      budget: String(p.budget ?? ""),
      department_id: String(p.department_id),
      manager_employee_id: String(p.manager_employee_id),
      start_date: p.start_date ?? "",
      end_date: p.end_date ?? "",
    });
    setOpen(true);
  }

  // ----------------------------
  // TABLE COLUMNS (FIXED NAVIGATION)
  // ----------------------------
  const cols = useMemo(
    () => [
      { key: "id", header: "ID" },
      { key: "project_number", header: "Project #" },
      {
        key: "name",
        header: "Name",
        render: (r: Project) => (
          <Link
            href={`/projects/${r.id}`}
            className="navLink"
            style={{ fontWeight: 600 }}
          >
            {r.name}
          </Link>
        ),
      },
      { key: "budget", header: "Budget" },
      { key: "department_id", header: "Dept" },
      {
        key: "manager_employee_id",
        header: "Manager",
        render: (r: Project) => {
          const m = employees.find(e => e.id === r.manager_employee_id);
          return m ? `${m.name} (${m.emp_number})` : "—";
        },
      },
      {
        key: "actions",
        header: "Actions",
        render: (r: Project) => (
          <div className="row" style={{ gap: 8 }}>
            <Button size="sm" onClick={() => openEdit(r)}>
              Edit
            </Button>
            <Button
              size="sm"
              variant="danger"
              onClick={() => deleteProject(r)}
            >
              Delete
            </Button>
          </div>
        ),
      },
    ],
    [employees]
  );

  return (
    <div>
      <h1 className="h1">Projects</h1>
      <p className="sub">Create, edit, and manage projects.</p>

      <Card
        title="Projects"
        subtitle={loading ? "Loading..." : `${projects.length} projects`}
        right={<Button onClick={openCreate}>+ Create Project</Button>}
      >
        {err && <div className="toast">⚠️ {err}</div>}
        <Table columns={cols} rows={projects} />
      </Card>

      {/* CREATE / EDIT MODAL */}
      <Modal
        open={open}
        title={editing ? "Edit Project" : "Create Project"}
        onClose={() => setOpen(false)}
      >
        <div className="grid2">
          {!editing && (
            <div>
              <div className="muted">Project Number</div>
              <Input
                value={form.project_number}
                onChange={e =>
                  setForm({ ...form, project_number: e.target.value })
                }
              />
            </div>
          )}

          <div>
            <div className="muted">Name</div>
            <Input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <div className="muted">Budget</div>
            <Input
              value={form.budget}
              onChange={e => setForm({ ...form, budget: e.target.value })}
            />
          </div>

          <div>
            <div className="muted">Department ID</div>
            <Input
              value={form.department_id}
              onChange={e =>
                setForm({ ...form, department_id: e.target.value })
              }
            />
          </div>

          <div>
            <div className="muted">Project Manager</div>
            <Select
              value={form.manager_employee_id}
              onChange={e =>
                setForm({ ...form, manager_employee_id: e.target.value })
              }
            >
              <option value="">Select manager</option>
              {employees.map(e => (
                <option key={e.id} value={e.id}>
                  {e.name} ({e.emp_number})
                </option>
              ))}
            </Select>
          </div>

          <div>
            <div className="muted">Start Date</div>
            <Input
              type="date"
              value={form.start_date}
              onChange={e =>
                setForm({ ...form, start_date: e.target.value })
              }
            />
          </div>

          <div>
            <div className="muted">End Date</div>
            <Input
              type="date"
              value={form.end_date}
              onChange={e =>
                setForm({ ...form, end_date: e.target.value })
              }
            />
          </div>
        </div>

        <div className="row" style={{ justifyContent: "flex-end", marginTop: 16 }}>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={editing ? updateProject : createProject}
            disabled={!form.name || !form.manager_employee_id}
          >
            {editing ? "Update" : "Create"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
