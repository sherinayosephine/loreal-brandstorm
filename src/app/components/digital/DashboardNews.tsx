import { motion } from 'motion/react';
import { Calendar, TrendingUp, Award, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const newsArticles = [
  {
    id: 1,
    category: 'TRENDING',
    title: 'The Return of Oud: Why This Ancient Note is Dominating 2026',
    excerpt: 'From Paris to Dubai, the resurgence of oud-based fragrances marks a shift toward deeper, more complex scent profiles...',
    image: 'https://images.unsplash.com/photo-1766239303199-b45e6bcdc901?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbWFnYXppbmUlMjBlZGl0b3JpYWwlMjBsYXlvdXR8ZW58MXx8fHwxNzcxNjAzNTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'Feb 18, 2026',
    featured: true,
  },
  {
    id: 2,
    category: 'INSIDER',
    title: 'Master Perfumer Reveals: The Art of Scent Layering',
    excerpt: 'An exclusive interview with YSL\'s head perfumer on the science and artistry behind creating the perfect blend...',
    image: 'https://images.unsplash.com/photo-1678723357379-d87f2a0ec8ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBsdXh1cnklMjBmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcxNjAzNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'Feb 15, 2026',
  },
  {
    id: 3,
    category: 'LIFESTYLE',
    title: 'Scent Styling: How to Match Your Fragrance to Your Outfit',
    excerpt: 'The latest trend in haute couture—coordinating your fragrance wardrobe with your fashion choices...',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'Feb 12, 2026',
  },
  {
    id: 4,
    category: 'INNOVATION',
    title: 'AI Meets Perfumery: The Technology Behind Custom Fragrances',
    excerpt: 'How machine learning algorithms are revolutionizing the way we create and experience personal scents...',
    image: 'https://images.unsplash.com/photo-1757310998437-b2e8a7bd2e97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGNoYXRib3QlMjBpbnRlcmZhY2UlMjBtb2Rlcm58ZW58MXx8fHwxNzcxNTAyMDk0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    date: 'Feb 10, 2026',
  },
];

const highlights = [
  {
    icon: TrendingUp,
    label: 'Most Layered',
    value: 'Oud + Vanilla',
  },
  {
    icon: Award,
    label: 'Community Favorite',
    value: 'Noble Rose',
  },
  {
    icon: Sparkles,
    label: 'New This Week',
    value: '3 Creations',
  },
];

export function DashboardNews() {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Content - News Feed */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between mb-8">
          <h3 
            className="text-3xl text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What's Happening in YSL Beauty
          </h3>
        </div>

        {/* Featured Article */}
        <motion.article 
          className="relative group cursor-pointer overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="relative aspect-[16/9] overflow-hidden">
            <ImageWithFallback
              src={newsArticles[0].image}
              alt={newsArticles[0].title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            <div className="absolute top-6 left-6">
              <span className="px-4 py-1 bg-[#D4AF37] text-black text-xs tracking-widest font-semibold">
                {newsArticles[0].category}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-2 text-white/60 text-sm mb-3">
                <Calendar className="w-4 h-4" />
                <span>{newsArticles[0].date}</span>
              </div>
              <h4 
                className="text-3xl text-white mb-3 group-hover:text-[#D4AF37] transition-colors"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {newsArticles[0].title}
              </h4>
              <p className="text-white/80 leading-relaxed">
                {newsArticles[0].excerpt}
              </p>
            </div>
          </div>
        </motion.article>

        {/* Grid Articles */}
        <div className="grid md:grid-cols-2 gap-6">
          {newsArticles.slice(1).map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (index + 1) * 0.1 }}
              className="group cursor-pointer bg-zinc-950 border border-white/10 hover:border-[#D4AF37]/50 transition-all overflow-hidden"
            >
              <div className="relative aspect-video overflow-hidden">
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-black/80 text-[#D4AF37] text-xs tracking-widest">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-white/60 text-xs mb-3">
                  <Calendar className="w-3 h-3" />
                  <span>{article.date}</span>
                </div>
                <h4 
                  className="text-xl text-white mb-2 group-hover:text-[#D4AF37] transition-colors"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {article.title}
                </h4>
                <p className="text-white/70 text-sm leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Sidebar - Highlights */}
      <div className="space-y-6">
        <h3 
          className="text-2xl text-white mb-6"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          Community Highlights
        </h3>

        {highlights.map((highlight, index) => (
          <motion.div
            key={highlight.label}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 bg-zinc-950 border border-white/10"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                <highlight.icon className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-white/60 text-sm mb-1">{highlight.label}</p>
                <p className="text-white text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {highlight.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Quick Actions */}
        <div className="p-6 bg-gradient-to-br from-[#D4AF37]/20 to-black border border-[#D4AF37]/30 mt-8">
          <h4 
            className="text-xl text-[#D4AF37] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Create Your Story
          </h4>
          <p className="text-white/70 text-sm mb-6">
            Share your latest scent creation with the community and inspire others.
          </p>
          <button className="w-full py-3 bg-[#D4AF37] text-black font-semibold tracking-wider text-sm hover:bg-white transition-colors">
            SHARE NOW
          </button>
        </div>
      </div>
    </div>
  );
}
