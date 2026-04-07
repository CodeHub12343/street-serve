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

const TermsOfService = () => {
  return (
    <PageWrapper>
      <Container>
        <Content>
          <Title>Terms of Service</Title>

          <Section>
            <p>Welcome to Honest Need. By accessing our platform, you agree to the following terms:</p>
          </Section>

          <Section>
            <h2>Eligibility</h2>
            <p>
              You must be at least 18 years old to create a campaign or provide sponsorship.
            </p>
          </Section>

          <Section>
            <h2>Platform Role</h2>
            <p>
              Honest Need is a crowdfunding and community support platform. We provide the technology to connect Creators and Supporters but do not guarantee the success of any individual campaign.
            </p>
          </Section>

          <Section>
            <h2>Fees</h2>
            <p>
              To maintain the platform and community features, Honest Need applies a 20% platform fee to all financial transactions (donations, sponsorships, and share budget reloads).
            </p>
          </Section>

          <Section>
            <h2>User Conduct</h2>
            <p>
              Users agree to provide truthful information. Fraudulent campaigns will be removed immediately.
            </p>
          </Section>
        </Content>
      </Container>
    </PageWrapper>
  );
};

export default TermsOfService;
