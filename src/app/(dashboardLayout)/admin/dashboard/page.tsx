import AdminPortalDashboard from "@/components/modules/Admin/AdminPortalDashboard";
import { getDoctors } from "@/services/admin/doctorManagement";
import { getAppointments } from "@/services/admin/appoitmentsManagement";
import { getSpecialities } from "@/services/admin/specialitiesManagement";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getDashboardMetaData } from "@/services/meta/dashboard.service";
import { IAppointment } from "@/types/appointments.interface";
import { IDoctor } from "@/types/doctor.interface";
import { IAdminDashboardMeta } from "@/types/meta.interface";
import { ISpecialty } from "@/types/specialities.interface";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [user, metaResult, doctorResult, appointmentResult, specialtyResult] = await Promise.all([
    getUserInfo(),
    getDashboardMetaData(),
    getDoctors("limit=6&sortBy=createdAt&sortOrder=desc"),
    getAppointments("limit=6&sortBy=createdAt&sortOrder=desc"),
    getSpecialities(),
  ]);

  const meta = (metaResult?.success ? metaResult.data : null) as IAdminDashboardMeta | null;
  const doctors = (doctorResult?.success && Array.isArray(doctorResult.data) ? doctorResult.data : []) as IDoctor[];
  const appointments = (appointmentResult?.success && Array.isArray(appointmentResult.data) ? appointmentResult.data : []) as IAppointment[];
  const departments = (specialtyResult?.success && Array.isArray(specialtyResult.data) ? specialtyResult.data : []) as ISpecialty[];

  return (
    <AdminPortalDashboard
      adminName={user?.name || "Administrator"}
      meta={meta}
      doctors={doctors}
      appointments={appointments}
      departments={departments}
    />
  );
}
