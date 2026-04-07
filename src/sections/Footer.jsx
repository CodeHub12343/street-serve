import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Twitter, Instagram, Linkedin, Github, Mail, MapPin, Phone, Facebook, Youtube } from 'lucide-react';
import Container from '../components/shared/Container';

const FooterWrapper = styled.footer`
  background-color: ${props => props.theme.colors.backgroundDark};
  color: white;
  padding: ${props => props.theme.spacing['3xl']} 0 ${props => props.theme.spacing.xl};
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: ${props => props.theme.spacing['2xl']};
  margin-bottom: ${props => props.theme.spacing['2xl']};

  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
    gap: ${props => props.theme.spacing.xl};
  }

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing.lg};
  }
`;

const BrandColumn = styled.div`
  @media (max-width: ${props => props.theme.breakpoints.tablet}) {
    grid-column: 1 / -1;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  background: ${props => props.theme.colors.primary};
  border-radius: ${props => props.theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.125rem;
`;

const LogoText = styled.span`
  font-family: ${props => props.theme.typography.fontFamily.headline};
  font-size: 1.5rem;
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: white;
`;

const BrandDescription = styled.p`
  font-size: 1rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: ${props => props.theme.spacing.lg};
  max-width: 300px;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
`;

const SocialLink = styled.a`
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: ${props => props.theme.borderRadius.md};
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
  transition: all ${props => props.theme.transitions.fast};

  &:hover {
    background: ${props => props.theme.colors.primary};
    color: white;
    transform: translateY(-2px);
  }
`;

const FooterColumn = styled.div`
  h4 {
    font-size: 1rem;
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    color: white;
    margin-bottom: ${props => props.theme.spacing.lg};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const FooterLinks = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.sm};
`;

const FooterLink = styled.a`
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: color ${props => props.theme.transitions.fast};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};

  &:hover {
    color: white;
    text-decoration: none;
  }

  svg {
    flex-shrink: 0;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme.spacing.sm};
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: ${props => props.theme.spacing.sm};

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: ${props => props.theme.spacing.xl};
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing.md};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    flex-direction: column;
    text-align: center;
  }
`;

const Copyright = styled.p`
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
`;

const LegalLinks = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.lg};

  @media (max-width: ${props => props.theme.breakpoints.mobile}) {
    gap: ${props => props.theme.spacing.md};
  }
`;

const LegalLink = styled.a`
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  transition: color ${props => props.theme.transitions.fast};

  &:hover {
    color: white;
    text-decoration: none;
  }
`;

/**
 * Footer Component
 * Links, contact info, social media, legal
 */
const Footer = () => {
  const quickLinks = [
    { label: 'About', href: '#mission' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Sponsor', href: '#sponsorship' },
    { label: 'FAQ', href: '#faq' },
  ];

  const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Refund Policy', href: '/refund-policy' },
  ];

  const socialLinks = [
    { icon: Youtube, href: 'https://youtube.com/@honestneed?si=eHdj5YBVcDng2kYg', label: 'YouTube' },
    { icon: Instagram, href: 'https://www.instagram.com/honestneed?igsh=MzRlODBiNWFlZA==', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61583709480789&mibextid=ZbWKwL', label: 'Facebook' },
    { 
      icon: () => (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 2h-3a6 6 0 0 0-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a2 2 0 0 1 2-2h3z" style={{ display: 'none' }} />
          <text x="12" y="14" textAnchor="middle" fontSize="12" fontWeight="bold" dominantBaseline="middle">TT</text>
        </svg>
      ),
      href: 'https://www.tiktok.com/@honestneeds', 
      label: 'TikTok',
      isCustom: true
    },
  ];

  const scrollToSection = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <FooterWrapper>
      <Container>
        <FooterGrid>
          <BrandColumn>
            <Logo>
              <LogoIcon>SS</LogoIcon>
              <LogoText>Street Serves</LogoText>
            </Logo>
            <BrandDescription>
              Empowering communities to take direct action in their neighborhoods. Street Serves connects people who care with causes that matter. Join the movement and be part of something transformative.
            </BrandDescription>
            <SocialLinks>
              {socialLinks.map((social, index) => (
                <SocialLink 
                  key={index} 
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </SocialLink>
              ))}
            </SocialLinks>
          </BrandColumn>

          <FooterColumn>
            <h4>Quick Links</h4>
            <FooterLinks>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <FooterLink 
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                  >
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </FooterLinks>
          </FooterColumn>

          <FooterColumn>
            <h4>Contact</h4>
            <ContactItem>
              <Mail size={18} />
              <a href="mailto:jbowser727@gmail.com" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>
                jbowser727@gmail.com
              </a>
            </ContactItem>
            <ContactItem>
              <Phone size={18} />
              <a href="tel:+12096229391" style={{ color: 'rgba(255, 255, 255, 0.7)', textDecoration: 'none' }}>
                +1 (209) 622-9391
              </a>
            </ContactItem>
            <ContactItem>
              <MapPin size={18} />
              <div>
                <div>James Scott Bowser</div>
                <div>409 Broadway Ave Apt B</div>
                <div>Modesto, CA 95351</div>
              </div>
            </ContactItem>
            <ContactItem style={{ marginTop: '12px', fontSize: '0.875rem' }}>
              <span>📧 Hours: Mon - Fri, 9 AM - 5 PM EST</span>
            </ContactItem>
          </FooterColumn>

          <FooterColumn>
            <h4>Legal</h4>
            <FooterLinks>
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <FooterLink href={link.href}>
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </FooterLinks>
          </FooterColumn>
        </FooterGrid>

        <FooterBottom>
          <Copyright>
            &copy; {new Date().getFullYear()} Street Serves. All rights reserved.
          </Copyright>
          <LegalLinks>
            {legalLinks.map((link, index) => (
              <LegalLink key={index} href={link.href}>
                {link.label}
              </LegalLink>
            ))}
          </LegalLinks>
        </FooterBottom>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;
