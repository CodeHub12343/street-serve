import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Users, Target, Heart, Zap } from 'lucide-react';
import Container from '../components/shared/Container';
import Section from '../components/shared/Section';

const MissionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing['3xl']};
  align-items: center;

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.xl};
  }
`;

const ContentSide = styled.div`
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    order: 1;
  }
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
  margin-bottom: ${props => props.theme.spacing.lg};
  line-height: 1.2;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.typography.fontSize.h2Mobile};
  }
`;

const Paragraph = styled(motion.p)`
  font-size: 1.125rem;
  line-height: 1.8;
  color: ${props => props.theme.colors.neutralMedium};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const VisualSide = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ValueCard = styled(motion.div)`
  background: white;
  padding: ${props => props.theme.spacing.lg};
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  border: 1px solid ${props => props.theme.colors.neutralLighter};
  transition: all ${props => props.theme.transitions.fast};

  &:hover {
    transform: translateY(-5px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
`;

const ValueIcon = styled.div`
  width: 56px;
  height: 56px;
  background: ${props => props.$color}20;
  border-radius: ${props => props.theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.$color};
  margin-bottom: ${props => props.theme.spacing.md};
`;

const ValueTitle = styled.h4`
  font-size: 1.125rem;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const ValueDescription = styled.p`
  font-size: 0.875rem;
  line-height: 1.6;
  color: ${props => props.theme.colors.neutralMedium};
  margin: 0;
`;

const HighlightBox = styled(motion.div)`
  background: ${props => props.theme.colors.primary};
  padding: ${props => props.theme.spacing.xl};
  border-radius: ${props => props.theme.borderRadius.lg};
  color: white;
  margin-top: ${props => props.theme.spacing.lg};

  h4 {
    font-size: 1.25rem;
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  p {
    font-size: 1rem;
    line-height: 1.6;
    margin: 0;
    opacity: 0.95;
  }
`;

/**
 * Mission Statement Section
 * Explains what Street Serves is and why it matters
 */
const MissionStatement = () => {
  const values = [
    {
      icon: Users,
      title: 'Community First',
      description: 'Built by the community, for the community. Every decision centers on local impact.',
      color: '#10B981',
    },
    {
      icon: Target,
      title: 'Direct Action',
      description: 'No bureaucracy, no delays. Connect directly with opportunities to make a difference.',
      color: '#6366F1',
    },
    {
      icon: Heart,
      title: 'People Powered',
      description: 'Real people, real stories, real change. Powered by those who care.',
      color: '#F59E0B',
    },
    {
      icon: Zap,
      title: 'Immediate Impact',
      description: 'See the results of your service right in your own neighborhood.',
      color: '#EF4444',
    },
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
    <Section id="mission">
      <Container>
        <MissionGrid>
          <ContentSide>
            <SectionLabel
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Our Mission
            </SectionLabel>

            <SectionTitle
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              What We&apos;re Building
            </SectionTitle>

            <Paragraph
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Street Serves is empowering communities to take direct action in their 
              neighborhoods. We&apos;re building a platform that connects people who want 
              to serve with opportunities to make real, immediate impact.
            </Paragraph>

            <Paragraph
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              This isn&apos;t just another app—it&apos;s a movement. A movement that believes 
              in the power of neighbors helping neighbors, of streets coming together 
              to create the change they want to see.
            </Paragraph>

            <HighlightBox
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h4>Join Early, Shape the Future</h4>
              <p>
                Be part of this movement from day one. Your feedback, your ideas, 
                your passion will help shape what Street Serves becomes.
              </p>
            </HighlightBox>
          </ContentSide>

          <VisualSide
            as={motion.div}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {values.map((value, index) => (
              <ValueCard key={index} variants={itemVariants}>
                <ValueIcon $color={value.color}>
                  <value.icon size={28} />
                </ValueIcon>
                <ValueTitle>{value.title}</ValueTitle>
                <ValueDescription>{value.description}</ValueDescription>
              </ValueCard>
            ))}
          </VisualSide>
        </MissionGrid>
      </Container>
    </Section>
  );
};

export default MissionStatement;
