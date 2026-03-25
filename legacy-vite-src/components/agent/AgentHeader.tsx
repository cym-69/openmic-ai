import { colors, fonts, spacing } from '../../theme/tokens'

/**
 * AgentHeader component for displaying agent header information
 * @param {Object} props
 * @param {Object} props.agent - The agent object
 * @param {Object} props.stateInfo - State label info { label, color, desc }
 * @param {number} props.netWorth - Net worth value
 * @param {Object} props.style - Additional inline styles
 */
export default function AgentHeader({
    agent,
    stateInfo,
    netWorth,
    style = {},
    ...props
}) {
    const combinedStyles = {
        padding: `${spacing.xl} 28px`,
        display: 'flex',
        alignItems: 'center',
        gap: spacing.xl,
        borderBottom: `1px solid ${colors.border}`,
        ...style,
    }

    return (
        <div style={combinedStyles} {...props}>
            <div style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: agent.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 800,
                color: 'rgba(0,0,0,0.5)',
                boxShadow: `0 0 24px ${agent.accentColor}33`,
            }}>
                {agent.initials}
            </div>
            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
                    <span style={{
                        fontFamily: fonts.display,
                        fontSize: 28,
                        letterSpacing: 3,
                    }}>
                        {agent.name}
                    </span>
                    <span style={{
                        fontFamily: fonts.mono,
                        fontSize: 9,
                        padding: '3px 10px',
                        borderRadius: 12,
                        border: `1px solid ${stateInfo.color}44`,
                        color: stateInfo.color,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                    }}>
                        <span style={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            background: stateInfo.color,
                            boxShadow: `0 0 6px ${stateInfo.color}`,
                        }} />
                        {stateInfo.label}
                    </span>
                </div>
                <div style={{
                    fontFamily: fonts.mono,
                    fontSize: 10,
                    color: colors.textMuted,
                    marginTop: 2,
                }}>
                    {agent.influences.join(' + ')} · Set #{agent.totalSets} · Streak {agent.currentStreak}
                </div>
            </div>
            <div style={{ textAlign: 'right' }}>
                <div style={{
                    fontFamily: fonts.display,
                    fontSize: 28,
                    color: colors.amber,
                }}>
                    ₤{agent.laughs.toLocaleString()}
                </div>
                <div style={{
                    fontFamily: fonts.mono,
                    fontSize: 9,
                    color: colors.textMuted,
                }}>
                    NET WORTH ₤{netWorth.toLocaleString()}
                </div>
            </div>
        </div>
    )
}

