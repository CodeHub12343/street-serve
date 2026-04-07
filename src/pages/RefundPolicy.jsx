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

const RefundPolicy = () => {
  return (
    <PageWrapper>
      <Container>
        <Content>
          <Title>Refund & Cancellation Policy</Title>

          <Section>
            <p>At Honest Need, we strive for transparency in our community support model:</p>
          </Section>

          <Section>
            <h2>Sponsorships</h2>
            <p>
              All sponsorship payments (Bronze, Silver, Gold, or Custom tiers) are final and non-refundable. These funds are immediately allocated to platform operations, marketing, and community growth.
            </p>
          </Section>

          <Section>
            <h2>Donations</h2>
            <p>
              Financial support sent to individual creators is handled directly via their chosen payment methods. These donations are generally non-refundable. For disputes, please contact the Campaign Creator directly.
            </p>
          </Section>

          <Section>
            <h2>Cancellations</h2>
            <p>
              You may deactivate your account at any time, but this does not entitle the user to a refund of past platform fees or sponsorships.
            </p>
          </Section>
        </Content>
      </Container>
    </PageWrapper>
  );
};

export default RefundPolicy;
