import { colors, fonts, spacing, borderRadius } from '../../theme/tokens'

/**
 * StatCard component for displaying statistics
 * @param {Object} props
 * @param {string} props.label - Stat label
 * @param {string|number} props.value - Stat value
 * @param {string} props.color - Value color
 * @param {'up'|'down'|'neutral'} props.trend - Trend indicator
 * @param {React.ReactNode} props.icon - Optional icon
 * @param {Object} props.style - Additional inline styles
 */
export default function StatCard({
    label,
    value,
    color = colors.textPrimary,
    trend,
    icon,
    style = {},
    ...props
}) {
    const trendColors = {
        up: colors.neonGreen,
        down: colors.hotPink,
        neutral: colors.textMuted,
    }

    const trendIcons = {
        up: '↑',
        down: '↓',
        neutral: '→',
    }

    const combinedStyles = {
        padding: spacing.md,
        borderRadius: borderRadius.lg,
        background: 'rgba(255,255,255,0.02)',
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.xs,
        ...style,
    }

    return (
        <div style={combinedStyles} {...props}>
            <div style={{
                fontFamily: fonts.mono,
                fontSize: 8,
                color: colors.textMuted,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                display: 'flex',
                alignItems: 'center',
                gap: spacing.xs,
            }}>
                {icon && <span style={{ fontSize: 12 }}>{icon}</span>}
                {label}
            </div>
            <div style={{
                fontFamily: fonts.display,
                fontSize: 22,
                color,
                letterSpacing: 1,
                display: 'flex',
                alignItems: 'center',
                gap: spacing.xs,
            }}>
                {value}
                {trend && (
                    <span style={{
                        fontSize: 12,
                        color: trendColors[trend],
                    }}>
                        {trendIcons[trend]}
                    </span>
                )}
            </div>
        </div>
    )
}
