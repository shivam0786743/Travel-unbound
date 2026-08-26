import Link from 'next/link';
import Image from 'next/image';
import { Destination } from '@/data/destinations';

interface Props {
  destination: Destination;
}

const DestinationCard = ({ destination }: Props) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col border border-gray-100">
      <div className="relative h-64 overflow-hidden">
        <Image 
          src={destination.image} 
          alt={destination.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800 shadow-sm uppercase tracking-wide">
          {destination.country}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">{destination.name}</h3>
          <p className="text-lg font-bold text-blue-600">
            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumSignificantDigits: 3 }).format(destination.price)}
          </p>
        </div>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
          {destination.description}
        </p>
        
        <Link 
          href={`/contact?destination=${encodeURIComponent(destination.name)}`}
          className="w-full inline-block text-center bg-gray-50 text-blue-600 border border-blue-100 hover:bg-blue-600 hover:text-white font-medium py-2.5 rounded-xl transition-colors"
        >
          Enquire Now
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;
