// src/pages/RegisterInstitution.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaPhone, FaDollarSign, FaBook, FaBuilding } from 'react-icons/fa';

const RegisterInstitution = () => {
  const [formData, setFormData] = useState({
    institutionName: '',
    constitutionType: '',
    coursesOffered: '',
    isPaid: '',
    location: '',
    phoneNumber: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Institution Data Submitted:", formData);
    // TODO: Connect this to your backend API
    alert("Institution registration submitted successfully!");
  };

  return (
    <div className="min-h-screen bg-[#0D1B2A] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C2541]/50 to-[#0D1B2A] overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-bodhi-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl w-full space-y-8 bg-[#1C2541]/80 backdrop-blur-md p-8 md:p-12 rounded-2xl border border-bodhi-gold/20 shadow-2xl">
        
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-6">
          <Link to="/signup" className="text-bodhi-gold/70 hover:text-bodhi-gold transition-colors">
            <FaArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="text-3xl font-serif font-bold text-white">
              Register Your <span className="text-bodhi-gold">Institution</span>
            </h2>
            <p className="text-bodhi-cream/60 mt-1 text-sm">
              List your space on the Bodhi Trail network
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Row 1: Name and Constitution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-bodhi-cream/80 mb-1">
                <FaBuilding className="inline mr-2 text-bodhi-gold" /> Institution Name
              </label>
              <input
                type="text"
                name="institutionName"
                required
                value={formData.institutionName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#0D1B2A]/50 border border-bodhi-gold/20 rounded-lg text-white placeholder-bodhi-cream/30 focus:outline-none focus:border-bodhi-gold focus:ring-1 focus:ring-bodhi-gold transition-all"
                placeholder="e.g. Lumbini Vipassana Center"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-bodhi-cream/80 mb-1">
                <FaBook className="inline mr-2 text-bodhi-gold" /> Constitution / Affiliation
              </label>
              <input
                type="text"
                name="constitutionType"
                required
                value={formData.constitutionType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#0D1B2A]/50 border border-bodhi-gold/20 rounded-lg text-white placeholder-bodhi-cream/30 focus:outline-none focus:border-bodhi-gold focus:ring-1 focus:ring-bodhi-gold transition-all"
                placeholder="e.g. Non-profit, Private, Monastery"
              />
            </div>
          </div>

          {/* Row 2: Courses and Pricing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-bodhi-cream/80 mb-1">
                Courses / Yogas Offered
              </label>
              <input
                type="text"
                name="coursesOffered"
                value={formData.coursesOffered}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#0D1B2A]/50 border border-bodhi-gold/20 rounded-lg text-white placeholder-bodhi-cream/30 focus:outline-none focus:border-bodhi-gold focus:ring-1 focus:ring-bodhi-gold transition-all"
                placeholder="e.g. Vipassana, Hatha Yoga, Meditation"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-bodhi-cream/80 mb-1">
                <FaDollarSign className="inline mr-2 text-bodhi-gold" /> Cost / Pricing
              </label>
              <select
                name="isPaid"
                required
                value={formData.isPaid}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#0D1B2A]/50 border border-bodhi-gold/20 rounded-lg text-white focus:outline-none focus:border-bodhi-gold focus:ring-1 focus:ring-bodhi-gold transition-all"
              >
                <option value="">Select pricing model</option>
                <option value="free">Free / Donation Based</option>
                <option value="paid">Paid Courses</option>
                <option value="both">Both Free & Paid Options</option>
              </select>
            </div>
          </div>

          {/* Row 3: Location and Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-bodhi-cream/80 mb-1">
                <FaMapMarkerAlt className="inline mr-2 text-bodhi-gold" /> Location
              </label>
              <input
                type="text"
                name="location"
                required
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#0D1B2A]/50 border border-bodhi-gold/20 rounded-lg text-white placeholder-bodhi-cream/30 focus:outline-none focus:border-bodhi-gold focus:ring-1 focus:ring-bodhi-gold transition-all"
                placeholder="e.g. Lumbini, Nepal - Street Address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-bodhi-cream/80 mb-1">
                <FaPhone className="inline mr-2 text-bodhi-gold" /> Contact Number
              </label>
              <input
                type="tel"
                name="phoneNumber"
                required
                value={formData.phoneNumber}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#0D1B2A]/50 border border-bodhi-gold/20 rounded-lg text-white placeholder-bodhi-cream/30 focus:outline-none focus:border-bodhi-gold focus:ring-1 focus:ring-bodhi-gold transition-all"
                placeholder="e.g. +977-98XXXXXXXX"
              />
            </div>
          </div>

          {/* Full Width: Description */}
          <div>
            <label className="block text-sm font-medium text-bodhi-cream/80 mb-1">
              Brief Description
            </label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#0D1B2A]/50 border border-bodhi-gold/20 rounded-lg text-white placeholder-bodhi-cream/30 focus:outline-none focus:border-bodhi-gold focus:ring-1 focus:ring-bodhi-gold transition-all resize-none"
              placeholder="Tell travelers a bit about your center, your mission, and what they can expect..."
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 bg-bodhi-gold text-bodhi-navy-deep rounded-lg font-semibold hover:bg-white transition-all duration-300 shadow-lg shadow-bodhi-gold/20 hover:shadow-bodhi-gold/40 hover:scale-[1.02]"
          >
            Register Institution
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterInstitution;