import React, { useState } from 'react';
import styled from 'styled-components';
import { Lock } from 'lucide-react';

const CheckoutContainer = styled.div`
  margin-top: ${props => props.theme.spacing.lg};
  padding: ${props => props.theme.spacing.lg};
  background-color: ${props => props.theme.colors.backgroundAlt};
  border-radius: ${props => props.theme.borderRadius.lg};
`;

const CheckboxWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme.spacing.md};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const Checkbox = styled.input`
  width: 20px;
  height: 20px;
  margin-top: 2px;
  cursor: pointer;
  accent-color: ${props => props.theme.colors.primary};
`;

const CheckboxLabel = styled.label`
  font-size: ${props => props.theme.typography.fontSize.body};
  color: ${props => props.theme.colors.neutralDark};
  line-height: ${props => props.theme.typography.lineHeight.normal};
  cursor: pointer;

  a {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const SecureCheckoutBadge = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.theme.spacing.md};
  background-color: ${props => props.theme.colors.background};
  border: 1px solid ${props => props.theme.colors.neutralLighter};
  border-radius: ${props => props.theme.borderRadius.md};
  text-align: center;
`;

const BadgeText = styled.div`
  font-size: ${props => props.theme.typography.fontSize.small};
  color: ${props => props.theme.colors.neutralMedium};

  strong {
    color: ${props => props.theme.colors.neutralDark};
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
  }
`;

/**
 * SecureCheckout Component
 * Displays terms agreement checkbox and secure payment badge
 * for Stripe compliance
 */
const SecureCheckout = ({ onAgrementChange, isAgreed }) => {
  return (
    <CheckoutContainer>
      <CheckboxWrapper>
        <Checkbox
          type="checkbox"
          id="terms-agreement"
          checked={isAgreed}
          onChange={(e) => onAgrementChange(e.target.checked)}
          required
        />
        <CheckboxLabel htmlFor="terms-agreement">
          I agree to the <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a> and <a href="/refund-policy" target="_blank" rel="noopener noreferrer">Refund Policy</a>
        </CheckboxLabel>
      </CheckboxWrapper>

      <SecureCheckoutBadge>
        <Lock size={20} color="#00D084" />
        <BadgeText>
          <strong>🔒 Secure Checkout</strong>
          <div>Payments processed securely by Stripe. Industry-standard 256-bit SSL encryption.</div>
        </BadgeText>
      </SecureCheckoutBadge>
    </CheckoutContainer>
  );
};

export default SecureCheckout;
