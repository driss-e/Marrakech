import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';
import { InteractiveMap } from '@/components/features/interactive-map';
import { destinations } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

export default function MapPage() {
  if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) {
    return (
      <div className="container mx-auto">
        <PageHeader>
          <PageHeaderHeading>Interactive Map of Morocco</PageHeaderHeading>
          <PageHeaderDescription>Visualize destinations and plan your route.</PageHeaderDescription>
        </PageHeader>
        <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Configuration Error</AlertTitle>
            <AlertDescription>
                Google Maps API key is not configured. Please add <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to your environment variables.
            </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <div className="container mx-auto py-4">
        <PageHeader className="p-0">
          <PageHeaderHeading>Interactive Map of Morocco</PageHeaderHeading>
          <PageHeaderDescription>Visualize destinations and plan your route across this beautiful country.</PageHeaderDescription>
        </PageHeader>
      </div>
      <div className="flex-grow">
        <InteractiveMap destinations={destinations} />
      </div>
    </div>
  );
}
