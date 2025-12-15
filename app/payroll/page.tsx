"use client";

import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api";
import { PayrollRecord } from "@/lib/types";
import { toMonthStartISO } from "@/lib/dates";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Table from "@/components/Table";

export default function PayrollPage() {
  const [month, setMonth] = useState(toMonthStartISO(new Date()));
  const [records, setRecords] = useState<PayrollRecord[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // ----------------------------
  // LOAD PAYROLL RECORDS (NEW)
  // ----------------------------
  async function loadRecords(m: string) {
    try {
      const res = await api.get(`/payroll/records/?month=${m}`);
      setRecords(res.data);
    } catch (e: any) {
      // if no records yet, we just show empty table
      setRecords([]);
    }
  }

  // ----------------------------
  // RUN PAYROLL (UPDATED)
  // ----------------------------
  async function runPayroll() {
    setBusy(true);
    setErr(null);
    try {
      await api.post(`/payroll/run?month=${month}`);
      await loadRecords(month); // ✅ fetch records after run
      setErr("✅ Payroll run completed.");
    } catch (e: any) {
      setErr(e?.response?.data?.detail ?? e?.message ?? "Payroll run failed");
    } finally {
      setBusy(false);
    }
  }

  // ----------------------------
  // AUTO LOAD WHEN MONTH CHANGES
  // ----------------------------
  useEffect(() => {
    loadRecords(month);
  }, [month]);

  const cols = useMemo(() => ([
    { key: "employee_id", header: "Employee" },
    { key: "gross", header: "Gross" },
    { key: "federal", header: "Federal (10%)" },
    { key: "state", header: "State (5%)" },
    { key: "other", header: "Other (3%)" },
    { key: "net", header: "Net" },
  ]), []);

  return (
    <div>
      <h1 className="h1">Payroll</h1>
      <p className="sub">Run monthly payroll (stores tax history in SQL).</p>

      {err && <div className="toast">{err}</div>}

      <Card
        title="Run Payroll"
        subtitle="Uses fixed tax rates: 10% federal, 5% state, 3% other"
      >
        <div className="row">
          <div style={{ minWidth: 220 }}>
            <div className="muted" style={{ marginBottom: 6 }}>
              Payroll Month
            </div>
            <Input
              type="date"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            />
            <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>
              Use the <b>1st day</b> of the month (YYYY-MM-01).
            </div>
          </div>

          <div style={{ flex: 1 }} />

          <Button onClick={runPayroll} disabled={busy}>
            {busy ? "Running..." : "Run Payroll"}
          </Button>
        </div>
      </Card>

      <div className="spacer" />

      <Card
        title="Payroll Records"
        subtitle="Payroll history fetched from SQL"
      >
        <Table columns={cols} rows={records} />
      </Card>
    </div>
  );
}
