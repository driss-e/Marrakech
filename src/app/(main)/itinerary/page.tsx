import { ItineraryGenerator } from '@/components/features/itinerary-generator';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';
import { MoroccanPattern } from '@/components/moroccan-pattern';

export default function ItineraryPage() {
  return (
    <div className="container relative mx-auto max-w-4xl">
       <div className="absolute -right-32 -top-16 text-primary/5 opacity-30 -z-10">
        <MoroccanPattern className="h-96 w-96"/>
      </div>
       <div className="absolute -left-32 bottom-0 text-primary/5 opacity-30 -z-10">
        <MoroccanPattern className="h-96 w-96" transform="scale(-1, 1)"/>
      </div>
      <PageHeader className="items-center text-center">
        <PageHeaderHeading>Craft Your Dream Moroccan Adventure</PageHeaderHeading>
        <PageHeaderDescription>Tell us your travel style, and our AI will generate a personalized itinerary just for you.</PageHeaderDescription>
      </PageHeader>
      <ItineraryGenerator />
    </div>
  );
}
