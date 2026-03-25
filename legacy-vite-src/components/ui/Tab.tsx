import { colors, fonts, spacing } from '../../theme/tokens'

/**
 * Tab component for tabbed navigation
 * @param {Object} props
 * @param {Array<{id: string, label: string}>} props.tabs - Array of tab objects
 * @param {string} props.activeTab - Currently active tab ID
 * @param {Function} props.onChange - Callback when tab changes
 * @param {Object} props.style - Additional inline styles
 */
export default function Tab({
    tabs = [],
    activeTab,
    onChange,
    style = {},
    ...props
}) {
    const combinedStyles = {
        display: 'flex',
        gap: 0,
        borderBottom: `1px solid ${colors.border}`,
        ...style,
    }

    return (
        <div style={combinedStyles} {...props}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    style={{
                        padding: `${spacing.md} ${spacing.xl}`,
                        border: 'none',
                        cursor: 'pointer',
                        background: 'transparent',
                        color: activeTab === tab.id ? colors.amber : colors.textMuted,
                        fontFamily: fonts.mono,
                        fontSize: 10,
                        textTransform: 'uppercase',
                        letterSpacing: 1,
                        borderBottom: activeTab === tab.id
                            ? `2px solid ${colors.amber}`
                            : '2px solid transparent',
                        transition: 'all 0.2s',
                    }}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    )
}
