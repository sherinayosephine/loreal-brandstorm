import { motion } from 'motion/react';
import { MessageCircle, Sparkles, Package } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const journeySteps = [
  {
    step: 1,
    title: 'The Consultation',
    description: 'Begin your journey with our AI-powered Scent Advisor. Answer personalized questions about your style, preferences, and the occasion.',
    icon: MessageCircle,
    image: 'https://images.unsplash.com/photo-1453133451515-5ff7c1d0d63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGFibGV0JTIwbHV4dXJ5JTIwY29uc3VsdGF0aW9ufGVufDF8fHx8MTc3MTYwMzUyNHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    step: 2,
    title: 'The Activation',
    description: 'Watch as the YSL Scent Power Machine precisely blends your custom formulation in real-time, creating your unique signature.',
    icon: Sparkles,
    image: 'https://images.unsplash.com/flagged/photo-1591472495016-104a85b76d74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmdXR1cmlzdGljJTIwZ29sZCUyMGJsYWNrJTIwdmVuZGluZyUyMG1hY2hpbmV8ZW58MXx8fHwxNzcxNjAzNTE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    step: 3,
    title: 'The Collection',
    description: 'Receive your bespoke fragrance in an elegant YSL vessel, complete with a digital profile for future reordering.',
    icon: Package,
    image: 'https://images.unsplash.com/photo-1616873964759-9a91526659f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kcyUyMGhvbGRpbmclMjBsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlfGVufDF8fHx8MTc3MTYwMzUyM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function CustomerJourney() {
  return (
    <section className="py-20 lg:py-32 bg-black">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 
            className="text-4xl lg:text-6xl mb-6 text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Your <span className="text-[#D4AF37]">Journey</span> to Perfection
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Three steps to your signature scent. A seamless blend of technology, 
            artistry, and personal expression.
          </p>
        </motion.div>

        {/* Journey Steps */}
        <div className="space-y-20 lg:space-y-32">
          {journeySteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full mb-6">
                  <step.icon className="w-10 h-10 text-[#D4AF37]" />
                </div>

                <div className="mb-4">
                  <span className="text-[#D4AF37]/60 text-sm tracking-widest">STEP {step.step}</span>
                </div>

                <h3 
                  className="text-3xl lg:text-5xl mb-6 text-white"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {step.title}
                </h3>

                <p className="text-white/80 text-lg leading-relaxed mb-8">
                  {step.description}
                </p>

                {/* Progress Bar */}
                <div className="flex items-center gap-2">
                  {journeySteps.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 ${
                        i <= index ? 'bg-[#D4AF37]' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="relative aspect-square lg:aspect-[4/5] rounded-lg overflow-hidden group">
                  <ImageWithFallback
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Step Number Overlay */}
                  <div className="absolute top-8 right-8">
                    <div 
                      className="text-8xl lg:text-9xl opacity-20 text-[#D4AF37]"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {step.step}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
