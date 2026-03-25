import { colors } from '../theme/tokens'

export default function AgentAvatar({
    dna = { tone: 0.5, pace: 0.5, risk: 0.5, crowd: 0.5, absurdity: 0.5 },
    size = 120,
    style = {}
}) {
    const s = size
    const cx = s / 2

    // Derive visual traits from DNA
    const hue = Math.round(30 + (dna.tone || 0.5) * 20)
    const eyeSize = 3 + (dna.risk || 0.5) * 4
    const mouthCurve = -5 + (dna.tone || 0.5) * 10
    const bodyWidth = 24 + (dna.crowd || 0.5) * 16

    return (
        <svg width={s} height={s} viewBox={`0 0 ${s} ${s}`} style={style}>
            {/* Body */}
            <ellipse
                cx={cx} cy={s * 0.78}
                rx={bodyWidth} ry={s * 0.18}
                fill={`hsl(${hue}, 60%, 25%)`}
            />
            {/* Head */}
            <circle
                cx={cx} cy={s * 0.38}
                r={s * 0.2}
                fill={`hsl(${hue}, 50%, 35%)`}
            />
            {/* Eyes */}
            <circle cx={cx - 8} cy={s * 0.36} r={eyeSize} fill="#fff" />
            <circle cx={cx + 8} cy={s * 0.36} r={eyeSize} fill="#fff" />
            <circle cx={cx - 8} cy={s * 0.36} r={eyeSize * 0.5} fill="#111" />
            <circle cx={cx + 8} cy={s * 0.36} r={eyeSize * 0.5} fill="#111" />
            {/* Mouth */}
            <path
                d={`M${cx - 8} ${s * 0.44} Q${cx} ${s * 0.44 + mouthCurve} ${cx + 8} ${s * 0.44}`}
                fill="none"
                stroke="#fff"
                strokeWidth={1.5}
                strokeLinecap="round"
            />
            {/* Mic */}
            <line
                x1={cx + 20} y1={s * 0.55}
                x2={cx + 20} y2={s * 0.72}
                stroke={colors.amber}
                strokeWidth={2}
            />
            <circle cx={cx + 20} cy={s * 0.53} r={4} fill={colors.amber} />
        </svg>
    )
}
