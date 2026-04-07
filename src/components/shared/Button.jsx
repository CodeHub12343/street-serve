import React from 'react';
import styled, { css } from 'styled-components';
import { Loader2 } from 'lucide-react';

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  padding: ${props => props.$size === 'large' 
    ? `${props.theme.spacing.md} ${props.theme.spacing.xl}` 
    : props.$size === 'small'
    ? `${props.theme.spacing.sm} ${props.theme.spacing.md}`
    : `${props.theme.spacing.md} ${props.theme.spacing.lg}`};
  font-family: ${props => props.theme.typography.fontFamily.headline};
  font-size: ${props => props.$size === 'large' 
    ? '1.125rem' 
    : props.$size === 'small'
    ? '0.875rem'
    : '1rem'};
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  border-radius: ${props => props.theme.borderRadius.lg};
  transition: all ${props => props.theme.transitions.fast};
  cursor: ${props => props.$isLoading ? 'not-allowed' : 'pointer'};
  opacity: ${props => props.$isLoading || props.disabled ? 0.7 : 1};
  width: ${props => props.$fullWidth ? '100%' : 'auto'};

  ${props => props.$variant === 'primary' && css`
    background-color: ${props.theme.colors.primary};
    color: white;
    box-shadow: ${props.theme.shadows.md};

    &:hover:not(:disabled) {
      background-color: ${props.theme.colors.primaryHover};
      box-shadow: ${props.theme.shadows.lg};
      transform: translateY(-2px);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
      box-shadow: ${props.theme.shadows.sm};
    }
  `}

  ${props => props.$variant === 'secondary' && css`
    background-color: ${props.theme.colors.secondary};
    color: white;
    box-shadow: ${props.theme.shadows.md};

    &:hover:not(:disabled) {
      background-color: ${props.theme.colors.secondaryHover};
      box-shadow: ${props.theme.shadows.lg};
      transform: translateY(-2px);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
      box-shadow: ${props.theme.shadows.sm};
    }
  `}

  ${props => props.$variant === 'outline' && css`
    background-color: transparent;
    color: ${props.theme.colors.primary};
    border: 2px solid ${props.theme.colors.primary};

    &:hover:not(:disabled) {
      background-color: ${props.theme.colors.primaryLight};
      transform: translateY(-2px);
    }

    &:active:not(:disabled) {
      transform: translateY(0);
    }
  `}

  ${props => props.$variant === 'ghost' && css`
    background-color: transparent;
    color: ${props.theme.colors.neutralDark};

    &:hover:not(:disabled) {
      background-color: ${props.theme.colors.neutralLightest};
    }
  `}
`;

const Spinner = styled(Loader2)`
  animation: spin 1s linear infinite;
`;

/**
 * Button Component
 * @param {string} variant - 'primary' | 'secondary' | 'outline' | 'ghost'
 * @param {string} size - 'small' | 'medium' | 'large'
 * @param {boolean} fullWidth - Whether button takes full width
 * @param {boolean} isLoading - Show loading spinner
 * @param {React.ReactNode} children - Button content
 * @param {React.ReactNode} icon - Optional icon to display
 */
const Button = ({ 
  variant = 'primary', 
  size = 'medium', 
  fullWidth = false, 
  isLoading = false,
  disabled = false,
  children, 
  icon: Icon,
  ...props 
}) => {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      $isLoading={isLoading}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Spinner size={size === 'small' ? 16 : size === 'large' ? 24 : 20} />}
      {!isLoading && Icon && <Icon size={size === 'small' ? 16 : size === 'large' ? 24 : 20} />}
      {children}
    </StyledButton>
  );
};

export default Button;
