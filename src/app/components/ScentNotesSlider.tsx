import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const scentNotes = [
  {
    id: 1,
    name: 'DEEP OUD',
    image: 'https://images.unsplash.com/photo-1766621934754-f4944108aac4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwd29vZCUyMHRleHR1cmUlMjBsdXh1cnl8ZW58MXx8fHwxNzcxNjAzNTI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Rich, woody, and mystical. Oud wood essence creates an intoxicating depth.',
    accords: ['Woody', 'Smoky', 'Animalic', 'Resinous'],
    profile: 'Base note with exceptional longevity. Adds gravitas and sensuality.'
  },
  {
    id: 2,
    name: 'BRIGHT JASMINE',
    image: 'https://images.unsplash.com/photo-1626270162297-191d2a3babad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXNtaW5lJTIwZmxvd2VyJTIwd2hpdGUlMjBsdXh1cnl8ZW58MXx8fHwxNzcxNjAzNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Luminous white floral with green facets. The queen of night blooms.',
    accords: ['Floral', 'Green', 'Sweet', 'Narcotic'],
    profile: 'Heart note with radiant diffusion. Brings elegance and femininity.'
  },
  {
    id: 3,
    name: 'CREAMY VANILLA',
    image: 'https://images.unsplash.com/photo-1722655469482-7c45183b0f18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YW5pbGxhJTIwcG9kcyUyMGx1eHVyeSUyMHBlcmZ1bWV8ZW58MXx8fHwxNzcxNjAzNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Velvety Madagascar vanilla absolute. Pure gourmand indulgence.',
    accords: ['Sweet', 'Creamy', 'Warm', 'Balsamic'],
    profile: 'Base note with comforting warmth. Adds softness and sensuality.'
  },
  {
    id: 4,
    name: 'NOBLE ROSE',
    image: 'https://images.unsplash.com/photo-1763987300634-7b0822cbf390?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb3NlJTIwcGV0YWxzJTIwbHV4dXJ5JTIwcGVyZnVtZXxlbnwxfHx8fDE3NzE2MDM1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Centifolia rose essence from Grasse. Timeless sophistication.',
    accords: ['Floral', 'Powdery', 'Fresh', 'Romantic'],
    profile: 'Heart note with classic elegance. The signature of haute couture.'
  },
  {
    id: 5,
    name: 'SMOKY AMBER',
    image: 'https://images.unsplash.com/photo-1761329842950-f3551938e4da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWJlciUyMGluY2Vuc2UlMjBsdXh1cnklMjBwZXJmdW1lfGVufDF8fHx8MTc3MTYwMzUyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Incense-infused amber accord. Mysterious and enveloping.',
    accords: ['Amber', 'Resinous', 'Spicy', 'Oriental'],
    profile: 'Base note with hypnotic trail. Creates an unforgettable aura.'
  },
  {
    id: 6,
    name: 'FRESH BERGAMOT',
    image: 'https://images.unsplash.com/photo-1623085080484-623ff2873922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZXJnYW1vdCUyMGNpdHJ1cyUyMGx1eHVyeSUyMHBlcmZ1bWV8ZW58MXx8fHwxNzcxNjAzNTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Sparkling Italian bergamot oil. Effervescent and sophisticated.',
    accords: ['Citrus', 'Fresh', 'Bright', 'Aromatic'],
    profile: 'Top note with uplifting energy. The perfect opening statement.'
  }
];

export function ScentNotesSlider() {
  const [activeNote, setActiveNote] = useState(0);

  return (
    <section className="py-20 lg:py-32 bg-zinc-950 border-t border-[#D4AF37]/20">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 
            className="text-4xl lg:text-6xl mb-6 text-[#D4AF37]"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            The Six Notes
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Explore the olfactive palette. Each note is a masterpiece of perfumery, 
            ready to compose your unique signature.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="mb-12 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 lg:gap-4 min-w-max lg:justify-center pb-4">
            {scentNotes.map((note, index) => (
              <button
                key={note.id}
                onClick={() => setActiveNote(index)}
                className={`px-6 py-3 transition-all duration-300 border whitespace-nowrap ${
                  activeNote === index
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                    : 'bg-transparent text-white/70 border-white/20 hover:border-[#D4AF37]/50 hover:text-white'
                }`}
              >
                <span className="text-sm tracking-wider">{note.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Note Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNote}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            {/* Image */}
            <div className="relative aspect-square lg:aspect-[4/5] rounded-lg overflow-hidden">
              <ImageWithFallback
                src={scentNotes[activeNote].image}
                alt={scentNotes[activeNote].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 
                  className="text-4xl lg:text-5xl text-[#D4AF37] mb-2"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {scentNotes[activeNote].name}
                </h3>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-8">
              <div>
                <h4 className="text-xl text-white mb-3 tracking-wide">DESCRIPTION</h4>
                <p className="text-white/80 text-lg leading-relaxed">
                  {scentNotes[activeNote].description}
                </p>
              </div>

              <div>
                <h4 className="text-xl text-white mb-3 tracking-wide">ACCORDS</h4>
                <div className="flex flex-wrap gap-2">
                  {scentNotes[activeNote].accords.map((accord) => (
                    <span
                      key={accord}
                      className="px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm"
                    >
                      {accord}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xl text-white mb-3 tracking-wide">OLFACTIVE PROFILE</h4>
                <p className="text-white/80 leading-relaxed">
                  {scentNotes[activeNote].profile}
                </p>
              </div>

              {/* Navigation Arrows */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setActiveNote((prev) => (prev === 0 ? scentNotes.length - 1 : prev - 1))}
                  className="flex items-center gap-2 px-6 py-3 border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span className="text-sm tracking-wider">PREVIOUS</span>
                </button>
                <button
                  onClick={() => setActiveNote((prev) => (prev === scentNotes.length - 1 ? 0 : prev + 1))}
                  className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-black hover:bg-[#D4AF37]/90 transition-all"
                >
                  <span className="text-sm tracking-wider">NEXT</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
