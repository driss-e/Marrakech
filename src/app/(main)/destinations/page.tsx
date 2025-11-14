import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';
import { destinations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DestinationsPage() {
  return (
    <div className="container mx-auto">
      <PageHeader>
        <PageHeaderHeading>Explore Morocco</PageHeaderHeading>
        <PageHeaderDescription>From bustling medinas to serene deserts, discover the magic of Morocco.</PageHeaderDescription>
      </PageHeader>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => {
          const image = PlaceHolderImages.find(p => p.id === destination.imageId);
          return (
            <Card key={destination.slug} className="group overflow-hidden">
              <CardHeader className="relative h-64 p-0">
                {image && 
                  <Image src={image.imageUrl} alt={destination.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={image.imageHint} />
                }
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <CardTitle className="font-headline text-3xl text-white">{destination.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <p className="line-clamp-4 text-muted-foreground">{destination.description}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild variant="secondary" className="group/button">
                  <Link href={`/destinations/${destination.slug}`}>
                    Discover {destination.name}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}