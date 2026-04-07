import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from './shared/Container';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: ${props => props.$isScrolled 
    ? 'rgba(255, 255, 255, 0.95)' 
    : 'transparent'};
  backdrop-filter: ${props => props.$isScrolled ? 'blur(10px)' : 'none'};
  box-shadow: ${props => props.$isScrolled ? props.theme.shadows.sm : 'none'};
  transition: all ${props => props.theme.transitions.normal};
`;

const NavInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    height: 64px;
  }
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  font-family: ${props => props.theme.typography.fontFamily.headline};
  font-size: 1.5rem;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.$isScrolled 
    ? props.theme.colors.neutralDark 
    : props.theme.colors.neutralDark};
  text-decoration: none;

  &:hover {
    text-decoration: none;
  }
`;

const LogoIcon = styled.div`
  width: 36px;
  height: 36px;
  background: ${props => props.theme.colors.primary};
  border-radius: ${props => props.theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.125rem;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.xl};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-family: ${props => props.theme.typography.fontFamily.body};
  font-size: 1rem;
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  color: ${props => props.theme.colors.neutralDark};
  text-decoration: none;
  transition: color ${props => props.theme.transitions.fast};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: ${props => props.theme.colors.primary};
    transition: width ${props => props.theme.transitions.fast};
  }

  &:hover {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;

    &::after {
      width: 100%;
    }
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  padding: ${props => props.theme.spacing.sm};
  color: ${props => props.theme.colors.neutralDark};
  background: none;
  border: none;
  cursor: pointer;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

const MobileMenu = styled(motion.div)`
  display: none;

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(10px);
    padding: ${props => props.theme.spacing.lg};
    z-index: 999;
  }
`;

const MobileNavLink = styled.a`
  font-family: ${props => props.theme.typography.fontFamily.headline};
  font-size: 1.5rem;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.neutralDark};
  text-decoration: none;
  padding: ${props => props.theme.spacing.md} 0;
  border-bottom: 1px solid ${props => props.theme.colors.neutralLighter};
  transition: color ${props => props.theme.transitions.fast};

  &:hover {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;
  }
`;

/**
 * Navigation Component
 * Fixed header with logo and navigation links
 * Becomes sticky with background on scroll
 */
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#mission' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Sponsor', href: '#sponsorship' },
    { label: 'FAQ', href: '#faq' },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <Nav $isScrolled={isScrolled}>
      <Container>
        <NavInner>
          <Logo href="#" $isScrolled={isScrolled}>
            <LogoIcon>SS</LogoIcon>
            Street Serves
          </Logo>

          <NavLinks>
            {navLinks.map((link) => (
              <NavLink 
                key={link.href} 
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
              >
                {link.label}
              </NavLink>
            ))}
          </NavLinks>

          <MobileMenuButton 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </MobileMenuButton>
        </NavInner>
      </Container>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            {navLinks.map((link) => (
              <MobileNavLink 
                key={link.href} 
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
              >
                {link.label}
              </MobileNavLink>
            ))}
          </MobileMenu>
        )}
      </AnimatePresence>
    </Nav>
  );
};

export default Navigation;
