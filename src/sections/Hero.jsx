import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import Container from '../components/shared/Container';
import Button from '../components/shared/Button';

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  background: ${props => props.theme.colors.background};
  padding-top: 72px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding-top: 64px;
    min-height: auto;
    padding-bottom: ${props => props.theme.spacing['3xl']};
  }
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary}15 0%, ${props => props.theme.colors.secondary}15 100%);
  clip-path: polygon(20% 0, 100% 0, 100% 100%, 0% 100%);

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    width: 100%;
    clip-path: none;
    opacity: 0.3;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing['3xl']};
  align-items: center;
  position: relative;
  z-index: 1;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const HeroContent = styled.div`
  max-width: 600px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    max-width: 100%;
    text-align: center;
  }
`;

const Badge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  background-color: ${props => props.theme.colors.primaryLight};
  color: ${props => props.theme.colors.primary};
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: ${props => props.theme.typography.fontSize.small};
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const Headline = styled(motion.h1)`
  font-size: clamp(2.5rem, 5vw, 3.5rem);
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  line-height: 1.1;
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.lg};

  span {
    background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.secondary} 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Subheadline = styled(motion.p)`
  font-size: 1.25rem;
  line-height: 1.7;
  color: ${props => props.theme.colors.neutralMedium};
  margin-bottom: ${props => props.theme.spacing.xl};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 1.125rem;
  }
`;

const CTAGroup = styled(motion.div)`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  flex-wrap: wrap;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    justify-content: center;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const HeroImageContainer = styled(motion.div)`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    order: -1;
  }
`;

const HeroImage = styled.div`
  width: 100%;
  max-width: 500px;
  aspect-ratio: 4/3;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary}20 0%, ${props => props.theme.colors.secondary}20 100%);
  border-radius: ${props => props.theme.borderRadius.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, ${props => props.theme.colors.primary}10 0%, transparent 70%);
    animation: pulse 4s ease-in-out infinite;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: ${props => props.theme.borderRadius.xl};
  }
`;

const FloatingCard = styled(motion.div)`
  position: absolute;
  background: white;
  padding: ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.lg};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};

  &.card-1 {
    bottom: 20%;
    left: -10%;
  }

  &.card-2 {
    top: 15%;
    right: -5%;
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

const CardIcon = styled.div`
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.secondary} 100%);
  border-radius: ${props => props.theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const CardContent = styled.div`
  h4 {
    font-size: 1rem;
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    color: ${props => props.theme.colors.neutralDark};
    margin: 0;
  }

  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutralMedium};
    margin: 0;
  }
`;

const StatsBar = styled(motion.div)`
  display: flex;
  gap: ${props => props.theme.spacing['2xl']};
  margin-top: ${props => props.theme.spacing['2xl']};
  padding-top: ${props => props.theme.spacing.xl};
  border-top: 1px solid ${props => props.theme.colors.neutralLighter};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    justify-content: center;
    gap: ${props => props.theme.spacing.xl};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: ${props => props.theme.spacing.md};
    text-align: center;
  }
`;

const StatItem = styled.div`
  h3 {
    font-size: 2rem;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.primary};
    margin: 0;
  }

  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutralMedium};
    margin: ${props => props.theme.spacing.xs} 0 0 0;
  }
`;

/**
 * Hero Section Component
 * Main landing section with headline, subheadline, CTAs, and hero image
 */
const Hero = ({ onSubscribeClick, onSponsorClick }) => {
  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroSection>
      <HeroBackground />
      <Container>
        <HeroGrid>
          <HeroContent>
            <Badge
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Heart size={16} fill="currentColor" />
              Coming Soon
            </Badge>

            <Headline
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Be Part of Something <span>Bigger</span>
            </Headline>

            <Subheadline
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Street Serves is building a movement to empower communities through 
              direct-action service delivery. Join us and be part of the transformation 
              happening in neighborhoods across the country.
            </Subheadline>

            <CTAGroup
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button 
                size="large" 
                onClick={(e) => scrollToSection(e, '#subscribe')}
                icon={ArrowRight}
              >
                Join the Movement
              </Button>
              <Button 
                variant="outline" 
                size="large"
                onClick={(e) => scrollToSection(e, '#sponsorship')}
              >
                Become a Sponsor
              </Button>
            </CTAGroup>

            <StatsBar
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <StatItem>
                <h3>5,000+</h3>
                <p>Target Subscribers</p>
              </StatItem>
              <StatItem>
                <h3>Q2 2026</h3>
                <p>Launch Date</p>
              </StatItem>
              <StatItem>
                <h3>100%</h3>
                <p>Community Focused</p>
              </StatItem>
            </StatsBar>
          </HeroContent>

          <HeroImageContainer
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <HeroImage>
              <img 
                src="/images/hero-community.jpg" 
                alt="Community members working together on street service project"
              />
            </HeroImage>

            <FloatingCard 
              className="card-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <CardIcon>
                <Heart size={24} />
              </CardIcon>
              <CardContent>
                <h4>Join Early</h4>
                <p>Shape the movement</p>
              </CardContent>
            </FloatingCard>

            <FloatingCard 
              className="card-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <CardIcon>
                <Heart size={24} />
              </CardIcon>
              <CardContent>
                <h4>Make Impact</h4>
                <p>Change your community</p>
              </CardContent>
            </FloatingCard>
          </HeroImageContainer>
        </HeroGrid>
      </Container>
    </HeroSection>
  );
};

export default Hero;
