import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden mt-20">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/flagged/photo-1591472495016-104a85b76d74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXR1cmlzdGljJTIwZ29sZCUyMGJsYWNrJTIwdmVuZGluZyUyMG1hY2hpbmV8ZW58MXx8fHwxNzcxNjAzNTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Futuristic YSL Scent Vending Machine"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="inline-block mb-6">
              <span className="inline-flex items-center gap-2 px-6 py-2 border border-[#D4AF37]/50 rounded-full text-[#D4AF37] text-xs lg:text-sm tracking-widest">
                <Sparkles className="w-4 h-4" />
                THE FUTURE OF FRAGRANCE
              </span>
            </div>

            <h1 
              className="text-4xl md:text-6xl lg:text-8xl mb-6 leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              <span className="block text-white">UNLEASH YOUR</span>
              <span className="block text-[#D4AF37] mt-2">SCENT POWER</span>
            </h1>

            <p className="text-lg lg:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              THE ART OF LAYERING
            </p>

            <p className="text-sm lg:text-base text-white/70 mb-12 max-w-xl mx-auto">
              Experience the revolutionary YSL Beauty Scent Layering system. 
              Create your signature fragrance with AI-powered precision.
            </p>

            <motion.button
              onClick={() => setIsModalOpen(true)}
              className="group relative px-10 py-4 bg-[#D4AF37] text-black font-semibold tracking-widest text-sm lg:text-base overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">DISCOVER THE INNOVATION</span>
              <motion.div 
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-[#D4AF37]/50 rounded-full flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Innovation Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-black border-[#D4AF37]/30 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle 
              className="text-3xl lg:text-4xl text-[#D4AF37] mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              The YSL Scent Power Machine
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="aspect-video w-full bg-zinc-900 rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1582461420964-9e1ecbbbd138?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBib3V0aXF1ZSUyMGludGVyaW9yJTIwYmxhY2slMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="YSL Boutique Interior"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-invert max-w-none">
              <h3 className="text-xl text-[#D4AF37] mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                Revolutionary Technology Meets Haute Parfumerie
              </h3>
              <p className="text-white/80 leading-relaxed">
                The YSL Scent Power Machine represents a paradigm shift in personalized fragrance. 
                This cutting-edge dispenser combines artificial intelligence, precision micro-dosing technology, 
                and YSL's legendary perfumery expertise to create bespoke scent profiles in real-time.
              </p>

              <h4 className="text-lg text-white mt-6 mb-3">How It Works:</h4>
              <ul className="text-white/80 space-y-2">
                <li><span className="text-[#D4AF37]">•</span> AI-powered consultation analyzes your preferences, occasion, and mood</li>
                <li><span className="text-[#D4AF37]">•</span> Precision atomizers blend up to 6 distinct fragrance notes</li>
                <li><span className="text-[#D4AF37]">•</span> Instant dispensing creates your unique signature scent in seconds</li>
                <li><span className="text-[#D4AF37]">•</span> Digital profile saves your creation for future reordering</li>
              </ul>

              <h4 className="text-lg text-white mt-6 mb-3">The Technology:</h4>
              <ul className="text-white/80 space-y-2">
                <li><span className="text-[#D4AF37]">•</span> Medical-grade precision pumps (±0.01ml accuracy)</li>
                <li><span className="text-[#D4AF37]">•</span> Temperature-controlled chambers preserve note integrity</li>
                <li><span className="text-[#D4AF37]">•</span> RFID technology tracks each custom formulation</li>
                <li><span className="text-[#D4AF37]">•</span> Sustainable, refillable glass vessels</li>
              </ul>

              <div className="mt-8 p-6 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg">
                <p className="text-[#D4AF37] text-sm tracking-wide">
                  <strong>AVAILABLE IN SELECT YSL BEAUTY BOUTIQUES WORLDWIDE</strong>
                </p>
                <p className="text-white/70 text-sm mt-2">
                  Paris · New York · Dubai · Tokyo · London · Shanghai
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
