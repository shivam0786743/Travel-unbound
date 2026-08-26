"use client";

import { useState } from 'react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    dateOfTravel: '',
    numberOfPeople: 1,
    hotelCategory: 'Standard',
    numberOfChildren: 0,
  });
  
  const [contactNumber, setContactNumber] = useState<string | undefined>('');
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic client validation
    if (!formData.fullName || !formData.email || !formData.dateOfTravel || !contactNumber) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (formData.numberOfPeople < 1) {
      setStatus('error');
      setErrorMessage('Number of people must be at least 1.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          contactNumber,
          numberOfPeople: Number(formData.numberOfPeople),
          numberOfChildren: Number(formData.numberOfChildren),
        }),
      });

      let data;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        throw new Error(`Unexpected response from server (Status: ${response.status})`);
      }

      if (!response.ok) {
        throw new Error(data?.error || 'Something went wrong');
      }

      setStatus('success');
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        dateOfTravel: '',
        numberOfPeople: 1,
        hotelCategory: 'Standard',
        numberOfChildren: 0,
      });
      setContactNumber('');
      
    } catch (error: any) {
      setStatus('error');
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Plan Your Dream Trip</h2>
      <p className="text-gray-600 text-center mb-8">Fill out the details below and our travel experts will get in touch with you shortly.</p>
      
      {status === 'success' && (
        <div className="mb-6 p-4 bg-green-50 text-green-800 rounded-xl flex items-center gap-3 border border-green-200">
          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
          <p className="font-medium">Thank you! Your enquiry has been submitted successfully. We will contact you soon.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="mb-6 p-4 bg-red-50 text-red-800 rounded-xl flex items-center gap-3 border border-red-200">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <p className="font-medium">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Full Name <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 bg-white"
              placeholder="John Doe"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Email Address <span className="text-red-500">*</span></label>
            <input 
              type="email" 
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 bg-white"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Contact Number <span className="text-red-500">*</span></label>
            <div className="phone-input-wrapper">
              <PhoneInput
                international
                defaultCountry="IN"
                value={contactNumber}
                onChange={setContactNumber}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all bg-white text-gray-900"
              />
            </div>
            <style jsx global>{`
              .phone-input-wrapper .PhoneInputInput {
                border: none;
                outline: none;
                background: transparent;
                padding-left: 0.5rem;
                font-size: 1rem;
                color: #111827;
              }
              .phone-input-wrapper .PhoneInputCountry {
                margin-right: 0.5rem;
              }
            `}</style>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Date of Travel <span className="text-red-500">*</span></label>
            <input 
              type="date" 
              name="dateOfTravel"
              required
              min={today}
              value={formData.dateOfTravel}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 bg-white"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">No. of People <span className="text-red-500">*</span></label>
            <input 
              type="number" 
              name="numberOfPeople"
              required
              min="1"
              value={formData.numberOfPeople}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 bg-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">No. of Children</label>
            <input 
              type="number" 
              name="numberOfChildren"
              min="0"
              value={formData.numberOfChildren}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-gray-900 bg-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Hotel Category <span className="text-red-500">*</span></label>
            <select 
              name="hotelCategory"
              required
              value={formData.hotelCategory}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white text-gray-900"
            >
              <option value="Standard">Standard</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Luxury">Luxury</option>
            </select>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={status === 'loading'}
          className="w-full py-4 mt-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin" />
              Submitting...
            </>
          ) : (
            'Submit Enquiry'
          )}
        </button>
      </form>
    </div>
  );
}
