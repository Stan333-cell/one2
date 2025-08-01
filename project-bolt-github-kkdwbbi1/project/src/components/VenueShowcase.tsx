import React from 'react';
import { ArrowRight, Users, MapPin, Star } from 'lucide-react';

const VenueShowcase = () => {
  const venues = [
    {
      id: 1,
      name: 'ARENA ONE',
      description: 'Our grand ballroom represents the pinnacle of luxury event spaces. With soaring ceilings, crystal chandeliers, and a magnificent dance floor, ARENA ONE transforms any celebration into an unforgettable experience.',
      capacity: '300 guests',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      features: ['Crystal Chandeliers', 'Grand Dance Floor', 'Premium Sound System', 'Elegant Staging Area'],
      highlight: 'Perfect for weddings and prestigious galas'
    },
    {
      id: 2,
      name: 'Ludovic ONE',
      description: 'Sophisticated and contemporary, Ludovic ONE combines modern design with timeless elegance. This versatile space adapts seamlessly to corporate presentations, product launches, and refined celebrations.',
      capacity: '200 guests',
      image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      features: ['Modern Design', 'Executive Setup', 'Premium AV Equipment', 'Flexible Layout'],
      highlight: 'Ideal for corporate events and elegant celebrations'
    },
    {
      id: 3,
      name: 'Victoria ONE',
      description: 'Bathed in natural light and featuring refined architectural details, Victoria ONE offers an intimate yet grand setting. The seamless indoor-outdoor flow creates a unique atmosphere for memorable gatherings.',
      capacity: '150 guests',
      image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      features: ['Natural Light', 'Garden Access', 'Modern AV Setup', 'Intimate Atmosphere'],
      highlight: 'Perfect for refined intimate gatherings'
    },
    {
      id: 4,
      name: 'Vert lounge',
      description: 'Our contemporary lounge space redefines intimate luxury. With its sophisticated ambiance and personalized service, Vert lounge creates an exclusive environment for your most special occasions.',
      capacity: '100 guests',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      features: ['Lounge Setting', 'Intimate Atmosphere', 'Dedicated Service', 'Exclusive Access'],
      highlight: 'Exclusive space for private events'
    }
  ];

  return (
    <section id="venues" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-24">
          <h2 className="font-display text-luxury-lg font-medium text-gray-900 mb-6">
            Our Premium <span className="text-yellow-600">Venues</span>
          </h2>
          <div className="w-24 h-px bg-yellow-600 mx-auto mb-8"></div>
          <p className="text-luxury-md text-gray-600 max-w-2xl mx-auto font-light">
            Each space is meticulously designed to create unforgettable experiences, 
            combining elegance with modern functionality.
          </p>
        </div>

        {/* Venues */}
        <div className="space-y-32">
          {venues.map((venue, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={venue.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center animate-elegant-slide`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Image */}
                <div className={`relative ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative overflow-hidden shadow-luxury group">
                    <img 
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    
                    {/* Capacity Badge */}
                    <div className="absolute top-8 left-8 gradient-gold-subtle text-black px-6 py-3 font-medium tracking-wide text-sm uppercase shadow-luxury">
                      Up to {venue.capacity}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'} ${isEven ? 'lg:pl-8' : 'lg:pr-8'}`}>
                  <div className="space-y-8">
                    {/* Venue Name */}
                    <div>
                      <h3 className="font-display text-3xl lg:text-4xl font-medium text-gray-900 mb-4">
                        {venue.name}
                      </h3>
                      <div className="w-16 h-px bg-yellow-600 mb-6"></div>
                      <p className="text-yellow-600 font-medium tracking-wide text-sm uppercase">
                        {venue.highlight}
                      </p>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed text-lg font-light">
                      {venue.description}
                    </p>

                    {/* Features */}
                    <div>
                      <h4 className="font-display text-lg font-medium text-gray-900 mb-4">Key Features</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {venue.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-yellow-600 rounded-full flex-shrink-0"></div>
                            <span className="text-gray-600 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-8 py-6 border-t border-gray-100">
                      <div className="flex items-center gap-3">
                        <Users className="text-yellow-600" size={20} />
                        <span className="text-gray-900 font-medium">{venue.capacity}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Star className="text-yellow-600 fill-current" size={20} />
                        <span className="text-gray-900 font-medium">Premium Venue</span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <div>
                      <button className="group gradient-dark-luxury text-white px-10 py-4 font-medium tracking-wide text-sm uppercase transition-all duration-500 flex items-center gap-3 btn-luxury shadow-luxury hover:shadow-luxury-hover">
                        Learn More
                        <ArrowRight className="group-hover:translate-x-1 transition-transform duration-500" size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default VenueShowcase;