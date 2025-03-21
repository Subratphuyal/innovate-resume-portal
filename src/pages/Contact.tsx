
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import ContactSection from '@/components/sections/Contact';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-tech-darkBlue text-tech-blue">
      <Navbar />
      <div className="pt-24">
        <ContactSection />
        
        <footer className="py-6 text-center text-tech-blue/60 text-sm">
          <div className="container mx-auto">
            <p>© {new Date().getFullYear()} Subrat Phuyal. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ContactPage;
