import React from 'react';
import { Shield, Car, Utensils, Headphones, Award } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'ISU Authorized',
      description: 'Fully certified and compliant with all safety regulations'
    },
    {
      icon: Car,
      title: 'Free Parking',
      description: 'Complimentary valet parking for all your guests'
    },
    {
      icon: Utensils,
      title: 'In-House Catering',
      description: 'Award-winning culinary team and premium menu options'
    },
    {
      icon: Headphones,
      title: 'Premium AV',
      description: 'State-of-the-art sound and lighting systems'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized as Bucharest\'s premier event venue'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-6xl mx-auto px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left side - Image/Video */}
          <div className="relative animate-soft-scale">
            <div className="relative overflow-hidden shadow-luxury">
              <img 
                src="https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Imperial ONE Interior"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating stats */}
            <div className="absolute -bottom-8 -right-8 gradient-gold-subtle text-black p-8 shadow-luxury">
              <div className="text-center">
                <div className="font-display text-3xl font-medium">500+</div>
                <div className="text-sm font-medium tracking-wide uppercase">Events Hosted</div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="animate-elegant-slide">
            <h2 className="font-display text-luxury-lg font-medium text-gray-900 mb-6">
              Why Choose <span className="text-yellow-600">Imperial ONE</span>
            </h2>
            
            <div className="w-24 h-px bg-yellow-600 mb-8"></div>
            
            <p className="text-luxury-md text-gray-600 mb-12 leading-relaxed font-light">
              We don't just host events – we create experiences that leave lasting impressions. 
              Every detail is carefully orchestrated to exceed your expectations.
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-6 group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex-shrink-0 w-14 h-14 bg-yellow-50 flex items-center justify-center group-hover:bg-yellow-100 transition-colors duration-500 border border-yellow-100">
                      <IconComponent className="text-yellow-600" size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-medium text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors duration-500">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12">
              <button className="gradient-dark-luxury text-white px-10 py-4 font-medium tracking-wide text-sm uppercase transition-all duration-500 btn-luxury shadow-luxury hover:shadow-luxury-hover">
                Schedule a Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;