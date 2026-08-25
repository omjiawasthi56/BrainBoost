
import { useLocation, useNavigate } from "react-router-dom";
import "../Interview/InterviewCss/InterviewResult.css";

export default function InterviewResult() {
    const navigate = useNavigate();

    const { state } = useLocation();

    const interview = state?.interview;
    const answers = state?.answers || [];

    // ==========================================
    // NO INTERVIEW DATA
    // ==========================================

    if (!interview) {
        return (
            <div className="interview-result-page">
                <div className="result-card">

                    <h1>
                        No Interview Found
                    </h1>

                    <p>
                        Your interview session could not be found.
                    </p>

                    <button
                        onClick={() =>
                            navigate("/interview")
                        }
                    >
                        Start New Interview
                    </button>

                </div>
            </div>
        );
    }

    // ==========================================
    // BASIC DATA
    // ==========================================

    const totalQuestions =
        interview.questions?.length || 0;

    // ==========================================
    // SCORE NORMALIZATION
    // ==========================================
    /*
        Every feedback score should be 0-10.

        If backend accidentally sends:
        85 -> convert to 8.5
        70 -> convert to 7
        9  -> keep 9
    */

    const normalizeScore = (value) => {
        let score = Number(value || 0);

        if (score > 10) {
            score = score / 10;
        }

        return Math.min(
            Math.max(score, 0),
            10
        );
    };

    // ==========================================
    // TOTAL SCORE
    // ==========================================

    const totalScore =
        answers.reduce(
            (sum, item) => {

                return (
                    sum +
                    normalizeScore(
                        item.feedback?.score
                    )
                );

            },
            0
        );

    // ==========================================
    // AVERAGE SCORE
    // ==========================================

    const averageScore =
        totalQuestions > 0
            ? totalScore / totalQuestions
            : 0;

    const formattedAverage =
        averageScore.toFixed(1);

    // ==========================================
    // PERCENTAGE
    // ==========================================

    const percentage =
        totalQuestions > 0
            ? Math.round(
                (averageScore / 10) * 100
            )
            : 0;

    // ==========================================
    // PERFORMANCE
    // ==========================================

    let performance = "";
    let performanceMessage = "";

    if (percentage >= 85) {

        performance = "Excellent";

        performanceMessage =
            "Outstanding performance! Your answers were well structured, technically strong, and showed good interview readiness.";

    } else if (percentage >= 70) {

        performance = "Very Good";

        performanceMessage =
            "Very good performance. Add more real-world examples and explain your reasoning in a little more depth.";

    } else if (percentage >= 50) {

        performance = "Good";

        performanceMessage =
            "You have a good foundation. Focus on improving technical depth, confidence, and clarity.";

    } else {

        performance = "Needs Improvement";

        performanceMessage =
            "Keep practicing. Focus on your weak technical concepts and work on explaining your answers more clearly.";
    }

    // ==========================================
    // STRONG / WEAK
    // ==========================================

    const strongAnswers =
        answers.filter(
            item =>
                normalizeScore(
                    item.feedback?.score
                ) >= 7
        ).length;

    const weakAnswers =
        answers.filter(
            item =>
                normalizeScore(
                    item.feedback?.score
                ) < 5
        ).length;

    return (
        <div className="interview-result-page">

            <div className="result-card">

                {/* =================================
                    HEADER
                ================================= */}

                <div className="result-header1">

                    <div>

                        <h1>
                            🎉 Interview Completed
                        </h1>

                        <p>
                            Here is your AI-powered interview report.
                        </p>

                    </div>

                </div>

                {/* =================================
                    INTERVIEW INFO
                ================================= */}

                <div className="interview-info">

                    <span>
                        💼 {interview.role}
                    </span>

                    <span>
                        🎯 {interview.difficulty || "Medium"}
                    </span>

                    <span>
                        🎤 {interview.type || "Technical"}
                    </span>

                </div>

                {/* =================================
                    OVERALL SCORE
                ================================= */}

                <div className="overall-score">

                    <div className="score-circle">

                        <span>
                            {percentage}%
                        </span>

                    </div>

                    <div>

                        <h2>
                            Overall Performance
                        </h2>

                        <h3>
                            {performance}
                        </h3>

                        <p>
                            Average Score:
                            <strong>
                                {" "}
                                {formattedAverage}/10
                            </strong>
                        </p>

                    </div>

                </div>

                {/* =================================
                    STATS
                ================================= */}

                <div className="stats-grid">

                    <div className="stat-box">

                        <h3>
                            Questions
                        </h3>

                        <span>
                            {totalQuestions}
                        </span>

                    </div>

                    <div className="stat-box">

                        <h3>
                            Total Score
                        </h3>

                        <span>
                            {totalScore.toFixed(1)}
                            /
                            {(totalQuestions * 10).toFixed(0)}
                        </span>

                    </div>

                    <div className="stat-box">

                        <h3>
                            Strong Answers
                        </h3>

                        <span>
                            {strongAnswers}
                        </span>

                    </div>

                    <div className="stat-box">

                        <h3>
                            Needs Practice
                        </h3>

                        <span>
                            {weakAnswers}
                        </span>

                    </div>

                </div>

                {/* =================================
                    AI SUMMARY
                ================================= */}

                <div className="summary-section">

                    <h2>
                        🤖 AI Interview Summary
                    </h2>

                    <div className="summary-card">

                        <p>
                            {performanceMessage}
                        </p>

                    </div>

                </div>

                {/* =================================
                    QUESTION REVIEW
                ================================= */}

                <div className="review-section">

                    <h2>
                        📋 Question Review
                    </h2>

                    {answers.length === 0 ? (

                        <div className="summary-card">

                            <p>
                                No answer evaluation data available.
                            </p>

                        </div>

                    ) : (

                        answers.map(
                            (item, index) => {

                                const itemScore =
                                    normalizeScore(
                                        item.feedback?.score
                                    );

                                return (
                                    <div
                                        className="review-card"
                                        key={index}
                                    >

                                        {/* Question Header */}

                                        <div className="review-header">

                                            <h3>
                                                Question {index + 1}
                                            </h3>

                                            <span>
                                                ⭐{" "}
                                                {itemScore.toFixed(1)}
                                                /10
                                            </span>

                                        </div>

                                        {/* Question */}

                                        <p className="review-question">

                                            <strong>
                                                Question:
                                            </strong>

                                            {" "}

                                            {item.question}

                                        </p>

                                        {/* User Answer */}

                                        <div className="review-answer">

                                            <strong>
                                                Your Answer
                                            </strong>

                                            <p>
                                                {item.answer ||
                                                    "No answer provided."}
                                            </p>

                                        </div>

                                        {/* Strength */}

                                        <div className="feedback-item">

                                            <strong>
                                                ✅ Strength
                                            </strong>

                                            <p>
                                                {
                                                    item.feedback?.strength ||
                                                    "No feedback available."
                                                }
                                            </p>

                                        </div>

                                        {/* Improvement */}

                                        <div className="feedback-item">

                                            <strong>
                                                ⚠️ Improvement
                                            </strong>

                                            <p>
                                                {
                                                    item.feedback?.improvement ||
                                                    "No improvement suggestion available."
                                                }
                                            </p>

                                        </div>

                                        {/* Ideal Answer */}

                                        <div className="feedback-item">

                                            <strong>
                                                💡 Ideal Answer
                                            </strong>

                                            <p>
                                                {
                                                    item.feedback?.idealAnswer ||
                                                    "No ideal answer available."
                                                }
                                            </p>

                                        </div>

                                    </div>
                                );
                            }
                        )
                    )}

                </div>

                {/* =================================
                    ACTION BUTTONS
                ================================= */}

                <div className="result-buttons">

                    <button
                        className="retry-btn"
                        onClick={() =>
                            navigate("/interview")
                        }
                    >
                        🔄 Retry Interview
                    </button>

                    <button
                        className="coach-btn"
                        onClick={() =>
                            navigate("/ai-coach")
                        }
                    >
                        🤖 AI Coach
                    </button>

                    <button
                        className="home-btn"
                        onClick={() =>
                            navigate("/")
                        }
                    >
                        🏠 Back Home
                    </button>

                </div>

            </div>

        </div>
    );
}
