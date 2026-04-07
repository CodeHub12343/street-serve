import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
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

const AccordionContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const AccordionItem = styled(motion.div)`
  background: white;
  border-radius: ${props => props.theme.borderRadius.lg};
  margin-bottom: ${props => props.theme.spacing.md};
  box-shadow: ${props => props.theme.shadows.sm};
  border: 1px solid ${props => props.theme.colors.neutralLighter};
  overflow: hidden;
`;

const AccordionHeader = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${props => props.theme.spacing.lg} ${props => props.theme.spacing.xl};
  background: white;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background-color ${props => props.theme.transitions.fast};

  &:hover {
    background-color: ${props => props.theme.colors.neutralLightest};
  }

  &:focus-visible {
    outline: none;
    box-shadow: inset 0 0 0 2px ${props => props.theme.colors.primary};
  }
`;

const QuestionWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
`;

const QuestionIcon = styled.div`
  width: 32px;
  height: 32px;
  background: ${props => props.theme.colors.primaryLight};
  border-radius: ${props => props.theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.theme.colors.primary};
  flex-shrink: 0;
`;

const QuestionText = styled.h3`
  font-size: 1.125rem;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.neutralDark};
  margin: 0;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: 1rem;
  }
`;

const ChevronIcon = styled(motion.div)`
  color: ${props => props.theme.colors.neutralMedium};
  flex-shrink: 0;
`;

const AccordionContent = styled(motion.div)`
  overflow: hidden;
`;

const AnswerText = styled.div`
  padding: 0 ${props => props.theme.spacing.xl} ${props => props.theme.spacing.lg} ${props => props.theme.spacing.xl};
  padding-left: calc(${props => props.theme.spacing.xl} + 32px + ${props => props.theme.spacing.md});
  font-size: 1rem;
  line-height: 1.7;
  color: ${props => props.theme.colors.neutralMedium};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding-left: ${props => props.theme.spacing.lg};
    font-size: 0.9375rem;
  }

  p {
    margin: 0;
  }
`;

const ContactCTA = styled(motion.div)`
  text-align: center;
  margin-top: ${props => props.theme.spacing['2xl']};
  padding: ${props => props.theme.spacing.xl};
  background: white;
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.sm};
  border: 1px solid ${props => props.theme.colors.neutralLighter};

  h3 {
    font-size: 1.25rem;
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    color: ${props => props.theme.colors.neutralDark};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  p {
    font-size: 1rem;
    color: ${props => props.theme.colors.neutralMedium};
    margin: 0 0 ${props => props.theme.spacing.md} 0;
  }

  a {
    color: ${props => props.theme.colors.primary};
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

/**
 * FAQ Accordion Section
 * Expandable FAQ items with smooth animations
 */
const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What is Street Serves?',
      answer: 'Street Serves is a community-driven movement empowering people to take direct action in their neighborhoods. We\'re building a platform that connects supporters with opportunities to create real, immediate impact on their streets.',
    },
    {
      question: 'When will Street Serves launch?',
      answer: 'We\'re launching in Q2 2026. Subscribe now to get early access and launch notifications. Early subscribers will be the first to know when the platform goes live.',
    },
    {
      question: 'What are sponsorship tiers?',
      answer: 'Sponsorship tiers allow you to support Street Serves at different levels and receive recognition benefits. Each tier includes exclusive perks and opportunities to stay engaged with the movement, from early access to advisory roles.',
    },
    {
      question: 'Is my payment secure?',
      answer: 'Yes! We use Stripe for all payments, ensuring your financial information is encrypted and secure. You\'ll never see or store your full card information on our platform. All transactions are PCI compliant.',
    },
    {
      question: 'Can I unsubscribe anytime?',
      answer: 'Absolutely. You can unsubscribe from any email with one click. We respect your inbox and won\'t spam you. Your privacy is our priority, and you control your communication preferences.',
    },
    {
      question: 'What will I receive as a sponsor?',
      answer: 'Sponsors receive tier-based benefits including recognition, early access, and exclusive updates. Check the sponsorship tiers above for details based on your level. Higher tiers include co-founder recognition and advisory access.',
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
    <Section id="faq">
      <Container>
        <SectionHeader>
          <SectionLabel
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Got Questions?
          </SectionLabel>
          <SectionTitle
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Frequently Asked Questions
          </SectionTitle>
          <SectionDescription
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Find answers to common questions about Street Serves, sponsorships, 
            and how to get involved.
          </SectionDescription>
        </SectionHeader>

        <AccordionContainer
          as={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => (
            <AccordionItem key={index} variants={itemVariants}>
              <AccordionHeader
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <QuestionWrapper>
                  <QuestionIcon>
                    <HelpCircle size={18} />
                  </QuestionIcon>
                  <QuestionText>{faq.question}</QuestionText>
                </QuestionWrapper>
                <ChevronIcon
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={24} />
                </ChevronIcon>
              </AccordionHeader>

              <AnimatePresence>
                {openIndex === index && (
                  <AccordionContent
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    id={`faq-answer-${index}`}
                  >
                    <AnswerText>
                      <p>{faq.answer}</p>
                    </AnswerText>
                  </AccordionContent>
                )}
              </AnimatePresence>
            </AccordionItem>
          ))}
        </AccordionContainer>

        <ContactCTA
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3>Still have questions?</h3>
          <p>We&apos;re here to help. Reach out to our team.</p>
          <a href="mailto:hello@streetserves.org">hello@streetserves.org</a>
        </ContactCTA>
      </Container>
    </Section>
  );
};

export default FAQAccordion;
