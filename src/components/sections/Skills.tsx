
import React from 'react';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import AnimatedText from '@/components/ui/AnimatedText';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { Award } from 'lucide-react';

interface SkillCategoryProps {
  title: string;
  skills: string[];
  delay?: number;
}

const SkillCategory: React.FC<SkillCategoryProps> = ({
  title,
  skills,
  delay = 0
}) => {
  return (
    <ScrollReveal delay={delay}>
      <GlassmorphicCard className="h-full">
        <h3 className="text-lg font-bold mb-6 text-tech-blue">{title}</h3>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <span 
              key={index} 
              className="bg-white/5 px-3 py-1.5 rounded-md text-sm transition-all hover:bg-tech-blue/20 hover:translate-y-[-2px]"
            >
              {skill}
            </span>
          ))}
        </div>
      </GlassmorphicCard>
    </ScrollReveal>
  );
};

const Skills: React.FC = () => {
  const categories = [
    {
      title: "Cloud & Infrastructure",
      skills: [
        "AWS", "VPC", "EC2", "S3", "RDS", "ECS", "EKS", 
        "Lambda", "CloudFront", "Route53", "IAM", "CloudWatch",
        "Google Cloud", "Azure"
      ]
    },
    {
      title: "DevOps & CI/CD",
      skills: [
        "GitHub Actions", "AWS CodePipeline", "AWS CodeBuild", 
        "Jenkins", "Docker", "Docker Compose", "Kubernetes", 
        "Helm Charts", "Terraform", "Infrastructure as Code"
      ]
    },
    {
      title: "Security",
      skills: [
        "IAM", "Security Groups", "HIPAA Compliance", 
        "HITRUST", "MFA", "Encryption", "WAF", 
        "WAZUH SIEM", "SonarQube", "Security Scanning"
      ]
    },
    {
      title: "Database & Storage",
      skills: [
        "PostgreSQL", "MySQL", "AWS RDS", "MongoDB", 
        "MongoDB Atlas", "Database Security",
        "Backups & Recovery", "S3 Storage"
      ]
    },
    {
      title: "Web & Application",
      skills: [
        "Nginx", "SSL/TLS", "Let's Encrypt", "Certbot", 
        "Web Server Configuration", "Load Balancing", 
        "Reverse Proxy", "API Gateway"
      ]
    },
    {
      title: "Monitoring & Logging",
      skills: [
        "CloudWatch", "Grafana", "Loki", "Uptime Kuma", 
        "Log Management", "Alerting", "SNS", 
        "Performance Monitoring"
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <span className="inline-block font-mono text-sm px-4 py-1 rounded-full glass mb-4">
            <span className="text-tech-blue">03.</span> Technical Expertise
          </span>
          <AnimatedText 
            text="Skills & Competencies" 
            className="text-2xl md:text-4xl font-bold mb-4"
          />
          <p className="text-white/60 max-w-2xl mx-auto">
            Technical skills and tools I've mastered throughout my professional journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <SkillCategory
              key={index}
              title={category.title}
              skills={category.skills}
              delay={index * 100}
            />
          ))}
        </div>

        <ScrollReveal delay={300}>
          <GlassmorphicCard className="mt-16 p-8 border border-tech-blue/30 glowEffect">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <Award className="h-16 w-16 text-tech-blue" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Certifications</h3>
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-white/5 rounded-lg">
                    <div className="font-semibold">AWS Solutions Architect Associate</div>
                    <div className="text-tech-blue text-sm font-mono">2023-2026</div>
                  </div>
                </div>
              </div>
            </div>
          </GlassmorphicCard>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Skills;
