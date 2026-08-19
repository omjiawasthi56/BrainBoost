import { useEffect, useState } from "react";
import "./../InterviewCss/Timer.css";

export default function Timer({

    initialTime = 180,

    onTimeUp

}) {

    const [timeLeft, setTimeLeft] = useState(initialTime);

    useEffect(() => {

        setTimeLeft(initialTime);

    }, [initialTime]);

    useEffect(() => {

        const timer = setInterval(() => {

            setTimeLeft(prev => {

                if (prev <= 1) {

                    clearInterval(timer);

                    onTimeUp && onTimeUp();

                    return 0;

                }

                return prev - 1;

            });

        }, 1000);

        return () => clearInterval(timer);

    }, [initialTime, onTimeUp]);

    const minutes = String(

        Math.floor(timeLeft / 60)

    ).padStart(2, "0");

    const seconds = String(

        timeLeft % 60

    ).padStart(2, "0");

    const percentage = (timeLeft / initialTime) * 100;

    return (

        <div className="timer-wrapper">

            <div

                className="timer-circle"

                style={{

                    background: `conic-gradient(
                        #6C63FF ${percentage * 3.6}deg,
                        rgba(255,255,255,.08) 0deg
                    )`

                }}

            >

                <div className="timer-inner">

                    <span>

                        {minutes}:{seconds}

                    </span>

                    <small>

                        Remaining

                    </small>

                </div>

            </div>

        </div>

    );

}