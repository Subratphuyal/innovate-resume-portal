
import React from 'react';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import AnimatedText from '@/components/ui/AnimatedText';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { Shield, Server, Workflow, Cpu } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 text-center">
            <span className="inline-block font-mono text-sm px-4 py-1 rounded-full glass mb-4">
              <span className="text-tech-blue">01.</span> About Me
            </span>
            <AnimatedText 
              text="DevSecOps Engineer & System Administrator" 
              className="text-2xl md:text-4xl font-bold mb-4"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-tech-blue">Professional Summary</h3>
                <p className="text-white/80">
                  DevSecOps Engineer and System Administrator with hands-on experience in
                  architecting AWS cloud infrastructure, automating deployments, and maintaining secure
                  and scalable environments. Proficient in managing CI/CD pipelines, infrastructure as
                  code, and implementing security best practices.
                </p>
                <p className="text-white/80">
                  Experienced in both monolithic and microservices architectures, ensuring system reliability, 
                  security, and efficiency. Skilled in implementing HIPAA compliance and financial security measures.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="grid grid-cols-2 gap-6">
                <GlassmorphicCard className="flex flex-col items-center text-center p-6 hover:-translate-y-2 transition-transform duration-300">
                  <div className="bg-tech-blue/20 p-4 rounded-full mb-4">
                    <Server className="h-6 w-6 text-tech-blue" />
                  </div>
                  <h3 className="font-bold mb-2">Infrastructure</h3>
                  <p className="text-sm text-white/60">Cloud architecture & system administration</p>
                </GlassmorphicCard>
                
                <GlassmorphicCard className="flex flex-col items-center text-center p-6 hover:-translate-y-2 transition-transform duration-300">
                  <div className="bg-tech-blue/20 p-4 rounded-full mb-4">
                    <Workflow className="h-6 w-6 text-tech-blue" />
                  </div>
                  <h3 className="font-bold mb-2">Automation</h3>
                  <p className="text-sm text-white/60">CI/CD pipelines & deployment automation</p>
                </GlassmorphicCard>
                
                <GlassmorphicCard className="flex flex-col items-center text-center p-6 hover:-translate-y-2 transition-transform duration-300">
                  <div className="bg-tech-blue/20 p-4 rounded-full mb-4">
                    <Shield className="h-6 w-6 text-tech-blue" />
                  </div>
                  <h3 className="font-bold mb-2">Security</h3>
                  <p className="text-sm text-white/60">HIPAA compliance & security best practices</p>
                </GlassmorphicCard>
                
                <GlassmorphicCard className="flex flex-col items-center text-center p-6 hover:-translate-y-2 transition-transform duration-300">
                  <div className="bg-tech-blue/20 p-4 rounded-full mb-4">
                    <Cpu className="h-6 w-6 text-tech-blue" />
                  </div>
                  <h3 className="font-bold mb-2">Containerization</h3>
                  <p className="text-sm text-white/60">Docker, Kubernetes & microservices</p>
                </GlassmorphicCard>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={300}>
            <GlassmorphicCard className="mt-16 p-8">
              <div className="flex flex-col md:flex-row md:items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="text-4xl font-bold text-tech-blue">
                    <span className="flex items-center justify-center w-24 h-24 rounded-full bg-tech-blue/10 border border-tech-blue/20">
                      4+
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-4">Years of Professional Experience</h3>
                  <p className="text-white/80">
                    Throughout my career, I've gained extensive experience in architecting, deploying, and maintaining 
                    secure cloud infrastructures for healthcare, financial, and tech companies. I specialize in 
                    AWS cloud services, CI/CD pipelines, container orchestration, and implementing security best practices.
                  </p>
                </div>
              </div>
            </GlassmorphicCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
