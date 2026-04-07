import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Check, AlertCircle, Loader2 } from 'lucide-react';
import Container from '../components/shared/Container';
import Button from '../components/shared/Button';
import Section from '../components/shared/Section';

// Validation schema
const emailSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
});

const SubscriptionGrid = styled.div`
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
    text-align: center;
  }
`;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.typography.fontSize.h2};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.md};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    font-size: ${props => props.theme.typography.fontSize.h2Mobile};
  }
`;

const SectionDescription = styled.p`
  font-size: 1.125rem;
  color: ${props => props.theme.colors.neutralMedium};
  line-height: 1.7;
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const BenefitsList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.md};
`;

const BenefitItem = styled.li`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.md};
  font-size: 1rem;
  color: ${props => props.theme.colors.neutralDark};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    justify-content: center;
  }

  svg {
    color: ${props => props.theme.colors.primary};
    flex-shrink: 0;
  }
`;

const FormCard = styled(motion.div)`
  background: white;
  padding: ${props => props.theme.spacing['2xl']};
  border-radius: ${props => props.theme.borderRadius.xl};
  box-shadow: ${props => props.theme.shadows.lg};
  border: 1px solid ${props => props.theme.colors.neutralLighter};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: ${props => props.theme.spacing.lg};
  }
`;

const FormHeader = styled.div`
  text-align: center;
  margin-bottom: ${props => props.theme.spacing.lg};

  h3 {
    font-size: 1.5rem;
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.neutralDark};
    margin-bottom: ${props => props.theme.spacing.sm};
  }

  p {
    font-size: 0.875rem;
    color: ${props => props.theme.colors.neutralMedium};
    margin: 0;
  }
`;

const FormGroup = styled.div`
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const InputWrapper = styled.div`
  position: relative;
`;

const InputIcon = styled.div`
  position: absolute;
  left: ${props => props.theme.spacing.md};
  top: 50%;
  transform: translateY(-50%);
  color: ${props => props.theme.colors.neutralLight};
  pointer-events: none;
`;

const Input = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing.md} ${props => props.theme.spacing.md} ${props => props.theme.spacing.md} ${props => props.theme.spacing['2xl']};
  font-size: 1rem;
  border: 2px solid ${props => props.$hasError ? props.theme.colors.error : props.theme.colors.neutralLighter};
  border-radius: ${props => props.theme.borderRadius.lg};
  background-color: ${props => props.theme.colors.background};
  transition: all ${props => props.theme.transitions.fast};

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? props.theme.colors.error : props.theme.colors.primary};
    box-shadow: ${props => props.theme.shadows.highlight};
  }

  &::placeholder {
    color: ${props => props.theme.colors.neutralLight};
  }
`;

const ErrorMessage = styled(motion.p)`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xs};
  font-size: 0.875rem;
  color: ${props => props.theme.colors.error};
  margin-top: ${props => props.theme.spacing.xs};
  margin-bottom: 0;
`;

const SuccessState = styled(motion.div)`
  text-align: center;
  padding: ${props => props.theme.spacing.xl} 0;
`;

const SuccessIcon = styled.div`
  width: 80px;
  height: 80px;
  background: ${props => props.theme.colors.primary};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto ${props => props.theme.spacing.lg};
  color: white;
`;

const SuccessTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.sm};
`;

const SuccessMessage = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.colors.neutralMedium};
  margin: 0;
`;

const TrustText = styled.p`
  text-align: center;
  font-size: 0.75rem;
  color: ${props => props.theme.colors.neutralLight};
  margin-top: ${props => props.theme.spacing.md};
  margin-bottom: 0;
`;

const Spinner = styled(Loader2)`
  animation: spin 1s linear infinite;
`;

/**
 * Email Subscription Section
 * Primary conversion element for capturing email subscribers
 */
const EmailSubscription = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(emailSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitError(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulate success (in production, this would be an actual API call)
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();

    // Reset success state after 5 seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  const benefits = [
    'Early access to the platform',
    'Exclusive launch updates',
    'Shape the future of Street Serves',
    'Connect with community leaders',
  ];

  return (
    <Section id="subscribe" bgColor="#F9FAFB">
      <Container>
        <SubscriptionGrid>
          <ContentSide>
            <SectionTitle>Get Notified When We Launch</SectionTitle>
            <SectionDescription>
              Subscribe to stay updated on the Street Serves launch and get 
              exclusive early access to the platform.
            </SectionDescription>
            <BenefitsList>
              {benefits.map((benefit, index) => (
                <BenefitItem key={index}>
                  <Check size={20} />
                  {benefit}
                </BenefitItem>
              ))}
            </BenefitsList>
          </ContentSide>

          <FormCard
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <FormHeader>
                    <h3>Join the Movement</h3>
                    <p>Enter your email to get started</p>
                  </FormHeader>

                  <form onSubmit={handleSubmit(onSubmit)}>
                    <FormGroup>
                      <InputWrapper>
                        <InputIcon>
                          <Mail size={20} />
                        </InputIcon>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          $hasError={!!errors.email}
                          {...register('email')}
                        />
                      </InputWrapper>
                      <AnimatePresence>
                        {errors.email && (
                          <ErrorMessage
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                          >
                            <AlertCircle size={16} />
                            {errors.email.message}
                          </ErrorMessage>
                        )}
                      </AnimatePresence>
                    </FormGroup>

                    <Button
                      type="submit"
                      size="large"
                      fullWidth
                      isLoading={isSubmitting}
                    >
                      Subscribe Now
                    </Button>

                    {submitError && (
                      <ErrorMessage
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{ marginTop: '12px', justifyContent: 'center' }}
                      >
                        <AlertCircle size={16} />
                        {submitError}
                      </ErrorMessage>
                    )}
                  </form>

                  <TrustText>
                    We respect your privacy. Unsubscribe anytime.
                  </TrustText>
                </motion.div>
              ) : (
                <SuccessState
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <SuccessIcon>
                    <Check size={40} />
                  </SuccessIcon>
                  <SuccessTitle>You&apos;re In!</SuccessTitle>
                  <SuccessMessage>
                    Check your email for confirmation. Welcome to the movement!
                  </SuccessMessage>
                </SuccessState>
              )}
            </AnimatePresence>
          </FormCard>
        </SubscriptionGrid>
      </Container>
    </Section>
  );
};

export default EmailSubscription;
