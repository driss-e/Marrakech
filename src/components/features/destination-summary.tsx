'use client';

import { useState, useTransition } from 'react';
import { Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { summarizeDestinationInfo } from '@/ai/flows/summarize-destination-info';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription } from '../ui/alert';

type Props = {
  destinationName: string;
  destinationDetails: string;
};

export default function DestinationSummary({ destinationName, destinationDetails }: Props) {
  const [isPending, startTransition] = useTransition();
  const [summary, setSummary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSummarize = () => {
    startTransition(async () => {
      setError(null);
      const result = await summarizeDestinationInfo({ destinationName, destinationDetails });
      if (result.summary) {
        setSummary(result.summary);
      } else {
        setError('Could not generate summary.');
      }
    });
  };

  if (summary) {
    return (
        <Alert>
            <Sparkles className="h-4 w-4" />
            <AlertDescription>{summary}</AlertDescription>
        </Alert>
    )
  }

  if(isPending) {
    return (
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
        </div>
    )
  }
  
  return (
    <Button onClick={handleSummarize} disabled={isPending}>
      <Sparkles className="mr-2 h-4 w-4" />
      Generate Summary
    </Button>
  );
}
