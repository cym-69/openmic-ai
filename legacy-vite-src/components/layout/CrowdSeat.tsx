import { colors, fonts } from '../../theme/tokens'
import { RX_EMOJI, RX_COLOR } from '../../data/constants'

/**
 * CrowdSeat component for displaying individual audience members
 * @param {Object} props
 * @param {Object} props.agent - The audience member object
 * @param {string} props.rx - Current reaction type
 * @param {boolean} props.showRx - Whether to show reaction animation
 * @param {Object} props.style - Additional inline styles
 */
export default function CrowdSeat({
    agent,
    rx,
    showRx = false,
    style = {},
    ...props
}) {
    const c = rx ? RX_COLOR[rx] : null
    const active = rx && rx !== "silence"

    const combinedStyles = {
        width: 38,
        height: 46,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8,
        transition: "all 0.4s",
        background: active ? (c || "#555") + "12" : "rgba(255,255,255,0.012)",
        border: `1px solid ${active ? (c || "#555") + "28" : "rgba(255,255,255,0.025)"}`,
        transform: rx === "roar" ? "scale(1.12) translateY(-2px)" :
            rx === "heckle" ? "scale(1.06)" : "scale(1)",
        ...style,
    }

    return (
        <div style={combinedStyles} {...props}>
            <span style={{ fontSize: 16, lineHeight: 1 }}>{agent.emoji}</span>
            <span style={{
                fontFamily: fonts.mono,
                fontSize: 6,
                color: "#4a4040",
                marginTop: 2,
            }}>
                {agent.name}
            </span>
            {showRx && rx && (
                <span
                    key={Date.now()}
                    style={{
                        position: "absolute",
                        top: -18,
                        left: "50%",
                        fontSize: 14,
                        animation: "rxFloat 2.2s ease-out forwards",
                        pointerEvents: "none",
                    }}
                >
                    {RX_EMOJI[rx]}
                </span>
            )}
        </div>
    )
}

