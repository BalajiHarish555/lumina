import React from 'react';
import { motion } from 'framer-motion';
import { Bed, Bath, Square, ChevronRight, Heart } from 'lucide-react';

const properties = [
  {
    id: 1,
    name: 'The Obsidian Penthouse',
    location: 'Manhattan, New York',
    price: '$24,500,000',
    beds: 5,
    baths: 6,
    sqft: '8,400',
    image: 'https://images.pexels.com/photos/27604148/pexels-photo-27604148.png?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    category: 'Penthouse',
  },
  {
    id: 2,
    name: 'Azure Bay Estate',
    location: 'Cap d\'Antibes, France',
    price: '$18,900,000',
    beds: 7,
    baths: 8,
    sqft: '12,200',
    image: 'https://images.pexels.com/photos/7031408/pexels-photo-7031408.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    category: 'Estate',
  },
  {
    id: 3,
    name: 'Luminary Heights',
    location: 'Dubai, UAE',
    price: '$32,000,000',
    beds: 6,
    baths: 9,
    sqft: '15,000',
    image: 'https://images.pexels.com/photos/7598377/pexels-photo-7598377.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    category: 'Modern Villa',
  },
  {
    id: 4,
    name: 'The Emerald Sanctuary',
    location: 'Bali, Indonesia',
    price: '$12,500,000',
    beds: 4,
    baths: 5,
    sqft: '6,800',
    image: 'https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    category: 'Resort',
  },
];

export const Properties: React.FC = () => {
  return (
    <section id="properties" className="py-24 md:py-40 bg-luxury-black px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-luxury-gold text-sm tracking-[0.4em] uppercase mb-4">Exclusive Collection</h2>
            <h3 className="text-4xl md:text-6xl font-serif text-luxury-white">Featured Properties</h3>
          </div>
          <button className="text-luxury-white/60 hover:text-luxury-gold transition-colors flex items-center gap-2 group tracking-[0.2em] uppercase text-xs">
            View All Properties
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden mb-6">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-10">
                  <button className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-luxury-white hover:text-red-500 transition-colors">
                    <Heart size={18} />
                  </button>
                </div>
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-luxury-gold text-luxury-black text-[10px] font-bold uppercase tracking-widest">
                    {property.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="flex gap-4 mb-4">
                    <button className="px-6 py-2 bg-luxury-white text-luxury-black text-xs font-bold uppercase tracking-widest hover:bg-luxury-gold transition-colors">
                      View Details
                    </button>
                    <button className="px-6 py-2 border border-luxury-white/30 text-luxury-white text-xs font-bold uppercase tracking-widest hover:bg-luxury-white hover:text-luxury-black transition-all">
                      360° Tour
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-2xl font-serif text-luxury-white group-hover:text-luxury-gold transition-colors">
                    {property.name}
                  </h4>
                  <p className="text-luxury-white/40 text-sm mt-1">{property.location}</p>
                </div>
                <p className="text-xl font-serif text-luxury-gold">{property.price}</p>
              </div>

              <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-6">
                <div className="flex items-center gap-2 text-luxury-white/60">
                  <Bed size={16} className="text-luxury-gold" />
                  <span className="text-xs">{property.beds} Beds</span>
                </div>
                <div className="flex items-center gap-2 text-luxury-white/60">
                  <Bath size={16} className="text-luxury-gold" />
                  <span className="text-xs">{property.baths} Baths</span>
                </div>
                <div className="flex items-center gap-2 text-luxury-white/60">
                  <Square size={16} className="text-luxury-gold" />
                  <span className="text-xs">{property.sqft} Sq Ft</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
