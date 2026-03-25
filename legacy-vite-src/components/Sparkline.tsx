import { colors } from '../theme/tokens'

export default function Sparkline({
    data = [],
    width = 120,
    height = 32,
    color = colors.amber,
    strokeWidth = 1.5,
    style = {}
}) {
    if (data.length < 2) return null

    const min = Math.min(...data)
    const max = Math.max(...data)
    const range = max - min || 1

    const points = data.map((v, i) => {
        const x = (i / (data.length - 1)) * width
        const y = height - ((v - min) / range) * (height - 4) - 2
        return `${x},${y}`
    }).join(' ')

    return (
        <svg width={width} height={height} style={{ display: 'block', ...style }}>
            <polyline
                points={points}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
                strokeLinecap="round"
            />
        </svg>
    )
}
