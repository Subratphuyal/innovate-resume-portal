
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import AnimatedText from '@/components/ui/AnimatedText';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import { Button } from '@/components/ui/button';
import { Instagram as InstagramIcon, ExternalLink } from 'lucide-react';

const Instagram: React.FC = () => {
  // Sample Instagram posts - would be populated with a real Instagram API in production
  const instagramPosts = [
    {
      id: 1,
      imageSrc: "https://images.unsplash.com/photo-1607706189992-eae578626c86",
      likes: 237,
      comments: 24,
      caption: "Setting up a new Kubernetes cluster for a healthcare project. #DevOps #AWS #Kubernetes",
      date: "3d"
    },
    {
      id: 2,
      imageSrc: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
      likes: 189,
      comments: 15,
      caption: "Working on automating deployment pipelines for better efficiency. #CI/CD #automation",
      date: "1w"
    },
    {
      id: 3,
      imageSrc: "https://images.unsplash.com/photo-1599658880436-c61792e70672",
      likes: 412,
      comments: 32,
      caption: "Security first! Implementing enhanced security protocols for HIPAA compliance. #security #compliance",
      date: "2w"
    },
    {
      id: 4,
      imageSrc: "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931",
      likes: 156,
      comments: 8,
      caption: "Cloud architecture design session for a scalable web application. #cloudcomputing #aws",
      date: "3w"
    },
    {
      id: 5,
      imageSrc: "https://images.unsplash.com/photo-1603969072881-b0fc7f3d77d7",
      likes: 278,
      comments: 19,
      caption: "Monitoring dashboards are crucial for system reliability. #monitoring #grafana #devops",
      date: "1m"
    },
    {
      id: 6,
      imageSrc: "https://images.unsplash.com/photo-1554306274-f23873d9a26c",
      likes: 325,
      comments: 27,
      caption: "Database optimization day. Making queries lightning fast! #database #performance #aws",
      date: "1m"
    }
  ];

  return (
    <div className="min-h-screen bg-tech-darkBlue text-white pt-24 pb-16">
      <Navbar />
      
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24 rounded-full glass p-1 border-2 border-tech-blue/50">
                <img 
                  src="https://images.unsplash.com/photo-1617854818583-09e7f077a156" 
                  alt="Profile" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              
              <div>
                <h1 className="text-2xl font-bold mb-1">@subrat_devops</h1>
                <div className="flex gap-6 text-sm text-white/70">
                  <span><strong className="text-white">42</strong> Posts</span>
                  <span><strong className="text-white">1.2k</strong> Followers</span>
                  <span><strong className="text-white">348</strong> Following</span>
                </div>
              </div>
            </div>
            
            <Button 
              className="bg-tech-blue hover:bg-tech-blue/80 rounded-full px-6"
              asChild
            >
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <InstagramIcon size={18} />
                Follow on Instagram
              </a>
            </Button>
          </div>
          
          <GlassmorphicCard className="mb-12">
            <h2 className="font-bold mb-2">Subrat Phuyal</h2>
            <p className="text-white/70 text-sm mb-4">
              DevOps Engineer & Cloud Architect | AWS Solutions Architect Associate | 
              Sharing my journey through cloud infrastructure, automation and DevSecOps best practices.
            </p>
            <a 
              href="https://linkedin.com/in/subratphuyal" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-tech-blue text-sm flex items-center gap-1"
            >
              linkedin.com/in/subratphuyal
              <ExternalLink size={14} />
            </a>
          </GlassmorphicCard>
        </div>
        
        {/* Instagram feed grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {instagramPosts.map((post) => (
            <GlassmorphicCard 
              key={post.id} 
              className="p-0 overflow-hidden" 
              hoverEffect={true}
            >
              <div className="relative">
                <img 
                  src={post.imageSrc} 
                  alt={`Instagram post ${post.id}`} 
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute inset-0 opacity-0 hover:opacity-100 bg-gradient-to-t from-black/70 to-black/20 flex flex-col justify-end p-4 transition-opacity duration-300">
                  <p className="text-sm line-clamp-2 mb-2">{post.caption}</p>
                  <div className="flex gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      ❤️ {post.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      💬 {post.comments}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-3">
                <p className="text-xs text-white/50">{post.date}</p>
              </div>
            </GlassmorphicCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Instagram;
