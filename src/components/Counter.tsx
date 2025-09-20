import { useEffect, useRef, useState } from "react";

interface CounterProps {
    end: number;
    duration?: number;
    suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ end, duration = 2000, suffix = "+" }) => {
    const [count, setCount] = useState<number>(0);
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry.isIntersecting) {
                    let startTime: number | null = null;
                    const step = (timestamp: number) => {
                        if (!startTime) startTime = timestamp;
                        const progress = timestamp - startTime;

                        const current = Math.floor((progress / duration) * end);
                        setCount(current > end ? end : current);

                        if (progress < duration) {
                            requestAnimationFrame(step);
                        }
                    };

                    requestAnimationFrame(step);
                } else {
                    // reset when out of view (so it replays when you scroll back)
                    setCount(0);
                }
            },
            { threshold: 0.3 } // 30% visible triggers animation
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [end, duration]);

    return (
        <div ref={ref}>
            {count}
            {suffix}
        </div>
    );
};

export default Counter;
