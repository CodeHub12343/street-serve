import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Quote, Shield, Lock, Award, Users } from 'lucide-react';
import Container from '../components/shared/Container';
import Section from '../components/shared/Section';

const SectionHeader = styled.div`
  text-align: center;
  max-width: 600px;
  margin: 0 auto ${props => props.theme.spacing['2xl']};
`;

const SectionLabel = styled(motion.span)`
  display: inline-block;
  font-size: 0.875rem;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: ${props => props.theme.spacing.md};
`;

const SectionTitle = styled(motion.h2)`
  font-size: ${props => props.theme.typography.fontSize.h2};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.md};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.typography.fontSize.h2Mobile};
  }
`;

const SectionDescription = styled(motion.p)`
  font-size: 1.125rem;
  color: ${props => props.theme.colors.neutralMedium};
  line-height: 1.7;
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing['2xl']};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    max-width: 500px;
    margin: 0 auto ${props => props.theme.spacing['2xl']};
  }
`;

const TestimonialCard = styled(motion.div)`
  background: white;
  padding: ${props => props.theme.spacing.xl};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  border: 1px solid ${props => props.theme.colors.neutralLighter};
  position: relative;
`;

const QuoteIcon = styled.div`
  position: absolute;
  top: ${props => props.theme.spacing.lg};
  right: ${props => props.theme.spacing.lg};
  color: ${props => props.theme.colors.primaryLight};
`;

const TestimonialText = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.lg};
  font-style: italic;
`;

const TestimonialAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
`;

const AuthorAvatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${props => props.theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  font-size: 1.125rem;
`;

const AuthorInfo = styled.div`
  h4 {
    font-size: 1rem;
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    color: ${props => props.theme.colors.neutralDark};
    margin: 0 0 ${props => props.theme.spacing.xs} 0;
  }

  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutralMedium};
    margin: 0;
  }
`;

const StatsSection = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing['2xl']};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  text-align: center;
  padding: ${props => props.theme.spacing.lg};
  background: white;
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.sm};
  border: 1px solid ${props => props.theme.colors.neutralLighter};

  h3 {
    font-size: 2.5rem;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.primary};
    margin: 0 0 ${props => props.theme.spacing.xs} 0;

    @media (max-width: ${props => props.theme.breakpoints.mobile}) {
      font-size: 2rem;
    }
  }

  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutralMedium};
    margin: 0;
  }
`;

const TrustBadgesSection = styled(motion.div)`
  background: white;
  padding: ${props => props.theme.spacing.xl};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  border: 1px solid ${props => props.theme.colors.neutralLighter};
`;

const TrustBadgesTitle = styled.h3`
  text-align: center;
  font-size: 1.125rem;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const TrustBadgesGrid = styled.div`
  display: flex;
  justify-content: center;
  gap: ${props => props.theme.spacing.xl};
  flex-wrap: wrap;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    gap: ${props => props.theme.spacing.lg};
  }
`;

const TrustBadge = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.lg};
  background: ${props => props.theme.colors.neutralLightest};
  border-radius: ${props => props.theme.borderRadius.lg};

  svg {
    color: ${props => props.theme.colors.primary};
  }

  span {
    font-size: 0.875rem;
    font-weight: ${props => props.theme.typography.fontWeight.medium};
    color: ${props => props.theme.colors.neutralDark};
  }
`;

/**
 * Social Proof Section
 * Testimonials, stats, and trust badges
 */
const SocialProof = () => {
  const testimonials = [
    {
      text: "Street Serves represents exactly what our community needs—a direct way to make real impact. I'm excited to be part of this movement from the beginning.",
      author: 'Sarah Mitchell',
      role: 'Community Organizer',
      initials: 'SM',
    },
    {
      text: "The vision behind Street Serves is powerful. It's not just about service, it's about building lasting connections between neighbors.",
      author: 'Marcus Johnson',
      role: 'Local Business Owner',
      initials: 'MJ',
    },
    {
      text: "I've been waiting for something like this. A platform that truly puts community first and makes it easy to get involved.",
      author: 'Elena Rodriguez',
      role: 'Nonprofit Director',
      initials: 'ER',
    },
  ];

  const stats = [
    { value: '5,000+', label: 'Target Subscribers' },
    { value: 'Q2 2026', label: 'Launch Date' },
    { value: '100%', label: 'Community Focused' },
    { value: '24/7', label: 'Support' },
  ];

  const trustBadges = [
    { icon: Shield, label: 'Secure Platform' },
    { icon: Lock, label: 'Privacy Protected' },
    { icon: Award, label: 'Certified B-Corp' },
    { icon: Users, label: 'Community Led' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <Section id="social-proof" bgColor="#F9FAFB">
      <Container>
        <SectionHeader>
          <SectionLabel
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Trusted by Early Supporters
          </SectionLabel>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            What People Are Saying
          </SectionTitle>
          <SectionDescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Hear from community leaders and early supporters who believe in 
            the Street Serves vision.
          </SectionDescription>
        </SectionHeader>

        <TestimonialsGrid
          as={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} variants={itemVariants}>
              <QuoteIcon>
                <Quote size={32} />
              </QuoteIcon>
              <TestimonialText>&ldquo;{testimonial.text}&rdquo;</TestimonialText>
              <TestimonialAuthor>
                <AuthorAvatar>{testimonial.initials}</AuthorAvatar>
                <AuthorInfo>
                  <h4>{testimonial.author}</h4>
                  <p>{testimonial.role}</p>
                </AuthorInfo>
              </TestimonialAuthor>
            </TestimonialCard>
          ))}
        </TestimonialsGrid>

        <StatsSection
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {stats.map((stat, index) => (
            <StatCard key={index}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </StatCard>
          ))}
        </StatsSection>

        <TrustBadgesSection
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <TrustBadgesTitle>Your Trust & Security Matters</TrustBadgesTitle>
          <TrustBadgesGrid>
            {trustBadges.map((badge, index) => (
              <TrustBadge key={index}>
                <badge.icon size={20} />
                <span>{badge.label}</span>
              </TrustBadge>
            ))}
          </TrustBadgesGrid>
        </TrustBadgesSection>
      </Container>
    </Section>
  );
};

export default SocialProof;
