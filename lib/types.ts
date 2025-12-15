// =========================
// EMPLOYEES (UNCHANGED)
// =========================
export type Employee = {
    id: number;
    emp_number: string;
    name: string;
    title?: string | null;
    employee_type?: string | null;
    division_id?: number | null;
    department_id?: number | null;
    office_id?: number | null;
    current_project_id?: number | null;
  };
  
  // =========================
  // PROJECTS (UNCHANGED)
  // =========================
  export type Project = {
    id: number;
    project_number: string;
    name: string;
    budget?: number | null;
    start_date?: string | null;
    end_date?: string | null;
    department_id?: number | null;
    manager_employee_id?: number | null;
  };
  
  // =========================
  // PROJECT TEAM (NEW)
  // =========================
  export type ProjectTeamMember = {
    id: number;
    project_id: number;
    employee_id: number;
    role: string;
    hours_worked: number;
    is_active: boolean;
  };
  
  // =========================
  // PROJECT STATS (FIXED + BACKWARD SAFE)
  // =========================
  /**
   * Backend now returns:
   * {
   *   project_id,
   *   employee_count,
   *   total_person_hours
   * }
   *
   * We keep old keys OPTIONAL so nothing breaks.
   */
  export type ProjectStats = {
    project_id?: number;
    employee_count?: number;
    total_person_hours?: number;
  
    // legacy (safe to keep)
    employees?: number;
    total_hours?: number;
  };
  
  // =========================
  // MILESTONES (EXTENDED, SAFE)
  // =========================
  export type Milestone = {
    id: number;
    project_id: number;
    title: string;
    details?: string | null;
    status: string; // TODO | IN_PROGRESS | DONE
  };
  
  // =========================
  // PAYROLL (UNCHANGED)
  // =========================
  export type PayrollRecord = {
    id: number;
    employee_id: number;
    month: string;
    gross: number;
    federal: number;
    state: number;
    other: number;
    net: number;
  };
  