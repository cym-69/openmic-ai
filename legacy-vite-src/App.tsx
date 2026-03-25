import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import CreateAgent from './pages/CreateAgent'
import LiveStage from './pages/LiveStage'
import AgentDashboard from './pages/AgentDashboard'
import CommunityPage from './pages/CommunityPage'
import AboutPage from './pages/AboutPage'
import useAgentStore from './store/agentStore'

function NotFound() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: 'calc(100vh - 56px)',
            color: '#666',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14,
            gap: 12,
        }}>
            <span style={{ fontSize: 48, fontFamily: "'Bebas Neue', cursive", color: '#f5c842' }}>404</span>
            <span>Lost in the Green Room</span>
        </div>
    )
}

export default function App() {
    // FIX: Use stable reference by providing equality function as second parameter
    // This prevents infinite re-renders in React 19 strict mode with Zustand v5
    const initHouseAgents = useAgentStore((s) => s.initHouseAgents, () => true)

    useEffect(() => {
        initHouseAgents()
    }, []) // Empty deps - only run once on mount

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<LandingPage />} />
                <Route path="create" element={<CreateAgent />} />
                <Route path="club" element={<LiveStage />} />
                <Route path="agent/:id" element={<AgentDashboard />} />
                <Route path="community" element={<CommunityPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}
