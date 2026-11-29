import { NavItem, NavSection } from "@/types/dashboard.interface";
import { UserRole } from "./auth-utils";

type DashboardLink = Omit<NavItem, "roles">;

const linksByRole: Record<UserRole, DashboardLink[]> = {
    PATIENT: [
        { title: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
        { title: "Appointments", href: "/dashboard/my-appointments", icon: "CalendarDays" },
        { title: "Doctors", href: "/consultation", icon: "Stethoscope" },
        { title: "Prescriptions", href: "/dashboard/my-prescriptions", icon: "FileText" },
        { title: "Health records", href: "/dashboard/health-records", icon: "Activity" },
    ],
    DOCTOR: [
        { title: "Dashboard", href: "/doctor/dashboard", icon: "LayoutDashboard" },
        { title: "Appointments", href: "/doctor/dashboard/appointments", icon: "CalendarDays" },
        { title: "Prescriptions", href: "/doctor/dashboard/prescriptions", icon: "FileText" },
        { title: "My schedule", href: "/doctor/dashboard/my-schedules", icon: "Clock" },
    ],
    ADMIN: [
        { title: "Overview", href: "/admin/dashboard", icon: "LayoutDashboard" },
        { title: "Doctors", href: "/admin/dashboard/doctors-management", icon: "Stethoscope" },
        { title: "Patients", href: "/admin/dashboard/patients-management", icon: "Users" },
        { title: "Appointments", href: "/admin/dashboard/appointments-management", icon: "CalendarDays" },
        { title: "Schedules", href: "/admin/dashboard/schedules-management", icon: "Clock" },
        { title: "Specialities", href: "/admin/dashboard/specialities-management", icon: "Hospital" },
        { title: "Admins", href: "/admin/dashboard/admins-management", icon: "Shield" },
    ],
    SUPER_ADMIN: [
        { title: "Overview", href: "/admin/dashboard", icon: "LayoutDashboard" },
        { title: "Doctors", href: "/admin/dashboard/doctors-management", icon: "Stethoscope" },
        { title: "Patients", href: "/admin/dashboard/patients-management", icon: "Users" },
        { title: "Appointments", href: "/admin/dashboard/appointments-management", icon: "CalendarDays" },
        { title: "Schedules", href: "/admin/dashboard/schedules-management", icon: "Clock" },
        { title: "Specialities", href: "/admin/dashboard/specialities-management", icon: "Hospital" },
        { title: "Admins", href: "/admin/dashboard/admins-management", icon: "Shield" },
    ],
};

export const getNavItemsByRole = async (role: UserRole): Promise<NavSection[]> => [
    {
        items: linksByRole[role].map((item) => ({ ...item, roles: [role] })),
    },
];
