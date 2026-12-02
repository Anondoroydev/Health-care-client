import { Button } from "@/components/ui/button";
import { CalendarDays, ShieldCheck, Video } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Telehealth | NovaCare Health" };

export default function TelehealthPage() {
  return (
    <main className="min-h-[calc(100vh-68px)] bg-[#EEF2F6] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1320px]">
        <section className="grid gap-8 rounded-3xl bg-[#112A2E] p-6 text-white sm:p-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Online care</p><h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Talk to a doctor from anywhere</h1><p className="mt-5 max-w-xl text-base leading-7 text-slate-300">Choose an available specialist, join a secure video visit and receive clear follow-up guidance.</p><Button asChild className="mt-7 rounded-full bg-emerald-500 px-6 hover:bg-emerald-600"><Link href="/consultation">Start a consultation<Video className="ml-2 h-4 w-4" /></Link></Button></div>
          <div className="grid gap-3"><div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5"><ShieldCheck className="h-6 w-6 text-emerald-300" /><div><h2 className="font-bold">Private consultation</h2><p className="mt-1 text-sm text-slate-300">Secure, focused conversations with your doctor.</p></div></div><div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5"><CalendarDays className="h-6 w-6 text-emerald-300" /><div><h2 className="font-bold">Flexible scheduling</h2><p className="mt-1 text-sm text-slate-300">Select an available time that fits your day.</p></div></div></div>
        </section>

        <section className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-3"><div><p className="text-lg font-bold text-slate-900">Secure</p><p className="mt-1 text-sm text-slate-500">Private video consultation</p></div><div><p className="text-lg font-bold text-slate-900">Convenient</p><p className="mt-1 text-sm text-slate-500">Care from your preferred place</p></div><div><p className="text-lg font-bold text-slate-900">Connected</p><p className="mt-1 text-sm text-slate-500">Digital follow-up support</p></div></section>

        <section className="mt-6 grid gap-4 md:grid-cols-3">
          {[{ step: "01", title: "Choose a specialist", text: "Search specialties and review available doctors." }, { step: "02", title: "Book a time", text: "Select a consultation slot and confirm your appointment." }, { step: "03", title: "Join the visit", text: "Meet your doctor online and receive follow-up instructions." }].map((item) => <article key={item.step} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="text-xs font-bold text-emerald-700">STEP {item.step}</span><h2 className="mt-4 text-xl font-bold text-slate-900">{item.title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p></article>)}
        </section>
      </div>
    </main>
  );
}
