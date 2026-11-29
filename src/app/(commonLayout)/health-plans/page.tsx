import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export const dynamic = "force-static";

const HealthPlansPage = () => (
  <main className="container mx-auto flex min-h-[60vh] items-center justify-center px-4 py-16">
    <Card className="w-full max-w-2xl text-center">
      <CardHeader className="items-center gap-4">
        <Badge variant="outline">Coming soon</Badge>
        <CardTitle className="text-3xl">Health plans are not available yet</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <p className="text-muted-foreground">
          Plan enrollment and plan benefits are not currently offered through PH Health Care. You can still find a doctor and book an appointment.
        </p>
        <Button asChild size="lg">
          <Link href="/consultation">Find a doctor</Link>
        </Button>
      </CardContent>
    </Card>
  </main>
);

export default HealthPlansPage;
