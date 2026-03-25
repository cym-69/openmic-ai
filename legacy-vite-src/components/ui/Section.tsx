import { colors, fonts, spacing, borderRadius } from '../../theme/tokens'

/**
 * Section component for consistent card/panel layouts
 * @param {Object} props
 * @param {string} props.title - Section title
 * @param {string} props.subtitle - Section subtitle
 * @param {React.ReactNode} props.children - Section content
 * @param {'card'|'panel'|'plain'} props.variant - Section style variant
 * @param {'sm'|'md'|'lg'} props.padding - Padding size
 * @param {Object} props.style - Additional inline styles
 */
export default function Section({
    title,
    subtitle,
    children,
    variant = 'card',
    padding = 'md',
    style = {},
    ...props
}) {
    const paddingStyles = {
        sm: { padding: spacing.md },
        md: { padding: spacing.xl },
        lg: { padding: spacing['3xl'] },
    }

    const variantStyles = {
        card: {
            background: colors.bgCard,
            border: `1px solid ${colors.border}`,
            borderRadius: borderRadius.xl,
            boxShadow: shadows.card,
        },
        panel: {
            background: 'rgba(255,255,255,0.02)',
            border: `1px solid rgba(255,255,255,0.04)`,
            borderRadius: borderRadius.lg,
        },
        plain: {
            background: 'transparent',
            border: 'none',
        },
    }

    const combinedStyles = {
        ...paddingStyles[padding],
        ...variantStyles[variant],
        ...style,
    }

    return (
        <div style={combinedStyles} {...props}>
            {(title || subtitle) && (
                <div style={{ marginBottom: spacing.lg }}>
                    {title && (
                        <div style={{
                            fontFamily: fonts.mono,
                            fontSize: 9,
                            color: colors.amber,
                            textTransform: 'uppercase',
                            letterSpacing: 1,
                            marginBottom: subtitle ? spacing.xs : 0,
                        }}>
                            {title}
                        </div>
                    )}
                    {subtitle && (
                        <div style={{
                            fontFamily: fonts.body,
                            fontSize: 14,
                            color: colors.textSecondary,
                            lineHeight: 1.5,
                        }}>
                            {subtitle}
                        </div>
                    )}
                </div>
            )}
            {children}
        </div>
    )
}
