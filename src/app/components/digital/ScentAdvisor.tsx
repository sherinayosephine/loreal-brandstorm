import { useState } from 'react';
import { motion } from 'motion/react';
import { Upload, Send, Sparkles, Clock, Calendar, Shirt, Image as ImageIcon } from 'lucide-react';
import { Input } from '../ui/input';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const quickMenuOptions = [
  {
    id: 1,
    icon: Sparkles,
    title: 'Scent Combination Ideas',
    description: 'Get AI-powered suggestions for unique blends',
  },
  {
    id: 2,
    icon: Calendar,
    title: 'Occasion Recommendations',
    description: 'Find the perfect scent for any event',
  },
  {
    id: 3,
    icon: Shirt,
    title: 'Scent Styling Advice',
    description: 'Match your fragrance to your outfit',
  },
];

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  image?: string;
}

export function ScentAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: 'Bonjour! I\'m your YSL Scent Advisor. I can help you discover the perfect fragrance combination, analyze your style, or provide personalized recommendations. How may I assist you today?',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: 'Based on your preferences, I recommend starting with our Deep Oud as a base note. It provides incredible longevity and depth. Layer it with Fresh Bergamot for brightness and finish with a touch of Noble Rose for elegance. This combination works beautifully for evening occasions.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 1500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageUrl = reader.result as string;
        setUploadedImage(imageUrl);
        setIsAnalyzing(true);

        // Simulate selfie analysis
        setTimeout(() => {
          const userMessage: Message = {
            id: messages.length + 1,
            type: 'user',
            content: 'Selfie uploaded for analysis',
            timestamp: new Date(),
            image: imageUrl,
          };

          const aiMessage: Message = {
            id: messages.length + 2,
            type: 'ai',
            content: 'Absolutely stunning! You\'re giving bold, confident, modern mamah muda vibes today. ✨\n\nYour style reads as sophisticated yet playful. I\'m sensing power moves and elegance.\n\nPERFECT SCENT MATCH:\n🌟 Base: Deep Oud (for that commanding presence)\n🌸 Heart: Bright Jasmine (adds feminine sophistication)\n🍋 Top: Fresh Bergamot (keeps it contemporary and fresh)\n\nThis trio will complement your energy beautifully. The oud gives you gravitas, jasmine adds allure, and bergamot keeps you approachable. You\'ll leave an unforgettable impression!',
            timestamp: new Date(),
          };

          setMessages((prev) => [...prev, userMessage, aiMessage]);
          setIsAnalyzing(false);
          setUploadedImage(null);
        }, 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleQuickAction = (title: string) => {
    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: title,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI response based on quick action
    setTimeout(() => {
      let response = '';
      
      if (title.includes('Combination')) {
        response = 'Here are 3 trending combinations this season:\n\n1. "Winter Mystique" - Deep Oud + Creamy Vanilla + Smoky Amber\nPerfect for cold evenings, creates a warm, enveloping aura.\n\n2. "Spring Awakening" - Fresh Bergamot + Bright Jasmine + Noble Rose\nLight yet memorable, ideal for daytime elegance.\n\n3. "Power Statement" - Deep Oud + Noble Rose + Fresh Bergamot\nBold and sophisticated, commands attention in any room.';
      } else if (title.includes('Occasion')) {
        response = 'Let\'s find your perfect scent match! What\'s the occasion?\n\n• Business Meeting - Fresh Bergamot + Noble Rose\n• Date Night - Deep Oud + Creamy Vanilla + Noble Rose\n• Daytime Casual - Fresh Bergamot + Bright Jasmine\n• Evening Gala - Deep Oud + Smoky Amber + Noble Rose\n• Weekend Brunch - Bright Jasmine + Creamy Vanilla\n\nTell me more about your specific event for a personalized recommendation!';
      } else {
        response = 'Scent styling is an art! Here\'s my approach:\n\n🖤 All Black Outfit = Deep Oud + Smoky Amber (mysterious & powerful)\n\n👗 Floral Dress = Bright Jasmine + Noble Rose (romantic harmony)\n\n👔 Business Attire = Fresh Bergamot + subtle Noble Rose (professional & refined)\n\n✨ Evening Glamour = Deep Oud + Creamy Vanilla (opulent & sensual)\n\nRemember: Your scent should complement, not compete with your style!';
      }

      const aiMessage: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    }, 1500);
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Chat Interface */}
      <div className="lg:col-span-2 flex flex-col h-[700px] bg-zinc-950 border border-white/10">
        {/* Chat Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#F4C430] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 
                className="text-xl text-white"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                YSL Scent Advisor
              </h3>
              <p className="text-white/60 text-sm">AI-Powered Fragrance Expert</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                {message.image && (
                  <div className="mb-3 rounded-lg overflow-hidden">
                    <img src={message.image} alt="Uploaded selfie" className="w-full max-w-[200px]" />
                  </div>
                )}
                <div
                  className={`p-4 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-[#D4AF37] text-black'
                      : 'bg-black border border-white/10 text-white'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-line">{message.content}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs opacity-60">
                    <Clock className="w-3 h-3" />
                    <span>{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-black border border-white/10 text-white p-4 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                  <span>Analyzing your vibe...</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-white/10">
          <div className="flex items-center gap-3">
            <label className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <div className="p-3 border border-white/20 hover:border-[#D4AF37]/50 transition-colors">
                <ImageIcon className="w-5 h-5 text-white/60 hover:text-[#D4AF37]" />
              </div>
            </label>
            
            <Input
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about fragrances..."
              className="flex-1 bg-black border-white/20 text-white"
            />
            
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="p-3 bg-[#D4AF37] text-black hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar - Features */}
      <div className="space-y-6">
        {/* Selfie Analysis Feature */}
        <div className="p-6 bg-gradient-to-br from-[#D4AF37]/20 to-black border border-[#D4AF37]/30">
          <h3 
            className="text-2xl text-[#D4AF37] mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Selfie Analysis
          </h3>
          <p className="text-white/80 text-sm mb-6 leading-relaxed">
            Upload a selfie and let our AI analyze your style, mood, and energy to recommend the perfect scent combination.
          </p>
          
          <label className="block">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <div className="w-full py-4 border-2 border-dashed border-[#D4AF37]/50 hover:border-[#D4AF37] transition-all cursor-pointer flex flex-col items-center justify-center gap-3">
              <Upload className="w-8 h-8 text-[#D4AF37]" />
              <span className="text-white text-sm tracking-wide">UPLOAD SELFIE</span>
            </div>
          </label>
        </div>

        {/* Quick Menu */}
        <div>
          <h3 
            className="text-2xl text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Quick Menu
          </h3>
          <div className="space-y-3">
            {quickMenuOptions.map((option) => (
              <motion.button
                key={option.id}
                onClick={() => handleQuickAction(option.title)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-4 bg-zinc-950 border border-white/10 hover:border-[#D4AF37]/50 transition-all text-left group"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] transition-all">
                    <option.icon className="w-5 h-5 text-[#D4AF37] group-hover:text-black transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1 text-sm">{option.title}</h4>
                    <p className="text-white/60 text-xs">{option.description}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Tips */}
        <div className="p-6 bg-black border border-white/10">
          <h4 className="text-white font-semibold mb-3 text-sm tracking-wide">PRO TIPS</h4>
          <ul className="space-y-3 text-white/70 text-xs">
            <li className="flex gap-2">
              <span className="text-[#D4AF37]">•</span>
              <span>Upload photos in good lighting for best analysis</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[#D4AF37]">•</span>
              <span>Ask about specific occasions for tailored recommendations</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[#D4AF37]">•</span>
              <span>Share your outfit details for styling advice</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
