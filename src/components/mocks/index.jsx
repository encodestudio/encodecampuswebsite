import { MockWindow, Phone } from "./frame.jsx";
import {
  AcademicsMock, AdmissionsMock, AttendanceMock, CommsMock, DashboardMock, FeesMock, GovernanceMock,
  HRMock, ParentApp, StudentMock, TableMock, TeacherApp, TimetableMock, TransportMock,
} from "./screens.jsx";

export { MockWindow, Phone, DashboardMock, ParentApp, TeacherApp, GovernanceMock };

const TITLES = {
  dashboard: "Overview", student: "Students", admissions: "Admissions", academics: "Academics",
  attendance: "Attendance", fees: "Fees", comms: "Communication", governance: "Governance",
  timetable: "Timetable", transport: "Transport", hr: "HR & Staff", table: "Records",
};

/** Render the product mock for a module (or explorer tab) by key. */
export function ProductMock({ kind, table, compact = true, className = "" }) {
  const body = {
    dashboard: <DashboardMock compact={compact} />,
    student: <StudentMock />,
    admissions: <AdmissionsMock />,
    academics: <AcademicsMock />,
    attendance: <AttendanceMock />,
    fees: <FeesMock />,
    comms: <CommsMock />,
    governance: <GovernanceMock />,
    timetable: <TimetableMock />,
    transport: <TransportMock />,
    hr: <HRMock />,
    table: table ? <TableMock table={table} /> : null,
  }[kind];
  if (!body) return null;
  return (
    <MockWindow title={`Encode Campus · ${TITLES[kind] || "Overview"}`} className={className}>
      {body}
    </MockWindow>
  );
}
