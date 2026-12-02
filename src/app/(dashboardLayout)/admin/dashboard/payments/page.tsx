import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAppointments } from "@/services/admin/appoitmentsManagement";
import { IAppointment } from "@/types/appointments.interface";
import { CircleDollarSign, CreditCard, Clock3, CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

const formatMoney = (amount: number) => `৳${amount.toLocaleString("en-BD", { maximumFractionDigits: 0 })}`;

export default async function PaymentsDashboardPage() {
  const response = await getAppointments("limit=100&sortBy=createdAt&sortOrder=desc");
  const appointments = (response?.success && Array.isArray(response.data) ? response.data : []) as IAppointment[];
  const paid = appointments.filter((item) => item.paymentStatus === "PAID");
  const unpaid = appointments.filter((item) => item.paymentStatus === "UNPAID");
  const paidRevenue = paid.reduce((total, item) => total + Number(item.payment?.amount || 0), 0);

  const rows = appointments.slice(0, 30);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Finance</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Payments</h1>
        <p className="mt-1 text-sm text-slate-500">Appointment payments, transaction status and collected revenue.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-2xl border-slate-200/80 bg-[#112A2E] text-white"><CardContent className="p-5"><CircleDollarSign className="h-5 w-5 text-emerald-300" /><p className="mt-5 text-xs font-medium text-slate-300">Paid revenue</p><p className="mt-1 text-2xl font-bold">{formatMoney(paidRevenue)}</p></CardContent></Card>
        <Card className="rounded-2xl border-slate-200/80"><CardContent className="p-5"><CreditCard className="h-5 w-5 text-slate-500" /><p className="mt-5 text-xs font-medium text-slate-500">Paid appointments</p><p className="mt-1 text-2xl font-bold text-slate-900">{paid.length}</p></CardContent></Card>
        <Card className="rounded-2xl border-slate-200/80"><CardContent className="p-5"><Clock3 className="h-5 w-5 text-amber-600" /><p className="mt-5 text-xs font-medium text-slate-500">Awaiting payment</p><p className="mt-1 text-2xl font-bold text-slate-900">{unpaid.length}</p></CardContent></Card>
        <Card className="rounded-2xl border-slate-200/80"><CardContent className="p-5"><CheckCircle2 className="h-5 w-5 text-emerald-600" /><p className="mt-5 text-xs font-medium text-slate-500">Collection rate</p><p className="mt-1 text-2xl font-bold text-slate-900">{appointments.length ? Math.round((paid.length / appointments.length) * 100) : 0}%</p></CardContent></Card>
      </div>

      <Card className="rounded-2xl border-slate-200/80">
        <CardHeader className="pb-3"><CardTitle className="text-lg">Recent transactions</CardTitle></CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[760px] text-left">
            <thead className="border-y border-slate-100 bg-slate-50/70 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3 font-semibold">Patient</th><th className="px-5 py-3 font-semibold">Doctor</th><th className="px-5 py-3 font-semibold">Amount</th><th className="px-5 py-3 font-semibold">Transaction</th><th className="px-5 py-3 font-semibold">Status</th><th className="px-5 py-3 font-semibold">Date</th></tr></thead>
            <tbody>
              {rows.map((appointment) => {
                const paidStatus = appointment.paymentStatus === "PAID";
                return (
                  <tr key={appointment.id} className="border-b border-slate-100 last:border-0">
                    <td className="px-5 py-4 text-sm font-semibold text-slate-900">{appointment.patient?.name || "Patient"}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">Dr. {appointment.doctor?.name || "Not assigned"}</td>
                    <td className="px-5 py-4 text-sm font-bold text-slate-900">{formatMoney(Number(appointment.payment?.amount || appointment.doctor?.appointmentFee || 0))}</td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-500">{appointment.payment?.transactionId || "Pending"}</td>
                    <td className="px-5 py-4">{paidStatus ? <Badge className="border-0 bg-emerald-100 text-emerald-700">Paid</Badge> : <Badge className="border-0 bg-amber-100 text-amber-700">Unpaid</Badge>}</td>
                    <td className="px-5 py-4 text-sm text-slate-500">{new Date(appointment.createdAt).toLocaleDateString("en-BD")}</td>
                  </tr>
                );
              })}
              {!rows.length && <tr><td colSpan={6} className="px-5 py-12 text-center text-sm text-slate-500">No payment records found.</td></tr>}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
