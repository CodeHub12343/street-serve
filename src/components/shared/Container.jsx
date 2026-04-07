import React from 'react';
import styled from 'styled-components';

const StyledContainer = styled.div`
  width: 100%;
  max-width: ${props => props.$narrow 
    ? props.theme.maxWidth.narrow 
    : props.theme.maxWidth.container};
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    padding: 0 ${props => props.theme.spacing.md};
  }
`;

/**
 * Container Component
 * Wraps content with max-width and centered alignment
 * @param {boolean} narrow - Use narrower max-width (800px vs 1200px)
 * @param {React.ReactNode} children - Container content
 */
const Container = ({ narrow = false, children, ...props }) => {
  return (
    <StyledContainer $narrow={narrow} {...props}>
      {children}
    </StyledContainer>
  );
};

export default Container;
