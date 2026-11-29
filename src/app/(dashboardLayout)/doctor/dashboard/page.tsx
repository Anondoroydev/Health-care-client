import DoctorPortalCards from "@/components/modules/Doctor/DoctorPortalCards";
import { getUserInfo } from "@/services/auth/getUserInfo";
import { getDashboardMetaData } from "@/services/meta/dashboard.service";
import { getDoctorOwnSchedules } from "@/services/doctor/doctorScedule.services";
import { getMyAppointments } from "@/services/patient/appointment.service";
import { IAppointment } from "@/types/appointments.interface";
import { IDoctorDashboardMeta } from "@/types/meta.interface";
import { IDoctorSchedule } from "@/types/schedule.interface";

export const dynamic = "force-dynamic";

export default async function DoctorDashboardPage() {
  const [user, metaResult, appointmentResult, scheduleResult] = await Promise.all([
    getUserInfo(),
    getDashboardMetaData(),
    getMyAppointments("limit=100&sortBy=createdAt&sortOrder=desc"),
    getDoctorOwnSchedules("limit=6&sortBy=createdAt&sortOrder=desc"),
  ]);

  const stats = (metaResult?.success ? metaResult.data : null) as IDoctorDashboardMeta | null;
  const appointments = (appointmentResult?.success && Array.isArray(appointmentResult.data)
    ? appointmentResult.data
    : []) as IAppointment[];
  const schedules = (scheduleResult?.success && Array.isArray(scheduleResult.data)
    ? scheduleResult.data
    : []) as IDoctorSchedule[];

  return (
    <DoctorPortalCards
      doctorName={user?.name || "Doctor"}
      stats={stats}
      appointments={appointments}
      schedules={schedules}
    />
  );
}
