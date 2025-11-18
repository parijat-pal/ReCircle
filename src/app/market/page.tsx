import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function MarketPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Marketplace Demands</CardTitle>
          <CardDescription>This feature is coming soon! Recycling industries will post their material demands here.</CardDescription>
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
