import { colors, fonts, spacing, borderRadius, shadows } from '../../theme/tokens'

/**
 * Button component with multiple variants and sizes
 * @param {Object} props
 * @param {'primary'|'secondary'|'ghost'} props.variant - Button style variant
 * @param {'sm'|'md'|'lg'} props.size - Button size
 * @param {React.ReactNode} props.children - Button content
 * @param {Function} props.onClick - Click handler
 * @param {boolean} props.disabled - Disabled state
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.style - Additional inline styles
 * @param {React.ReactNode} props.leftIcon - Icon to display on the left
 * @param {React.ReactNode} props.rightIcon - Icon to display on the right
 */
export default function Button({
    variant = 'primary',
    size = 'md',
    children,
    onClick,
    disabled = false,
    className = '',
    style = {},
    leftIcon,
    rightIcon,
    ...props
}) {
    const baseStyles = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        fontFamily: fonts.body,
        fontWeight: 700,
        letterSpacing: 1,
        textTransform: 'uppercase',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s ease',
        opacity: disabled ? 0.5 : 1,
        border: 'none',
        outline: 'none',
    }

    const sizeStyles = {
        sm: {
            padding: `${spacing.xs} ${spacing.md}`,
            fontSize: 11,
            borderRadius: borderRadius.md,
        },
        md: {
            padding: `${spacing.sm} ${spacing.lg}`,
            fontSize: 12,
            borderRadius: borderRadius.lg,
        },
        lg: {
            padding: `${spacing.md} ${spacing.xl}`,
            fontSize: 13,
            borderRadius: borderRadius.xl,
        },
    }

    const variantStyles = {
        primary: {
            background: colors.amber,
            color: '#0a0808',
            boxShadow: shadows.glow(colors.amber),
        },
        secondary: {
            background: 'transparent',
            color: colors.textPrimary,
            border: `1px solid ${colors.borderLight}`,
        },
        ghost: {
            background: 'transparent',
            color: colors.textSecondary,
        },
    }

    const combinedStyles = {
        ...baseStyles,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...style,
    }

    return (
        <button
            className={className}
            style={combinedStyles}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {leftIcon && <span style={{ display: 'flex', alignItems: 'center' }}>{leftIcon}</span>}
            {children}
            {rightIcon && <span style={{ display: 'flex', alignItems: 'center' }}>{rightIcon}</span>}
        </button>
    )
}
