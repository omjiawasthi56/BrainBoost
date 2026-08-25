import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import "../Quiz/QuizCss/QuizPage.css";

export default function QuizPage() {
    const navigate = useNavigate();
    const { state } = useLocation();

    const quiz = state?.quiz;

    // ==========================================
    // STATES
    // ==========================================

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [score, setScore] = useState(0);
    const [answeredQuestions, setAnsweredQuestions] = useState([]);
    const [savingPerformance, setSavingPerformance] = useState(false);

    // ==========================================
    // REDIRECT
    // ==========================================

    useEffect(() => {
        if (!quiz) {
            navigate("/quiz");
        }
    }, [quiz, navigate]);

    if (!quiz) return null;

    // ==========================================
    // CURRENT QUESTION
    // ==========================================

    const question = quiz.questions[currentQuestion];

    // ==========================================
    // PROGRESS
    // ==========================================

    const progress =
        ((currentQuestion + 1) / quiz.questions.length) * 100;

    const optionLabels = ["A", "B", "C", "D"];

    // ==========================================
    // CHECK CORRECT ANSWER
    // ==========================================

    const isAnswerCorrect = (selected, questionData) => {
        if (!selected || !questionData) return false;

        const correctAnswer = questionData.correctAnswer;

        if (!correctAnswer) return false;

        /*
          Case 1:
          correctAnswer = "React"
          selected = "React"

          Case 2:
          correctAnswer = "A"
          selected = "React"

          Case 3:
          correctAnswer = "a"
          selected = "React"
        */

        const normalizedSelected =
            String(selected).trim().toLowerCase();

        const normalizedCorrect =
            String(correctAnswer).trim().toLowerCase();

        // Direct option text comparison
        if (normalizedSelected === normalizedCorrect) {
            return true;
        }

        // A/B/C/D comparison
        const correctIndex = optionLabels.findIndex(
            label =>
                label.toLowerCase() === normalizedCorrect
        );

        if (correctIndex !== -1) {
            return (
                questionData.options[correctIndex]
                    ?.trim()
                    .toLowerCase() ===
                normalizedSelected
            );
        }

        return false;
    };

    // ==========================================
    // OPTION CLICK
    // ==========================================

    const handleOptionClick = (option) => {
        if (showAnswer) return;

        const isCorrect =
            isAnswerCorrect(option, question);

        setSelectedOption(option);
        setShowAnswer(true);

        if (isCorrect) {
            setScore(prev => prev + 1);
        }

        setAnsweredQuestions(prev => [
            ...prev,
            {
                question: question.question,
                selected: option,
                correct: question.correctAnswer,
                explanation: question.explanation,
                isCorrect
            }
        ]);
    };

    // ==========================================
    // SAVE PERFORMANCE
    // ==========================================

    const savePerformance = async (
        finalScore,
        finalAnswers
    ) => {
        try {
            setSavingPerformance(true);

            const token =
                localStorage.getItem("token");

            if (!token) {
                toast.error("Please login first.");
                return;
            }

            const totalQuestions =
                quiz.questions.length;

            // ======================================
            // SCORE OUT OF 10
            // ======================================
const scoreOutOf10 =
    Math.round(
        (finalScore / totalQuestions) * 10 * 10
    ) / 10;

            // ======================================
            // DIFFICULTY
            // ======================================

            const difficulty =
                quiz.difficulty || "Medium";

            // ======================================
            // API
            // ======================================

            const response = await axios.post(
    " https://brainboost-backend-xh86.onrender.com/api/coach/performance",
    {
        type: "quiz",
        topic: quiz.title,
        score: scoreOutOf10,
        totalQuestions,
        correctAnswers: finalScore,
        difficulty
    },
    {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
);

            console.log(
                "Performance saved:",
                response.data
            );

            toast.success(
                "Quiz performance saved! 🎯"
            );

        } catch (error) {
            console.error(
                "Performance Save Error:",
                error.response?.data || error
            );

            toast.error(
                "Quiz completed, but performance could not be saved."
            );

        } finally {
            setSavingPerformance(false);
        }
    };

    // ==========================================
    // NEXT / FINISH
    // ==========================================

    const handleNext = async () => {
        if (!showAnswer) return;

        // ======================================
        // LAST QUESTION
        // ======================================

        if (
            currentQuestion + 1 >=
            quiz.questions.length
        ) {
            const currentAnswer = {
                question: question.question,

                selected: selectedOption,

                correct: question.correctAnswer,

                explanation: question.explanation,

                isCorrect:
                    isAnswerCorrect(
                        selectedOption,
                        question
                    )
            };

            const existingAnswers =
                answeredQuestions;

            const alreadyAdded =
                existingAnswers.some(
                    answer =>
                        answer.question ===
                        currentAnswer.question
                );

            const finalAnswers =
                alreadyAdded
                    ? existingAnswers
                    : [
                        ...existingAnswers,
                        currentAnswer
                    ];

            // ==================================
            // FINAL SCORE
            // ==================================

            const currentAnswerCorrect =
                isAnswerCorrect(
                    selectedOption,
                    question
                );

            const finalScore =
                alreadyAdded
                    ? score
                    : currentAnswerCorrect
                        ? score + 1
                        : score;

            // ==================================
            // SAVE
            // ==================================

            await savePerformance(
                finalScore,
                finalAnswers
            );

            // ==================================
            // RESULT PAGE
            // ==================================

            navigate(
                "/quiz/result",
                {
                    state: {
                        quiz,
                        score: finalScore,
                        answers: finalAnswers
                    }
                }
            );

            return;
        }

        // ======================================
        // NEXT QUESTION
        // ======================================

        setCurrentQuestion(
            prev => prev + 1
        );

        setSelectedOption(null);
        setShowAnswer(false);
    };

    // ==========================================
    // KEYBOARD SHORTCUTS
    // ==========================================

    useEffect(() => {
        const handleKey = (e) => {
            if (showAnswer) return;

            if (
                e.key >= "1" &&
                e.key <= "4"
            ) {
                const index =
                    Number(e.key) - 1;

                if (question.options[index]) {
                    handleOptionClick(
                        question.options[index]
                    );
                }
            }
        };

        window.addEventListener(
            "keydown",
            handleKey
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handleKey
            );
        };
    }, [question, showAnswer]);

    // ==========================================
    // BUTTON CLASS
    // ==========================================

    const getButtonClass = (option) => {
        let classes = "option-btn";

        if (!showAnswer) {
            return classes;
        }

        const optionCorrect =
            isAnswerCorrect(
                option,
                question
            );

        if (optionCorrect) {
            classes += " correct";
        } else if (option === selectedOption) {
            classes += " wrong";
        }

        return classes;
    };

    // ==========================================
    // RESET QUIZ
    // ==========================================

    useEffect(() => {
        setCurrentQuestion(0);
        setScore(0);
        setSelectedOption(null);
        setShowAnswer(false);
        setAnsweredQuestions([]);
    }, [quiz]);

    // ==========================================
    // UI
    // ==========================================

    return (
        <div className="quiz-container">

            <div className="quiz-card1">

                {/* ================= HEADER ================= */}

                <div className="quiz-header">

                    <div>

                        <h1>
                            {quiz.title}
                        </h1>

                        <p>
                            Question{" "}
                            {currentQuestion + 1}
                            {" / "}
                            {quiz.questions.length}
                        </p>

                    </div>

                    <div className="score-box">

                        Score

                        <span>
                            {score}
                        </span>

                    </div>

                </div>

                {/* ================= QUIZ INFO ================= */}

                <div className="quiz-info">

                    <span>
                        🎯 Difficulty:
                        <strong>
                            {" "}
                            {quiz.difficulty || "Medium"}
                        </strong>
                    </span>

                    <span>
                        📝 Questions:
                        <strong>
                            {" "}
                            {quiz.questions.length}
                        </strong>
                    </span>

                </div>

                {/* ================= PROGRESS ================= */}

                <div className="progress-bar">

                    <div
                        className="progress"
                        style={{
                            width: `${progress}%`
                        }}
                    />

                </div>

                {/* ================= QUESTION ================= */}

                <div className="question-box">

                    <h2>
                        {question.question}
                    </h2>

                </div>

                {/* ================= OPTIONS ================= */}

                <div className="options-grid">

                    {question.options.map(
                        (option, index) => (

                            <button
                                key={index}
                                disabled={showAnswer}
                                className={getButtonClass(
                                    option
                                )}
                                onClick={() =>
                                    handleOptionClick(
                                        option
                                    )
                                }
                            >

                                <span className="option-label">
                                    {optionLabels[index]}
                                </span>

                                <span className="option-text">
                                    {option}
                                </span>

                            </button>
                        )
                    )}

                </div>

                {/* ================= ANSWER RESULT ================= */}

                {showAnswer && (

                    <div className="answer-result">

                        {isAnswerCorrect(
                            selectedOption,
                            question
                        ) ? (

                            <div className="correct-msg">
                                ✅ Correct Answer
                            </div>

                        ) : (

                            <div className="wrong-msg">
                                ❌ Wrong Answer
                            </div>

                        )}

                    </div>
                )}

                {/* ================= EXPLANATION ================= */}

                {showAnswer && (

                    <div className="explanation-card">

                        <h3>
                            💡 Explanation
                        </h3>

                        <p>
                            {question.explanation}
                        </p>

                    </div>
                )}

                {/* ================= FOOTER ================= */}

                <div className="quiz-footer">

                    <button
                        className="next-btn"
                        disabled={
                            !showAnswer ||
                            savingPerformance
                        }
                        onClick={handleNext}
                    >

                        {savingPerformance

                            ? "Saving Performance..."

                            : currentQuestion + 1 ===
                              quiz.questions.length

                                ? "🏁 Finish Quiz"

                                : "Next Question →"
                        }

                    </button>

                </div>

            </div>

        </div>
    );
}
