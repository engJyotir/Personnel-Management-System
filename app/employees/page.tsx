"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import { Employee } from "@/lib/types";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Modal from "@/components/Modal";
import Input from "@/components/Input";
import Select from "@/components/Select";
import Table from "@/components/Table";

type FormState = {
  emp_number: string;
  name: string;
  title: string;
  employee_type: string;
  division_id: number;
  department_id: string;
};

const emptyForm: FormState = {
  emp_number: "",
  name: "",
  title: "",
  employee_type: "SALARIED",
  division_id: 1,
  department_id: "",
};

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);

  // ----------------------------
  // LOAD EMPLOYEES
  // ----------------------------
  async function load() {
    setLoading(true);
    setErr(null);
    try {
      const res = await api.get("/employees/");
      setEmployees(res.data);
    } catch (e: any) {
      setErr(e?.message ?? "Failed to load employees");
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
  async function createEmployee() {
    setErr(null);
    try {
      const payload = {
        emp_number: form.emp_number,
        name: form.name,
        title: form.title || null,
        employee_type: form.employee_type,
        division_id: Number(form.division_id),
        department_id: form.department_id ? Number(form.department_id) : null,
      };
      await api.post("/employees/", payload);
      setOpen(false);
      setForm(emptyForm);
      await load();
    } catch (e: any) {
      setErr(e?.response?.data?.detail ?? e?.message ?? "Create failed");
    }
  }

  // ----------------------------
  // UPDATE
  // ----------------------------
  async function updateEmployee() {
    if (!editing) return;
    setErr(null);
    try {
      const payload = {
        name: form.name,
        title: form.title || null,
        department_id: form.department_id ? Number(form.department_id) : null,
      };
      await api.put(`/employees/${editing.id}`, payload);
      setOpen(false);
      setEditing(null);
      setForm(emptyForm);
      await load();
    } catch (e: any) {
      setErr(e?.response?.data?.detail ?? e?.message ?? "Update failed");
    }
  }

  // ----------------------------
  // DELETE (IMPROVED ERROR VISIBILITY)
  // ----------------------------
  async function deleteEmployee(emp: Employee) {
    if (!confirm(`Delete employee ${emp.name}?`)) return;
    try {
      await api.delete(`/employees/${emp.id}`);
      await load();
    } catch (e: any) {
      alert(
        e?.response?.data?.detail ??
        e?.message ??
        "Delete failed due to existing references (projects, payroll, etc.)"
      );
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

  function openEdit(emp: Employee) {
    setEditing(emp);
    setForm({
      emp_number: emp.emp_number,
      name: emp.name,
      title: emp.title ?? "",
      employee_type: emp.employee_type!,
      division_id: emp.division_id!,
      department_id: emp.department_id ? String(emp.department_id) : "",
    });
    setOpen(true);
  }

  // ----------------------------
  // TABLE COLUMNS
  // ----------------------------
  const cols = useMemo(() => ([
    { key: "id", header: "ID" },
    { key: "emp_number", header: "Emp #" },
    { key: "name", header: "Name" },
    { key: "title", header: "Title" },
    {
      key: "employee_type",
      header: "Type",
      render: (r: Employee) => (
        <span className="badge">{r.employee_type ?? "—"}</span>
      ),
    },
    { key: "division_id", header: "Division" },
    { key: "department_id", header: "Department" },
    {
      key: "actions",
      header: "Actions",
      render: (r: Employee) => (
        <div className="row" style={{ gap: 8 }}>
          <Button size="sm" onClick={() => openEdit(r)}>Edit</Button>
          <Button size="sm" variant="danger" onClick={() => deleteEmployee(r)}>
            Delete
          </Button>
        </div>
      ),
    },
  ]), []);

  return (
    <div>
      <h1 className="h1">Employees</h1>
      <p className="sub">Create, edit, and delete employees.</p>

      <Card
        title="Employee Directory"
        subtitle={loading ? "Loading..." : `${employees.length} employees`}
        right={<Button onClick={openCreate}>+ Add Employee</Button>}
      >
        {err && <div className="toast">⚠️ {err}</div>}
        <Table columns={cols} rows={employees} />
      </Card>

      <Modal
        open={open}
        title={editing ? "Edit Employee" : "Add Employee"}
        onClose={() => setOpen(false)}
      >
        <div className="grid2">
          {!editing && (
            <div>
              <div className="muted">Employee Number</div>
              <Input
                value={form.emp_number}
                onChange={(e) => setForm({ ...form, emp_number: e.target.value })}
              />
            </div>
          )}

          <div>
            <div className="muted">Name</div>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <div className="muted">Title</div>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          {!editing && (
            <div>
              <div className="muted">Employee Type</div>
              <Select
                value={form.employee_type}
                onChange={(e) =>
                  setForm({ ...form, employee_type: e.target.value })
                }
              >
                <option value="SALARIED">SALARIED</option>
                <option value="HOURLY">HOURLY</option>
              </Select>
            </div>
          )}

          <div>
            <div className="muted">Department ID (optional)</div>
            <Input
              value={form.department_id}
              onChange={(e) =>
                setForm({ ...form, department_id: e.target.value })
              }
            />
          </div>
        </div>

        <div className="row" style={{ justifyContent: "flex-end", marginTop: 16 }}>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={editing ? updateEmployee : createEmployee}
            disabled={!form.name}
          >
            {editing ? "Update" : "Create"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
