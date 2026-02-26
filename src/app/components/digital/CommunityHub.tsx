import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Heart, MessageCircle, Share2, UserPlus } from 'lucide-react';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const communityPosts = [
  {
    id: 1,
    user: {
      name: 'Alexandra M.',
      avatar: 'AM',
      location: 'Paris',
    },
    content: 'Just layered YSL Libre with the new Smoke note. The dry down is incredible. The sweetness of vanilla balances perfectly with the oud depth. 10/10 would recommend! #YSLScentPower #LayeringGoals',
    tags: ['#YSLScentPower', '#LayeringGoals'],
    likes: 234,
    comments: 45,
    time: '2 hours ago',
    image: 'https://images.unsplash.com/photo-1758871993077-e084cc7eca86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMHBlcmZ1bWUlMjBib3R0bGUlMjBnb2xkfGVufDF8fHx8MTc3MTYwMzUyMnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 2,
    user: {
      name: 'Marcus Chen',
      avatar: 'MC',
      location: 'Shanghai',
    },
    content: 'Rose + Bergamot for today\'s client meeting. Clean, professional, memorable. My signature business scent. What\'s your go-to office blend?',
    tags: ['#BusinessScent', '#ProfessionalFragrance'],
    likes: 189,
    comments: 32,
    time: '5 hours ago',
  },
  {
    id: 3,
    user: {
      name: 'Isabelle Dubois',
      avatar: 'ID',
      location: 'Lyon',
    },
    content: 'Experimenting with triple layers: Jasmine (heart) + Vanilla (base) + Amber (depth). This is NEXT LEVEL. The progression throughout the day is fascinating. Anyone else loving triple combinations?',
    tags: ['#TripleLayer', '#ScentScience'],
    likes: 312,
    comments: 67,
    time: '8 hours ago',
    image: 'https://images.unsplash.com/photo-1626270162297-191d2a3babad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXNtaW5lJTIwZmxvd2VyJTIwd2hpdGUlMjBsdXh1cnl8ZW58MXx8fHwxNzcxNjAzNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 4,
    user: {
      name: 'Sofia Rodriguez',
      avatar: 'SR',
      location: 'Madrid',
    },
    content: 'Obsessed with the Oud note! Wore it solo yesterday and got stopped 3 times asking what I was wearing. Pure power. 🔥',
    tags: ['#OudObsession', '#Compliments'],
    likes: 156,
    comments: 28,
    time: '12 hours ago',
  },
];

const interestGroups = [
  { name: 'Padel & Perfume', members: 1.2, active: true },
  { name: 'Pilates Chic', members: 2.4, active: false },
  { name: 'Tech & Scent', members: 890, active: false },
  { name: 'Vintage Lovers', members: 3.1, active: false },
  { name: 'Minimalist Blend', members: 1.8, active: false },
];

export function CommunityHub() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Feed */}
      <div className="lg:col-span-2 space-y-6">
        {/* Post Composer */}
        <div className="p-6 bg-zinc-950 border border-white/10">
          <textarea
            placeholder="Share your latest scent creation..."
            className="w-full bg-black border border-white/10 text-white p-4 rounded-none resize-none focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
            rows={3}
          />
          <div className="flex justify-between items-center mt-4">
            <div className="flex gap-2">
              <button className="px-4 py-2 text-white/60 hover:text-[#D4AF37] text-sm transition-colors">
                #Tag
              </button>
              <button className="px-4 py-2 text-white/60 hover:text-[#D4AF37] text-sm transition-colors">
                Add Photo
              </button>
            </div>
            <button className="px-6 py-2 bg-[#D4AF37] text-black font-semibold tracking-wider text-sm hover:bg-white transition-colors">
              POST
            </button>
          </div>
        </div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {communityPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-zinc-950 border border-white/10 hover:border-white/20 transition-all"
            >
              {/* User Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F4C430] flex items-center justify-center text-black font-semibold">
                    {post.user.avatar}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">{post.user.name}</h4>
                    <p className="text-white/60 text-sm">{post.user.location} · {post.time}</p>
                  </div>
                </div>
                <button className="text-white/60 hover:text-[#D4AF37] transition-colors">
                  <UserPlus className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <p className="text-white/90 leading-relaxed mb-4">
                {post.content}
              </p>

              {/* Image if present */}
              {post.image && (
                <div className="relative aspect-video mb-4 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt="Post image"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Engagement */}
              <div className="flex items-center gap-6 pt-4 border-t border-white/10">
                <button className="flex items-center gap-2 text-white/60 hover:text-[#D4AF37] transition-colors group">
                  <Heart className="w-5 h-5 group-hover:fill-[#D4AF37]" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-white/60 hover:text-[#D4AF37] transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-white/60 hover:text-[#D4AF37] transition-colors ml-auto">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Load More */}
        <button className="w-full py-4 border border-white/20 text-white hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all">
          LOAD MORE POSTS
        </button>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Search Users */}
        <div>
          <h3 
            className="text-xl text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Find Connections
          </h3>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search users..."
              className="pl-10 bg-zinc-950 border-white/20 text-white"
            />
          </div>
        </div>

        {/* Interest Groups */}
        <div>
          <h3 
            className="text-xl text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Interest Groups
          </h3>
          <div className="space-y-3">
            {interestGroups.map((group) => (
              <div
                key={group.name}
                className={`p-4 border transition-all cursor-pointer ${
                  group.active
                    ? 'bg-[#D4AF37]/10 border-[#D4AF37]/50'
                    : 'bg-zinc-950 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-white font-semibold text-sm">{group.name}</h4>
                  {group.active && (
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full"></span>
                  )}
                </div>
                <p className="text-white/60 text-xs">
                  {group.members}K members
                </p>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-3 border border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all text-sm tracking-wider">
            EXPLORE ALL GROUPS
          </button>
        </div>

        {/* Trending Tags */}
        <div className="p-6 bg-zinc-950 border border-white/10">
          <h3 
            className="text-xl text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Trending Now
          </h3>
          <div className="space-y-3">
            {['#YSLScentPower', '#LayeringGoals', '#OudObsession', '#TripleLayer', '#WinterScents'].map((tag, index) => (
              <div key={tag} className="flex items-center justify-between">
                <span className="text-[#D4AF37] text-sm">{tag}</span>
                <span className="text-white/40 text-xs">{(5 - index) * 234} posts</span>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Connections */}
        <div className="p-6 bg-gradient-to-br from-[#D4AF37]/20 to-black border border-[#D4AF37]/30">
          <h3 
            className="text-xl text-[#D4AF37] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Suggested for You
          </h3>
          <div className="space-y-4">
            {['Emma Laurent', 'David Kim', 'Luna Martinez'].map((name) => (
              <div key={name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs">
                    {name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-white text-sm">{name}</span>
                </div>
                <button className="text-[#D4AF37] hover:text-white text-xs transition-colors">
                  FOLLOW
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
