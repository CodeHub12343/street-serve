import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Mail, Unlock, Users, Target } from 'lucide-react';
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

const StepsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  position: relative;
  max-width: 1000px;
  margin: 0 auto;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const ConnectorLine = styled.div`
  position: absolute;
  top: 40px;
  left: 12.5%;
  right: 12.5%;
  height: 2px;
  background: ${props => props.theme.colors.primary};
  z-index: 0;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    display: none;
  }
`;

const StepCard = styled(motion.div)`
  flex: 1;
  text-align: center;
  position: relative;
  z-index: 1;
  max-width: 220px;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    max-width: 100%;
    display: flex;
    align-items: flex-start;
    gap: ${props => props.theme.spacing.lg};
    text-align: left;
  }
`;

const StepNumber = styled.div`
  width: 80px;
  height: 80px;
  background: white;
  border: 3px solid ${props => props.theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${props => props.theme.spacing.lg};
  position: relative;
  box-shadow: ${props => props.theme.shadows.md};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    width: 60px;
    height: 60px;
    margin: 0;
    flex-shrink: 0;
  }

  span {
    font-size: 1.5rem;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.primary};

    @media (max-width: ${props => props.theme.breakpoints.tablet}) {
      font-size: 1.25rem;
    }
  }
`;

const StepIcon = styled.div`
  position: absolute;
  bottom: -8px;
  right: -8px;
  width: 32px;
  height: 32px;
  background: ${props => props.theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    width: 28px;
    height: 28px;
  }
`;

const StepContent = styled.div`
  h3 {
    font-size: 1.25rem;
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    color: ${props => props.theme.colors.neutralDark};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
    color: ${props => props.theme.colors.neutralMedium};
    margin: 0;
  }
`;

const MobileConnector = styled.div`
  display: none;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    display: block;
    position: absolute;
    left: 30px;
    top: 60px;
    bottom: -20px;
    width: 2px;
    background: ${props => props.theme.colors.primary};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    left: 29px;
  }
`;

/**
 * How It Works Section
 * Visual explainer showing the Street Serves process
 */
const HowItWorks = () => {
  const steps = [
    {
      number: '1',
      icon: Mail,
      title: 'Subscribe',
      description: 'Enter your email to join the movement and get early access updates.',
    },
    {
      number: '2',
      icon: Unlock,
      title: 'Get Access',
      description: 'Receive exclusive early access to the platform before public launch.',
    },
    {
      number: '3',
      icon: Users,
      title: 'Join Movement',
      description: 'Connect with other community members and find service opportunities.',
    },
    {
      number: '4',
      icon: Target,
      title: 'Create Impact',
      description: 'Start making real, immediate impact in your neighborhood.',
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

  return (
    <Section id="how-it-works" bgColor="#F9FAFB">
      <Container>
        <SectionHeader>
          <SectionLabel
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Simple Process
          </SectionLabel>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            How It Works
          </SectionTitle>
          <SectionDescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Getting started with Street Serves is simple. Follow these four steps 
            to join the movement and start creating impact.
          </SectionDescription>
        </SectionHeader>

        <StepsContainer
          as={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <ConnectorLine />
          
          {steps.map((step, index) => (
            <StepCard key={index} variants={itemVariants}>
              {index < steps.length - 1 && <MobileConnector />}
              <StepNumber>
                <span>{step.number}</span>
                <StepIcon>
                  <step.icon size={16} />
                </StepIcon>
              </StepNumber>
              <StepContent>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </StepContent>
            </StepCard>
          ))}
        </StepsContainer>
      </Container>
    </Section>
  );
};

export default HowItWorks;
