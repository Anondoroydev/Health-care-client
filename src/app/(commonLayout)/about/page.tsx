import { HeartPulse, ShieldCheck, Clock3, Users } from "lucide-react";

export const metadata = { title: "About | NovaCare Health" };

export default function AboutPage() {
  return (
    <main className="min-h-[calc(100vh-68px)] bg-[#EEF2F6] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1320px]">
        <section className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-[1fr_0.8fr]">
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">About NovaCare</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Connected care, built around you</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">NovaCare brings trusted specialists, appointments, prescriptions and digital follow-up care into one accessible healthcare experience.</p></div>
          <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl bg-[#112A2E] p-5 text-white"><ShieldCheck className="h-5 w-5 text-emerald-300" /><p className="mt-4 text-lg font-bold">Trusted</p></div><div className="rounded-2xl bg-emerald-50 p-5 text-slate-900"><Clock3 className="h-5 w-5 text-emerald-700" /><p className="mt-4 text-lg font-bold">Flexible</p></div><div className="rounded-2xl bg-emerald-50 p-5 text-slate-900"><HeartPulse className="h-5 w-5 text-emerald-700" /><p className="mt-4 text-lg font-bold">Personal</p></div><div className="rounded-2xl bg-slate-100 p-5 text-slate-900"><Users className="h-5 w-5 text-slate-700" /><p className="mt-4 text-lg font-bold">Connected</p></div></div>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {[{ title: "Verified specialists", text: "Find doctors across a growing range of specialties." }, { title: "Simple appointments", text: "Search, compare schedules and book with a clear process." }, { title: "Complete care journey", text: "Appointments, prescriptions and follow-ups stay connected." }].map((item) => <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="text-xl font-bold text-slate-900">{item.title}</h2><p className="mt-3 text-sm leading-6 text-slate-500">{item.text}</p></article>)}
        </section>

        <section className="mt-6 rounded-3xl bg-[#112A2E] p-6 text-white sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Our promise</p><h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight">Clear guidance and dependable care at every step</h2><p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">NovaCare is designed to make healthcare easier to navigate, from finding the right specialist to preparing for the next follow-up.</p></section>
      </div>
    </main>
  );
}
