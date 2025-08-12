import React from 'react';
import { Award } from 'lucide-react';

const CertificationSection: React.FC = () => {
  return (
    <section 
      className="relative py-26 px-6 text-center overflow-hidden"
      style={{
        backgroundImage: `url('/certificate-back.png')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
        
      }}
    >
      {/* Main Title */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-16 tracking-wide max-w-7xl mx-auto leading-tight">
        CERTIFICATION FOR YOUR EXPERTISE
      </h1>

      {/* Content Container */}
      <div className="max-w-5xl mx-auto">
        {/* Glass Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-10 md:p-12 border border-white/10 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            
            {/* Logo Section */}
            <div className="flex-shrink-0">
              <div className="mb-4">
                <img 
                  src="/logo-removebg-preview.png" 
                  alt="BSV Logo" 
                  className="w-70 h-auto object-contain"
                />
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 text-left lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                EARN YOUR OFFICIAL CERTIFICATE
              </h3>
              <p className="text-white/90 text-lg leading-relaxed mb-4">
                Demonstrate your commitment to public health and your proficiency in snakebite management. This certification is a testament to your dedication and skill.
              </p>
              
              {/* CTA Button */}
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-semibold text-md transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2 mx-auto lg:mx-0">
                {/* <Award size={16} /> */}
                Learn About Certification
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-blue-800/20 pointer-events-none"></div>
    </section>
  );
};

export default CertificationSection;