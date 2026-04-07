import React from 'react';
import styled from 'styled-components';
import Container from '../components/shared/Container';

const PageWrapper = styled.div`
  min-height: 100vh;
  background-color: ${props => props.theme.colors.background};
  padding: ${props => props.theme.spacing['3xl']} 0;
`;

const Content = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: ${props => props.theme.typography.fontSize.h2};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.neutralDark};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const Section = styled.section`
  margin-bottom: ${props => props.theme.spacing['2xl']};

  h2 {
    font-size: ${props => props.theme.typography.fontSize.h4};
    font-weight: ${props => props.theme.typography.fontWeight.bold};
    color: ${props => props.theme.colors.neutralDark};
    margin-bottom: ${props => props.theme.spacing.md};
    margin-top: ${props => props.theme.spacing.lg};
  }

  p {
    font-size: ${props => props.theme.typography.fontSize.body};
    line-height: ${props => props.theme.typography.lineHeight.relaxed};
    color: ${props => props.theme.colors.neutralMedium};
    margin-bottom: ${props => props.theme.spacing.md};
  }
`;

const PrivacyPolicy = () => {
  return (
    <PageWrapper>
      <Container>
        <Content>
          <Title>Privacy Policy</Title>

          <Section>
            <p>Your privacy is vital to us at Honest Need:</p>
          </Section>

          <Section>
            <h2>Data Collection</h2>
            <p>
              We collect your name, email address, and basic profile information to manage your account and campaigns.
            </p>
          </Section>

          <Section>
            <h2>Payment Processing</h2>
            <p>
              All payments are processed securely through Stripe. Honest Need never stores your full credit card numbers or sensitive bank details on our servers.
            </p>
          </Section>

          <Section>
            <h2>Third Parties</h2>
            <p>
              We do not sell, rent, or trade your personal data to third parties for marketing purposes.
            </p>
          </Section>

          <Section>
            <h2>Cookies</h2>
            <p>
              We use basic cookies to keep you logged in and improve your site experience.
            </p>
          </Section>
        </Content>
      </Container>
    </PageWrapper>
  );
};

export default PrivacyPolicy;
