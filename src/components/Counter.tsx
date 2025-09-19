import { useEffect, useState } from "react";

interface CounterProps {
    end: number
    duration?: number
    suffix?: string
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2000, suffix = "+" }) => {

    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        let startTime: number | null = null
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = timestamp - startTime

            const current = Math.floor((progress / duration) * end)
            setCount(current)

            if (progress < duration) {
                requestAnimationFrame(step)
            }
        }

        requestAnimationFrame(step)

    }, [end, duration])

    return (
        <div>
            {count}{suffix}
        </div>
    )
}

export default Counter;