import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import "./InterviewCss/InterviewPlay.css";

// Components
import InterviewHeader from "./Components/InterviewHeader";
import ProgressBar from "./Components/ProgressBar";
import Timer from "./Components/Timer";
import QuestionCard from "./Components/QuestionCard";
import AnswerBox from "./Components/AnswerBox";
import VoiceControls from "./Components/VoiceControls";
import FeedbackCard from "./Components/FeedbackCard";
import BottomActions from "./Components/BottomActions";

export default function InterviewPlay() {

    const navigate = useNavigate();

    const { state } = useLocation();

    const interview = state?.interview;


    // ==========================================
    // STATES
    // ==========================================

    const [currentQuestion, setCurrentQuestion] =
        useState(0);

    const [answer, setAnswer] =
        useState("");

    const [feedback, setFeedback] =
        useState(null);

    const [answers, setAnswers] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [submitted, setSubmitted] =
        useState(false);


    // ==========================================
    // INTERVIEW NOT FOUND
    // ==========================================

    if (!interview) {

        return (

            <div className="interview-play-page">

                <div className="interview-play-card">

                    <h2>
                        ⚠️ Interview Session Not Found
                    </h2>

                    <p>
                        Your interview session could not be loaded.
                    </p>

                    <button
                        onClick={() =>
                            navigate("/interview")
                        }
                    >
                        🚀 Start New Interview
                    </button>

                </div>

            </div>

        );
    }


    // ==========================================
    // SAFETY CHECK
    // ==========================================

    if (
        !interview.questions ||
        interview.questions.length === 0
    ) {

        return (

            <div className="interview-play-page">

                <div className="interview-play-card">

                    <h2>
                        ⚠️ No Questions Found
                    </h2>

                    <p>
                        This interview does not contain any questions.
                    </p>

                    <button
                        onClick={() =>
                            navigate("/interview")
                        }
                    >
                        🔄 Create New Interview
                    </button>

                </div>

            </div>

        );
    }


    // ==========================================
    // CURRENT QUESTION
    // ==========================================

    const question =
        interview.questions[currentQuestion];


    // ==========================================
    // QUESTION SAFETY CHECK
    // ==========================================

    if (!question) {

        return (

            <div className="interview-play-page">

                <div className="interview-play-card">

                    <h2>
                        ⚠️ Question Not Found
                    </h2>

                    <button
                        onClick={() =>
                            navigate("/interview")
                        }
                    >
                        Restart Interview
                    </button>

                </div>

            </div>

        );
    }


    // ==========================================
    // MAIN UI
    // ==========================================

    return (

        <div className="interview-play-page">

            <div className="interview-play-card">


                {/* =================================
                    HEADER
                ================================= */}

                <InterviewHeader

                    role={interview.role}

                    current={
                        currentQuestion + 1
                    }

                    total={
                        interview.questions.length
                    }

                />


                {/* =================================
                    PROGRESS
                ================================= */}

                <ProgressBar

                    current={
                        currentQuestion + 1
                    }

                    total={
                        interview.questions.length
                    }

                />


                {/* =================================
                    TIMER
                ================================= */}

                <Timer

                    key={currentQuestion}

                    initialTime={180}

                    onTimeUp={() => {

                        alert(
                            "Time is up!"
                        );

                    }}

                />


                {/* =================================
                    QUESTION
                ================================= */}

                <QuestionCard

                    question={
                        question.question
                    }

                    difficulty={
                        interview.difficulty
                    }

                    questionNo={
                        currentQuestion + 1
                    }

                    totalQuestions={
                        interview.questions.length
                    }

                />


                {/* =================================
                    ANSWER BOX
                ================================= */}

                <AnswerBox

                    answer={answer}

                    setAnswer={setAnswer}

                />


                {/* =================================
                    VOICE CONTROLS
                ================================= */}

                <VoiceControls

                    answer={answer}

                    setAnswer={setAnswer}

                    question={
                        question.question
                    }

                />


                {/* =================================
                    AI FEEDBACK
                ================================= */}

                {feedback && (

                    <FeedbackCard

                        feedback={feedback}

                    />

                )}


                {/* =================================
                    BOTTOM ACTIONS
                ================================= */}

                <BottomActions

                    loading={loading}

                    setLoading={setLoading}


                    submitted={submitted}

                    setSubmitted={setSubmitted}


                    answer={answer}

                    setAnswer={setAnswer}


                    feedback={feedback}

                    setFeedback={setFeedback}


                    currentQuestion={
                        currentQuestion
                    }

                    setCurrentQuestion={
                        setCurrentQuestion
                    }


                    totalQuestions={
                        interview.questions.length
                    }


                    interview={interview}


                    answers={answers}

                    setAnswers={setAnswers}


                    navigate={navigate}

                />

            </div>

        </div>

    );
}