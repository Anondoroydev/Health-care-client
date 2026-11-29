import { AppointmentBarChart } from "@/components/shared/AppointmentBarChart";
import { AppointmentPieChart } from "@/components/shared/AppointmentPieChart";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAppointments } from "@/services/admin/appoitmentsManagement";
import { getDoctors } from "@/services/admin/doctorManagement";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getDashboardMetaData } from "@/services/meta/dashboard.service";
import { IAppointment } from "@/types/appointments.interface";
import { IDoctor } from "@/types/doctor.interface";
import { IAdminDashboardMeta } from "@/types/meta.interface";
import { ArrowRight, CalendarDays, CircleDollarSign, Stethoscope, Users } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const formatDateTime = (value?: string) => value
  ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(value))
  : "Time not available";

const AdminDashboardPage = async () => {
  const [user, metaResult, appointmentResult, doctorResult] = await Promise.all([
    getUserInfo(),
    getDashboardMetaData(),
    getAppointments("limit=5&sortBy=createdAt&sortOrder=desc"),
    getDoctors("limit=5&sortBy=createdAt&sortOrder=desc"),
  ]);
  const meta = (metaResult?.success ? metaResult.data : null) as IAdminDashboardMeta | null;
  const appointments = (appointmentResult?.success && Array.isArray(appointmentResult.data) ? appointmentResult.data : []) as IAppointment[];
  const doctors = (doctorResult?.success && Array.isArray(doctorResult.data) ? doctorResult.data : []) as IDoctor[];
  const revenue = Number(meta?.totalRevenue?._sum?.amount || 0);
  const quickLinks = [
    { label: "Doctors & staff", href: "/admin/dashboard/doctors-management", icon: Stethoscope },
    { label: "Patients", href: "/admin/dashboard/patients-management", icon: Users },
    { label: "Schedules", href: "/admin/dashboard/schedules-management", icon: CalendarDays },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Hospital administration</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">System overview</h1>
          <p className="mt-2 text-sm text-slate-500">Welcome back, {user?.name || "Administrator"}. Current activity from your healthcare platform.</p>
        </div>
        <Button asChild variant="outline" className="w-fit border-slate-200 bg-white"><Link href="/admin/dashboard/appointments-management">Manage appointments<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
      </div>

      <section className="grid gap-5 xl:grid-cols-3" aria-label="Administration overview">
        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-base text-slate-900">Hospital system overview</CardTitle>
            <CardDescription>Current totals from the API</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4"><span className="flex items-center gap-2 text-sm text-slate-600"><Users className="h-4 w-4 text-emerald-600" />Patients</span><strong className="text-xl text-slate-900">{meta?.patientCount ?? "—"}</strong></div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4"><span className="flex items-center gap-2 text-sm text-slate-600"><Stethoscope className="h-4 w-4 text-emerald-600" />Doctors</span><strong className="text-xl text-slate-900">{meta?.doctorCount ?? "—"}</strong></div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4"><span className="flex items-center gap-2 text-sm text-slate-600"><CalendarDays className="h-4 w-4 text-emerald-600" />Appointments</span><strong className="text-xl text-slate-900">{meta?.appointmentCount ?? "—"}</strong></div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-base text-slate-900">Revenue recorded</CardTitle>
            <CardDescription>Completed payments recorded by the API</CardDescription>
          </CardHeader>
          <CardContent className="flex min-h-52 flex-col justify-between">
            <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4">
              <span className="rounded-xl bg-emerald-100 p-3 text-emerald-700"><CircleDollarSign className="h-6 w-6" /></span>
              <div><p className="text-xs font-medium uppercase tracking-wide text-emerald-800">Total recorded revenue</p><p className="mt-1 text-3xl font-bold text-slate-900">৳{revenue.toLocaleString("en-BD")}</p></div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-100 p-3"><p className="text-xs text-slate-500">Payment records</p><p className="mt-1 text-xl font-semibold text-slate-900">{meta?.paymentCount ?? "—"}</p></div>
              {meta?.adminCount !== undefined && <div className="rounded-xl border border-slate-100 p-3"><p className="text-xs text-slate-500">Administrators</p><p className="mt-1 text-xl font-semibold text-slate-900">{meta.adminCount}</p></div>}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader><CardTitle className="text-base text-slate-900">Quick access</CardTitle><CardDescription>Manage records supported by the API</CardDescription></CardHeader>
          <CardContent className="grid gap-2">
            {quickLinks.map(({ label, href, icon: Icon }) => (
              <Link key={href} href={href} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 text-sm font-medium text-slate-700 transition-colors hover:border-emerald-200 hover:bg-emerald-50/60">
                <Icon className="h-4 w-4 text-emerald-600" />{label}<ArrowRight className="ml-auto h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-5 xl:grid-cols-2" aria-label="Analytics">
        <div className="overflow-hidden rounded-2xl [&>div]:rounded-2xl [&>div]:border-slate-200/80 [&>div]:shadow-sm">
          <AppointmentBarChart data={meta?.barChartData || []} />
        </div>
        <div className="overflow-hidden rounded-2xl [&>div]:rounded-2xl [&>div]:border-slate-200/80 [&>div]:shadow-sm">
          <AppointmentPieChart data={meta?.pieCharData || []} title="Appointment status" description="Current appointment status distribution" />
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2" aria-label="Recent system activity">
        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0"><div><CardTitle className="text-base text-slate-900">Doctor roster</CardTitle><CardDescription className="mt-1">Recently added doctor records</CardDescription></div><Button asChild variant="link" className="text-emerald-700"><Link href="/admin/dashboard/doctors-management">View all</Link></Button></CardHeader>
          <CardContent className="space-y-2">
            {doctors.length ? doctors.slice(0, 5).map((doctor) => (
              <div key={doctor.id || doctor.email} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <Avatar className="h-10 w-10"><AvatarImage src={typeof doctor.profilePhoto === "string" ? doctor.profilePhoto : undefined} alt="" /><AvatarFallback className="bg-emerald-50 font-semibold text-emerald-700">{doctor.name?.slice(0, 1) || "D"}</AvatarFallback></Avatar>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-900">Dr. {doctor.name}</p><p className="truncate text-xs text-slate-500">{doctor.designation || doctor.qualification || "Doctor"}</p></div>
                <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Listed</Badge>
              </div>
            )) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No doctor records available.</p>}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0"><div><CardTitle className="text-base text-slate-900">Recent appointments</CardTitle><CardDescription className="mt-1">Latest appointment records</CardDescription></div><Button asChild variant="link" className="text-emerald-700"><Link href="/admin/dashboard/appointments-management">View all</Link></Button></CardHeader>
          <CardContent className="space-y-2">
            {appointments.length ? appointments.slice(0, 5).map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3">
                <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-900">{appointment.patient?.name || "Patient"} <span className="font-normal text-slate-400">with</span> Dr. {appointment.doctor?.name || "Doctor"}</p><p className="mt-1 truncate text-xs text-slate-500">{formatDateTime(appointment.schedule?.startDateTime)}</p></div>
                <Badge className={appointment.status === "COMPLETED" ? "border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50" : appointment.status === "CANCELED" ? "border-0 bg-rose-50 text-rose-700 hover:bg-rose-50" : "border-0 bg-amber-50 text-amber-700 hover:bg-amber-50"}>{String(appointment.status || "Unknown").replaceAll("_", " ")}</Badge>
              </div>
            )) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No appointment records available.</p>}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default AdminDashboardPage;
