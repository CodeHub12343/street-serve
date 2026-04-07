import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import Container from '../components/shared/Container';
import Section from '../components/shared/Section';
import Button from '../components/shared/Button';

const CTAContent = styled.div`
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
`;

const CTABadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: 0.875rem;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  margin-bottom: ${props => props.theme.spacing.lg};
  backdrop-filter: blur(10px);
`;

const CTATitle = styled(motion.h2)`
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: white;
  margin-bottom: ${props => props.theme.spacing.lg};
  line-height: 1.2;
`;

const CTADescription = styled(motion.p)`
  font-size: 1.25rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: ${props => props.theme.spacing.xl};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 1.125rem;
  }
`;

const CTAButtonGroup = styled(motion.div)`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const StyledButton = styled(Button)`
  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    width: 100%;
  }
`;

const BackgroundPattern = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;

  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
  }

  &::before {
    width: 600px;
    height: 600px;
    top: -300px;
    right: -200px;
  }

  &::after {
    width: 400px;
    height: 400px;
    bottom: -200px;
    left: -100px;
  }
`;

/**
 * Final CTA Section
 * Last call-to-action before footer with urgency
 */
const FinalCTA = () => {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Section 
      padding="large" 
      style={{ 
        background: '#00D084',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <BackgroundPattern />
      <Container style={{ position: 'relative', zIndex: 1 }}>
        <CTAContent>
          <CTABadge
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Heart size={16} fill="currentColor" />
            Join the Movement
          </CTABadge>

          <CTATitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Ready to Join the Movement?
          </CTATitle>

          <CTADescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Subscribe for updates or become a sponsor today. 
            Be part of something transformative.
          </CTADescription>

          <CTAButtonGroup
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <StyledButton
              size="large"
              onClick={(e) => scrollToSection(e, '#subscribe')}
              icon={ArrowRight}
              style={{
                background: 'white',
                color: '#10B981',
              }}
            >
              Subscribe Now
            </StyledButton>
            <StyledButton
              variant="outline"
              size="large"
              onClick={(e) => scrollToSection(e, '#sponsorship')}
              style={{
                borderColor: 'white',
                color: 'white',
                background: 'transparent',
              }}
            >
              Become a Sponsor
            </StyledButton>
          </CTAButtonGroup>
        </CTAContent>
      </Container>
    </Section>
  );
};

export default FinalCTA;
