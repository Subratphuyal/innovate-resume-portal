
import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import AnimatedText from '@/components/ui/AnimatedText';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import { Button } from '@/components/ui/button';
import { MapPin, Globe } from 'lucide-react';

const Explore: React.FC = () => {
  const [apiKey, setApiKey] = useState<string>("");
  const [showMap, setShowMap] = useState<boolean>(false);

  const handleSubmitApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      setShowMap(true);
    }
  };

  return (
    <div className="min-h-screen bg-tech-darkBlue text-white pt-24 pb-16">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center">
          <AnimatedText 
            text="Explore My World" 
            className="text-3xl md:text-5xl font-bold mb-6"
          />
          <p className="text-white/60 max-w-2xl mx-auto">
            Take a visual journey through my professional landscape
          </p>
        </div>

        {!showMap ? (
          <GlassmorphicCard className="max-w-xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-full bg-tech-blue/20">
                <Globe className="h-6 w-6 text-tech-blue" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Google Maps API Key Required</h3>
                <p className="text-sm text-white/60">
                  Please enter your Google Maps API key to load the map
                </p>
              </div>
            </div>
            
            <form onSubmit={handleSubmitApiKey}>
              <div className="mb-4">
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter Google Maps API Key"
                  className="w-full p-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/40"
                  required
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-tech-blue hover:bg-tech-blue/80"
              >
                Load Map
              </Button>
            </form>
          </GlassmorphicCard>
        ) : (
          <div className="w-full max-w-5xl mx-auto">
            <GlassmorphicCard className="p-0 overflow-hidden">
              <div className="h-[1080px] w-full">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=Kathmandu,Nepal&zoom=12`}
                ></iframe>
              </div>
            </GlassmorphicCard>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <GlassmorphicCard className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-tech-blue/20 flex-shrink-0">
                  <MapPin className="h-5 w-5 text-tech-blue" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Kathmandu, Nepal</h3>
                  <p className="text-sm text-white/60">Current Location</p>
                </div>
              </GlassmorphicCard>
              
              <GlassmorphicCard className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-tech-blue/20 flex-shrink-0">
                  <MapPin className="h-5 w-5 text-tech-blue" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">AWS Regions</h3>
                  <p className="text-sm text-white/60">Project Deployments</p>
                </div>
              </GlassmorphicCard>
              
              <GlassmorphicCard className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-tech-blue/20 flex-shrink-0">
                  <MapPin className="h-5 w-5 text-tech-blue" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Global Reach</h3>
                  <p className="text-sm text-white/60">Remote Collaboration</p>
                </div>
              </GlassmorphicCard>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
