
import React from 'react';
import AnimatedText from '@/components/ui/AnimatedText';
import ScrollReveal from '@/components/ui/ScrollReveal';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section-padding bg-tech-black/50">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="inline-block font-mono text-sm px-4 py-1 rounded-full glass mb-4">
            <span className="text-tech-blue">04.</span> Contact
          </span>
          <AnimatedText 
            text="Get In Touch" 
            className="text-2xl md:text-4xl font-bold mb-4"
          />
          <p className="text-white/60 max-w-2xl mx-auto">
            Have a project in mind or want to discuss potential opportunities? I'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          <ScrollReveal className="md:col-span-2">
            <ContactInfo />
          </ScrollReveal>

          <ScrollReveal className="md:col-span-3" delay={200}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
