import { fonts, borderRadius } from '../theme/tokens'

export default function StatusBadge({ label, color, style = {} }) {
    return (
        <span style={{
            display: 'inline-block',
            padding: '2px 10px',
            borderRadius: borderRadius.full,
            background: `${color}22`,
            color: color,
            fontSize: 11,
            fontFamily: fonts.mono,
            fontWeight: 700,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            ...style
        }}>
            {label}
        </span>
    )
}
