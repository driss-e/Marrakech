import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';
import { destinations, activities } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { MoroccanPattern } from '@/components/moroccan-pattern';

export default function DashboardPage() {
  const popularDestinations = destinations.slice(0, 4);
  const recommendedActivities = activities.slice(0, 4);

  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-main');

  return (
    <div className="container mx-auto">
      <div className="relative mb-12 overflow-hidden rounded-lg">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="relative grid min-h-[400px] content-end gap-4 p-8 text-primary-foreground md:p-12">
          <h1 className="font-headline text-4xl font-bold text-white drop-shadow-lg md:text-6xl">
            Discover the Soul of Morocco
          </h1>
          <p className="max-w-xl text-lg text-white/90 drop-shadow-md">
            Let our AI craft your perfect journey. Personalized itineraries, hidden gems, and unforgettable experiences await.
          </p>
          <div className="flex gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/itinerary">
                Create Your Itinerary <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <section className="mb-16">
        <PageHeader>
          <PageHeaderHeading>Popular Destinations</PageHeaderHeading>
          <PageHeaderDescription>Explore the most loved cities and landmarks across Morocco.</PageHeaderDescription>
        </PageHeader>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popularDestinations.map((destination) => {
            const image = PlaceHolderImages.find(p => p.id === destination.imageId);
            return (
              <Card key={destination.slug} className="group overflow-hidden">
                <CardHeader className="relative h-48 p-0">
                  {image &&
                    <Image src={image.imageUrl} alt={destination.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={image.imageHint} />
                  }
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-0 p-4">
                    <CardTitle className="font-headline text-2xl text-white">{destination.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <p className="line-clamp-3 text-sm text-muted-foreground">{destination.description}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button asChild variant="link" className="p-0">
                    <Link href={`/destinations/${destination.slug}`}>
                      Explore More <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </section>

      <section>
        <PageHeader>
          <PageHeaderHeading>Recommended Activities</PageHeaderHeading>
          <PageHeaderDescription>Immerse yourself in Moroccan culture with these unique experiences.</PageHeaderDescription>
        </PageHeader>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recommendedActivities.map((activity) => {
             const image = PlaceHolderImages.find(p => p.id === activity.imageId);
            return (
            <Card key={activity.id} className="group flex flex-col">
              <div className="relative overflow-hidden rounded-t-lg">
                {image && 
                  <Image src={image.imageUrl} alt={activity.name} width={400} height={300} className="w-full object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={image.imageHint} />
                }
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute bottom-0 right-0 p-2">
                  <div className="flex items-center gap-1 rounded-full bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">
                    <Star className="h-3 w-3 fill-current" />
                    <span>{activity.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="font-headline text-xl">{activity.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow p-4 pt-0">
                <p className="line-clamp-2 text-sm text-muted-foreground">{activity.description}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <p className="font-bold text-primary">${activity.price}</p>
              </CardFooter>
            </Card>
            )
          })}
        </div>
      </section>
    </div>
  );
}