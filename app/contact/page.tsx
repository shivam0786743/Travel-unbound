import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';

export const metadata: Metadata = {
  title: 'Contact Us & Plan Your Trip | Travel Unbound',
  description: 'Get in touch with Travel Unbound experts. Plan your bespoke travel itinerary by submitting a quick enquiry form.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-4">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Ready for your next adventure?
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our travel experts are ready to curate the perfect itinerary tailored to your preferences. 
          </p>
        </div>
        
        <BookingForm />
      </div>
    </div>
  );
}
