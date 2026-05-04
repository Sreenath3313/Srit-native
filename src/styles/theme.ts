export const theme = {
  colors: {
    primary: '#f97316',        // Vibrant, striking orange
    primaryDark: '#ea580c',    // Deep orange for active states
    primaryLight: '#fed7aa',   // Light orange for borders
    primarySoft: '#fff7ed',    // Extremely subtle orange bg
    
    background: '#ffffff',     // Stark white
    backgroundAlt: '#fafafa',  // Subtle off-white
    backgroundNeutral: '#f4f4f5', // Zinc-100
    
    surface: '#ffffff',
    text: '#09090b',           // Zinc-950 (near black)
    textSecondary: '#3f3f46',  // Zinc-700
    textMuted: '#71717a',      // Zinc-500
    
    secondary: '#09090b',      // Added for backward compatibility
    
    border: '#e4e4e7',         // Zinc-200
    borderLight: '#f4f4f5',    // Zinc-100
    
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    white: '#FFFFFF',
    black: '#000000',
    
    gradientStart: '#ea580c',
    gradientEnd: '#c2410c',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,     // Reduced from 20 for a less "bubbly" look
    xxl: 24,
    full: 999,
  },
  typography: {
    sizes: {
      xs: 11,
      sm: 13,
      md: 15,
      lg: 18,
      xl: 22,
      xxl: 28,
      hero: 40,
    },
    weights: {
      regular: '400' as const,
      medium: '500' as const,
      semibold: '600' as const,
      bold: '700' as const,
      black: '900' as const,
    },
    fonts: {
      regular: 'Inter_400Regular',
      medium: 'Inter_500Medium',
      semibold: 'Inter_600SemiBold',
      bold: 'Inter_700Bold',
      extrabold: 'Inter_800ExtraBold',
      black: 'Inter_900Black',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.7,
    },
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.03,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 6,
      elevation: 2,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.05,
      shadowRadius: 12,
      elevation: 4,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.06,
      shadowRadius: 24,
      elevation: 6,
    },
    card: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.03,
      shadowRadius: 8,
      elevation: 2,
    },
    orange: {
      shadowColor: '#ea580c',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 4,
    },
  },
  layout: {
    maxWidth: 1100, // For constraining web layouts
  }
};

export type Theme = typeof theme;
