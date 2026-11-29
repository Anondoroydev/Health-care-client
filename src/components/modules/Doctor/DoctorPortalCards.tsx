"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createPrescription } from "@/services/patient/prescription.service";
import { changeAppointmentStatus } from "@/services/patient/appointment.service";
import { IAppointment } from "@/types/appointments.interface";
import { IDoctorDashboardMeta } from "@/types/meta.interface";
import { IDoctorSchedule } from "@/types/schedule.interface";
import { Activity, ArrowUpRight, CalendarDays, Check, Clock3, FileText, LoaderCircle, Play, Video } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState, useTransition } from "react";
import { toast } from "sonner";

type QueueFilter = "SCHEDULED" | "INPROGRESS";

interface DoctorPortalCardsProps {
  doctorName: string;
  stats: IDoctorDashboardMeta | null;
  appointments: IAppointment[];
  schedules: IDoctorSchedule[];
}

const getAppointmentDate = (value?: string) => value
  ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dhaka" }).format(new Date(value))
  : "Time not set";

const isTodayDhaka = (value?: string) => {
  if (!value) return false;
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(value));
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return date === today;
};

function DoctorIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 170" className="absolute bottom-0 right-1 h-40 w-40 sm:h-44 sm:w-44">
      <circle cx="95" cy="96" r="66" fill="#D1FAE5" />
      <path d="M43 161c5-34 22-52 48-52s44 18 49 52H43Z" fill="#fff" />
      <path d="M69 116c6 7 14 11 23 11s18-4 24-11l13 45H54l15-45Z" fill="#10B981" />
      <path d="m83 126 9 10 9-10-9-8-9 8Z" fill="#fff" />
      <path d="M83 137h18l-3 24H86l-3-24Z" fill="#E2E8F0" />
      <path d="M74 84c0-19 9-31 21-31 13 0 22 12 22 31 0 18-10 31-22 31-12 0-21-13-21-31Z" fill="#D6A17D" />
      <path d="M73 80c-3-20 7-34 23-34 17 0 25 11 24 32-6-3-11-9-14-16-7 8-18 13-33 14Z" fill="#1E293B" />
      <path d="M66 80c2-23 12-39 31-39 18 0 30 14 29 38l-7-1c0-16-8-26-22-26-14 0-23 10-24 28h-7Z" fill="#0F172A" />
      <path d="M70 119c-12 5-18 14-20 27m69-27c11 5 17 14 20 27" fill="none" stroke="#D6A17D" strokeWidth="9" strokeLinecap="round" />
      <path d="M49 135c9-5 17-4 23 3l-4 8c-8 2-14 0-21-4l2-7Zm92 0c-9-5-17-4-23 3l4 8c8 2 14 0 21-4l-2-7Z" fill="#D6A17D" />
      <rect x="119" y="115" width="24" height="32" rx="3" fill="#fff" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M131 122v17m-7-8h14" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
      <circle cx="83" cy="85" r="1.8" fill="#0F172A" />
      <circle cx="105" cy="85" r="1.8" fill="#0F172A" />
      <path d="M86 98c4 3 9 3 13 0" fill="none" stroke="#9A5E4A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function PatientQueue({ appointments }: { appointments: IAppointment[] }) {
  const [filter, setFilter] = useState<QueueFilter>("SCHEDULED");
  const [startingId, setStartingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const queue = useMemo(() => appointments
    .filter((appointment) => appointment.status === filter && isTodayDhaka(appointment.schedule?.startDateTime))
    .sort((a, b) => new Date(a.schedule?.startDateTime || 0).getTime() - new Date(b.schedule?.startDateTime || 0).getTime()), [appointments, filter]);
  const selected = queue[0];

  const startConsultation = () => {
    if (!selected) return;
    setStartingId(selected.id);
    startTransition(async () => {
      const result = await changeAppointmentStatus(selected.id, "INPROGRESS");
      if (result.success) {
        toast.success(`Consultation started for ${selected.patient?.name || "patient"}`);
        router.refresh();
      } else {
        toast.error(result.message || "Could not start this consultation");
      }
      setStartingId(null);
    });
  };

  return (
    <Card className="flex min-h-[250px] flex-col rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
        <div><CardTitle className="text-base font-semibold text-slate-900">Today’s Patient Queue</CardTitle><CardDescription className="mt-1">Appointments from your schedule</CardDescription></div>
        <Link href="/doctor/dashboard/appointments" aria-label="Open all appointments" className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"><ArrowUpRight className="h-4 w-4" /></Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <div className="flex gap-2" role="tablist" aria-label="Filter patient queue">
          {(["SCHEDULED", "INPROGRESS"] as const).map((status) => (
            <button key={status} type="button" role="tab" aria-selected={filter === status} onClick={() => setFilter(status)} className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${filter === status ? "bg-emerald-500 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
              {status === "SCHEDULED" ? "Awaiting" : "In Progress"}
            </button>
          ))}
          <span className="ml-auto self-center text-xs text-slate-400">{queue.length} {queue.length === 1 ? "patient" : "patients"}</span>
        </div>

        {queue.length ? (
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
            {queue.slice(0, 3).map((appointment) => (
              <div key={appointment.id} className={`flex items-center gap-3 rounded-xl border p-2.5 ${appointment.id === selected?.id ? "border-emerald-200 bg-emerald-50/70" : "border-slate-100 bg-white"}`}>
                <Avatar className="h-9 w-9"><AvatarImage src={appointment.patient?.profilePhoto || undefined} alt="" /><AvatarFallback className="bg-slate-100 text-xs font-semibold text-slate-600">{appointment.patient?.name?.slice(0, 1) || "P"}</AvatarFallback></Avatar>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{appointment.patient?.name || "Patient"}</p><p className="truncate text-xs text-slate-500">{getAppointmentDate(appointment.schedule?.startDateTime)}</p></div>
                <Badge className={appointment.status === "INPROGRESS" ? "border-0 bg-emerald-100 text-emerald-800 hover:bg-emerald-100" : "border-0 bg-amber-100 text-amber-800 hover:bg-amber-100"}>{appointment.status === "INPROGRESS" ? "In progress" : "Awaiting"}</Badge>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-xl bg-slate-50 px-4 text-center text-sm text-slate-500">No {filter === "SCHEDULED" ? "awaiting" : "in-progress"} appointments.</div>
        )}

        <Button onClick={startConsultation} disabled={!selected || filter !== "SCHEDULED" || isPending} className="mt-auto w-full bg-emerald-500 font-semibold text-white shadow-[0_6px_16px_rgba(16,185,129,0.23)] hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none">
          {isPending && startingId ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
          {filter === "INPROGRESS" ? "Consultation in progress" : "Start Consultation"}
        </Button>
      </CardContent>
    </Card>
  );
}

function PrescriptionBuilder({ appointments }: { appointments: IAppointment[] }) {
  const [appointmentId, setAppointmentId] = useState("");
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");
  const [instructions, setInstructions] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const eligibleAppointments = appointments.filter((appointment) => appointment.status === "COMPLETED" && !appointment.prescription);

  const submitPrescription = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!appointmentId) {
      toast.error("Choose a completed appointment first");
      return;
    }
    if (medicine.trim().length < 2 || dosage.trim().length < 2 || instructions.trim().length < 5) {
      toast.error("Add the medication, dosage, and instructions");
      return;
    }
    setIsSubmitting(true);
    const result = await createPrescription({
      appointmentId,
      instructions: `Medication: ${medicine.trim()}\nDosage: ${dosage.trim()}\nInstructions: ${instructions.trim()}`,
      ...(followUpDate ? { followUpDate } : {}),
    });
    setIsSubmitting(false);
    if (!result.success) {
      toast.error(result.message || "Could not create prescription");
      return;
    }
    toast.success("Prescription sent to the patient record");
    setAppointmentId("");
    setMedicine("");
    setDosage("");
    setInstructions("");
    setFollowUpDate("");
    router.refresh();
  };

  const fieldClass = "h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100";

  return (
    <Card id="prescriptions" className="min-h-[250px] scroll-mt-24 rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div><CardTitle className="text-base font-semibold text-slate-900">Quick E-Prescription Builder</CardTitle><CardDescription className="mt-1">Send a prescription for a completed visit</CardDescription></div>
        <FileText className="h-4 w-4 text-slate-400" />
      </CardHeader>
      <CardContent>
        <form onSubmit={submitPrescription} className="space-y-2.5">
          <select aria-label="Completed appointment" value={appointmentId} onChange={(event) => setAppointmentId(event.target.value)} className={fieldClass} disabled={!eligibleAppointments.length}>
            <option value="">{eligibleAppointments.length ? "Choose completed appointment" : "No eligible completed visit"}</option>
            {eligibleAppointments.map((appointment) => <option key={appointment.id} value={appointment.id}>{appointment.patient?.name || "Patient"} · {getAppointmentDate(appointment.schedule?.startDateTime)}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input aria-label="Medication" value={medicine} onChange={(event) => setMedicine(event.target.value)} className={fieldClass} placeholder="Medication" />
            <input aria-label="Dosage" value={dosage} onChange={(event) => setDosage(event.target.value)} className={fieldClass} placeholder="Dosage" />
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input aria-label="Instructions" value={instructions} onChange={(event) => setInstructions(event.target.value)} className={fieldClass} placeholder="Instructions" />
            <input aria-label="Follow-up date" type="date" value={followUpDate} onChange={(event) => setFollowUpDate(event.target.value)} className={`${fieldClass} w-36 px-2`} />
          </div>
          <Button type="submit" disabled={isSubmitting || !eligibleAppointments.length} className="h-9 w-full bg-emerald-500 font-semibold text-white hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-500">
            {isSubmitting ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
            Send prescription
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function TelehealthVitals({ appointments }: { appointments: IAppointment[] }) {
  const activeAppointment = appointments.find((appointment) => appointment.status === "INPROGRESS");
  return (
    <Card id="telehealth" className="min-h-[250px] scroll-mt-24 rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div><CardTitle className="text-base font-semibold text-slate-900">Live Telehealth &amp; Vitals</CardTitle><CardDescription className="mt-1">Current API connection status</CardDescription></div>
        <Video className="h-4 w-4 text-slate-400" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex h-[88px] items-center justify-center gap-3 rounded-xl bg-[#112A2E] px-4 text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"><Video className="h-5 w-5 text-emerald-300" /></span>
          <div className="min-w-0"><p className="truncate text-sm font-semibold">{activeAppointment ? activeAppointment.patient?.name || "Patient" : "No active video session"}</p><p className="mt-1 text-xs text-slate-300">{activeAppointment ? "Appointment is in progress; video service is not connected." : "Start an appointment to update its status."}</p></div>
          {activeAppointment && <Badge className="ml-auto shrink-0 border-0 bg-emerald-400/20 text-emerald-200 hover:bg-emerald-400/20">In progress</Badge>}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["Heart rate", "Blood pressure"].map((label) => (
            <div key={label} className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-2.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600"><Activity className="h-3.5 w-3.5 text-emerald-600" />{label}</div>
              <p className="mt-2 text-xs text-slate-400">No readings in the API</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function RecentLabReports() {
  return (
    <Card className="min-h-[250px] rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div><CardTitle className="text-base font-semibold text-slate-900">Recent Lab Reports</CardTitle><CardDescription className="mt-1">Patient diagnostic files</CardDescription></div>
        <FileText className="h-4 w-4 text-slate-400" />
      </CardHeader>
      <CardContent className="flex h-[166px] flex-col items-center justify-center rounded-xl bg-slate-50 px-5 text-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-400 shadow-sm"><FileText className="h-5 w-5" /></span>
        <p className="mt-3 text-sm font-medium text-slate-700">No lab reports available</p>
        <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">The current doctor API does not expose patient lab reports.</p>
      </CardContent>
    </Card>
  );
}

function UpcomingSchedule({ appointments, schedules }: { appointments: IAppointment[]; schedules: IDoctorSchedule[] }) {
  const entries = appointments
    .filter((appointment) => appointment.status === "SCHEDULED" && appointment.schedule?.startDateTime && new Date(appointment.schedule.startDateTime).getTime() >= Date.now())
    .sort((a, b) => new Date(a.schedule!.startDateTime).getTime() - new Date(b.schedule!.startDateTime).getTime())
    .slice(0, 3);

  return (
    <Card className="min-h-[250px] rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
        <div><CardTitle className="text-base font-semibold text-slate-900">Upcoming Surgeries &amp; Lab Reviews</CardTitle><CardDescription className="mt-1">Upcoming appointments and available slots</CardDescription></div>
        <CalendarDays className="h-4 w-4 text-slate-400" />
      </CardHeader>
      <CardContent className="space-y-2.5">
        {entries.length ? entries.map((appointment) => (
          <div key={appointment.id} className="flex items-center gap-2 rounded-xl border border-slate-100 p-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><Clock3 className="h-4 w-4" /></span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">{appointment.patient?.name || "Patient appointment"}</p><p className="truncate text-xs text-slate-500">{getAppointmentDate(appointment.schedule?.startDateTime)}</p></div>
            <Badge className={appointment.status === "COMPLETED" ? "border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50" : "border-0 bg-amber-50 text-amber-700 hover:bg-amber-50"}>{appointment.status === "COMPLETED" ? "Completed" : "Scheduled"}</Badge>
          </div>
        )) : schedules
          .filter((schedule) => schedule.schedule?.startDateTime && new Date(schedule.schedule.startDateTime).getTime() >= Date.now())
          .slice(0, 3)
          .map((schedule) => (
          <div key={schedule.scheduleId} className="flex items-center gap-2 rounded-xl border border-slate-100 p-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><Clock3 className="h-4 w-4" /></span>
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-800">Available schedule</p><p className="truncate text-xs text-slate-500">{getAppointmentDate(schedule.schedule?.startDateTime)}</p></div>
            <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Open</Badge>
          </div>
        ))}
        {!entries.length && !schedules.some((schedule) => schedule.schedule?.startDateTime && new Date(schedule.schedule.startDateTime).getTime() >= Date.now()) && <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No upcoming appointments or schedule slots.</p>}
        <p className="pt-1 text-[11px] leading-4 text-slate-400">Surgery and lab-review workflows are not available in the current API.</p>
      </CardContent>
    </Card>
  );
}

export default function DoctorPortalCards({ doctorName, stats, appointments, schedules }: DoctorPortalCardsProps) {
  const todayAppointments = appointments.filter((appointment) => isTodayDhaka(appointment.schedule?.startDateTime));
  const activePatientCount = stats?.patientCount ?? 0;
  const displayName = doctorName.replace(/^Dr\.\s*/i, "");

  return (
    <div className="grid grid-cols-1 gap-4 bg-[#EEF2F6] md:grid-cols-2 xl:grid-cols-3">
      <Card className="relative min-h-[250px] overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm">
        <div aria-hidden="true" className="absolute -right-8 -top-10 h-48 w-48 rounded-full bg-emerald-50" />
        <CardContent className="relative flex min-h-[250px] flex-col justify-between overflow-hidden p-5 sm:p-6">
          <div className="relative z-10 max-w-[72%]">
            <h1 className="mt-4 text-2xl font-bold leading-tight text-slate-900">Welcome back,<br />Dr. {displayName}!</h1>
            <p className="mt-2 text-sm leading-5 text-slate-500">Your care team overview for today.</p>
          </div>
          <div className="relative z-10 mt-3 flex gap-5">
            <div><p className="text-xl font-bold text-slate-900">{todayAppointments.length}</p><p className="text-xs text-slate-500">appointments today</p></div>
            <div><p className="text-xl font-bold text-slate-900">{activePatientCount.toLocaleString()}</p><p className="text-xs text-slate-500">patients in your records</p></div>
          </div>
          <DoctorIllustration />
        </CardContent>
      </Card>

      <div id="queue" className="scroll-mt-24"><PatientQueue appointments={appointments} /></div>
      <TelehealthVitals appointments={appointments} />
      <PrescriptionBuilder appointments={appointments} />
      <RecentLabReports />
      <UpcomingSchedule appointments={appointments} schedules={schedules} />
    </div>
  );
}
