import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function JobsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Find Collection Jobs</CardTitle>
          <CardDescription>This feature is coming soon! Waste pickers will be able to find and accept jobs here.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-48 bg-muted rounded-md">
            <p className="text-muted-foreground">Content coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
