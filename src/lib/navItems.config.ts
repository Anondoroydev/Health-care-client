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
        { title: "My Patients", href: "/doctor/dashboard/patients", icon: "Users" },
        { title: "Appointments", href: "/doctor/dashboard/appointments", icon: "CalendarDays" },
        { title: "Telehealth", href: "/doctor/dashboard/telehealth", icon: "Video" },
        { title: "E-Prescriptions", href: "/doctor/dashboard/prescriptions", icon: "FileText" },
        { title: "Schedule", href: "/doctor/dashboard/my-schedules", icon: "Clock" },
    ],
    ADMIN: [
        { title: "Overview", href: "/admin/dashboard", icon: "LayoutDashboard" },
        { title: "Doctors & Staff", href: "/admin/dashboard/doctors-management", icon: "Stethoscope" },
        { title: "Patients", href: "/admin/dashboard/patients-management", icon: "Users" },
        { title: "Departments", href: "/admin/dashboard/specialities-management", icon: "Hospital" },
        { title: "Schedules", href: "/admin/dashboard/schedules-management", icon: "Clock" },
        { title: "Payments", href: "/admin/dashboard/payments", icon: "CircleDollarSign" },
        { title: "Billing & Revenue", href: "/admin/dashboard#revenue", icon: "CircleDollarSign" },
        { title: "Settings", href: "/admin/dashboard#settings", icon: "Settings" },
    ],
    SUPER_ADMIN: [
        { title: "Overview", href: "/admin/dashboard", icon: "LayoutDashboard" },
        { title: "Doctors & Staff", href: "/admin/dashboard/doctors-management", icon: "Stethoscope" },
        { title: "Patients", href: "/admin/dashboard/patients-management", icon: "Users" },
        { title: "Departments", href: "/admin/dashboard/specialities-management", icon: "Hospital" },
        { title: "Schedules", href: "/admin/dashboard/schedules-management", icon: "Clock" },
        { title: "Payments", href: "/admin/dashboard/payments", icon: "CircleDollarSign" },
        { title: "Billing & Revenue", href: "/admin/dashboard#revenue", icon: "CircleDollarSign" },
        { title: "Settings", href: "/admin/dashboard#settings", icon: "Settings" },
    ],
};

export const getNavItemsByRole = async (role: UserRole): Promise<NavSection[]> => [
    {
        items: linksByRole[role].map((item) => ({ ...item, roles: [role] })),
    },
];
