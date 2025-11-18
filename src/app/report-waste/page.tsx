import { ReportWasteForm } from "@/components/report-waste-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ReportWastePage() {
  return (
    <div className="p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Report a Waste Site</CardTitle>
            <CardDescription>
              Help us keep the community clean. Upload a photo of a waste site, and we'll analyze it to alert nearby waste pickers.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ReportWasteForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
