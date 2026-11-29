import NovaCareHome from "@/components/modules/Home/NovaCareHome";
import { getDoctors } from "@/services/admin/doctorManagement";
import { getSpecialities } from "@/services/admin/specialitiesManagement";
import { ISpecialty } from "@/types/specialities.interface";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NovaCare Health | Your Health, Our Priority",
  description: "Find trusted healthcare specialists and book an appointment with NovaCare Health.",
};

export const revalidate = 300;

export default async function HomePage() {
  const [specialtyResult, doctorResult] = await Promise.all([
    getSpecialities(),
    getDoctors("limit=1&sortBy=createdAt&sortOrder=desc"),
  ]);

  const specialties = (specialtyResult?.success && Array.isArray(specialtyResult.data)
    ? specialtyResult.data
    : []) as ISpecialty[];
  const availableDoctorCount = Number(doctorResult?.meta?.total);
  const doctorCount = doctorResult?.success && Number.isFinite(availableDoctorCount)
    ? availableDoctorCount
    : null;

  return <NovaCareHome specialties={specialties} doctorCount={doctorCount} />;
}
