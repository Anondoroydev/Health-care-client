import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  Heart,
  HeartPulse,
  Pill,
  Video,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type Appointment = {
  doctor: string;
  specialty: string;
  dateLabel: string;
  timeLabel: string;
  href: string;
};

type Medication = {
  name: string;
  schedule: string;
  status: "Taken" | "Planned" | "Completed";
};

type LabReport = {
  title: string;
  detail: string;
  date: string;
};

type Specialist = {
  name: string;
  specialty: string;
  initials: string;
  rating: string;
  tone: "teal" | "mint" | "sand";
};

type PatientPortalData = {
  patientName: string;
  appointment: Appointment;
  healthScore: number;
  heartRate: number;
  bloodPressure: string;
  medications: Medication[];
  reports: LabReport[];
  specialists: Specialist[];
};

// Placeholder REST response shape; replace this object with the patient dashboard API response.
const patientPortal: PatientPortalData = {
  patientName: "Ayesha",
  appointment: {
    doctor: "Dr. Al-Bari",
    specialty: "Cardiologist consult",
    dateLabel: "Thursday, Aug 23",
    timeLabel: "8:00 PM",
    href: "/dashboard/my-appointments",
  },
  healthScore: 92,
  heartRate: 72,
  bloodPressure: "118/78",
  medications: [
    { name: "Schedule 1", schedule: "5:30 PM", status: "Taken" },
    { name: "Active Medication 2", schedule: "3:30 PM", status: "Planned" },
    { name: "Active Medication 3", schedule: "5:20 PM", status: "Completed" },
  ],
  reports: [
    { title: "Recent Lab Report 1", detail: "PDF · PDF report", date: "Aug 18, 2025" },
    { title: "Recent Lab Report 2", detail: "PDF · PDF report", date: "Aug 12, 2025" },
    { title: "Recent Lab Report 3", detail: "PDF · PDF report", date: "Aug 06, 2025" },
  ],
  specialists: [
    { name: "Dr. Al-Bari", specialty: "Cardiologist", initials: "AB", rating: "4.9", tone: "teal" },
    { name: "Dr. Ayesha Khan", specialty: "Psychologist", initials: "AK", rating: "4.8", tone: "mint" },
    { name: "Dr. Al-Bari", specialty: "Specialty care", initials: "AR", rating: "4.7", tone: "sand" },
  ],
};

const cardClass = "rounded-[20px] border border-slate-200/90 bg-white shadow-[0_5px_18px_rgba(15,36,45,0.055)]";

function Sparkline({ variant = 0 }: { variant?: number }) {
  const paths = [
    "M2 24 C10 23 10 13 15 19 S22 34 27 20 34 9 39 19 46 27 51 17 59 8 63 18 69 28 74 17 82 14 87 21 94 23 99 13 108 14 113 18 120 16",
    "M2 22 C8 22 10 11 15 17 S21 28 26 18 34 14 39 20 46 27 51 18 57 10 62 19 69 23 74 15 81 12 86 19 93 26 98 17 105 10 111 17 117 19 120 15",
  ];
  return (
    <svg viewBox="0 0 122 38" className="h-10 w-full overflow-visible" fill="none" aria-hidden="true">
      <path d="M1 31H121" stroke="#dcebe6" strokeWidth="1" />
      <path d={paths[variant % paths.length]} stroke="#20a87e" strokeWidth="2.3" strokeLinecap="round" />
    </svg>
  );
}

function WelcomeIllustration() {
  return (
    <svg viewBox="0 0 190 190" className="absolute -bottom-1 right-1 h-[158px] w-[158px] sm:h-[178px] sm:w-[178px]" aria-hidden="true">
      <path d="M32 188c4-37 27-54 57-54s54 16 59 54H32Z" fill="#c9eee3" />
      <path d="M70 134c2-12 4-22 1-31h38c-4 14 0 25 7 33l-20 20-26-22Z" fill="#d99c78" />
      <path d="M65 65c0-24 14-39 34-39 21 0 34 16 34 40v20c0 26-16 43-35 43-20 0-34-18-34-42V65Z" fill="#e9b796" />
      <path d="M64 77c-7-28 4-54 29-58 20-4 38 7 43 26-9-6-17-12-29-11-7 12-23 19-42 18l-1 25Z" fill="#17383b" />
      <path d="M65 84c-10-9-14-3-10 7 3 7 8 11 14 12M132 83c9-8 14-3 10 7-3 7-7 11-13 12" fill="#e9b796" />
      <path d="M78 80h3m31 0h3" stroke="#233b3c" strokeWidth="3" strokeLinecap="round" />
      <path d="M89 101c5 4 11 4 16 0" stroke="#a45c54" strokeWidth="2" strokeLinecap="round" />
      <path d="m68 137 27 20-19 31H44c2-26 9-42 24-51Zm46 0-19 20 20 31h33c-3-26-15-43-34-51Z" fill="#fff" />
      <path d="m68 137 27 20-19 31H44c2-26 9-42 24-51Zm46 0-19 20 20 31h33c-3-26-15-43-34-51Z" stroke="#b8d6cf" strokeWidth="2" />
      <path d="m96 157 8 7-8 24-8-24 8-7Z" fill="#188c70" />
      <path d="M55 154 42 133m6 13-9-6m19 4 4-10m93 14 10-20m-12 13 9-4m-14 0-2-9" stroke="#263f40" strokeWidth="3" strokeLinecap="round" />
      <rect x="28" y="127" width="20" height="28" rx="3" transform="rotate(-18 28 127)" fill="#183a3b" />
      <path d="m31 132 12-4m-10 10 12-4" stroke="#72c8ac" strokeWidth="2" />
    </svg>
  );
}

function SectionTitle({ children, href }: { children: ReactNode; href?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-[15px] font-bold tracking-[-0.02em] text-[#183238]">{children}</h2>
      {href ? <Link href={href} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100" aria-label={`View ${children}`}><ChevronRight className="h-4 w-4" /></Link> : <span className="text-lg leading-none text-slate-400" aria-hidden="true">···</span>}
    </div>
  );
}

const statusStyles: Record<Medication["status"], string> = {
  Taken: "bg-emerald-100 text-emerald-800",
  Planned: "bg-sky-100 text-sky-800",
  Completed: "bg-teal-100 text-teal-800",
};

export default function PatientDashboardPage() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-4 sm:space-y-5">
      <section className="grid gap-4 xl:grid-cols-[1.02fr_1fr_1fr]" aria-label="Patient health overview">
        <article className={`${cardClass} relative min-h-[220px] overflow-hidden bg-gradient-to-br from-white via-white to-[#eef8f5] p-5 sm:min-h-[230px] sm:p-6`}>
          <div className="relative z-10 max-w-[68%] sm:max-w-[66%]">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-800"><HeartPulse className="h-3.5 w-3.5" /> Patient portal</div>
            <h1 className="text-[26px] font-bold leading-[1.12] tracking-[-0.04em] text-[#172f35] sm:text-[29px]">Welcome back,<br />{patientPortal.patientName}! <span aria-hidden="true">👋</span></h1>
            <p className="mt-3 max-w-[235px] text-[13px] leading-5 text-slate-600">Personalized healthcare, seen your way, with your care team by your side.</p>
          </div>
          <WelcomeIllustration />
        </article>

        <article className={`${cardClass} min-h-[220px] p-5 sm:min-h-[230px] sm:p-6`}>
          <SectionTitle href={patientPortal.appointment.href}>Upcoming Appointment</SectionTitle>
          <div className="flex items-center gap-3 rounded-xl bg-[#f3f6f8] px-3 py-2.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d8eee7] text-xs font-bold text-[#146b57]">AB</div>
            <div className="min-w-0"><p className="truncate text-[13px] font-semibold text-slate-800">{patientPortal.appointment.specialty}</p><p className="truncate text-xs text-slate-500">with {patientPortal.appointment.doctor}</p></div>
          </div>
          <div className="mt-3.5"><p className="text-[13px] font-semibold text-[#263a3e]">{patientPortal.appointment.dateLabel} {patientPortal.appointment.timeLabel}</p><p className="mt-0.5 text-xs text-slate-500">Cardiologist consult · Video visit</p></div>
          <Link href={patientPortal.appointment.href} className="mt-4 flex h-10 items-center justify-center gap-2 rounded-full bg-[#0c9b74] text-[13px] font-semibold text-white shadow-[0_7px_18px_rgba(16,185,129,0.22)] transition hover:bg-[#087f60]"><Video className="h-4 w-4" /> Join Video Call</Link>
        </article>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
          <article className={`${cardClass} flex min-h-[98px] items-center justify-between px-5 py-4 sm:px-5`}>
            <div><h2 className="text-[15px] font-bold text-[#183238]">Health Score</h2><p className="mt-1 text-xs text-slate-500">Overall wellness</p><p className="mt-2 flex items-center gap-1 text-[11px] font-medium text-emerald-700"><ArrowUpRight className="h-3 w-3" /> Great progress this month</p></div>
            <div className="relative flex h-[82px] w-[112px] items-end justify-center overflow-hidden" aria-label={`Health score ${patientPortal.healthScore} out of 100`} role="img">
              <svg viewBox="0 0 120 75" className="absolute inset-0 h-full w-full"><path d="M13 67 A48 48 0 0 1 107 67" fill="none" stroke="#e5efec" strokeWidth="10" strokeLinecap="round"/><path d="M13 67 A48 48 0 0 1 98 28" fill="none" stroke="#19ad83" strokeWidth="10" strokeLinecap="round"/></svg>
              <span className="relative mb-1 text-[23px] font-bold tracking-tight text-[#172f35]">{patientPortal.healthScore}<span className="text-[11px] font-medium text-slate-500">/100</span></span>
            </div>
          </article>
          <article className={`${cardClass} min-h-[112px] px-5 py-4`}>
            <div className="mb-2 flex items-center justify-between"><div><h2 className="text-[15px] font-bold text-[#183238]">Health Vitals</h2><p className="text-[11px] text-slate-500">Heart rate &amp; blood pressure</p></div><span className="text-lg leading-none text-slate-400">···</span></div>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="mb-0.5 flex items-center gap-1 text-[11px] font-medium text-slate-600"><Heart className="h-3 w-3 text-rose-500" /> HR <span className="font-bold text-[#183238]">{patientPortal.heartRate}</span><span className="text-[9px]">bpm</span></p><Sparkline /></div>
              <div><p className="mb-0.5 flex items-center gap-1 text-[11px] font-medium text-slate-600"><Activity className="h-3 w-3 text-emerald-600" /> BP <span className="font-bold text-[#183238]">{patientPortal.bloodPressure}</span></p><Sparkline variant={1} /></div>
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-3" aria-label="Patient care details">
        <article className={`${cardClass} p-5 sm:p-6`}>
          <SectionTitle href="/dashboard/my-prescriptions">Active Medication</SectionTitle>
          <ul className="space-y-1">
            {patientPortal.medications.map((medication, index) => (
              <li key={medication.name} className="flex items-center justify-between gap-3 rounded-xl px-2 py-2.5 transition hover:bg-slate-50">
                <div className="flex min-w-0 items-center gap-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${index === 0 ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}><Pill className="h-4 w-4" /></span><div className="min-w-0"><p className="truncate text-[13px] font-semibold text-slate-800">{medication.name}</p><p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500"><Clock3 className="h-3 w-3" /> Schedule · {medication.schedule}</p></div></div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[medication.status]}`}>{medication.status}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className={`${cardClass} p-5 sm:p-6`}>
          <SectionTitle href="/dashboard/health-records">Recent Lab Reports</SectionTitle>
          <ul className="space-y-1">
            {patientPortal.reports.map((report) => (
              <li key={report.title} className="flex items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-slate-50">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf2f5] text-[10px] font-bold text-slate-600">PDF</span>
                <div className="min-w-0 flex-1"><p className="truncate text-[13px] font-semibold text-slate-800">{report.title}</p><p className="mt-0.5 text-[11px] text-slate-500">{report.detail} <span className="text-slate-300">·</span> {report.date}</p></div>
                <FileText className="h-4 w-4 shrink-0 text-slate-400" />
              </li>
            ))}
          </ul>
        </article>

        <article className={`${cardClass} overflow-hidden p-5 sm:p-6`}>
          <SectionTitle href="/consultation">Recommended Specialists</SectionTitle>
          <div className="grid grid-cols-3 gap-2.5">
            {patientPortal.specialists.map((specialist, index) => (
              <Link key={`${specialist.name}-${specialist.specialty}`} href="/consultation" className={`group min-w-0 rounded-2xl border p-2.5 transition hover:-translate-y-0.5 hover:shadow-md ${specialist.tone === "teal" ? "border-[#087b69] bg-[#087b69] text-white shadow-[0_6px_14px_rgba(8,123,105,0.16)]" : "border-slate-100 bg-white text-[#20363a]"}`}>
                <div className={`relative mx-auto flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${index === 0 ? "bg-white/20 text-white" : specialist.tone === "mint" ? "bg-[#e8f3ef] text-[#477765]" : "bg-[#f5e8d8] text-[#8b6247]"}`}><span>{specialist.initials}</span><span className="absolute -bottom-1 -right-1 flex h-5 items-center gap-0.5 rounded-full border border-white bg-white px-1 text-[9px] font-bold text-amber-600"><span>★</span>{specialist.rating}</span></div>
                <p className="mt-2.5 truncate text-center text-[11px] font-semibold">{specialist.name}</p>
                <p className={`mt-0.5 truncate text-center text-[10px] ${index === 0 ? "text-emerald-50" : "text-slate-500"}`}>{specialist.specialty}</p>
                <div className={`mt-2 flex justify-center gap-0.5 ${index === 0 ? "text-amber-200" : "text-amber-400"}`} aria-label={`${specialist.rating} out of 5 stars`}><span className="text-[10px] tracking-[1px]">★★★★★</span></div>
              </Link>
            ))}
          </div>
          <Link href="/consultation" className="mt-3 flex items-center justify-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800">Browse all specialists <ChevronRight className="h-3.5 w-3.5" /></Link>
        </article>
      </section>

      <div className="flex items-center justify-center gap-1.5 pb-1 text-[11px] text-slate-400"><Check className="h-3 w-3 text-emerald-600" /> Your health information is private and secure</div>
    </div>
  );
}
