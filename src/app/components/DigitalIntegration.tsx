import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DashboardNews } from './digital/DashboardNews';
import { UserProfile } from './digital/UserProfile';
import { CommunityHub } from './digital/CommunityHub';
import { ScentAdvisor } from './digital/ScentAdvisor';
import { motion } from 'motion/react';

export function DigitalIntegration() {
  return (
    <section className="py-20 lg:py-32 bg-black">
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
            The YSL <span className="text-[#D4AF37]">Scent Companion</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Your personal fragrance universe. Track your collection, discover new combinations, 
            and connect with fellow scent enthusiasts.
          </p>
        </motion.div>

        {/* Tabs Interface */}
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 bg-zinc-950 border border-[#D4AF37]/20 p-1 mb-12">
            <TabsTrigger 
              value="dashboard"
              className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black text-white/70 tracking-wider text-xs lg:text-sm"
            >
              DASHBOARD
            </TabsTrigger>
            <TabsTrigger 
              value="profile"
              className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black text-white/70 tracking-wider text-xs lg:text-sm"
            >
              MY PROFILE
            </TabsTrigger>
            <TabsTrigger 
              value="community"
              className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black text-white/70 tracking-wider text-xs lg:text-sm"
            >
              COMMUNITY
            </TabsTrigger>
            <TabsTrigger 
              value="advisor"
              className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-black text-white/70 tracking-wider text-xs lg:text-sm"
            >
              AI ADVISOR
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <DashboardNews />
          </TabsContent>

          <TabsContent value="profile">
            <UserProfile />
          </TabsContent>

          <TabsContent value="community">
            <CommunityHub />
          </TabsContent>

          <TabsContent value="advisor">
            <ScentAdvisor />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
