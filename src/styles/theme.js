// Street Serves Theme Configuration
export const theme = {
  colors: {
    // Primary Colors - Vibrant Teal
    primary: '#00D084', // Bright Teal - Bold CTAs, key emphasis
    primaryHover: '#00A366',
    primaryLight: '#A8F0DD',
    
    // Secondary Colors - Hot Pink/Magenta
    secondary: '#FF006E', // Hot Pink - Youth energy, secondary actions
    secondaryHover: '#E60063',
    secondaryLight: '#FFC9E3',
    
    // Accent Colors - Golden Yellow
    accent: '#FFB703', // Golden Yellow - Warmth, sponsor badges, highlights
    accentHover: '#CC8E00',
    accentLight: '#FFE0A6',
    
    // Neutral Colors
    neutralDark: '#1F2937', // Dark Gray - Text, headlines
    neutralMedium: '#4B5563', // Medium Gray - Secondary text
    neutralLight: '#9CA3AF', // Light Gray - Placeholder text
    neutralLighter: '#E5E7EB', // Lighter Gray - Borders
    neutralLightest: '#F3F4F6', // Lightest Gray - Backgrounds
    
    // Background Colors
    background: '#FFFFFF',
    backgroundAlt: '#F9FAFB', // Off-White
    backgroundDark: '#111827',
    
    // Status Colors
    success: '#00D084', // Teal for success
    error: '#EF4444', // Red for errors
    warning: '#FFB703', // Golden Yellow for warnings
    info: '#FF006E', // Hot Pink for info
  },
  
  typography: {
    fontFamily: {
      headline: '"Sora", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      body: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    fontSize: {
      h1: '3.5rem', // 56px desktop
      h1Mobile: '2rem', // 32px mobile
      h2: '2.5rem', // 40px desktop
      h2Mobile: '1.5rem', // 24px mobile
      h3: '1.5rem', // 24px
      h4: '1.25rem', // 20px
      body: '1rem', // 16px
      small: '0.875rem', // 14px
      xs: '0.75rem', // 12px
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  
  spacing: {
    xs: '0.25rem', // 4px
    sm: '0.5rem', // 8px
    md: '1rem', // 16px
    lg: '1.5rem', // 24px
    xl: '2rem', // 32px
    '2xl': '3rem', // 48px
    '3xl': '4rem', // 64px
    '4xl': '5rem', // 80px
  },
  
  breakpoints: {
    mobile: '640px',
    tablet: '1024px',
    desktop: '1280px',
  },
  
  borderRadius: {
    sm: '0.25rem', // 4px
    md: '0.5rem', // 8px
    lg: '0.75rem', // 12px
    xl: '1rem', // 16px
    full: '9999px',
  },
  
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    highlight: '0 0 0 3px rgba(0, 208, 132, 0.3)', // Vibrant teal highlight
  },
  
  transitions: {
    fast: '150ms ease-in-out',
    normal: '250ms ease-in-out',
    slow: '350ms ease-in-out',
  },
  
  maxWidth: {
    container: '1200px',
    narrow: '800px',
  },
};

export default theme;
