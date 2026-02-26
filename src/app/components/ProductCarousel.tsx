import { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const products = [
  {
    id: 1,
    name: 'Deep Oud Essence',
    price: '€185',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    size: '30ml',
  },
  {
    id: 2,
    name: 'Bright Jasmine Elixir',
    price: '€165',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    size: '30ml',
  },
  {
    id: 3,
    name: 'Creamy Vanilla Absolute',
    price: '€145',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    size: '30ml',
  },
  {
    id: 4,
    name: 'Noble Rose Extract',
    price: '€195',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    size: '30ml',
  },
  {
    id: 5,
    name: 'Smoky Amber Concentrate',
    price: '€175',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    size: '30ml',
  },
  {
    id: 6,
    name: 'Fresh Bergamot Essence',
    price: '€155',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    size: '30ml',
  },
  {
    id: 7,
    name: 'The Layering Collection Kit',
    price: '€895',
    image: 'https://images.unsplash.com/photo-1759563874669-0b6f7337e66a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwZ2lmdCUyMGJveCUyMHBhY2thZ2luZ3xlbnwxfHx8fDE3NzE2MDM1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    size: 'Complete Set',
    featured: true,
  },
];

export function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-zinc-950 border-y border-[#D4AF37]/20">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 
            className="text-4xl lg:text-6xl mb-6 text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            The <span className="text-[#D4AF37]">Layering</span> Collection
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
            Curate your olfactive wardrobe. Each essence is a building block 
            for infinite fragrance possibilities.
          </p>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => scroll('left')}
              className="p-3 border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>

        {/* Product Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-8"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex-shrink-0 group ${
                  product.featured ? 'w-[380px] lg:w-[450px]' : 'w-[300px] lg:w-[350px]'
                }`}
              >
                <div className="bg-black border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 overflow-hidden h-full flex flex-col">
                  {/* Product Image */}
                  <div className={`relative overflow-hidden ${
                    product.featured ? 'aspect-square' : 'aspect-[3/4]'
                  }`}>
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                    
                    {product.featured && (
                      <div className="absolute top-4 left-4">
                        <span className="px-4 py-1 bg-[#D4AF37] text-black text-xs tracking-widest font-semibold">
                          COMPLETE SET
                        </span>
                      </div>
                    )}

                    {/* Quick Add Button - Appears on Hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                      <button className="px-6 py-3 bg-[#D4AF37] text-black font-semibold tracking-wider text-sm flex items-center gap-2 hover:bg-white transition-colors">
                        <ShoppingBag className="w-4 h-4" />
                        QUICK ADD
                      </button>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex-1">
                      <h3 
                        className={`text-white mb-2 ${
                          product.featured ? 'text-2xl' : 'text-xl'
                        }`}
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        {product.name}
                      </h3>
                      <p className="text-white/60 text-sm mb-4">{product.size}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <span className="text-[#D4AF37] text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {product.price}
                      </span>
                      <button className="text-white/70 hover:text-[#D4AF37] transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Scroll Gradient Overlay */}
          <div className="absolute top-0 left-0 bottom-8 w-20 bg-gradient-to-r from-zinc-950 to-transparent pointer-events-none"></div>
          <div className="absolute top-0 right-0 bottom-8 w-20 bg-gradient-to-l from-zinc-950 to-transparent pointer-events-none"></div>
        </div>

        {/* CTA */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <button className="px-12 py-4 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all text-sm tracking-widest font-semibold">
            VIEW FULL COLLECTION
          </button>
        </motion.div>
      </div>
    </section>
  );
}
