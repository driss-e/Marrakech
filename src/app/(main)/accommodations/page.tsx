import Image from 'next/image';
import { BedDouble, Bath, Star, Search, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from '@/components/page-header';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { accommodations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AccommodationsPage() {
  return (
    <div className="container mx-auto">
      <PageHeader>
        <PageHeaderHeading>Find Your Perfect Stay</PageHeaderHeading>
        <PageHeaderDescription>Search for hotels, riads, and more across Morocco.</PageHeaderDescription>
      </PageHeader>

      <Card className="mb-8">
        <CardContent className="p-4">
          <form className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-end">
            <div className="md:col-span-2">
              <Label htmlFor="destination">Destination</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="destination" placeholder="e.g., Marrakech, Fes..." className="pl-9" />
              </div>
            </div>
            <div>
              <Label htmlFor="price-range">Price Range</Label>
              <Select>
                <SelectTrigger id="price-range">
                  <SelectValue placeholder="Any price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">$0 - $100</SelectItem>
                  <SelectItem value="medium">$100 - $300</SelectItem>
                  <SelectItem value="high">$300+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full md:w-auto">
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {accommodations.map((item) => {
          const image = PlaceHolderImages.find(p => p.id === item.imageId);
          return (
            <Card key={item.id} className="group flex flex-col overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                {image && 
                  <Image src={image.imageUrl} alt={item.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={image.imageHint} />
                }
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-0 right-0 p-2">
                  <div className="flex items-center gap-1 rounded-full bg-accent px-2 py-1 text-xs font-bold text-accent-foreground">
                    <Star className="h-3 w-3 fill-current" />
                    <span>{item.rating.toFixed(1)}</span>
                  </div>
                </div>
                 <div className="absolute top-2 left-2 rounded-full bg-primary/80 px-2 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-sm">
                    {item.type}
                </div>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{item.location}</p>
              </CardHeader>
              <CardContent className="flex-grow p-4 pt-0">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><BedDouble className="h-4 w-4" /> {item.specs.beds} Beds</span>
                    <span className="flex items-center gap-1.5"><Bath className="h-4 w-4" /> {item.specs.baths} Baths</span>
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between bg-secondary/50 p-4">
                <div>
                    <span className="text-xl font-bold text-primary">${item.pricePerNight}</span>
                    <span className="text-sm text-muted-foreground"> / night</span>
                </div>
                <Button>Book Now</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}