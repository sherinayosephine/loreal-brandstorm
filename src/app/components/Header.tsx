import { Menu, ShoppingBag, User, Search } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl tracking-widest" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="text-white">YSL</span>
              <span className="text-[#D4AF37]"> BEAUTY</span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 flex-1 justify-center">
            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">SCENT POWER</a>
            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">COLLECTION</a>
            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">MY PROFILE</a>
            <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">COMMUNITY</a>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4 lg:space-x-6 flex-1 justify-end">
            <button className="text-white hover:text-[#D4AF37] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="text-white hover:text-[#D4AF37] transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button className="text-white hover:text-[#D4AF37] transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button 
              className="lg:hidden text-white hover:text-[#D4AF37] transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-[#D4AF37]/20">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">SCENT POWER</a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">COLLECTION</a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">MY PROFILE</a>
              <a href="#" className="text-white hover:text-[#D4AF37] transition-colors text-sm tracking-wider">COMMUNITY</a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
