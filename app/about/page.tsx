import type { Metadata } from 'next';
import { MapPin, CheckCircle } from 'lucide-react';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us | Travel Unbound',
  description: 'Learn about the story behind Travel Unbound and why we are the most trusted experiential travel experts with local guides and custom itineraries.',
};

export default function AboutPage() {
  const reasons = [
    { title: "Personally-Vetted Experiences", description: "Every itinerary and location is personally visited and vetted by our team to ensure the highest quality." },
    { title: "Local Expert Guides", description: "We partner with passionate local guides who offer authentic, immersive insights into their cultures." },
    { title: "Custom Itineraries", description: "Your journey is uniquely yours. We tailor every detail to match your preferences and pace." },
    { title: "24x7 Support", description: "From the moment you depart until you return home, our dedicated support team is available around the clock." }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <div className="bg-gray-900 text-white py-24 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About Travel Unbound</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Crafting extraordinary journeys for the modern explorer.
        </p>
      </div>

      {/* Story Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
              <p>
                Founded on the belief that travel should be more than just sightseeing, Travel Unbound was born out of a profound passion for exploration and cultural immersion. 
              </p>
              <p>
                We started as a small group of wanderers mapping out the hidden gems of India, and quickly realized that travelers were craving authentic, experiential journeys rather than cookie-cutter tours. Today, we bring that same philosophy to breathtaking destinations worldwide.
              </p>
              <p>
                We are not just a travel agency; we are your personal travel curators. We handle the logistics so you can focus entirely on creating memories that will last a lifetime.
              </p>
            </div>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
             <Image 
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1000&auto=format&fit=crop" 
                alt="Travel team exploring"
                fill
                className="object-cover"
             />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {reasons.map((reason, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <CheckCircle className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Offices</h2>
          <p className="text-gray-600 text-lg">Drop by for a coffee and let's discuss your next adventure.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 border border-gray-200 rounded-2xl bg-white hover:border-blue-500 transition-colors text-center">
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Bangalore HQ</h3>
            <p className="text-gray-600 mb-4">123 MG Road, Bengaluru,<br/>Karnataka 560001, India</p>
          </div>
          
          <div className="p-8 border border-gray-200 rounded-2xl bg-white hover:border-blue-500 transition-colors text-center">
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Kochi, Kerala</h3>
            <p className="text-gray-600 mb-4">45 Marine Drive, Ernakulam,<br/>Kochi 682031, India</p>
          </div>
          
          <div className="p-8 border border-gray-200 rounded-2xl bg-white hover:border-blue-500 transition-colors text-center">
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Nairobi, Kenya</h3>
            <p className="text-gray-600 mb-4">789 Safari Link Rd, Westlands,<br/>Nairobi, Kenya</p>
          </div>
        </div>
      </section>
    </div>
  );
}
