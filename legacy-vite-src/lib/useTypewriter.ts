import { useState, useCallback, useRef } from 'react'

interface UseTypewriterReturn {
    typed: string
    cursorOn: boolean
    typeOut: (text: string, customSpeed?: number) => Promise<void>
    stop: () => void
    reset: () => void
}

/**
 * Custom hook for typewriter effect
 * @param speed - Base typing speed in ms
 */
export default function useTypewriter(speed: number = 40): UseTypewriterReturn {
    const [typed, setTyped] = useState("")
    const [cursorOn, setCursorOn] = useState(false)
    const runRef = useRef(false)

    const wait = (ms: number): Promise<void> => new Promise(r => setTimeout(r, ms))

    const typeOut = useCallback(async (text: string, customSpeed?: number): Promise<void> => {
        const typingSpeed = customSpeed || speed
        setCursorOn(true)

        for (let i = 0; i <= text.length; i++) {
            if (!runRef.current) return
            setTyped(text.substring(0, i))

            await wait(typingSpeed + (Math.random() * typingSpeed * 0.4))
            if (",;:".includes(text[i - 1])) await wait(typingSpeed * 3)
            if (".!?".includes(text[i - 1]) && i < text.length) await wait(typingSpeed * 5)
        }

        setCursorOn(false)
    }, [speed])

    const stop = useCallback(() => {
        runRef.current = false
    }, [])

    const reset = useCallback(() => {
        setTyped("")
        setCursorOn(false)
        runRef.current = false
    }, [])

    return {
        typed,
        cursorOn,
        typeOut,
        stop,
        reset,
    }
}
