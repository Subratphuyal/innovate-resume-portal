
import React from 'react';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import { MessageSquare } from 'lucide-react';
import SocialProfiles from './SocialProfiles';

const ContactInfo: React.FC = () => {
  return (
    <GlassmorphicCard className="h-full">
      <h3 className="text-xl font-bold mb-8">Let's Connect</h3>
      
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="bg-tech-gold/20 p-3 rounded-full">
            <MessageSquare className="h-5 w-5 text-tech-gold" />
          </div>
          <div>
            <h4 className="font-medium mb-1">Get in Touch</h4>
            <p className="text-white/70">
              Feel free to reach out through the contact form or connect with me on social media.
              I'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </div>
      
      <div className="mt-12">
        <h4 className="font-medium mb-4">Social Profiles</h4>
        <SocialProfiles />
      </div>
    </GlassmorphicCard>
  );
};

export default ContactInfo;
