import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Star, Calendar, Sparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const myCollection = [
  {
    id: 1,
    name: 'YSL Libre Intense',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'Standard',
  },
  {
    id: 2,
    name: 'YSL Black Opium',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'Standard',
  },
  {
    id: 3,
    name: 'YSL Mon Paris',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    type: 'Standard',
  },
];

const customCreations = [
  {
    id: 1,
    name: 'Evening Mystique',
    accords: ['Deep Oud', 'Noble Rose', 'Smoky Amber'],
    occasion: 'Evening Event',
    rating: 5,
    date: 'Feb 15, 2026',
    notes: 'Perfect for sophisticated dinner parties. The oud base gives incredible depth while the rose keeps it elegant.',
  },
  {
    id: 2,
    name: 'Fresh Start',
    accords: ['Fresh Bergamot', 'Bright Jasmine'],
    occasion: 'Daytime',
    rating: 4,
    date: 'Feb 10, 2026',
    notes: 'My go-to morning scent. Light but memorable. Gets compliments at the office.',
  },
];

export function UserProfile() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    accords: [] as string[],
    occasion: '',
    rating: 0,
    notes: '',
  });

  const availableAccords = [
    'Deep Oud',
    'Bright Jasmine',
    'Creamy Vanilla',
    'Noble Rose',
    'Smoky Amber',
    'Fresh Bergamot',
  ];

  const toggleAccord = (accord: string) => {
    setFormData(prev => ({
      ...prev,
      accords: prev.accords.includes(accord)
        ? prev.accords.filter(a => a !== accord)
        : [...prev.accords, accord]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('New creation:', formData);
    setIsModalOpen(false);
    // Reset form
    setFormData({ name: '', accords: [], occasion: '', rating: 0, notes: '' });
  };

  return (
    <div className="space-y-12">
      {/* Profile Header */}
      <div className="flex flex-col lg:flex-row items-center gap-8 p-8 bg-zinc-950 border border-white/10">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F4C430] flex items-center justify-center text-black text-3xl font-bold">
          SC
        </div>
        <div className="flex-1 text-center lg:text-left">
          <h3 
            className="text-3xl text-white mb-2"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Sophia Chen
          </h3>
          <p className="text-white/60 mb-4">Scent Enthusiast · Paris · Member since 2024</p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <div className="px-4 py-2 bg-black border border-[#D4AF37]/30">
              <span className="text-white/60 text-xs">COLLECTION</span>
              <p className="text-[#D4AF37] text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>3</p>
            </div>
            <div className="px-4 py-2 bg-black border border-[#D4AF37]/30">
              <span className="text-white/60 text-xs">CUSTOM BLENDS</span>
              <p className="text-[#D4AF37] text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>2</p>
            </div>
            <div className="px-4 py-2 bg-black border border-[#D4AF37]/30">
              <span className="text-white/60 text-xs">FOLLOWERS</span>
              <p className="text-[#D4AF37] text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>847</p>
            </div>
          </div>
        </div>
      </div>

      {/* My Collection */}
      <div>
        <h3 
          className="text-3xl text-white mb-6"
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          My Collection
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {myCollection.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer bg-zinc-950 border border-white/10 hover:border-[#D4AF37]/50 transition-all overflow-hidden"
            >
              <div className="relative aspect-square overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              </div>
              <div className="p-4">
                <p className="text-white/60 text-xs mb-1">{item.type}</p>
                <h4 className="text-white text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                  {item.name}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* My Custom Creations */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 
            className="text-3xl text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            My Custom Creations
          </h3>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-black font-semibold tracking-wider text-sm hover:bg-white transition-colors"
          >
            <Plus className="w-4 h-4" />
            REGISTER NEW MIX
          </button>
        </div>

        <div className="space-y-6">
          {customCreations.map((creation, index) => (
            <motion.div
              key={creation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-zinc-950 border border-white/10 hover:border-[#D4AF37]/30 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 
                        className="text-2xl text-white mb-2"
                        style={{ fontFamily: 'Playfair Display, serif' }}
                      >
                        {creation.name}
                      </h4>
                      <div className="flex items-center gap-2 text-white/60 text-sm">
                        <Calendar className="w-4 h-4" />
                        <span>{creation.date}</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < creation.rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-white/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-white/60 text-sm mb-2">ACCORDS USED</p>
                    <div className="flex flex-wrap gap-2">
                      {creation.accords.map((accord) => (
                        <span
                          key={accord}
                          className="px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm"
                        >
                          {accord}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-white/60 text-sm mb-1">OCCASION</p>
                    <p className="text-white">{creation.occasion}</p>
                  </div>

                  <div>
                    <p className="text-white/60 text-sm mb-1">MY THOUGHTS</p>
                    <p className="text-white/80 leading-relaxed">{creation.notes}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Registration Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-black border-[#D4AF37]/30 text-white max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle 
              className="text-3xl text-[#D4AF37]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Register New Creation
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6 mt-6">
            {/* Name */}
            <div>
              <Label htmlFor="name" className="text-white mb-2 block">
                NAME YOUR CREATION
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Evening Mystique"
                className="bg-zinc-950 border-white/20 text-white"
                required
              />
            </div>

            {/* Accords */}
            <div>
              <Label className="text-white mb-3 block">
                ACCORDS USED (Select all that apply)
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {availableAccords.map((accord) => (
                  <button
                    key={accord}
                    type="button"
                    onClick={() => toggleAccord(accord)}
                    className={`px-4 py-3 border transition-all text-sm ${
                      formData.accords.includes(accord)
                        ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                        : 'bg-transparent text-white border-white/20 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    {accord}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <Label htmlFor="occasion" className="text-white mb-2 block">
                OCCASION
              </Label>
              <Select
                value={formData.occasion}
                onValueChange={(value) => setFormData(prev => ({ ...prev, occasion: value }))}
              >
                <SelectTrigger className="bg-zinc-950 border-white/20 text-white">
                  <SelectValue placeholder="Select occasion" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-950 border-white/20 text-white">
                  <SelectItem value="daytime">Daytime</SelectItem>
                  <SelectItem value="evening">Evening Event</SelectItem>
                  <SelectItem value="office">Office</SelectItem>
                  <SelectItem value="date">Date Night</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="special">Special Occasion</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Rating */}
            <div>
              <Label className="text-white mb-3 block">
                PERFORMANCE RATING
              </Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
                  >
                    <Star
                      className={`w-8 h-8 cursor-pointer transition-colors ${
                        star <= formData.rating
                          ? 'fill-[#D4AF37] text-[#D4AF37]'
                          : 'text-white/20 hover:text-[#D4AF37]/50'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <Label htmlFor="notes" className="text-white mb-2 block">
                YOUR THOUGHTS
              </Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Share your experience with this blend..."
                className="bg-zinc-950 border-white/20 text-white min-h-[120px]"
                required
              />
            </div>

            {/* Submit */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 border border-white/20 text-white hover:border-[#D4AF37]/50 transition-all"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="flex-1 py-3 bg-[#D4AF37] text-black font-semibold tracking-wider hover:bg-white transition-colors"
              >
                SAVE CREATION
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
