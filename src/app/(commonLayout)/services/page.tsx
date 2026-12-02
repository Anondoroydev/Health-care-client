import { Button } from "@/components/ui/button";
import { Activity, ArrowRight, HeartPulse, Stethoscope, Video } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Services | NovaCare Health" };

const services = [
  { icon: Stethoscope, title: "Primary Care", text: "Preventive visits, regular checkups and ongoing family healthcare." },
  { icon: HeartPulse, title: "Specialist Care", text: "Expert treatment across cardiology, neurology, orthopedics and more." },
  { icon: Activity, title: "Health Monitoring", text: "Track follow-ups, prescriptions and important medical information." },
  { icon: Video, title: "Telehealth", text: "Secure online consultations with convenient appointment scheduling." },
];

export default function ServicesPage() {
  return (
    <main className="min-h-[calc(100vh-68px)] bg-[#EEF2F6] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1320px]">
        <section className="grid items-end gap-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-[1fr_0.7fr]">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Healthcare services</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Care for every stage of health</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">From routine care to specialist consultation, NovaCare helps you find the right next step.</p></div>
          <Button asChild className="w-fit rounded-full bg-emerald-500 px-6 hover:bg-emerald-600"><Link href="/consultation">Book an appointment<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.map(({ icon: Icon, title, text }, index) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"><div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Icon className="h-6 w-6" /></span><span className="text-xs font-bold text-slate-400">0{index + 1}</span></div><h2 className="mt-6 text-2xl font-bold text-slate-900">{title}</h2><p className="mt-3 max-w-md text-sm leading-6 text-slate-500">{text}</p></article>
          ))}
        </section>
      </div>
    </main>
  );
}
