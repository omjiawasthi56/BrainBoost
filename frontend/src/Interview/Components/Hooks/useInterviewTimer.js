import { useCallback, useEffect, useRef, useState } from "react";

export default function useInterviewTimer(
    initialTime = 180,
    onTimeUp
) {

    const [timeLeft, setTimeLeft] =
        useState(initialTime);

    const [isRunning, setIsRunning] =
        useState(true);

    const hasFinishedRef =
        useRef(false);


    // ==========================================
    // COUNTDOWN
    // ==========================================

    useEffect(() => {

        if (!isRunning || timeLeft <= 0) {

            return;

        }


        const timer = setInterval(() => {

            setTimeLeft(prev => {

                if (prev <= 1) {

                    clearInterval(timer);

                    return 0;

                }

                return prev - 1;

            });

        }, 1000);


        return () => {

            clearInterval(timer);

        };

    }, [
        isRunning,
        timeLeft
    ]);


    // ==========================================
    // TIME UP
    // ==========================================

    useEffect(() => {

        if (
            timeLeft === 0 &&
            !hasFinishedRef.current
        ) {

            hasFinishedRef.current = true;

            setIsRunning(false);


            if (
                typeof onTimeUp === "function"
            ) {

                onTimeUp();

            }

        }

    }, [
        timeLeft,
        onTimeUp
    ]);


    // ==========================================
    // RESET TIMER
    // ==========================================

    const resetTimer = useCallback(
        (newTime = initialTime) => {

            hasFinishedRef.current = false;

            setTimeLeft(newTime);

            setIsRunning(true);

        },
        [initialTime]
    );


    // ==========================================
    // PAUSE
    // ==========================================

    const pauseTimer = useCallback(() => {

        setIsRunning(false);

    }, []);


    // ==========================================
    // RESUME
    // ==========================================

    const resumeTimer = useCallback(() => {

        if (timeLeft > 0) {

            setIsRunning(true);

        }

    }, [timeLeft]);


    // ==========================================
    // STOP
    // ==========================================

    const stopTimer = useCallback(() => {

        setIsRunning(false);

    }, []);


    // ==========================================
    // FORMAT TIME
    // ==========================================

    const minutes = String(
        Math.floor(timeLeft / 60)
    ).padStart(2, "0");


    const seconds = String(
        timeLeft % 60
    ).padStart(2, "0");


    const formattedTime =
        `${minutes}:${seconds}`;


    return {

        timeLeft,

        minutes,

        seconds,

        formattedTime,

        isRunning,

        resetTimer,

        pauseTimer,

        resumeTimer,

        stopTimer

    };

}