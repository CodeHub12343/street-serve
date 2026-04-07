import React from 'react';
import styled from 'styled-components';

const StyledSection = styled.section`
  padding: ${props => props.$padding === 'small' 
    ? `${props.theme.spacing['2xl']} 0` 
    : props.$padding === 'large'
    ? `${props.theme.spacing['4xl']} 0`
    : `${props.theme.spacing['3xl']} 0`};
  background-color: ${props => props.$bgColor || 'transparent'};
  position: relative;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: ${props => props.$padding === 'small' 
      ? `${props.theme.spacing.xl} 0` 
      : props.$padding === 'large'
      ? `${props.theme.spacing['2xl']} 0`
      : `${props.theme.spacing.xl} 0`};
  }
`;

/**
 * Section Component
 * Wrapper for page sections with consistent padding and optional background
 * @param {string} padding - 'small' | 'medium' | 'large'
 * @param {string} bgColor - Optional background color
 * @param {string} id - Section ID for anchor links
 * @param {React.ReactNode} children - Section content
 */
const Section = ({ 
  padding = 'medium', 
  bgColor = null, 
  id,
  children, 
  ...props 
}) => {
  return (
    <StyledSection 
      $padding={padding} 
      $bgColor={bgColor}
      id={id}
      {...props}
    >
      {children}
    </StyledSection>
  );
};

export default Section;
