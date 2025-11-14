
export type Destination = {
  name: string;
  slug: string;
  description: string;
  imageId: string;
  coordinates: { lat: number; lng: number };
};

export type Accommodation = {
  id: number;
  name: string;
  location: string;
  pricePerNight: number;
  rating: number;
  type: 'Riad' | 'Hotel' | 'Apartment';
  imageId: string;
  specs: { beds: number, baths: number };
};

export type Activity = {
  id: number;
  name: string;
  description: string;
  price: number;
  rating: number;
  location: string;
  imageId: string;
};

export const destinations: Destination[] = [
  {
    name: 'Marrakech',
    slug: 'marrakech',
    description: 'The vibrant heart of Morocco, known for its bustling Jemaa el-Fna square, colorful souks, and stunning palaces. A city of magic and endless discovery.',
    imageId: 'destination-marrakech',
    coordinates: { lat: 31.6295, lng: -7.9811 }
  },
  {
    name: 'Fes',
    slug: 'fes',
    description: 'The cultural and spiritual center of Morocco. Home to the world\'s oldest university and a labyrinthine medina that transports you back in time.',
    imageId: 'destination-fes',
    coordinates: { lat: 34.0181, lng: -5.0078 }
  },
  {
    name: 'Chefchaouen',
    slug: 'chefchaouen',
    description: 'The famous "Blue Pearl" of Morocco. A charming town nestled in the Rif Mountains, where every street and building is painted a brilliant shade of blue.',
    imageId: 'destination-chefchaouen',
    coordinates: { lat: 35.1716, lng: -5.2692 }
  },
  {
    name: 'Sahara Desert',
    slug: 'sahara-desert',
    description: 'Experience the vast, breathtaking landscapes of the Sahara. Ride camels over towering dunes, sleep under a blanket of stars, and discover the silence of the desert.',
    imageId: 'destination-sahara',
    coordinates: { lat: 30.5653, lng: -4.7311 }
  },
  {
    name: 'Essaouira',
    slug: 'essaouira',
    description: 'A breezy coastal town known for its fresh seafood, historic ramparts, and a laid-back artsy vibe. A perfect escape from the bustling cities.',
    imageId: 'destination-essaouira',
    coordinates: { lat: 31.5085, lng: -9.7595 }
  },
  {
    name: 'Ait Benhaddou',
    slug: 'ait-benhaddou',
    description: 'A fortified village and UNESCO World Heritage site. This stunning ksar has been the backdrop for numerous films and is a masterpiece of Moroccan clay architecture.',
    imageId: 'destination-ait-benhaddou',
    coordinates: { lat: 31.0472, lng: -7.1303 }
  }
];

export const accommodations: Accommodation[] = [
  {
    id: 1,
    name: 'Riad Yasmine',
    location: 'Marrakech',
    pricePerNight: 250,
    rating: 4.9,
    type: 'Riad',
    imageId: 'accommodation-riad-yasmine',
    specs: { beds: 2, baths: 1 }
  },
  {
    id: 2,
    name: 'La Mamounia Palace',
    location: 'Marrakech',
    pricePerNight: 800,
    rating: 5.0,
    type: 'Hotel',
    imageId: 'accommodation-la-mamounia',
    specs: { beds: 1, baths: 1 }
  },
  {
    id: 3,
    name: 'Riad Fes - Relais & Châteaux',
    location: 'Fes',
    pricePerNight: 350,
    rating: 4.8,
    type: 'Riad',
    imageId: 'accommodation-riad-fes',
    specs: { beds: 2, baths: 2 }
  },
  {
    id: 4,
    name: 'Lina Ryad & Spa',
    location: 'Chefchaouen',
    pricePerNight: 180,
    rating: 4.7,
    type: 'Riad',
    imageId: 'accommodation-lina-ryad',
    specs: { beds: 1, baths: 1 }
  },
   {
    id: 5,
    name: 'Sahara Desert Luxury Camp',
    location: 'Merzouga',
    pricePerNight: 400,
    rating: 4.9,
    type: 'Hotel',
    imageId: 'accommodation-sahara-camp',
    specs: { beds: 1, baths: 1 }
  },
   {
    id: 6,
    name: 'Heure Bleue Palais',
    location: 'Essaouira',
    pricePerNight: 280,
    rating: 4.8,
    type: 'Hotel',
    imageId: 'accommodation-heure-bleue',
    specs: { beds: 2, baths: 1 }
  }
];

export const activities: Activity[] = [
  {
    id: 1,
    name: 'Marrakech Hot Air Balloon Ride',
    description: 'Witness a breathtaking sunrise over the Atlas Mountains from a hot air balloon, followed by a traditional Berber breakfast.',
    price: 180,
    rating: 4.9,
    location: 'Marrakech',
    imageId: 'activity-balloon-marrakech'
  },
  {
    id: 2,
    name: 'Fes Tannery Tour & Leather Crafting',
    description: 'Visit the ancient tanneries of Fes and learn the traditional art of leather crafting from local artisans.',
    price: 60,
    rating: 4.7,
    location: 'Fes',
    imageId: 'activity-fes-tannery'
  },
  {
    id: 3,
    name: 'Sahara Camel Trek at Sunset',
    description: 'A classic desert experience. Ride a camel across the stunning Erg Chebbi dunes as the sun sets over the horizon.',
    price: 90,
    rating: 4.8,
    location: 'Merzouga',
    imageId: 'activity-camel-trek'
  },
  {
    id: 4,
    name: 'Moroccan Cooking Class in a Riad',
    description: 'Learn the secrets of Moroccan cuisine, from tagine to couscous, in an authentic riad kitchen.',
    price: 75,
    rating: 4.9,
    location: 'Marrakech',
    imageId: 'activity-cooking-class'
  },
  {
    id: 5,
    name: 'Hiking in the Rif Mountains',
    description: 'Explore the scenic trails and waterfalls around Chefchaouen with a knowledgeable local guide.',
    price: 50,
    rating: 4.6,
    location: 'Chefchaouen',
    imageId: 'activity-rif-hike'
  },
  {
    id: 6,
    name: 'Surfing Lesson in Taghazout',
    description: 'Catch some waves on the Atlantic coast. Perfect for beginners and experienced surfers alike.',
    price: 45,
    rating: 4.7,
    location: 'Taghazout',
    imageId: 'activity-surfing'
  },
  {
    id: 7,
    name: 'Jardin Majorelle & YSL Museum Visit',
    description: 'Explore the iconic cobalt blue gardens created by Jacques Majorelle and the museum dedicated to fashion legend Yves Saint Laurent.',
    price: 30,
    rating: 4.8,
    location: 'Marrakech',
    imageId: 'activity-jardin-majorelle'
  },
  {
    id: 8,
    name: 'Ouzoud Waterfalls Day Trip',
    description: 'Escape the city and visit the stunning Ouzoud Waterfalls, the highest in North Africa. Look out for the resident monkeys!',
    price: 120,
    rating: 4.7,
    location: 'Near Marrakech',
    imageId: 'activity-ouzoud-falls'
  }
];
