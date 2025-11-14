'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useTransition, useState } from 'react';
import { Sparkles, Loader2, Wand2 } from 'lucide-react';
import { generateMoroccoItinerary } from '@/ai/flows/generate-morocco-itinerary';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertTitle, AlertDescription } from '../ui/alert';

const formSchema = z.object({
  interests: z.string().min(10, 'Please tell us a bit more about your interests.'),
  budget: z.enum(['low', 'medium', 'high']),
  duration: z.coerce.number().min(1, 'Duration must be at least 1 day.').max(30, 'Duration cannot exceed 30 days.'),
});

type FormValues = z.infer<typeof formSchema>;

export function ItineraryGenerator() {
  const [isPending, startTransition] = useTransition();
  const [itinerary, setItinerary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: '',
      budget: 'medium',
      duration: 7,
    },
  });

  async function onSubmit(values: FormValues) {
    startTransition(async () => {
      setError(null);
      setItinerary(null);
      try {
        const result = await generateMoroccoItinerary(values);
        if (result.itinerary) {
          setItinerary(result.itinerary);
        } else {
          setError('The AI could not generate an itinerary. Please try again.');
        }
      } catch (e) {
        setError('An unexpected error occurred. Please try again later.');
      }
    });
  }

  return (
    <div className="grid grid-cols-1 gap-8">
      <Card className="border-primary/20 bg-card shadow-lg">
        <CardHeader>
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Wand2 className="h-6 w-6" />
                </div>
                <div>
                    <CardTitle className="font-headline text-2xl">Itinerary Details</CardTitle>
                    <CardDescription>Provide your preferences to get a custom plan.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interests</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., historical sites, nature, food tours, desert landscapes, surfing..."
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (in days)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your budget" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Budget-friendly</SelectItem>
                          <SelectItem value="medium">Standard</SelectItem>
                          <SelectItem value="high">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isPending} size="lg" className="w-full">
                {isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate Itinerary
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isPending && (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                    <Loader2 className="animate-spin" />
                    Crafting your journey...
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <div className="h-4 w-1/3 rounded bg-muted animate-pulse"></div>
                    <div className="h-4 w-full rounded bg-muted animate-pulse"></div>
                    <div className="h-4 w-4/5 rounded bg-muted animate-pulse"></div>
                </div>
                 <div className="space-y-2">
                    <div className="h-4 w-1/3 rounded bg-muted animate-pulse"></div>
                    <div className="h-4 w-full rounded bg-muted animate-pulse"></div>
                    <div className="h-4 w-4/5 rounded bg-muted animate-pulse"></div>
                </div>
            </CardContent>
        </Card>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {itinerary && (
        <Card className="bg-card shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Your Custom Itinerary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none text-foreground prose-headings:font-headline prose-headings:text-primary prose-strong:text-foreground">
              <pre className="whitespace-pre-wrap font-body text-base">{itinerary}</pre>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
