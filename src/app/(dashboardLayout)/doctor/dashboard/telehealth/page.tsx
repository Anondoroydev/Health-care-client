import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMyAppointments } from "@/services/patient/appointment.service";
import { IAppointment } from "@/types/appointments.interface";
import { ArrowRight, CalendarDays, Video } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const formatDate = (value?: string) => value
  ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(value))
  : "Time not available";

export default async function DoctorTelehealthPage() {
  const result = await getMyAppointments("limit=100&sortBy=createdAt&sortOrder=desc");
  const appointments = (result?.success && Array.isArray(result.data) ? result.data : []) as IAppointment[];
  const inProgress = appointments.filter((appointment) => appointment.status === "INPROGRESS");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-sm font-medium text-emerald-700">Doctor portal</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Telehealth</h1><p className="mt-2 text-sm text-slate-500">Review appointments currently marked in progress.</p></div>
        <Button asChild variant="outline" className="border-slate-200 bg-white"><Link href="/doctor/dashboard/appointments">All appointments<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
      </div>

      <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div><CardTitle className="text-base text-slate-900">Active consultations</CardTitle><CardDescription className="mt-1">{inProgress.length} appointment{inProgress.length === 1 ? "" : "s"} currently in progress</CardDescription></div>
          <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><Video className="h-5 w-5" /></span>
        </CardHeader>
        <CardContent className="space-y-3">
          {inProgress.length ? inProgress.map((appointment) => (
            <div key={appointment.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3 sm:flex-nowrap">
              <Avatar className="h-10 w-10"><AvatarImage src={appointment.patient?.profilePhoto || undefined} alt="" /><AvatarFallback className="bg-emerald-50 text-xs font-semibold text-emerald-700">{appointment.patient?.name?.slice(0, 1) || "P"}</AvatarFallback></Avatar>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{appointment.patient?.name || "Patient"}</p><p className="text-xs text-slate-500">{formatDate(appointment.schedule?.startDateTime)}</p></div>
              <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">In progress</Badge>
              <span className="w-full text-xs text-slate-400 sm:w-auto">Video provider not connected</span>
            </div>
          )) : <div className="flex flex-col items-center rounded-xl bg-slate-50 px-5 py-12 text-center"><Video className="h-8 w-8 text-slate-400" /><p className="mt-3 text-sm font-semibold text-slate-700">No active consultations</p><p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">Start an appointment from the patient queue. A video-call provider is not configured in the current backend.</p><Button asChild className="mt-4 bg-emerald-600 text-white hover:bg-emerald-700"><Link href="/doctor/dashboard/appointments"><CalendarDays className="mr-2 h-4 w-4" />Open appointments</Link></Button></div>}
        </CardContent>
      </Card>
    </div>
  );
}
