export const designTokens = {
  color: {
    bgCanvas: "#ECEAE7",
    bgShell: "#E4E1DD",
    surfacePrimary: "#F6F4F1",
    surfaceSecondary: "#EFEBE6",
    surfaceTertiary: "#E7E2DC",
    borderSoft: "#D8D2CB",
    borderFaint: "#E5DFD8",
    textPrimary: "#1F1B18",
    textSecondary: "#5E5650",
    textMuted: "#8A817A",
    accentLive: "#D59F65",
    accentTension: "#C97C73",
    accentSuccess: "#8FAE8D",
    accentTechnical: "#7277A6",
    accentWarning: "#C68A5A",
    accentDarkStage: "#553731",
    accentGlow: "#E7C6A3"
  },
  radius: {
    xs: "10px",
    sm: "14px",
    md: "18px",
    lg: "22px",
    xl: "28px",
    shell: "36px",
    pill: "999px"
  },
  shadow: {
    card: "0 10px 30px rgba(31,27,24,0.05)",
    shell: "0 24px 60px rgba(31,27,24,0.08)",
    stage: "0 30px 80px rgba(85,55,49,0.25)",
    focus: "0 0 0 4px rgba(114,119,166,0.12)"
  },
  motion: {
    fast: 160,
    base: 240,
    slow: 360,
    hero: 500
  }
} as const;

export type DesignTokens = typeof designTokens;
