import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMyAppointments } from "@/services/patient/appointment.service";
import { IAppointment } from "@/types/appointments.interface";
import { ArrowRight, CalendarDays, Users } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const formatDate = (value?: string) => value
  ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(new Date(value))
  : "Not available";

export default async function DoctorPatientsPage() {
  const result = await getMyAppointments("limit=100&sortBy=createdAt&sortOrder=desc");
  const appointments = (result?.success && Array.isArray(result.data) ? result.data : []) as IAppointment[];
  const patients = new Map<string, { appointment: IAppointment; count: number; lastVisit: number }>();

  for (const appointment of appointments) {
    if (!appointment.patient) continue;
    const patientId = appointment.patientId || appointment.patient.id || appointment.patient.email;
    const visitTime = Date.parse(appointment.schedule?.startDateTime || appointment.createdAt || "") || 0;
    const existing = patients.get(patientId);
    if (existing) {
      existing.count += 1;
      if (visitTime > existing.lastVisit) {
        existing.lastVisit = visitTime;
        existing.appointment = appointment;
      }
    } else {
      patients.set(patientId, { appointment, count: 1, lastVisit: visitTime });
    }
  }

  const patientRows = [...patients.values()].sort((a, b) => b.lastVisit - a.lastVisit);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-sm font-medium text-emerald-700">Doctor portal</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">My Patients</h1><p className="mt-2 text-sm text-slate-500">Patients from appointments assigned to your account.</p></div>
        <Button asChild className="bg-emerald-600 text-white hover:bg-emerald-700"><Link href="/doctor/dashboard/appointments">Appointments<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
      </div>

      <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div><CardTitle className="text-base text-slate-900">Patient directory</CardTitle><CardDescription className="mt-1">{patientRows.length} patients in the retrieved appointment records</CardDescription></div>
          <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><Users className="h-5 w-5" /></span>
        </CardHeader>
        <CardContent>
          {patientRows.length ? <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead><tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400"><th className="pb-3 font-medium">Patient</th><th className="pb-3 font-medium">Appointments</th><th className="pb-3 font-medium">Latest appointment</th><th className="pb-3 text-right font-medium">Status</th></tr></thead>
              <tbody>{patientRows.map(({ appointment, count, lastVisit }) => {
                const patient = appointment.patient!;
                return <tr key={appointment.patientId || patient.id || patient.email} className="border-b border-slate-50 last:border-0">
                  <td className="py-3 pr-3"><div className="flex items-center gap-3"><Avatar className="h-9 w-9"><AvatarImage src={patient.profilePhoto || undefined} alt="" /><AvatarFallback className="bg-emerald-50 text-xs font-semibold text-emerald-700">{patient.name?.slice(0, 1) || "P"}</AvatarFallback></Avatar><div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800">{patient.name}</p><p className="truncate text-xs text-slate-500">{patient.email}</p></div></div></td>
                  <td className="py-3 text-sm text-slate-600">{count}</td>
                  <td className="py-3 text-sm text-slate-600">{lastVisit ? formatDate(new Date(lastVisit).toISOString()) : "Not available"}</td>
                  <td className="py-3 text-right"><Badge className="border-0 bg-slate-100 text-slate-600 hover:bg-slate-100">{appointment.status.replaceAll("_", " ")}</Badge></td>
                </tr>;
              })}</tbody>
            </table>
          </div> : <div className="flex flex-col items-center rounded-xl bg-slate-50 px-5 py-12 text-center"><CalendarDays className="h-8 w-8 text-slate-400" /><p className="mt-3 text-sm font-semibold text-slate-700">No patients found yet</p><p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">The directory is populated from appointments returned by your backend.</p></div>}
        </CardContent>
      </Card>
    </div>
  );
}
