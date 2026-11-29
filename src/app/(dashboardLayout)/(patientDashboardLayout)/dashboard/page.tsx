import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDoctors } from "@/services/admin/doctorManagement";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getMyProfile } from "@/services/auth/auth.service";
import { getMyAppointments } from "@/services/patient/appointment.service";
import { getMyPrescriptions } from "@/services/patient/prescription.service";
import { getDashboardMetaData } from "@/services/meta/dashboard.service";
import { IAppointment } from "@/types/appointments.interface";
import { IDoctor } from "@/types/doctor.interface";
import { IMedicalReport, IPatientHealthData } from "@/types/patient.interface";
import { IPrescription } from "@/types/prescription.interface";
import { IPatientDashboardMeta } from "@/types/meta.interface";
import { ArrowRight, CalendarDays, ClipboardList, FileText, HeartPulse, Stethoscope } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

const formatDateTime = (value?: string) => value
  ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(value))
  : "Time not available";

type PatientProfile = { name?: string; patientHealthData?: IPatientHealthData | null; medicalReport?: IMedicalReport[] };

const PatientDashboardPage = async () => {
  const [user, profileResult, metaResult, appointmentResult, prescriptionResult, doctorResult] = await Promise.all([
    getUserInfo(),
    getMyProfile(),
    getDashboardMetaData(),
    getMyAppointments("limit=10&sortBy=createdAt&sortOrder=desc"),
    getMyPrescriptions("limit=4&sortBy=createdAt&sortOrder=desc"),
    getDoctors("limit=3&sortBy=averageRating&sortOrder=desc"),
  ]);

  const profile = (profileResult?.success ? profileResult.data : null) as PatientProfile | null;
  const stats = (metaResult?.success ? metaResult.data : null) as IPatientDashboardMeta | null;
  const appointments = (appointmentResult?.success && Array.isArray(appointmentResult.data) ? appointmentResult.data : []) as IAppointment[];
  const prescriptions = (prescriptionResult?.success && Array.isArray(prescriptionResult.data) ? prescriptionResult.data : []) as IPrescription[];
  const doctors = (doctorResult?.success && Array.isArray(doctorResult.data) ? doctorResult.data : []) as IDoctor[];
  const now = Date.now();
  const nextAppointment = appointments
    .filter((appointment) => appointment.status === "SCHEDULED" && new Date(appointment.schedule?.startDateTime || 0).getTime() >= now)
    .sort((a, b) => new Date(a.schedule!.startDateTime).getTime() - new Date(b.schedule!.startDateTime).getTime())[0];
  const healthData = profile?.patientHealthData;
  const reports = Array.isArray(profile?.medicalReport) ? profile.medicalReport.slice(0, 4) : [];
  const patientName = profile?.name || user?.name || "there";

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Patient portal</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Your care at a glance</h1>
          <p className="mt-2 text-sm text-slate-500">Your appointments, prescriptions, and health profile in one place.</p>
        </div>
        <Button asChild className="w-fit bg-emerald-500 text-white hover:bg-emerald-600">
          <Link href="/consultation"><Stethoscope className="mr-2 h-4 w-4" />Find a doctor</Link>
        </Button>
      </div>

      <section className="grid gap-5 xl:grid-cols-3" aria-label="Patient dashboard overview">
        <Card className="relative isolate min-h-56 overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm xl:col-span-1">
          <div aria-hidden="true" className="absolute -right-10 -top-12 -z-10 h-52 w-52 rounded-full bg-emerald-50" />
          <CardContent className="flex h-full min-h-56 flex-col justify-between p-6">
            <div>
              <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Welcome back</Badge>
              <h2 className="mt-4 max-w-xs text-2xl font-bold leading-tight text-slate-900">{patientName}</h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Keep your care on track with a clear view of your upcoming visits and records.</p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <HeartPulse className="h-4 w-4" /> Personal health dashboard
            </div>
          </CardContent>
        </Card>

        <Card className="min-h-56 rounded-2xl border-slate-200/80 bg-white shadow-sm xl:col-span-1">
          <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
            <div>
              <CardTitle className="text-base text-slate-900">Upcoming appointment</CardTitle>
              <CardDescription className="mt-1">Your next scheduled visit</CardDescription>
            </div>
            <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700"><CalendarDays className="h-5 w-5" /></span>
          </CardHeader>
          <CardContent>
            {nextAppointment ? (
              <>
                <div className="flex items-center gap-3">
                  <Avatar className="h-11 w-11">
                  <AvatarImage src={typeof nextAppointment.doctor?.profilePhoto === "string" ? nextAppointment.doctor.profilePhoto : undefined} alt="" />
                    <AvatarFallback className="bg-emerald-50 font-semibold text-emerald-700">{nextAppointment.doctor?.name?.slice(0, 1) || "D"}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">Dr. {nextAppointment.doctor?.name || "Doctor"}</p>
                    <p className="truncate text-sm text-slate-500">{nextAppointment.doctor?.designation || "Healthcare professional"}</p>
                  </div>
                </div>
                <Badge className="mt-4 border-0 bg-amber-50 text-amber-700 hover:bg-amber-50">{formatDateTime(nextAppointment.schedule?.startDateTime)}</Badge>
                <Button asChild className="mt-4 w-full bg-emerald-500 text-white hover:bg-emerald-600">
                  <Link href={`/dashboard/my-appointments/${nextAppointment.id}`}>View appointment<ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </>
            ) : (
              <div className="flex h-32 flex-col items-center justify-center text-center">
                <p className="text-sm font-medium text-slate-700">No upcoming appointment</p>
                <p className="mt-1 text-xs text-slate-500">Choose a doctor when you are ready to book.</p>
                <Button asChild variant="link" className="mt-2 text-emerald-700"><Link href="/consultation">Browse doctors<ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="min-h-56 rounded-2xl border-slate-200/80 bg-white shadow-sm xl:col-span-1">
          <CardHeader>
            <CardTitle className="text-base text-slate-900">Health profile</CardTitle>
            <CardDescription>Information saved to your patient record</CardDescription>
          </CardHeader>
          <CardContent>
            {healthData ? (
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">Blood group</p><p className="mt-1 font-semibold text-slate-900">{healthData.bloodGroup?.replaceAll("_", " ") || "Not recorded"}</p></div>
                <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">Height</p><p className="mt-1 font-semibold text-slate-900">{healthData.height || "Not recorded"}</p></div>
                <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">Weight</p><p className="mt-1 font-semibold text-slate-900">{healthData.weight || "Not recorded"}</p></div>
                <div className="rounded-xl bg-slate-50 p-3"><p className="text-xs text-slate-500">Appointments</p><p className="mt-1 font-semibold text-slate-900">{stats?.appointmentCount ?? 0}</p></div>
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                Your health details have not been added to your profile yet.
                <Button asChild variant="link" className="mt-1 h-auto p-0 text-emerald-700"><Link href="/my-profile">Update profile</Link></Button>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-5 lg:grid-cols-3" aria-label="Patient records and care options">
        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div><CardTitle className="text-base text-slate-900">Recent prescriptions</CardTitle><CardDescription className="mt-1">From your completed visits</CardDescription></div>
            <ClipboardList className="h-5 w-5 text-emerald-600" />
          </CardHeader>
          <CardContent className="space-y-3">
            {prescriptions.length ? prescriptions.slice(0, 3).map((prescription) => (
              <div key={prescription.id} className="rounded-xl border border-slate-100 p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-800">Dr. {prescription.doctor?.name || "Your doctor"}</p>
                  <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Issued</Badge>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">{prescription.instructions}</p>
              </div>
            )) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No prescriptions available yet.</p>}
            <Button asChild variant="link" className="h-auto p-0 text-emerald-700"><Link href="/dashboard/my-prescriptions">All prescriptions<ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div><CardTitle className="text-base text-slate-900">Medical reports</CardTitle><CardDescription className="mt-1">Files in your patient record</CardDescription></div>
            <FileText className="h-5 w-5 text-emerald-600" />
          </CardHeader>
          <CardContent className="space-y-3">
            {reports.length ? reports.map((report) => (
              <div key={report.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3">
                <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800">{report.reportName}</p><p className="mt-1 text-xs text-slate-500">{formatDateTime(report.createdAt)}</p></div>
                <Button asChild size="sm" variant="outline" className="shrink-0 border-slate-200">
                  <a href={report.reportLink} target="_blank" rel="noreferrer">Open</a>
                </Button>
              </div>
            )) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No medical reports have been added to your record.</p>}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader><CardTitle className="text-base text-slate-900">Doctors to explore</CardTitle><CardDescription>Available professionals from the directory</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            {doctors.length ? doctors.slice(0, 3).map((doctor, index) => {
              const specialty = doctor.doctorSpecialties?.[0]?.specialities?.title || doctor.designation || "General care";
              return (
                <Link key={doctor.id} href={`/consultation/doctor/${doctor.id}`} className={`flex items-center gap-3 rounded-xl p-3 transition-colors ${index === 0 ? "bg-emerald-500 text-white" : "border border-slate-100 hover:bg-slate-50"}`}>
                  <Avatar className="h-10 w-10"><AvatarImage src={typeof doctor.profilePhoto === "string" ? doctor.profilePhoto : undefined} alt="" /><AvatarFallback className={index === 0 ? "bg-white/20 text-white" : "bg-emerald-50 text-emerald-700"}>{doctor.name?.slice(0, 1) || "D"}</AvatarFallback></Avatar>
                  <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">Dr. {doctor.name}</span><span className={`block truncate text-xs ${index === 0 ? "text-emerald-50" : "text-slate-500"}`}>{specialty}</span></span>
                  <span className="shrink-0 text-xs font-medium">{doctor.averageRating ? `★ ${Number(doctor.averageRating).toFixed(1)}` : "View"}</span>
                </Link>
              );
            }) : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">The doctor directory is unavailable right now.</p>}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default PatientDashboardPage;
