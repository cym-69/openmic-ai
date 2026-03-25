import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { colors, fonts, spacing } from '../theme/tokens'
import useClubStore from '../store/clubStore'
import useScrollToTop from '../lib/useScrollToTop'

const NAV_ITEMS = [
    { path: '/', label: 'Home' },
    { path: '/create', label: 'Create' },
    { path: '/club', label: 'Live Club' },
    { path: '/community', label: 'Community' },
    { path: '/about', label: 'About' },
]

export default function Layout() {
    const location = useLocation()
    useScrollToTop()

    // FIX: Use specific selectors instead of getting entire store to prevent unnecessary re-renders
    const isOpen = useClubStore((s) => s.isOpen)
    const crowdMood = useClubStore((s) => s.crowdMood)

    // Show a "LIVE" indicator when on the club page
    const isClubLive = location.pathname === '/club'

    return (
        <div style={{ minHeight: '100vh', background: colors.bgDeep }}>
            {/* Navigation Bar */}
            <nav style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: 56,
                background: 'rgba(10, 10, 10, 0.92)',
                backdropFilter: 'blur(12px)',
                borderBottom: `1px solid ${colors.border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: `0 ${spacing['2xl']}`,
                zIndex: 1000,
            }}>
                {/* Logo */}
                <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                        fontFamily: fonts.display,
                        fontSize: 28,
                        color: colors.amber,
                        letterSpacing: '2px',
                        lineHeight: 1,
                    }}>
                        OPENMIC
                    </span>
                    <span style={{
                        fontFamily: fonts.mono,
                        fontSize: 10,
                        color: colors.textMuted,
                        letterSpacing: '1px',
                        marginTop: 2,
                    }}>
                        AI
                    </span>
                </NavLink>

                {/* Nav Links */}
                <div style={{ display: 'flex', alignItems: 'center', gap: spacing.xl }}>
                    {NAV_ITEMS.map(({ path, label }) => {
                        const isActive = location.pathname === path ||
                            (path !== '/' && location.pathname.startsWith(path))
                        const isClub = path === '/club'

                        return (
                            <NavLink
                                key={path}
                                to={path}
                                style={{
                                    textDecoration: 'none',
                                    fontFamily: fonts.mono,
                                    fontSize: 12,
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase',
                                    color: isActive ? colors.amber : colors.textSecondary,
                                    transition: 'color 0.2s',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 6,
                                    position: 'relative',
                                }}
                            >
                                {isClub && (
                                    <span style={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: '50%',
                                        background: isOpen ? colors.neonGreen : 'rgba(255,255,255,0.2)',
                                        boxShadow: isOpen ? `0 0 8px ${colors.neonGreen}` : 'none',
                                        animation: isOpen ? 'pulse 2s infinite' : 'none',
                                    }} />
                                )}
                                {label}
                                {isClub && isOpen && (
                                    <span style={{
                                        fontFamily: fonts.mono,
                                        fontSize: 9,
                                        color: colors.neonGreen,
                                        letterSpacing: '0.5px',
                                        fontWeight: 700,
                                    }}>LIVE</span>
                                )}
                                {isClub && crowdMood !== undefined && (
                                    <span style={{
                                        fontFamily: fonts.mono,
                                        fontSize: 9,
                                        color: colors.textMuted,
                                        letterSpacing: '0.5px',
                                    }}>{crowdMood > 70 ? '🔥' : crowdMood > 40 ? '😐' : '💤'}</span>
                                )}
                                {isActive && (
                                    <span style={{
                                        position: 'absolute',
                                        bottom: -18,
                                        left: 0,
                                        right: 0,
                                        height: 2,
                                        background: colors.amber,
                                        borderRadius: 1,
                                    }} />
                                )}
                            </NavLink>
                        )
                    })}
                </div>
            </nav>

            {/* Page Content */}
            <main style={{ paddingTop: 56 }}>
                <Outlet />
            </main>
        </div>
    )
}
