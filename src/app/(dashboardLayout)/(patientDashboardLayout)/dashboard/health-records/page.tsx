import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getMyProfile } from "@/services/auth/auth.service";
import { Activity, Download, FileText, HeartPulse } from "lucide-react";

export const dynamic = "force-dynamic";

const HealthRecordsPage = async () => {
  const response = await getMyProfile();
  const patient = response?.success ? response.data : null;
  const healthData = patient?.patientHealthData;
  const reports = Array.isArray(patient?.medicalReport) ? patient.medicalReport : [];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-emerald-700">Patient records</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Health records</h1>
        <p className="mt-2 text-sm text-slate-500">Health details and reports saved to your patient profile.</p>
      </div>

      <section className="grid gap-5 lg:grid-cols-3" aria-label="Patient health profile">
        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div><CardTitle className="text-base text-slate-900">Health profile</CardTitle><CardDescription className="mt-1">Details provided to your care team</CardDescription></div>
            <HeartPulse className="h-5 w-5 text-emerald-600" />
          </CardHeader>
          <CardContent>
            {healthData ? (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  ["Blood group", healthData.bloodGroup?.replaceAll("_", " ")],
                  ["Date of birth", healthData.dateOfBirth ? new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(new Date(healthData.dateOfBirth)) : null],
                  ["Gender", healthData.gender?.toLowerCase()],
                  ["Height", healthData.height],
                  ["Weight", healthData.weight],
                  ["Allergy history", healthData.hasAllergies === undefined ? null : healthData.hasAllergies ? "Reported" : "None reported"],
                  ["Diabetes history", healthData.hasDiabetes === undefined ? null : healthData.hasDiabetes ? "Reported" : "None reported"],
                  ["Past surgeries", healthData.hasPastSurgeries === undefined ? null : healthData.hasPastSurgeries ? "Reported" : "None reported"],
                  ["Smoking status", healthData.smokingStatus === undefined ? null : healthData.smokingStatus ? "Current" : "Never reported"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-slate-50 p-4">
                    <p className="text-xs font-medium text-slate-500">{label}</p>
                    <p className="mt-1 capitalize font-semibold text-slate-900">{value || "Not recorded"}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">
                Health information has not been added to your profile yet. Only details you provide are shown here.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
          <CardHeader><CardTitle className="text-base text-slate-900">Record status</CardTitle><CardDescription>Your currently stored information</CardDescription></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-slate-100 p-4"><span className="flex items-center gap-2 text-sm text-slate-600"><Activity className="h-4 w-4 text-emerald-600" />Health profile</span><Badge className={healthData ? "border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50" : "border-0 bg-amber-50 text-amber-700 hover:bg-amber-50"}>{healthData ? "Available" : "Not added"}</Badge></div>
            <div className="flex items-center justify-between rounded-xl border border-slate-100 p-4"><span className="flex items-center gap-2 text-sm text-slate-600"><FileText className="h-4 w-4 text-emerald-600" />Medical reports</span><Badge className="border-0 bg-slate-100 text-slate-700 hover:bg-slate-100">{reports.length}</Badge></div>
            <Button asChild variant="outline" className="w-full border-slate-200"><a href="/my-profile">Edit profile</a></Button>
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
        <CardHeader><CardTitle className="text-base text-slate-900">Medical reports</CardTitle><CardDescription>Reports attached to your patient record</CardDescription></CardHeader>
        <CardContent className="space-y-3">
          {reports.length ? reports.map((report: { id: string; reportName: string; reportLink: string; createdAt: string }) => (
            <div key={report.id} className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <span className="rounded-xl bg-rose-50 p-2.5 text-rose-700"><FileText className="h-5 w-5" /></span>
                <div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-900">{report.reportName}</p><p className="mt-1 text-xs text-slate-500">Added {new Intl.DateTimeFormat("en-BD", { dateStyle: "medium", timeZone: "Asia/Dhaka" }).format(new Date(report.createdAt))}</p></div>
              </div>
              <Button asChild variant="outline" className="w-full shrink-0 border-slate-200 sm:w-auto"><a href={report.reportLink} target="_blank" rel="noreferrer"><Download className="mr-2 h-4 w-4" />Open report</a></Button>
            </div>
          )) : (
            <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">No medical reports have been attached to your account yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default HealthRecordsPage;
