import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-[#D4AF37]/20">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 
              className="text-2xl mb-6 tracking-widest"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              <span className="text-white">YSL</span>
              <span className="text-[#D4AF37]"> BEAUTY</span>
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Pioneering the future of personalized fragrance with technology, artistry, and Parisian elegance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/20 hover:border-[#D4AF37] flex items-center justify-center transition-all group">
                <Instagram className="w-5 h-5 text-white/60 group-hover:text-[#D4AF37]" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 hover:border-[#D4AF37] flex items-center justify-center transition-all group">
                <Facebook className="w-5 h-5 text-white/60 group-hover:text-[#D4AF37]" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 hover:border-[#D4AF37] flex items-center justify-center transition-all group">
                <Twitter className="w-5 h-5 text-white/60 group-hover:text-[#D4AF37]" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 hover:border-[#D4AF37] flex items-center justify-center transition-all group">
                <Youtube className="w-5 h-5 text-white/60 group-hover:text-[#D4AF37]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm tracking-widest mb-6">DISCOVER</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">The Scent Power Machine</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">Layering Collection</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">Find a Boutique</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">Fragrance Guide</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white text-sm tracking-widest mb-6">SUPPORT</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">FAQs</a></li>
              <li><a href="#" className="text-white/60 hover:text-[#D4AF37] text-sm transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-sm tracking-widest mb-6">STAY CONNECTED</h4>
            <p className="text-white/60 text-sm mb-4">
              Be the first to discover new scents and exclusive offers.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-3 bg-zinc-950 border border-white/20 text-white text-sm focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
              />
              <button className="px-6 py-3 bg-[#D4AF37] text-black font-semibold tracking-wider text-sm hover:bg-white transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            © 2026 Yves Saint Laurent Beauty. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-[#D4AF37] text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-[#D4AF37] text-xs transition-colors">Terms of Service</a>
            <a href="#" className="text-white/40 hover:text-[#D4AF37] text-xs transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
