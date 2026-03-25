// OpenMic AI Design Tokens
// Extracted from prototype files: consistent color palette, typography, spacing

export const colors = {
    // Primary
    amber: '#f5c842',
    amberDim: '#f5c84233',
    amberGlow: '#f5c84266',

    // Accents  
    neonGreen: '#39ff14',
    hotPink: '#ff3a6e',
    electricBlue: '#4fc3f7',
    purple: '#b388ff',

    // Backgrounds
    bgDeep: '#0a0a0a',
    bgCard: '#141414',
    bgCardHover: '#1a1a1a',
    bgSurface: '#1e1e1e',
    bgOverlay: 'rgba(0,0,0,0.85)',

    // Text
    textPrimary: '#fff',
    textSecondary: '#aaa',
    textMuted: '#666',
    textAmber: '#f5c842',

    // Status
    successGreen: '#4caf50',
    warningOrange: '#ff9800',
    dangerRed: '#f44336',

    // Borders
    border: '#333',
    borderLight: '#444',
} as const

export const fonts = {
    display: "'Bebas Neue', cursive",
    mono: "'JetBrains Mono', monospace",
    body: "'Outfit', sans-serif",
} as const

export const fontSizes = {
    xs: '10px',
    sm: '12px',
    md: '14px',
    lg: '16px',
    xl: '20px',
    '2xl': '28px',
    '3xl': '36px',
    '4xl': '48px',
    '5xl': '64px',
    hero: '80px',
} as const

export const spacing = {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    '2xl': '32px',
    '3xl': '48px',
    '4xl': '64px',
} as const

export const borderRadius = {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
} as const

export const shadows = {
    card: '0 2px 20px rgba(0,0,0,0.5)',
    glow: (color: string): string => `0 0 20px ${color}33`,
    glowStrong: (color: string): string => `0 0 40px ${color}66`,
} as const
