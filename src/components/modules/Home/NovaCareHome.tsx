import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ISpecialty } from "@/types/specialities.interface";
import cardiologistImage from "@/assets/images/doctor-cardiologist.jpg";
import neurologistImage from "@/assets/images/doctor-neurologist.jpg";
import orthopedicImage from "@/assets/images/doctor-orthopedic.jpg";
import heroDoctorImage from "@/assets/images/hero-doctor.jpg";
import Image from "next/image";
import { ArrowRight, CalendarDays, HeartPulse, Hospital, Search, ShieldCheck, Stethoscope, UserRound, Video, Activity, Clock3, PhoneCall, MapPin, Mail } from "lucide-react";
import Link from "next/link";

export interface NovaCareHomeData {
  specialties: ISpecialty[];
  doctorCount: number | null;
}

function DoctorIllustration() {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 280" className="absolute right-0 top-12 h-[175px] w-[185px] opacity-60 sm:right-2 sm:top-0 sm:h-[275px] sm:w-[300px] sm:opacity-100">
      <circle cx="169" cy="150" r="111" fill="#D1FAE5" />
      <circle cx="246" cy="89" r="16" fill="#A7F3D0" />
      <path d="M78 271c8-66 39-101 89-101s84 35 93 101H78Z" fill="#fff" />
      <path d="M126 174c10 12 24 18 41 18 16 0 31-6 42-18l23 97H99l27-97Z" fill="#10B981" />
      <path d="m151 192 17 18 18-18-18-14-17 14Z" fill="#fff" />
      <path d="M153 211h31l-5 60h-22l-4-60Z" fill="#E2E8F0" />
      <path d="M143 120c0-35 15-57 38-57 25 0 42 23 42 58 0 33-18 57-41 57-22 0-39-24-39-58Z" fill="#D6A17D" />
      <path d="M141 112c-4-38 14-63 43-63 31 0 46 21 44 60-12-3-22-13-27-26-12 16-32 25-59 27l-1 2Z" fill="#172A3A" />
      <path d="M136 121c3-47 20-78 51-78 34 0 54 28 51 76l-11-1c1-32-13-54-40-54-27 0-42 22-42 57h-9Z" fill="#0F2430" />
      <path d="M140 177c-23 10-34 27-37 52m116-52c22 10 33 27 37 52" fill="none" stroke="#D6A17D" strokeWidth="13" strokeLinecap="round" />
      <path d="M94 218c16-8 30-6 41 6l-6 16c-14 4-26 1-39-7l4-15Zm166 0c-16-8-30-6-41 6l6 16c14 4 26 1 39-7l-4-15Z" fill="#D6A17D" />
      <path d="M104 224c-7 3-13 7-18 13m187-13c7 3 13 7 18 13" stroke="#475569" strokeWidth="3" />
      <rect x="208" y="179" width="38" height="53" rx="5" fill="#fff" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M227 189v32m-13-16h26" stroke="#10B981" strokeWidth="4" strokeLinecap="round" />
      <circle cx="156" cy="121" r="2.5" fill="#0F172A" /><circle cx="197" cy="121" r="2.5" fill="#0F172A" />
      <path d="M162 143c7 5 16 5 23 0" fill="none" stroke="#9A5E4A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M119 83c-10-11-27-8-30 7 0 10 14 19 28 28 14-9 27-19 27-28-3-15-19-18-25-7Z" fill="#10B981" opacity=".9" />
      <path d="M116 91v13m-7-6.5h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function TelehealthPreview() {
  return (
    <Card className="overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardContent className="flex h-full min-h-[150px] items-center gap-3 p-4 sm:p-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><Video className="h-4 w-4" /></span><Badge className="border-0 bg-amber-50 text-[10px] text-amber-700 hover:bg-amber-50">Preview</Badge></div>
          <h2 className="mt-2 text-lg font-bold leading-tight text-slate-900">Instant Video Consultation</h2>
          <p className="mt-1 text-xs leading-4 text-slate-500">Find a doctor and book an appointment online.</p>
          <Button asChild size="sm" className="mt-3 h-8 rounded-full bg-emerald-500 px-4 text-xs text-white hover:bg-emerald-600"><Link href="/consultation">Consult now<ArrowRight className="ml-1.5 h-3.5 w-3.5" /></Link></Button>
        </div>
        <div className="relative hidden h-[110px] w-[112px] shrink-0 overflow-hidden rounded-xl bg-[#112A2E] sm:flex sm:items-center sm:justify-center">
          <div className="absolute inset-x-3 top-1/2 h-8 -translate-y-1/2"><svg viewBox="0 0 120 32" className="h-full w-full" aria-hidden="true"><path d="M0 17h14l5-9 8 20 9-18 7 9h13l5-6 7 12 7-17 8 17 8-11h11l7-7 8 16 6-6h7" fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
          <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-emerald-200"><Stethoscope className="h-6 w-6" /></span>
          <span className="absolute bottom-2 left-2 flex items-center gap-1 text-[9px] text-white/80"><span className="h-1.5 w-1.5 rounded-full bg-amber-300" />Video service pending</span>
        </div>
      </CardContent>
    </Card>
  );
}

function TrustStats({ doctorCount, specialties }: NovaCareHomeData) {
  const stats = [
    { icon: UserRound, value: doctorCount === null ? "—" : `${doctorCount.toLocaleString()}+`, label: "Doctors" },
    { icon: HeartPulse, value: specialties.length ? `${specialties.length}+` : "—", label: "Specialties" },
    { icon: ShieldCheck, value: "Care", label: "Patient-first" },
  ];

  return (
    <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2"><div><h2 className="text-lg font-bold text-slate-900">Trusted Care Network</h2><p className="mt-1 text-xs text-slate-500">A connected care experience for every patient.</p></div><Hospital className="mt-1 h-5 w-5 shrink-0 text-emerald-600" /></div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {stats.map(({ icon: Icon, value, label }) => <div key={label} className="min-w-0 text-center">
            <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><Icon className="h-3.5 w-3.5" /></span>
            <p className="mt-1.5 truncate text-base font-bold text-slate-900">{value}</p>
            <p className="truncate text-[10px] text-slate-500">{label}</p>
          </div>)}
        </div>
      </CardContent>
    </Card>
  );
}

export default function NovaCareHome({ specialties, doctorCount }: NovaCareHomeData) {
  const featuredSpecialty = specialties[0];
  const specialistCards = specialties.length >= 4
    ? specialties.slice(0, 4)
    : [
        ...specialties,
        { id: "general-medicine", title: "General Medicine" },
        { id: "cardiology", title: "Cardiology" },
        { id: "neurology", title: "Neurology" },
        { id: "orthopedics", title: "Orthopedics" },
      ].slice(0, 4);
  return (
    <main className="min-h-[calc(100vh-68px)] bg-[#EEF2F6] px-4 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto max-w-[1320px]">
        <section id="home" aria-label="NovaCare Health introduction" className="grid scroll-mt-24 gap-4 lg:grid-cols-3">
          <Card className="relative min-h-[365px] overflow-hidden rounded-2xl border-slate-200/80 bg-white shadow-[0_12px_32px_rgba(15,23,42,0.06)] lg:col-span-2">
            <div aria-hidden="true" className="absolute -right-6 -top-12 h-64 w-64 rounded-full bg-emerald-50" />
            <CardContent className="relative flex min-h-[365px] flex-col justify-between overflow-hidden p-5 sm:p-7">
              <div className="relative z-10 max-w-[62%] sm:max-w-[55%]">
                <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Your care, connected</Badge>
                <h1 className="mt-3 text-3xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-[40px]">Your Health,<br />Our Priority <span aria-hidden="true" className="text-rose-500">♥</span></h1>
                <p className="mt-3 max-w-md text-sm leading-5 text-slate-600">Personalized healthcare with trusted specialists, available whenever you need it.</p>
                <Button asChild className="mt-4 h-9 rounded-full bg-emerald-500 px-5 text-sm text-white shadow-[0_5px_15px_rgba(16,185,129,0.22)] hover:bg-emerald-600"><Link href="/consultation">Find a Specialist<Search className="ml-2 h-4 w-4" /></Link></Button>
              </div>

              <DoctorIllustration />

              <form action="/consultation" method="get" className="relative z-10 mt-6 rounded-xl border border-slate-100 bg-white p-3 shadow-[0_10px_25px_rgba(15,23,42,0.10)] sm:p-4">
                <label htmlFor="home-doctor-search" className="mb-2 block text-sm font-semibold text-slate-900">Find Doctors, Specialties, or Clinics</label>
                <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_180px_auto]">
                  <div className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-100">
                    <Search className="h-4 w-4 shrink-0 text-slate-400" />
                    <input id="home-doctor-search" name="searchTerm" placeholder="Search by specialty, doctor name..." className="min-w-0 flex-1 bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400" />
                  </div>
                  <select name="specialties" defaultValue="" aria-label="Choose specialty" className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs text-slate-600 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100">
                    <option value="">All specialties</option>
                    {specialties.map((specialty) => <option key={specialty.id} value={specialty.title}>{specialty.title}</option>)}
                  </select>
                  <Button type="submit" aria-label="Search doctors" size="icon" className="h-10 w-full bg-[#112A2E] text-white hover:bg-[#194147] sm:w-11"><Search className="h-4 w-4" /><span className="ml-2 sm:hidden">Search</span></Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <TelehealthPreview />
            <TrustStats doctorCount={doctorCount} specialties={specialties} />
          </div>
        </section>

        <section id="specialists" aria-labelledby="specialists-heading" className="scroll-mt-24 py-14 sm:py-20">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Find your expert</p><h2 id="specialists-heading" className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Specialists who listen</h2></div>
            <Button asChild variant="outline" className="w-fit rounded-full border-slate-300 bg-white"><Link href="/consultation">View all specialists<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specialistCards.map((specialty, index) => {
              const doctorImages = [cardiologistImage, neurologistImage, orthopedicImage, heroDoctorImage];
              return (
                <Link key={specialty.id} href={`/consultation?specialties=${encodeURIComponent(specialty.title)}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                  <div className="relative h-44 overflow-hidden bg-slate-100"><Image src={doctorImages[index % doctorImages.length]} alt={`${specialty.title} specialist`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" /></div>
                  <div className="p-5"><div className="flex items-center justify-between"><h3 className="text-lg font-bold text-slate-900">{specialty.title}</h3><span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-700"><ArrowRight className="h-4 w-4" /></span></div><p className="mt-2 text-sm leading-6 text-slate-500">Appointments, follow-ups and clear treatment plans with experienced specialists.</p><span className="mt-4 block text-xs font-bold uppercase tracking-[0.12em] text-emerald-700">Available for booking</span></div>
                </Link>
              );
            })}
          </div>
        </section>

        <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 rounded-3xl bg-[#112A2E] px-5 py-10 text-white sm:px-8 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Care made simple</p><h2 id="services-heading" className="mt-2 text-3xl font-bold tracking-tight">Healthcare services</h2><p className="mt-4 max-w-md text-sm leading-6 text-slate-300">Choose the support you need, from preventive care to specialist treatment and remote consultation.</p></div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[{ icon: Stethoscope, number: "01", title: "Primary Care", text: "Routine checkups, preventive screening and ongoing family care." }, { icon: HeartPulse, number: "02", title: "Specialist Care", text: "Cardiology, neurology, orthopedics and multidisciplinary treatment." }, { icon: Activity, number: "03", title: "Health Monitoring", text: "Prescriptions, medical history and follow-up care in one place." }].map(({ icon: Icon, number, title, text }) => (
                <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5"><div className="flex items-center justify-between"><Icon className="h-6 w-6 text-emerald-300" /><span className="text-xs font-bold text-slate-400">{number}</span></div><h3 className="mt-5 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section id="telehealth" aria-labelledby="telehealth-heading" className="scroll-mt-24 py-16 sm:py-20">
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-2">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">From anywhere</p><h2 id="telehealth-heading" className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Care without the commute</h2><p className="mt-4 max-w-lg text-sm leading-6 text-slate-600">Meet a trusted doctor online, discuss symptoms, receive guidance, and manage follow-ups in one connected experience.</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{["Secure video visits", "Easy appointment booking", "Digital prescriptions", "Follow-up support"].map((item) => <div key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700"><ShieldCheck className="h-4 w-4 text-emerald-600" />{item}</div>)}</div><Button asChild className="mt-7 rounded-full bg-emerald-500 px-6 text-white hover:bg-emerald-600"><Link href="/consultation">Start a consultation<Video className="ml-2 h-4 w-4" /></Link></Button></div>
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-slate-900 p-6"><Image src={heroDoctorImage} alt="Doctor preparing for an online consultation" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover opacity-55" /><div className="absolute inset-0 bg-gradient-to-t from-[#112A2E] via-transparent to-transparent" /><div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/15 bg-[#112A2E]/90 p-4 backdrop-blur"><div className="flex items-center justify-between gap-4"><div><p className="text-sm font-bold text-white">Next available</p><p className="mt-1 text-xs text-slate-300">Today, 2:30 PM</p></div><div className="flex -space-x-2"><span className="h-9 w-9 rounded-full border-2 border-[#112A2E] bg-emerald-400" /><span className="h-9 w-9 rounded-full border-2 border-[#112A2E] bg-cyan-300" /><span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#112A2E] bg-white text-xs font-bold text-slate-700">+8</span></div></div></div></div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 pb-16">
          <div className="grid gap-8 border-t border-slate-200 py-12 lg:grid-cols-[1fr_1.4fr]">
            <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">About NovaCare</p><h2 id="about-heading" className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Connected care, built around you</h2></div>
            <div className="grid gap-4 sm:grid-cols-3">{[{ icon: ShieldCheck, value: "Trusted", text: "Verified care professionals and clear clinical standards." }, { icon: Clock3, value: "Flexible", text: "Find available appointments that fit your daily schedule." }, { icon: HeartPulse, value: "Personal", text: "Continuous support from first visit to follow-up care." }].map(({ icon: Icon, value, text }) => <div key={value} className="rounded-2xl bg-white p-5 shadow-sm"><Icon className="h-5 w-5 text-emerald-600" /><p className="mt-4 font-bold text-slate-900">{value}</p><p className="mt-1 text-sm leading-6 text-slate-500">{text}</p></div>)}</div>
          </div>
        </section>
      </div>
    </main>
  );
}
