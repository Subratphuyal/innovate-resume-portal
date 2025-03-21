
import React from 'react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import AnimatedText from '@/components/ui/AnimatedText';
import GlassmorphicCard from '@/components/ui/GlassmorphicCard';
import { ArrowRight, Calendar, BriefcaseIcon, CheckCircle2 } from 'lucide-react';

interface TimelineItemProps {
  position: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
  delay?: number;
}

const TimelineItem: React.FC<TimelineItemProps> = ({
  position,
  company,
  period,
  description,
  responsibilities,
  delay = 0
}) => {
  return (
    <ScrollReveal className="timeline-item" delay={delay}>
      <div className="flex flex-col md:flex-row gap-6 md:gap-12 mb-12">
        <div className="md:text-right md:w-1/3">
          <h3 className="text-xl font-bold text-tech-blue">{position}</h3>
          <div className="mb-2 font-semibold">{company}</div>
          <div className="flex items-center gap-2 text-sm text-white/60 md:justify-end">
            <Calendar size={14} />
            <span>{period}</span>
          </div>
        </div>
        
        <div className="relative md:w-2/3">
          <div className="absolute top-0 bottom-0 -left-10 md:left-0 w-0.5 bg-tech-blue/30 timeline-connector ml-[7px] md:ml-0"></div>
          <div className="absolute -left-12 md:-left-[18px] top-0 h-4 w-4 rounded-full bg-tech-blue"></div>
          
          <GlassmorphicCard>
            <p className="mb-4">{description}</p>
            <h4 className="font-semibold mb-3">Key Responsibilities:</h4>
            <ul className="space-y-2">
              {responsibilities.map((responsibility, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-tech-blue flex-shrink-0 mt-0.5" />
                  <span className="text-white/80">{responsibility}</span>
                </li>
              ))}
            </ul>
          </GlassmorphicCard>
        </div>
      </div>
    </ScrollReveal>
  );
};

const Experience: React.FC = () => {
  return (
    <section id="experience" className="section-padding bg-tech-black/50">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <span className="inline-block font-mono text-sm px-4 py-1 rounded-full glass mb-4">
            <span className="text-tech-blue">02.</span> Work Experience
          </span>
          <AnimatedText 
            text="Professional Journey" 
            className="text-2xl md:text-4xl font-bold mb-4"
          />
          <p className="text-white/60 max-w-2xl mx-auto">
            My professional path in DevOps, Cloud, and Systems Administration
          </p>
        </div>

        <div className="relative">
          <TimelineItem
            position="DevOps Engineer"
            company="Novelty Technology"
            period="2023 July - 2024 July"
            description="Worked as a DevOps Engineer at Novelty Technology where I had a challenging environment to work on multiple projects, more than 5 active projects with no DevOps Team. Among them, three projects were a Health Care HIPPA Compliant and one was financial project."
            responsibilities={[
              "Managed GitHub repositories, branches, security and CI/CD pipelines for multiple environments",
              "Implemented security best practices including IAM roles, security groups, encryption, and MFA",
              "Containerized applications using Docker and deployed on AWS EC2 and ECS",
              "Configured and optimized Nginx for application hosting with SSL certificates",
              "Deployed and maintained PostgreSQL, MySQL (AWS RDS), and MongoDB with proper security",
              "Set up application monitoring through Uptime Kuma and live logging with Grafana/Loki"
            ]}
            delay={0}
          />

          <TimelineItem
            position="DevSecOps Engineer"
            company="ESR Tech"
            period="2022 March - 2023 July"
            description="Managed cloud infrastructure and implemented security best practices for multiple applications and environments."
            responsibilities={[
              "Created and maintained VPC networks with private and public subnets in AWS",
              "Set up CI/CD pipelines using AWS CodeBuild and CodePipeline",
              "Implemented Bastion Host architecture for secure access",
              "Deployed Node.js, Nest, Next, and React applications using Nginx",
              "Configured Jenkins server with GitLab integration using Webhooks",
              "Developed Dockerfiles and Docker Compose configurations for containerization"
            ]}
            delay={200}
          />

          <TimelineItem
            position="Internship"
            company="Genese Solution"
            period="2019 August - November"
            description="Worked as an intern at Genese Solution as an AWS Developer Associate trainee, learning about cloud computing and AWS services."
            responsibilities={[
              "Learned about cloud computing fundamentals and AWS service offerings",
              "Gained experience with Amazon EC2, S3, CloudWatch, Lambda, and API Gateway",
              "Worked with SNS, DynamoDB, VPC, and Route 53",
              "Developed a basic Python CRUD application using AWS EC2, RDS, and Lambda"
            ]}
            delay={400}
          />
        </div>
      </div>
    </section>
  );
};

export default Experience;
