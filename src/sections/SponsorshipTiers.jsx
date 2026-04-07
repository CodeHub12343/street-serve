import React from 'react';
import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';
import { Star, Heart, Crown, Check } from 'lucide-react';
import Container from '../components/shared/Container';
import Section from '../components/shared/Section';
import Button from '../components/shared/Button';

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

const TiersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${props => props.theme.spacing.lg};
  max-width: 1100px;
  margin: 0 auto;
  align-items: stretch;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    max-width: 400px;
  }
`;

const TierCard = styled(motion.div)`
  background: white;
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing['2xl']};
  border: 2px solid ${props => props.theme.colors.neutralLighter};
  display: flex;
  flex-direction: column;
  position: relative;
  transition: all ${props => props.theme.transitions.fast};

  ${props => props.$isRecommended && css`
    border-color: ${props.theme.colors.primary};
    box-shadow: ${props.theme.shadows.lg};
    transform: scale(1.02);
  `}

  &:hover {
    transform: ${props => props.$isRecommended ? 'scale(1.02) translateY(-5px)' : 'translateY(-5px)'};
    box-shadow: ${props => props.theme.shadows.lg};
  }

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    transform: none !important;
  }
`;

const RecommendedBadge = styled.div`
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: ${props => props.theme.colors.primary};
  color: white;
  padding: ${props => props.theme.spacing.xs} ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.full};
  font-size: 0.75rem;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const TierHeader = styled.div`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const TierIcon = styled.div`
  width: 64px;
  height: 64px;
  background: ${props => props.$gradient};
  border-radius: ${props => props.theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${props => props.theme.spacing.md};
  color: white;
`;

const TierName = styled.h3`
  font-size: 1.5rem;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const TierPrice = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: ${props => props.theme.spacing.xs};

  .currency {
    font-size: 1.5rem;
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    color: ${props => props.theme.colors.neutralDark};
  }

  .amount {
    font-size: 3rem;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.neutralDark};
    line-height: 1;
  }
`;

const TierDescription = styled.p`
  text-align: center;
  font-size: 0.875rem;
  color: ${props => props.theme.colors.neutralMedium};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const BenefitsList = styled.ul`
  flex: 1;
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const BenefitItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.sm} 0;
  font-size: 0.9375rem;
  color: ${props => props.theme.colors.neutralDark};
  border-bottom: 1px solid ${props => props.theme.colors.neutralLightest};

  &:last-child {
    border-bottom: none;
  }

  svg {
    color: ${props => props.theme.colors.primary};
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const CTAButton = styled(Button)`
  margin-top: auto;
`;

const TrustBadges = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: ${props => props.theme.spacing.xl};
  margin-top: ${props => props.theme.spacing['2xl']};
  flex-wrap: wrap;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    gap: ${props => props.theme.spacing.md};
  }
`;

const TrustBadge = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  font-size: 0.875rem;
  color: ${props => props.theme.colors.neutralMedium};

  svg {
    color: ${props => props.theme.colors.primary};
  }
`;

/**
 * Sponsorship Tiers Section
 * Display the three sponsorship tiers with benefits
 */
const SponsorshipTiers = () => {
  const tiers = [
    {
      name: 'Supporter',
      price: '$500',
      icon: Star,
      gradient: '#00D084',
      description: 'Perfect for individuals and small businesses',
      benefits: [
        'Recognition as a movement supporter',
        'Early access to platform updates',
        'Sponsor badge on launch page',
        'Monthly impact reports',
      ],
      ctaText: 'Become a Supporter',
      isRecommended: false,
    },
    {
      name: 'Champion',
      price: '$1,000',
      icon: Heart,
      gradient: '#FF006E',
      description: 'Ideal for organizations committed to change',
      benefits: [
        'All Supporter benefits',
        'Named recognition on website',
        'Beta platform access (before public launch)',
        'Exclusive sponsor webinars',
        'Quarterly impact summaries',
      ],
      ctaText: 'Become a Champion',
      isRecommended: true,
    },
    {
      name: 'Founder',
      price: '$2,000+',
      icon: Crown,
      gradient: '#FFB703',
      description: 'For visionary leaders shaping the future',
      benefits: [
        'All Champion benefits',
        'Co-founder recognition',
        'Private advisory access',
        'Custom sponsorship package',
        'VIP launch event invitation',
        'Annual impact audit',
      ],
      ctaText: 'Become a Founder',
      isRecommended: false,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const handleSponsorClick = (tierName) => {
    // In production, this would redirect to Stripe checkout
    alert(`Redirecting to checkout for ${tierName} tier...`);
  };

  return (
    <Section id="sponsorship">
      <Container>
        <SectionHeader>
          <SectionLabel
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Support the Movement
          </SectionLabel>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Become a Sponsor
          </SectionTitle>
          <SectionDescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Help fuel Street Serves from day one. Choose a sponsorship tier 
            that aligns with your commitment to community impact.
          </SectionDescription>
        </SectionHeader>

        <TiersGrid
          as={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {tiers.map((tier, index) => (
            <TierCard 
              key={index} 
              variants={itemVariants}
              $isRecommended={tier.isRecommended}
            >
              {tier.isRecommended && (
                <RecommendedBadge>Most Popular</RecommendedBadge>
              )}

              <TierHeader>
                <TierIcon $gradient={tier.gradient}>
                  <tier.icon size={32} />
                </TierIcon>
                <TierName>{tier.name}</TierName>
                <TierPrice>
                  <span className="currency">$</span>
                  <span className="amount">{tier.price.replace('$', '').replace('+', '')}</span>
                  {tier.price.includes('+') && <span>+</span>}
                </TierPrice>
              </TierHeader>

              <TierDescription>{tier.description}</TierDescription>

              <BenefitsList>
                {tier.benefits.map((benefit, benefitIndex) => (
                  <BenefitItem key={benefitIndex}>
                    <Check size={18} />
                    {benefit}
                  </BenefitItem>
                ))}
              </BenefitsList>

              <CTAButton
                variant={tier.isRecommended ? 'primary' : 'outline'}
                size="large"
                fullWidth
                onClick={() => handleSponsorClick(tier.name)}
              >
                {tier.ctaText}
              </CTAButton>
            </TierCard>
          ))}
        </TiersGrid>

        <TrustBadges
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <TrustBadge>
            <Check size={18} />
            Secure Payment via Stripe
          </TrustBadge>
          <TrustBadge>
            <Check size={18} />
            Tax Deductible
          </TrustBadge>
          <TrustBadge>
            <Check size={18} />
            Cancel Anytime
          </TrustBadge>
        </TrustBadges>
      </Container>
    </Section>
  );
};

export default SponsorshipTiers;
