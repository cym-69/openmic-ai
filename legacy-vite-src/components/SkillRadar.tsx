import { colors, fonts } from '../theme/tokens'

export default function SkillRadar({
    skills = {},
    size = 200,
    color = colors.amber,
    style = {}
}) {
    const labels = Object.keys(skills)
    const values = Object.values(skills)
    const n = labels.length
    if (n < 3) return null

    const cx = size / 2
    const cy = size / 2
    const r = size * 0.38

    const angleStep = (2 * Math.PI) / n
    const startAngle = -Math.PI / 2

    // Grid rings
    const rings = [0.25, 0.5, 0.75, 1.0]

    // Data points
    const points = values.map((v, i) => {
        const angle = startAngle + i * angleStep
        const dist = (v / 100) * r
        return {
            x: cx + Math.cos(angle) * dist,
            y: cy + Math.sin(angle) * dist,
        }
    })

    const dataPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + 'Z'

    return (
        <svg width={size} height={size} style={style}>
            {/* Grid rings */}
            {rings.map((ring) => (
                <polygon
                    key={ring}
                    points={Array.from({ length: n }, (_, i) => {
                        const angle = startAngle + i * angleStep
                        return `${cx + Math.cos(angle) * r * ring},${cy + Math.sin(angle) * r * ring}`
                    }).join(' ')}
                    fill="none"
                    stroke={colors.border}
                    strokeWidth={0.5}
                />
            ))}
            {/* Axis lines */}
            {labels.map((_, i) => {
                const angle = startAngle + i * angleStep
                return (
                    <line
                        key={i}
                        x1={cx}
                        y1={cy}
                        x2={cx + Math.cos(angle) * r}
                        y2={cy + Math.sin(angle) * r}
                        stroke={colors.border}
                        strokeWidth={0.5}
                    />
                )
            })}
            {/* Data polygon */}
            <path d={dataPath} fill={`${color}22`} stroke={color} strokeWidth={1.5} />
            {/* Data points */}
            {points.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={3} fill={color} />
            ))}
            {/* Labels */}
            {labels.map((label, i) => {
                const angle = startAngle + i * angleStep
                const lx = cx + Math.cos(angle) * (r + 16)
                const ly = cy + Math.sin(angle) * (r + 16)
                return (
                    <text
                        key={label}
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={colors.textSecondary}
                        fontSize={9}
                        fontFamily={fonts.mono}
                    >
                        {label}
                    </text>
                )
            })}
        </svg>
    )
}
