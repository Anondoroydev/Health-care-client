import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getSpecialities } from "@/services/admin/specialitiesManagement";
import { ISpecialty } from "@/types/specialities.interface";
import { ArrowRight, HeartPulse, Stethoscope } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Specialists | NovaCare Health" };

export default async function SpecialistsPage() {
  const response = await getSpecialities();
  const specialties = (response?.success && Array.isArray(response.data) ? response.data : []) as ISpecialty[];
  const specialistCards = specialties.length >= 4
    ? specialties.slice(0, 4)
    : [...specialties, { id: "cardiology", title: "Cardiology" }, { id: "neurology", title: "Neurology" }, { id: "orthopedics", title: "Orthopedics" }].slice(0, 4);

  return (
    <main className="min-h-[calc(100vh-68px)] bg-[#EEF2F6] px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1320px]">
        <section className="rounded-3xl bg-[#112A2E] px-6 py-10 text-white sm:px-10 sm:py-14">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">NovaCare specialists</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">Find the right specialist for your health</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">Browse medical specialties and book a consultation with experienced healthcare professionals.</p>
          <Button asChild className="mt-7 rounded-full bg-emerald-500 px-6 hover:bg-emerald-600"><Link href="/consultation">Browse doctors<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
        </section>

        <section className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3"><div><p className="text-xs text-slate-500">Specialties</p><p className="mt-1 text-xl font-bold text-slate-900">{specialties.length || 4}+</p></div><div><p className="text-xs text-slate-500">Care options</p><p className="mt-1 text-xl font-bold text-slate-900">In-person &amp; online</p></div><div><p className="text-xs text-slate-500">Booking</p><p className="mt-1 text-xl font-bold text-emerald-700">Available now</p></div></section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(specialistCards.length ? specialistCards : [{ id: "general", title: "General Medicine" }]).map((specialty, index) => (
            <Card key={specialty.id} className="rounded-2xl border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">{index % 2 ? <HeartPulse className="h-5 w-5" /> : <Stethoscope className="h-5 w-5" />}</span>
                <h2 className="mt-5 text-xl font-bold text-slate-900">{specialty.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">Appointments, diagnosis, treatment planning and follow-up support.</p>
                <Link href={`/consultation?specialties=${encodeURIComponent(specialty.title)}`} className="mt-5 flex items-center gap-2 text-sm font-bold text-emerald-700">Find a doctor<ArrowRight className="h-4 w-4" /></Link>
              </CardContent>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
