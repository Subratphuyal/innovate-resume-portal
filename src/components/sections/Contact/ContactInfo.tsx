
import React from 'react';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import { Phone, Mail, MapPin } from 'lucide-react';
import SocialProfiles from './SocialProfiles';

const ContactInfo: React.FC = () => {
  return (
    <GlassmorphicCard className="h-full">
      <h3 className="text-xl font-bold mb-8">Contact Information</h3>
      
      <div className="space-y-6">
        <div className="flex items-start gap-4">
          <div className="bg-tech-blue/20 p-3 rounded-full">
            <Phone className="h-5 w-5 text-tech-blue" />
          </div>
          <div>
            <h4 className="font-medium mb-1">Phone</h4>
            <p className="text-white/70">+977 9860049455</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-tech-blue/20 p-3 rounded-full">
            <Mail className="h-5 w-5 text-tech-blue" />
          </div>
          <div>
            <h4 className="font-medium mb-1">Email</h4>
            <p className="text-white/70">subrat.phuyal.sp@gmail.com</p>
          </div>
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-tech-blue/20 p-3 rounded-full">
            <MapPin className="h-5 w-5 text-tech-blue" />
          </div>
          <div>
            <h4 className="font-medium mb-1">Location</h4>
            <p className="text-white/70">Mulpani, Kathmandu, Nepal</p>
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
