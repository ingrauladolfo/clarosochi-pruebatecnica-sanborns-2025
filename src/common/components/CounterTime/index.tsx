import { useState, useEffect, useRef, type FC } from "react";
import { getTimeUnits } from "../../functions/timeUnits";

const CounterTime: FC = () => {
    const [timerDays, setTimerDays] = useState<string>("00");
    const [timerHours, setTimerHours] = useState<string>("00");
    const [timerMinutes, setTimerMinutes] = useState<string>("00");
    const [timerSeconds, setTimerSeconds] = useState<string>("00");

    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const startTimer = () => {
        const countDownDate = new Date("December 31, 2025 00:00:00").getTime();

        intervalRef.current = setInterval(() => {
            const now = new Date().getTime();
            const distance = countDownDate - now;

            if (distance < 0) {
                if (intervalRef.current) { clearInterval(intervalRef.current); }
            } else {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor(
                    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
                );
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                // Formato con dos dígitos
                setTimerDays(String(days).padStart(2, "0"));
                setTimerHours(String(hours).padStart(2, "0"));
                setTimerMinutes(String(minutes).padStart(2, "0"));
                setTimerSeconds(String(seconds).padStart(2, "0"));
            }
        }, 1000);
    };

    useEffect(() => {
        startTimer();
        return () => { if (intervalRef.current) { clearInterval(intervalRef.current); } };
    }, []);
    const timeUnits = getTimeUnits(timerDays, timerHours, timerMinutes, timerSeconds);
    return (
        <div className="grid justify-center grid-cols-2 md:grid-cols-4 gap-4">
            {timeUnits.map(({ label, value }, index) => (
                <div key={index} className="flex flex-col items-center">
                    <div className="rounded-full bg-transparent border-4 border-white w-24 h-24 flex items-center justify-center mb-2">
                        <span className="text-4xl text-white font-bold">{value}</span>
                    </div>
                    <div className="text-sm text-white text-center">{label}</div>
                </div>
            ))}
        </div>
    );
};

export default CounterTime;
