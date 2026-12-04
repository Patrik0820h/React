import { useEffect, useState } from "react";

const Timer = () => {
    const [days, setDays] = useState(0);
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isSnowing, setIsSnowing] = useState(false);

    const getNextDeadline = () => {
        const now = new Date();
        let year = now.getFullYear();

        let deadline = new Date(year, 11, 6);

        if (now >= deadline) {
            deadline = new Date(year + 1, 11, 6);
        }

        return deadline;
    };

    const getTime = () => {
        const deadline = getNextDeadline();
        const time = deadline - Date.now();

        setDays(Math.floor(time / (1000 * 60 * 60 * 24)));
        setHours(Math.floor((time / (1000 * 60 * 60)) % 24));
        setMinutes(Math.floor((time / (1000 * 60)) % 60));
        setSeconds(Math.floor((time / 1000) % 60));
    };

    useEffect(() => {
        getTime();

        const interval = setInterval(getTime, 1000);

        return () => clearInterval(interval);
    }, []);

    const snowflakes = Array.from({ length: 50 }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        duration: 5 + Math.random() * 10,
        delay: Math.random() * 10,
        size: 5 + Math.random() * 10,
    }));

    return (
        <>
            {isSnowing && (
                <div className="snow-container">
                    {snowflakes.map((snow) => (
                        <span
                            key={snow.id}
                            className="snowflake"
                            style={{
                                left: `${snow.left}%`,
                                animationDuration: `${snow.duration}s`,
                                animationDelay: `${snow.delay}s`,
                                fontSize: `${snow.size}px`,
                            }}
                        >
                            ❄
                        </span>
                    ))}
                </div>
            )}

            <div className="timer-header">
                <div className="timer-title">
                    <h2>MIKULÁS DIGITÁLIS KÍVÁNSÁGLISTÁJA</h2>

                    <p>
                        Élő visszaszámláló: {days} nap : {hours} óra : {minutes} perc : {seconds} mp
                    </p>
                </div>

                <button
                    className="timer-button"
                    onClick={() => setIsSnowing(!isSnowing)}
                >
                    Havazás: {isSnowing ? "KI" : "BE"}
                </button>
            </div>
        </>
    );
};

export default Timer;
