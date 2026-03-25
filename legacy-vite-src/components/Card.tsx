import { colors, borderRadius, shadows } from '../theme/tokens'

export default function Card({ children, glow, padding = 24, style = {} }) {
    return (
        <div style={{
            background: colors.bgCard,
            border: `1px solid ${colors.border}`,
            borderRadius: borderRadius.lg,
            padding,
            boxShadow: glow ? shadows.glow(glow) : shadows.card,
            ...style
        }}>
            {children}
        </div>
    )
}
