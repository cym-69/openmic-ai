import { colors, fonts, spacing, borderRadius } from '../../theme/tokens'

/**
 * Bar component for displaying progress bars
 * @param {Object} props
 * @param {number} props.value - Current value
 * @param {number} props.max - Maximum value
 * @param {string} props.color - Bar color
 * @param {number} props.height - Bar height in pixels
 * @param {string} props.label - Optional label
 * @param {boolean} props.showValue - Whether to show the value
 * @param {Object} props.style - Additional inline styles
 */
export default function Bar({
    value = 0,
    max = 100,
    color = colors.amber,
    height = 4,
    label,
    showValue = true,
    style = {},
    ...props
}) {
    const pct = Math.min(100, Math.max(0, (value / max) * 100))

    const combinedStyles = {
        display: 'flex',
        alignItems: 'center',
        gap: spacing.sm,
        ...style,
    }

    return (
        <div style={combinedStyles} {...props}>
            {label && (
                <span style={{
                    fontFamily: fonts.mono,
                    fontSize: 9,
                    color: colors.textMuted,
                    width: 55,
                    textTransform: 'uppercase',
                    letterSpacing: 0.5,
                }}>
                    {label}
                </span>
            )}
            <div style={{
                flex: 1,
                height,
                background: 'rgba(255,255,255,0.06)',
                borderRadius: height / 2,
                overflow: 'hidden',
            }}>
                <div style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: color,
                    borderRadius: height / 2,
                    transition: 'width 0.8s ease',
                }} />
            </div>
            {showValue && (
                <span style={{
                    fontFamily: fonts.mono,
                    fontSize: 9,
                    color: colors.textMuted,
                    width: 28,
                    textAlign: 'right',
                }}>
                    {Math.round(value)}
                </span>
            )}
        </div>
    )
}

