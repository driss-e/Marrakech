import Image from 'next/image';
import { Star } from 'lucide-react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';
import { activities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ActivitiesPage() {
  return (
    <div className="container mx-auto">
      <PageHeader>
        <PageHeaderHeading>Unforgettable Experiences</PageHeaderHeading>
        <PageHeaderDescription>Discover activities and tours that make your Moroccan adventure unique.</PageHeaderDescription>
      </PageHeader>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {activities.map((activity) => {
          const image = PlaceHolderImages.find(p => p.id === activity.imageId);
          return (
            <Card key={activity.id} className="group flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                {image && 
                  <Image src={image.imageUrl} alt={activity.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={image.imageHint} />
                }
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 p-4">
                    <CardTitle className="font-headline text-2xl text-white">{activity.name}</CardTitle>
                </div>
                <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">
                    <Star className="h-3 w-3 fill-current" />
                    <span>{activity.rating.toFixed(1)}</span>
                </div>
              </div>
              <CardContent className="flex-grow p-4">
                <p className="line-clamp-3 text-sm text-muted-foreground">{activity.description}</p>
              </CardContent>
              <CardFooter className="flex items-center justify-between bg-secondary/30 p-4">
                <p className="text-sm text-muted-foreground">{activity.location}</p>
                <p className="text-lg font-bold text-primary">${activity.price}</p>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}