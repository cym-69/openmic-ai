import { colors, fonts, borderRadius } from '../theme/tokens'

export default function Meter({
    value = 0,
    max = 100,
    label,
    color = colors.amber,
    height = 10,
    showValue = false,
    style = {}
}) {
    const pct = Math.min(100, Math.max(0, (value / max) * 100))

    return (
        <div style={{ width: '100%', ...style }}>
            {label && (
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: 4,
                    fontFamily: fonts.mono,
                    fontSize: 11,
                    color: colors.textSecondary
                }}>
                    <span>{label}</span>
                    {showValue && <span style={{ color }}>{Math.round(value)}/{max}</span>}
                </div>
            )}
            <div style={{
                width: '100%',
                height,
                background: colors.bgSurface,
                borderRadius: borderRadius.full,
                overflow: 'hidden'
            }}>
                <div style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: color,
                    borderRadius: borderRadius.full,
                    transition: 'width 0.5s ease',
                    boxShadow: `0 0 8px ${color}44`
                }} />
            </div>
        </div>
    )
}
