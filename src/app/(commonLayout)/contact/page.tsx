import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";

export const metadata = { title: "Contact | NovaCare Health" };

export default function ContactPage() {
  return (
    <main className="min-h-[calc(100vh-68px)] bg-[#EEF2F6] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-[1320px]">
        <section className="overflow-hidden rounded-3xl bg-[#112A2E] text-white">
          <div className="grid lg:grid-cols-[1fr_0.72fr]">
            <div className="px-6 py-10 sm:px-10 sm:py-14">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">Contact NovaCare</p>
              <h1 className="mt-3 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">How can we help you feel better?</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">Talk to our care support team for appointments, account help, prescriptions and general healthcare questions.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="rounded-full bg-emerald-500 px-6 text-white hover:bg-emerald-600"><a href="tel:+8801000000000">Call support<PhoneCall className="ml-2 h-4 w-4" /></a></Button>
                <Button asChild variant="outline" className="rounded-full border-white/20 bg-white/[0.06] text-white hover:bg-white/10 hover:text-white"><a href="mailto:support@novacare.health">Send email<ArrowRight className="ml-2 h-4 w-4" /></a></Button>
              </div>
            </div>
            <div className="relative min-h-[250px] overflow-hidden border-t border-white/10 bg-emerald-950/40 lg:min-h-full lg:border-l lg:border-t-0">
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 70% 30%, #34d399 0, transparent 18%), linear-gradient(135deg, transparent 20%, rgba(255,255,255,.08) 20%, rgba(255,255,255,.08) 21%, transparent 21%)" }} />
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-3 sm:left-auto sm:w-[360px]">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"><p className="text-2xl font-bold">&lt; 5 min</p><p className="mt-1 text-xs text-slate-300">Typical response</p></div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"><p className="text-2xl font-bold">7 days</p><p className="mt-1 text-xs text-slate-300">Support available</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr_1fr]">
          <Card className="rounded-2xl border-slate-200 bg-white shadow-sm"><CardContent className="p-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><PhoneCall className="h-5 w-5" /></span><p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">Phone</p><h2 className="mt-2 text-lg font-bold text-slate-900">+880 1000-000000</h2><p className="mt-2 text-sm leading-6 text-slate-500">For urgent appointment and booking questions.</p></CardContent></Card>
          <Card className="rounded-2xl border-slate-200 bg-white shadow-sm"><CardContent className="p-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700"><Mail className="h-5 w-5" /></span><p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">Email</p><h2 className="mt-2 break-all text-lg font-bold text-slate-900">support@novacare.health</h2><p className="mt-2 text-sm leading-6 text-slate-500">We usually respond within one working day.</p></CardContent></Card>
          <Card className="rounded-2xl border-slate-200 bg-white shadow-sm"><CardContent className="p-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700"><Clock3 className="h-5 w-5" /></span><p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">Opening hours</p><h2 className="mt-2 text-lg font-bold text-slate-900">Saturday-Friday</h2><p className="mt-2 text-sm leading-6 text-slate-500">Support desk open from 8:00 AM to 10:00 PM.</p></CardContent></Card>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          <Card className="rounded-2xl border-slate-200 bg-white shadow-sm"><CardContent className="grid gap-6 p-6 sm:grid-cols-[1fr_1fr]"><div><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700"><MessageCircle className="h-5 w-5" /></span><h2 className="mt-5 text-2xl font-bold text-slate-900">Choose the right support</h2><p className="mt-3 text-sm leading-6 text-slate-500">Tell us whether you need help with an appointment, doctor selection, account access or medical records.</p></div><div className="space-y-2">{["Booking an appointment", "Changing or canceling a visit", "Prescription and records", "Payment support"].map((item) => <div key={item} className="rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700">{item}</div>)}</div></CardContent></Card>
          <Card className="rounded-2xl border-slate-200 bg-[#112A2E] text-white shadow-sm"><CardContent className="p-6"><MapPin className="h-5 w-5 text-emerald-300" /><h2 className="mt-5 text-xl font-bold">Healthcare support center</h2><p className="mt-3 text-sm leading-6 text-slate-300">Online support is available for patients and visitors across our connected care network.</p><Button asChild variant="outline" className="mt-6 rounded-full border-white/20 bg-white/[0.06] text-white hover:bg-white/10 hover:text-white"><a href="mailto:support@novacare.health">Contact us<ArrowRight className="ml-2 h-4 w-4" /></a></Button></CardContent></Card>
        </section>
      </div>
    </main>
  );
}
