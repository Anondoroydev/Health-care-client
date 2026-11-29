import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IAppointment } from "@/types/appointments.interface";
import { IDoctor } from "@/types/doctor.interface";
import { IAdminDashboardMeta, IBarChartData } from "@/types/meta.interface";
import { ISpecialty } from "@/types/specialities.interface";
import {
  Activity,
  ArrowRight,
  BedDouble,
  Building2,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  FileText,
  ReceiptText,
  ShieldAlert,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

interface AdminPortalDashboardProps {
  adminName: string;
  meta: IAdminDashboardMeta | null;
  doctors: IDoctor[];
  appointments: IAppointment[];
  departments: ISpecialty[];
}

const formatMoney = (amount: number) => `৳${amount.toLocaleString("en-BD", { maximumFractionDigits: 0 })}`;
const formatDate = (value?: string) => value
  ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(new Date(value))
  : "Date not available";

function HospitalIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 210 175" className="absolute bottom-0 right-0 h-40 w-44 sm:h-44 sm:w-48">
      <circle cx="115" cy="110" r="70" fill="#D1FAE5" />
      <path d="M36 156h151" stroke="#A7F3D0" strokeWidth="8" strokeLinecap="round" />
      <path d="M61 153V78h91v75H61Z" fill="#fff" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M85 78V49h43v29" fill="#ECFDF5" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M99 54h15m-7-7v15" stroke="#10B981" strokeWidth="5" strokeLinecap="round" />
      <path d="M75 91h14v14H75zm26 0h14v14h-14zm26 0h14v14h-14zM75 114h14v14H75zm52 0h14v14h-14z" fill="#BBF7D0" />
      <path d="M99 126h17v27H99z" fill="#10B981" />
      <path d="M37 152c2-17 11-27 23-27 11 0 19 8 21 22m91 5c1-15 9-23 19-23 10 0 16 8 18 23" fill="#0F766E" />
      <circle cx="60" cy="116" r="9" fill="#D6A17D" /><path d="M51 115c0-10 5-15 12-15 8 0 11 6 10 14-6-1-11-4-13-8-1 4-4 7-9 9Z" fill="#1E293B" />
      <path d="M48 130h24l6 22H44l4-22Z" fill="#0F766E" /><path d="m57 136 5 5 5-5" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="177" cy="91" r="8" fill="#D6A17D" /><path d="M169 91c1-9 5-13 10-13 7 0 9 6 8 12-3-1-6-3-8-6-2 3-5 5-10 7Z" fill="#334155" />
    </svg>
  );
}

function Metric({ icon: Icon, label, value, detail }: { icon: LucideIcon; label: string; value: string | number; detail: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-white/80 p-3">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500"><Icon className="h-3.5 w-3.5 text-emerald-600" />{label}</div>
      <p className="mt-2 text-xl font-bold tracking-tight text-slate-900">{value}</p>
      <p className="mt-0.5 truncate text-[11px] text-slate-400">{detail}</p>
    </div>
  );
}

function TrendChart({ data }: { data: IBarChartData[] }) {
  const chartData = data.slice(-7);
  const values = chartData.map((item) => Number(item.count) || 0);
  const max = Math.max(...values, 1);
  const points = values.map((value, index) => {
    const x = chartData.length < 2 ? 50 : 8 + (index / (chartData.length - 1)) * 84;
    const y = 54 - (value / max) * 42;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
      <div className="mb-1 flex items-center justify-between"><p className="text-xs font-semibold text-slate-700">Monthly appointment trend</p><span className="flex items-center gap-1 text-[11px] text-emerald-700"><Activity className="h-3 w-3" />API data</span></div>
      {chartData.length ? (
        <svg role="img" aria-label="Monthly appointment trend" viewBox="0 0 100 62" preserveAspectRatio="none" className="h-[82px] w-full overflow-visible">
          {[14, 34, 54].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="2 2" />)}
          <polyline points={points} fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          {values.map((value, index) => {
            const x = chartData.length < 2 ? 50 : 8 + (index / (chartData.length - 1)) * 84;
            const y = 54 - (value / max) * 42;
            return <circle key={`${chartData[index].month}-${index}`} cx={x} cy={y} r="1.8" fill="#fff" stroke="#10B981" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />;
          })}
        </svg>
      ) : <div className="flex h-[82px] items-center justify-center text-xs text-slate-400">No monthly trend data</div>}
      <div className="flex justify-between gap-2 overflow-hidden text-[10px] text-slate-400">
        {chartData.map((item, index) => <span key={`${item.month}-${index}`} className="truncate">{new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(new Date(item.month))}</span>)}
      </div>
    </div>
  );
}

function RevenueAnalytics({ meta }: { meta: IAdminDashboardMeta | null }) {
  const monthly = meta?.barChartData ?? [];
  const bars = monthly.slice(-6);
  const maxCount = Math.max(...bars.map((item) => Number(item.count) || 0), 1);
  const revenue = Number(meta?.totalRevenue?._sum?.amount ?? 0);
  return (
    <Card id="revenue" className="scroll-mt-24 rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div><CardTitle className="text-base font-semibold text-slate-900">Revenue &amp; Claims Analytics</CardTitle><CardDescription className="mt-1">Financial totals and monthly activity</CardDescription></div>
        <span className="rounded-lg bg-emerald-50 p-2 text-emerald-700"><CircleDollarSign className="h-4 w-4" /></span>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-3">
          <div className="flex items-end justify-between rounded-xl bg-[#112A2E] p-4 text-white">
            <div><p className="text-xs font-medium text-emerald-100">Total recorded revenue</p><p className="mt-1 text-2xl font-bold tracking-tight">{formatMoney(revenue)}</p><p className="mt-1 text-[11px] text-slate-300">All-time payment total from API</p></div>
            <span className="mb-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-slate-200">{meta?.paymentCount ?? "—"} records</span>
          </div>
          <TrendChart data={monthly} />
        </div>
        <div className="rounded-xl border border-slate-100 p-3">
          <div className="flex items-center justify-between"><p className="text-xs font-semibold text-slate-700">Monthly appointments</p><span className="text-[11px] text-slate-400">Last 6 months</span></div>
          {bars.length ? <div className="mt-4 flex h-[168px] items-end justify-around gap-2 border-b border-l border-slate-100 px-2 pb-0">
            {bars.map((item, index) => {
              const count = Number(item.count) || 0;
              const height = Math.max((count / maxCount) * 126, count ? 8 : 2);
              return <div key={`${item.month}-${index}`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
                <span className="text-[10px] font-medium text-slate-500">{count}</span>
                <div title={`${count} appointments`} className="w-full max-w-7 rounded-t-md bg-emerald-500 shadow-[0_3px_10px_rgba(16,185,129,0.18)]" style={{ height: `${height}px` }} />
                <span className="mb-1 max-w-full truncate text-[10px] text-slate-400">{new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" }).format(new Date(item.month))}</span>
              </div>;
            })}
          </div> : <div className="mt-4 flex h-[168px] items-center justify-center rounded-lg bg-slate-50 text-xs text-slate-400">No monthly records</div>}
          <div className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 px-2.5 py-2 text-[11px] leading-4 text-amber-800"><ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />Claims breakdown is not available in the current API.</div>
        </div>
      </CardContent>
    </Card>
  );
}

function OccupancyCard({ departments }: { departments: ISpecialty[] }) {
  return (
    <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div><CardTitle className="text-base font-semibold text-slate-900">Bed Occupancy &amp; Ward Status</CardTitle><CardDescription className="mt-1">Hospital capacity and department workload</CardDescription></div>
        <BedDouble className="h-4 w-4 text-emerald-600" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-3">
          <div className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" role="img" aria-label="Illustrative bed occupancy gauge, 84 percent"><circle cx="50" cy="50" r="39" fill="none" stroke="#E2E8F0" strokeWidth="10" /><circle cx="50" cy="50" r="39" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" strokeDasharray="206 245" /></svg>
            <div className="absolute text-center"><p className="text-lg font-bold text-slate-800">84%</p><p className="text-[9px] uppercase tracking-wide text-slate-400">occupancy</p></div>
          </div>
          <div className="min-w-0"><p className="text-sm font-semibold text-slate-800">Illustrative occupancy</p><p className="mt-1 text-xs leading-5 text-slate-500">84% is the requested visual value. Live bed and ward utilization needs a backend endpoint.</p><Badge className="mt-2 border-0 bg-amber-100 text-amber-800 hover:bg-amber-100">Sample · not live</Badge></div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between"><p className="text-xs font-semibold text-slate-700">Ward status</p><span className="text-[10px] text-slate-400">Live capacity unavailable</span></div>
          <div className="space-y-2.5 rounded-xl border border-slate-100 p-3">
            {["Occupied beds", "Available beds"].map((label) => <div key={label}>
              <div className="mb-1 flex justify-between text-[11px]"><span className="text-slate-500">{label}</span><span className="text-slate-400">—</span></div>
              <div className="h-1.5 rounded-full bg-slate-100" />
            </div>)}
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between"><p className="text-xs font-semibold text-slate-700">Department workloads</p><Link href="/admin/dashboard/specialities-management" className="text-[11px] font-medium text-emerald-700 hover:text-emerald-800">Manage departments</Link></div>
          {departments.length ? <div className="space-y-2.5">
            {departments.slice(0, 4).map((department) => <div key={department.id}>
              <div className="mb-1 flex justify-between gap-2 text-xs"><span className="truncate text-slate-600">{department.title}</span><span className="shrink-0 text-slate-400">Workload unavailable</span></div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-full rounded-full bg-[repeating-linear-gradient(135deg,#e2e8f0_0px,#e2e8f0_4px,#f8fafc_4px,#f8fafc_8px)]" /></div>
            </div>)}
          </div> : <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">No department records available.</p>}
        </div>
      </CardContent>
    </Card>
  );
}

function DoctorRoster({ doctors }: { doctors: IDoctor[] }) {
  return (
    <Card id="doctors-roster" className="scroll-mt-24 rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div><CardTitle className="text-base font-semibold text-slate-900">Doctor &amp; Staff Roster</CardTitle><CardDescription className="mt-1">Recently added doctors</CardDescription></div>
        <Button asChild variant="ghost" size="sm" className="h-8 px-2 text-xs text-emerald-700 hover:bg-emerald-50"><Link href="/admin/dashboard/doctors-management">View all<ArrowRight className="ml-1 h-3.5 w-3.5" /></Link></Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[360px] text-left">
            <thead><tr className="border-b border-slate-100 text-[10px] uppercase tracking-wide text-slate-400"><th className="pb-2 font-medium">Doctor</th><th className="pb-2 font-medium">Department</th><th className="pb-2 text-right font-medium">Status</th></tr></thead>
            <tbody>
              {doctors.slice(0, 5).map((doctor) => {
                const specialty = doctor.doctorSpecialties?.[0]?.specialities?.title || doctor.designation || "Unassigned";
                return <tr key={doctor.id || doctor.email} className="border-b border-slate-50 last:border-0">
                  <td className="py-2.5 pr-2"><div className="flex min-w-0 items-center gap-2"><Avatar className="h-8 w-8"><AvatarImage src={typeof doctor.profilePhoto === "string" ? doctor.profilePhoto : undefined} alt="" /><AvatarFallback className="bg-emerald-50 text-[11px] font-semibold text-emerald-700">{doctor.name?.slice(0, 1) || "D"}</AvatarFallback></Avatar><div className="min-w-0"><p className="max-w-[130px] truncate text-xs font-semibold text-slate-800">Dr. {doctor.name}</p><p className="max-w-[130px] truncate text-[10px] text-slate-400">{doctor.email}</p></div></div></td>
                  <td className="max-w-[92px] truncate py-2.5 pr-2 text-xs text-slate-500">{specialty}</td>
                  <td className="py-2.5 text-right"><Badge className="border-0 bg-emerald-50 px-2 text-[10px] text-emerald-700 hover:bg-emerald-50">Listed</Badge></td>
                </tr>;
              })}
              {!doctors.length && <tr><td colSpan={3} className="py-8 text-center text-xs text-slate-500">No doctor records available.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] text-slate-500"><Users className="h-3.5 w-3.5 text-slate-400" />Non-doctor staff roster is not available in this API.</div>
      </CardContent>
    </Card>
  );
}

function SystemActivity({ appointments, adminName }: { appointments: IAppointment[]; adminName: string }) {
  return (
    <Card id="settings" className="scroll-mt-24 rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div><CardTitle className="text-base font-semibold text-slate-900">Recent System Alerts &amp; Approvals</CardTitle><CardDescription className="mt-1">Recent appointment activity</CardDescription></div>
        <span className="rounded-lg bg-amber-50 p-2 text-amber-700"><ShieldAlert className="h-4 w-4" /></span>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {appointments.slice(0, 3).map((appointment) => <div key={appointment.id} className="flex items-center gap-2.5 rounded-xl border border-slate-100 p-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><CalendarDays className="h-4 w-4" /></span>
          <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-800">Appointment {String(appointment.status).toLowerCase()}</p><p className="truncate text-[10px] text-slate-400">{appointment.patient?.name || "Patient"} · {formatDate(appointment.schedule?.startDateTime)}</p></div>
          <Badge className="border-0 bg-slate-100 text-[10px] text-slate-600 hover:bg-slate-100">Activity</Badge>
        </div>)}
        {!appointments.length && <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">No recent appointment activity.</p>}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2"><span className="rounded-md bg-white p-1.5 text-slate-500 shadow-sm"><FileText className="h-4 w-4" /></span><span className="text-xs font-semibold text-slate-700">PDF reports</span></div>
            <p className="mt-2 text-[10px] leading-4 text-slate-500">No downloadable system reports in API.</p>
          </div>
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2"><span className="rounded-md bg-white p-1.5 text-slate-500 shadow-sm"><ReceiptText className="h-4 w-4" /></span><span className="text-xs font-semibold text-slate-700">Receipts</span></div>
            <p className="mt-2 text-[10px] leading-4 text-slate-500">Receipt files are not returned by API.</p>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-800"><span className="flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" />Approval workflow is not connected</span><span className="font-medium">Admin: {adminName}</span></div>
      </CardContent>
    </Card>
  );
}

export default function AdminPortalDashboard({ adminName, meta, doctors, appointments, departments }: AdminPortalDashboardProps) {
  const revenue = Number(meta?.totalRevenue?._sum?.amount ?? 0);
  return (
    <div className="grid grid-cols-1 gap-4 bg-[#EEF2F6] md:grid-cols-2 xl:grid-cols-12">
      <Card className="relative min-h-[300px] overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm xl:col-span-4">
        <div aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-50" />
        <CardContent className="relative flex min-h-[300px] flex-col justify-between overflow-hidden p-5 sm:p-6">
          <div className="relative z-10 max-w-[72%]">
            <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50"><Building2 className="mr-1 h-3 w-3" />Hospital administration</Badge>
            <h1 className="mt-3 text-2xl font-bold leading-tight text-slate-900">Hospital System Overview</h1>
            <p className="mt-1.5 text-sm leading-5 text-slate-500">Welcome back, {adminName}. A snapshot of your care network.</p>
          </div>
          <HospitalIllustration />
          <div className="relative z-10 mt-5 grid max-w-[78%] grid-cols-2 gap-2.5">
            <Metric icon={Users} label="Patients" value={meta?.patientCount ?? "—"} detail="Registered records" />
            <Metric icon={Stethoscope} label="Doctors" value={meta?.doctorCount ?? "—"} detail="Active directory" />
            <Metric icon={CalendarDays} label="Appointments" value={meta?.appointmentCount ?? "—"} detail="All recorded" />
            <Metric icon={CircleDollarSign} label="Revenue" value={formatMoney(revenue)} detail={`${meta?.paymentCount ?? "—"} payment records`} />
          </div>
        </CardContent>
      </Card>

      <div className="xl:col-span-8"><RevenueAnalytics meta={meta} /></div>
      <div className="xl:col-span-4"><OccupancyCard departments={departments} /></div>
      <div className="xl:col-span-4"><DoctorRoster doctors={doctors} /></div>
      <div className="xl:col-span-4"><SystemActivity appointments={appointments} adminName={adminName} /></div>
    </div>
  );
}
