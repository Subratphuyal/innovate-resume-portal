
import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import AnimatedText from '@/components/ui/AnimatedText';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Gallery: React.FC = () => {
  // State for active filter
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Gallery categories
  const categories = ["Nature", "Trekking", "People", "Culture", "Urban", "Wildlife"];

  // Sample gallery content - in a real site, this would be dynamic
  const galleryItems = [
    {
      id: 1,
      title: 'Himalayan Peaks',
      description: 'Sunrise over the Annapurna range',
      imageSrc: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff',
      category: 'Nature',
      featured: true,
    },
    {
      id: 2,
      title: 'Temple Square',
      description: 'Ancient architecture in Kathmandu',
      imageSrc: 'https://images.unsplash.com/photo-1527668752968-14dc70a27c95',
      category: 'Culture',
      featured: true,
    },
    {
      id: 3,
      title: 'Mountain Trails',
      description: 'Trekking through Langtang valley',
      imageSrc: 'https://images.unsplash.com/photo-1544735716-ea9ef4d662d7',
      category: 'Trekking',
      featured: true,
    },
    {
      id: 4,
      title: 'Local Life',
      description: 'Daily routines in rural Nepal',
      imageSrc: 'https://images.unsplash.com/photo-1553374402-559e8b431161',
      category: 'People',
    },
    {
      id: 5,
      title: 'City Views',
      description: 'Urban landscape at dusk',
      imageSrc: 'https://images.unsplash.com/photo-1558006286-e06a1b06a024',
      category: 'Urban',
    },
    {
      id: 6,
      title: 'Prayer Flags',
      description: 'Colorful traditions in the mountains',
      imageSrc: 'https://images.unsplash.com/photo-1468931467769-06a09c69aad3',
      category: 'Culture',
    },
    {
      id: 7,
      title: 'Rhododendron Forest',
      description: 'Spring blooms in the highlands',
      imageSrc: 'https://images.unsplash.com/photo-1456694639403-5dec7a6c6e9b',
      category: 'Nature',
    },
    {
      id: 8,
      title: 'Mountain Porters',
      description: 'The backbone of trekking expeditions',
      imageSrc: 'https://images.unsplash.com/photo-1518981733117-8686350a5675',
      category: 'People',
    },
    {
      id: 9,
      title: 'Street Markets',
      description: 'Vibrant local commerce',
      imageSrc: 'https://images.unsplash.com/photo-1515404929826-76fff9fef6fe',
      category: 'Urban',
    },
    {
      id: 10,
      title: 'Snow Leopard',
      description: 'Rare sighting in Sagarmatha National Park',
      imageSrc: 'https://images.unsplash.com/photo-1607273571318-1c78195559a5',
      category: 'Wildlife',
    },
    {
      id: 11,
      title: 'Mountain Pass',
      description: 'Crossing the high altitude routes',
      imageSrc: 'https://images.unsplash.com/photo-1531755930914-8c52d3543883',
      category: 'Trekking',
    },
    {
      id: 12,
      title: 'Red Panda',
      description: 'Elusive creature of the eastern forests',
      imageSrc: 'https://images.unsplash.com/photo-1580083166640-a2f5a1d99e85',
      category: 'Wildlife',
    },
  ];

  // Filter gallery items based on active category
  const filteredItems = activeCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  // Get featured items
  const featuredItems = galleryItems.filter(item => item.featured);

  return (
    <div className="min-h-screen bg-tech-darkBlue text-white">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <AnimatedText 
              text="Photography" 
              className="text-3xl md:text-5xl font-bold mb-6 text-gradient"
            />
            <p className="text-white/60 max-w-2xl mx-auto">
              Capturing moments and memories from my travels across Nepal and beyond
            </p>
          </div>

          {/* Featured carousel */}
          <div className="mb-24">
            <h2 className="text-xl font-bold mb-8 text-tech-gold">Featured Photography</h2>
            <Carousel className="w-full">
              <CarouselContent>
                {featuredItems.map((item) => (
                  <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3 pl-1">
                    <div className="h-[500px] relative rounded-lg overflow-hidden group">
                      <img 
                        src={item.imageSrc} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
                      <div className="absolute bottom-0 left-0 p-6">
                        <span className="text-xs font-mono text-tech-gold mb-2 inline-block">
                          {item.category}
                        </span>
                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-white/70">{item.description}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="text-tech-gold border-tech-gold/30" />
              <CarouselNext className="text-tech-gold border-tech-gold/30" />
            </Carousel>
          </div>

          {/* Gallery tabs */}
          <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory} className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold text-tech-gold">Photography Collection</h2>
              <TabsList className="bg-black/50 p-1 border border-tech-gold/20">
                <TabsTrigger 
                  value="all" 
                  className="data-[state=active]:bg-tech-gold data-[state=active]:text-black rounded-sm px-4"
                >
                  All
                </TabsTrigger>
                {categories.map((category) => (
                  <TabsTrigger 
                    key={category} 
                    value={category}
                    className="data-[state=active]:bg-tech-gold data-[state=active]:text-black rounded-sm px-4"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            
            <TabsContent value={activeCategory} className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="photo-card rounded-lg overflow-hidden aspect-[4/3]"
                  >
                    <img 
                      src={item.imageSrc} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="fade-overlay">
                      <div>
                        <span className="text-xs text-tech-gold font-mono mb-1 block">
                          {item.category}
                        </span>
                        <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-sm text-white/70">{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
          
          {/* Video section placeholder */}
          <div className="mt-32 mb-16">
            <h2 className="text-xl font-bold mb-8 text-tech-gold">Video Stories</h2>
            <GlassmorphicCard className="p-10 text-center">
              <h3 className="text-xl font-bold mb-4">Coming Soon</h3>
              <p className="text-white/70">
                Video content from my adventures will be available here shortly. 
                Stay tuned for immersive visual stories.
              </p>
            </GlassmorphicCard>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-tech-gold/10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-tech-gold/60 text-sm">
            © {new Date().getFullYear()} Subrat Phuyal. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Gallery;
