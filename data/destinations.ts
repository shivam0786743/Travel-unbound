export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  price: number;
  category: 'india' | 'international';
}

export const destinations: Destination[] = [
  // India Destinations
  {
    id: 'kerala-01',
    name: 'Kerala',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop',
    description: "God's Own Country, known for its palm-lined beaches, backwaters, and lush hills.",
    price: 450,
    category: 'india',
  },
  {
    id: 'hp-02',
    name: 'Himachal Pradesh',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
    description: "A beautiful state in the Himalayas, famous for its trekking, climbing, and skiing.",
    price: 350,
    category: 'india',
  },
  {
    id: 'ladakh-03',
    name: 'Ladakh',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1596701062351-8c2c14d1fdd0?q=80&w=1000&auto=format&fit=crop',
    description: "Known as the Land of High Passes, offering stunning landscapes and Tibetan-Buddhist culture.",
    price: 550,
    category: 'india',
  },
  {
    id: 'andaman-04',
    name: 'Andaman',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=1000&auto=format&fit=crop',
    description: "An archipelago known for its pristine beaches, coral reefs, and water sports.",
    price: 600,
    category: 'india',
  },
  {
    id: 'goa-05',
    name: 'Goa',
    country: 'India',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop',
    description: "India's pocket-sized paradise, famous for its beaches, nightlife, and Portuguese heritage.",
    price: 400,
    category: 'india',
  },
  
  // International Destinations
  {
    id: 'kenya-06',
    name: 'Kenya',
    country: 'Kenya',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop',
    description: "Experience the ultimate African safari with diverse wildlife and stunning landscapes.",
    price: 1500,
    category: 'international',
  },
  {
    id: 'vietnam-07',
    name: 'Vietnam',
    country: 'Vietnam',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1000&auto=format&fit=crop',
    description: "A Southeast Asian country known for its beaches, rivers, Buddhist pagodas and bustling cities.",
    price: 800,
    category: 'international',
  },
  {
    id: 'tanzania-08',
    name: 'Tanzania',
    country: 'Tanzania',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000&auto=format&fit=crop', // Reusing a good safari-like image or we can use another
    description: "Home to Kilimanjaro and Serengeti, a perfect destination for wilderness and adventure.",
    price: 1600,
    category: 'international',
  },
  {
    id: 'iceland-09',
    name: 'Iceland',
    country: 'Iceland',
    image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=1000&auto=format&fit=crop',
    description: "The land of fire and ice, featuring volcanoes, geysers, hot springs and lava fields.",
    price: 2000,
    category: 'international',
  },
  {
    id: 'srilanka-10',
    name: 'Sri Lanka',
    country: 'Sri Lanka',
    image: 'https://images.unsplash.com/photo-1539136113336-30b0fb09e1e3?q=80&w=1000&auto=format&fit=crop',
    description: "An island nation with diverse landscapes ranging from rainforest to sandy beaches.",
    price: 700,
    category: 'international',
  },
];
