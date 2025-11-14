'use client';

import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow } from '@vis.gl/react-google-maps';
import type { Destination } from '@/lib/data';
import { useState } from 'react';

type Props = {
  destinations: Destination[];
};

export function InteractiveMap({ destinations }: Props) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!;
  const position = { lat: 31.7917, lng: -7.0926 }; // Center of Morocco

  const [selected, setSelected] = useState<Destination | null>(null);

  return (
    <APIProvider apiKey={apiKey}>
      <div style={{ height: '100%', width: '100%' }}>
        <Map
          defaultCenter={position}
          defaultZoom={6}
          gestureHandling={'greedy'}
          disableDefaultUI={true}
          mapId={'marrakech-navigator-map'}
        >
          {destinations.map((dest) => (
            <AdvancedMarker
              key={dest.slug}
              position={dest.coordinates}
              onClick={() => setSelected(dest)}
            >
              <Pin background={'hsl(var(--primary))'} borderColor={'hsl(var(--primary))'} glyphColor={'hsl(var(--primary-foreground))'} />
            </AdvancedMarker>
          ))}

          {selected && (
            <InfoWindow position={selected.coordinates} onCloseClick={() => setSelected(null)}>
                <div className="p-2">
                    <h3 className="font-headline text-lg">{selected.name}</h3>
                    <p className="text-sm text-muted-foreground">{selected.description.substring(0, 50)}...</p>
                </div>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  );
}
