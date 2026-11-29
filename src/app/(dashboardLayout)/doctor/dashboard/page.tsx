import { AppointmentPieChart } from "@/components/shared/AppointmentPieChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardMetaData } from "@/services/meta/dashboard.service";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getDoctorOwnSchedules } from "@/services/doctor/doctorScedule.services";
import { getMyAppointments } from "@/services/patient/appointment.service";
import { IAppointment } from "@/types/appointments.interface";
import { IDoctorDashboardMeta } from "@/types/meta.interface";
import { IDoctorSchedule } from "@/types/schedule.interface";
import { ArrowRight, CalendarDays, Clock3, FilePlus2, Users } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const formatDateTime = (value?: string) => value
  ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(value))
  : "Time not available";

const DoctorDashboardPage = async () => {
  const [user, metaResult, appointmentResult, scheduleResult] = await Promise.all([
    getUserInfo(),
    getDashboardMetaData(),
    getMyAppointments("limit=10&sortBy=createdAt&sortOrder=desc"),
    getDoctorOwnSchedules("limit=6&sortBy=createdAt&sortOrder=desc"),
  ]);
  const meta = (metaResult?.success ? metaResult.data : null) as IDoctorDashboardMeta | null;
  const appointments = (appointmentResult?.success && Array.isArray(appointmentResult.data) ? appointmentResult.data : []) as IAppointment[];
  const schedules = (scheduleResult?.success && Array.isArray(scheduleResult.data) ? scheduleResult.data : []) as IDoctorSchedule[];
  const upcoming = appointments
    .filter((item) => item.status === "SCHEDULED" && new Date(item.schedule?.startDateTime || 0).getTime() >= Date.now())
    .sort((a, b) => new Date(a.schedule!.startDateTime).getTime() - new Date(b.schedule!.startDateTime).getTime());
  const upcomingSlots = schedules
    .filter((item) => item.schedule?.startDateTime && new Date(item.schedule.startDateTime).getTime() >= Date.now())
    .sort((a, b) => new Date(a.schedule?.startDateTime || 0).getTime() - new Date(b.schedule?.startDateTime || 0).getTime())
    .slice(0, 4);
  const revenue = Number(meta?.totalRevenue?._sum?.amount || 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Doctor portal</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Practice overview</h1>
          <p className="mt-2 text-sm text-slate-500">Welcome back, Dr. {user?.name || "Doctor"}. Here is your current appointment and practice activity.</p>
        </div>
        <Button asChild className="w-fit bg-emerald-500 text-white hover:bg-emerald-600"><Link href="/doctor/dashboard/appointments">Open appointment queue<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
      </div>

      <section className="grid gap-5 xl:grid-cols-3" aria-label="Doctor dashboard overview">
        <Card className="relative min-h-56 overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <div aria-hidden="true" className="absolute -right-10 -top-12 h-52 w-52 rounded-full bg-emerald-50" />
          <CardContent className="relative flex h-full min-h-56 flex-col justify-between p-6">
            <div>
              <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Your practice</Badge>
              <h2 className="mt-4 text-2xl font-bold text-slate-900">Dr. {user?.name || "Doctor"}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Review your appointment queue, manage your schedule, and keep patient care moving.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge className="border-0 bg-slate-100 text-slate-700 hover:bg-slate-100"><CalendarDays className="mr-1 h-3.5 w-3.5" />{meta?.appointmentCount ?? 0} appointments</Badge>
              <Badge className="border-0 bg-slate-100 text-slate-700 hover:bg-slate-100"><Users className="mr-1 h-3.5 w-3.5" />{meta?.patientCount ?? 0} patients</Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="min-h-56 rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
            <div><CardTitle className="text-base text-slate-900">Next patients</CardTitle><CardDescription className="mt-1">Scheduled appointments</CardDescription></div>
            <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><CalendarDays className="h-5 w-5" /></span>
          </CardHeader>
          <CardContent className="space-y-2">
            {upcoming.length ? upcoming.slice(0, 3).map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3">
                <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800">{appointment.patient?.name || "Patient"}</p><p className="mt-1 truncate text-xs text-slate-500">{formatDateTime(appointment.schedule?.startDateTime)}</p></div>
                <Badge className="border-0 bg-amber-50 text-amber-700 hover:bg-amber-50">Scheduled</Badge>
              </div>
            )) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No upcoming scheduled appointments.</p>}
            <Button asChild variant="link" className="h-auto p-0 pt-1 text-emerald-700"><Link href="/doctor/dashboard/appointments">Manage appointments<ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </CardContent>
        </Card>

        <Card className="min-h-56 rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader><CardTitle className="text-base text-slate-900">Practice summary</CardTitle><CardDescription>Current totals from your account</CardDescription></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Patient reviews</p><p className="mt-2 text-2xl font-bold text-slate-900">{meta?.reviewCount ?? 0}</p></div>
            <div className="rounded-xl bg-slate-50 p-4"><p className="text-xs text-slate-500">Recorded revenue</p><p className="mt-2 text-xl font-bold text-slate-900">৳{revenue.toLocaleString("en-BD")}</p></div>
            <div className="col-span-2 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800"><Clock3 className="h-4 w-4 shrink-0" />Figures reflect records currently available in the system.</div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-5 lg:grid-cols-3" aria-label="Practice tools and activity">
        <div className="lg:col-span-2"><AppointmentPieChart data={meta?.formattedAppointmentStatusDistribution || []} title="Appointment status" description="A breakdown of your recorded appointments" /></div>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div><CardTitle className="text-base text-slate-900">My schedule</CardTitle><CardDescription className="mt-1">Upcoming assigned slots</CardDescription></div>
            <Clock3 className="h-5 w-5 text-emerald-600" />
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingSlots.length ? upcomingSlots.map((slot) => (
              <div key={slot.scheduleId} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3">
                <div><p className="text-sm font-semibold text-slate-800">{formatDateTime(slot.schedule?.startDateTime)}</p><p className="mt-1 text-xs text-slate-500">{slot.isBooked ? "Booked" : "Available"}</p></div>
                <Badge className={slot.isBooked ? "border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50" : "border-0 bg-slate-100 text-slate-600 hover:bg-slate-100"}>{slot.isBooked ? "Booked" : "Open"}</Badge>
              </div>
            )) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No upcoming schedule slots found.</p>}
            <Button asChild variant="link" className="h-auto p-0 pt-1 text-emerald-700"><Link href="/doctor/dashboard/my-schedules">Manage schedule<ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm lg:col-span-3">
          <CardHeader><CardTitle className="text-base text-slate-900">Care tools</CardTitle><CardDescription>Quick access to supported doctor workflows</CardDescription></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            <Link href="/doctor/dashboard/appointments" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/50"><span className="rounded-lg bg-emerald-50 p-2 text-emerald-700"><CalendarDays className="h-5 w-5" /></span><span><span className="block text-sm font-semibold text-slate-900">Appointment queue</span><span className="block text-xs text-slate-500">Review patients and appointment status</span></span><ArrowRight className="ml-auto h-4 w-4 text-slate-400" /></Link>
            <Link href="/doctor/dashboard/prescriptions" className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:border-emerald-300 hover:bg-emerald-50/50"><span className="rounded-lg bg-emerald-50 p-2 text-emerald-700"><FilePlus2 className="h-5 w-5" /></span><span><span className="block text-sm font-semibold text-slate-900">E-prescriptions</span><span className="block text-xs text-slate-500">Create prescriptions for completed visits</span></span><ArrowRight className="ml-auto h-4 w-4 text-slate-400" /></Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default DoctorDashboardPage;
