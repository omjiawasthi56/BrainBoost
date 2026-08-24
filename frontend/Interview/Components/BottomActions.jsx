import axios from "axios";
import { toast } from "react-toastify";
import "./../InterviewCss/BottomActions.css";

const API = "https://brainboost-backend-xh86.onrender.com";

export default function BottomActions({
    loading,
    setLoading,

    submitted,
    setSubmitted,

    answer,
    setAnswer,

    feedback,
    setFeedback,

    currentQuestion,
    setCurrentQuestion,

    totalQuestions,

    interview,

    answers,
    setAnswers,

    navigate
}) {

    // ==========================================
    // SUBMIT ANSWER
    // ==========================================

    const handleSubmit = async () => {

        if (!answer.trim()) {
            toast.error("Please write your answer.");
            return;
        }

        const currentQuestionData =
            interview?.questions?.[currentQuestion];

        if (!currentQuestionData) {
            toast.error("Question not found.");
            return;
        }

        try {

            setLoading(true);

            // VERY IMPORTANT:
            // Remove old feedback before new AI request
            setFeedback(null);
            setSubmitted(false);

            const token =
                localStorage.getItem("token");

            if (!token) {
                toast.error("Please login first.");
                setLoading(false);
                return;
            }

            console.log(
                "Evaluating Question:",
                currentQuestion + 1,
                currentQuestionData.question
            );

            const res = await axios.post(
                `${API}/evaluate-answer`,
                {
                    question:
                        currentQuestionData.question,

                    answer:
                        answer.trim(),

                    role:
                        interview.role || "Developer",

                    difficulty:
                        interview.difficulty || "Medium",

                    interviewType:
                        interview.type || "Technical"
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            console.log(
                "AI Evaluation Response:",
                res.data
            );

            if (
                res.data.success &&
                res.data.feedback
            ) {

                const newFeedback = {

                    score:
                        Math.min(
                            10,
                            Math.max(
                                1,
                                Number(
                                    res.data.feedback.score || 1
                                )
                            )
                        ),

                    strength:
                        res.data.feedback.strength ||
                        "No strength feedback available.",

                    improvement:
                        res.data.feedback.improvement ||
                        "No improvement suggestion available.",

                    idealAnswer:
                        res.data.feedback.idealAnswer ||
                        "No ideal answer available."
                };

                // NEW feedback for CURRENT question
                setFeedback(newFeedback);

                setSubmitted(true);

            } else {

                toast.error(
                    "AI evaluation failed."
                );

            }

        }

        catch (error) {

            console.error(
                "Interview Evaluation Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to evaluate answer."
            );

        }

        finally {

            setLoading(false);

        }
    };


    // ==========================================
    // SAVE INTERVIEW PERFORMANCE
    // ==========================================

    const saveInterviewPerformance =
        async (finalAnswers) => {

        try {

            const token =
                localStorage.getItem("token");

            if (!token) {
                return false;
            }

            const total =
                finalAnswers.length;

            if (total === 0) {
                return false;
            }

            // Every feedback score is /10
            const totalScore =
                finalAnswers.reduce(
                    (sum, item) =>
                        sum +
                        Number(
                            item.feedback?.score || 0
                        ),
                    0
                );

            // Average score remains /10
            const averageScore =
                totalScore / total;

            const finalScore =
                Number(
                    averageScore.toFixed(1)
                );

            console.log(
                "Saving Interview Performance:",
                {
                    total,
                    totalScore,
                    finalScore
                }
            );

            const response =
                await axios.post(
                    `${API}/api/coach/performance`,
                    {
                        type: "interview",

                        topic:
                            interview.role ||
                            "Mock Interview",

                        // SCORE OUT OF 10
                        score: finalScore,

                        totalQuestions:
                            total,

                        correctAnswers: 0,

                        difficulty:
                            interview.difficulty ||
                            "Medium",

                        metadata: {

                            role:
                                interview.role ||
                                "Developer",

                            experience:
                                interview.experience ||
                                "Fresher",

                            interviewType:
                                interview.type ||
                                "Technical",

                            averageScore:
                                finalScore,

                            questionScores:
                                finalAnswers.map(
                                    item => ({
                                        question:
                                            item.question,

                                        score:
                                            Number(
                                                item.feedback?.score || 0
                                            )
                                    })
                                )
                        }
                    },
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            console.log(
                "Interview performance saved:",
                response.data
            );

            toast.success(
                "Interview performance saved! 🎯"
            );

            return true;

        }

        catch (error) {

            console.error(
                "Interview Performance Save Error:",
                error
            );

            toast.error(
                "Interview completed, but performance could not be saved."
            );

            return false;
        }
    };


    // ==========================================
    // NEXT QUESTION
    // ==========================================

    const handleNext = async () => {

        if (!feedback) {

            toast.error(
                "Please submit your answer first."
            );

            return;
        }

        const currentQuestionData =
            interview?.questions?.[currentQuestion];

        if (!currentQuestionData) {
            toast.error("Question not found.");
            return;
        }

        // ======================================
        // SAVE CURRENT QUESTION SNAPSHOT
        // ======================================

        const currentAnswer = {

            question:
                currentQuestionData.question,

            answer:
                answer.trim(),

            feedback: {

                score:
                    Number(
                        feedback.score || 0
                    ),

                strength:
                    feedback.strength || "",

                improvement:
                    feedback.improvement || "",

                idealAnswer:
                    feedback.idealAnswer || ""
            }
        };


        // ======================================
        // CREATE UPDATED ANSWERS
        // ======================================

        const updatedAnswers = [
            ...answers,
            currentAnswer
        ];

        setAnswers(updatedAnswers);


        // ======================================
        // LAST QUESTION
        // ======================================

        if (
            currentQuestion >=
            totalQuestions - 1
        ) {

            await saveInterviewPerformance(
                updatedAnswers
            );

            navigate(
                "/interview/result",
                {
                    state: {
                        interview,
                        answers: updatedAnswers
                    }
                }
            );

            return;
        }


        // ======================================
        // MOVE TO NEXT QUESTION
        // ======================================

        const nextQuestion =
            currentQuestion + 1;

        setCurrentQuestion(
            nextQuestion
        );


        // ======================================
        // RESET CURRENT QUESTION DATA
        // ======================================

        setAnswer("");

        setFeedback(null);

        setSubmitted(false);

        console.log(
            "Moved to Question:",
            nextQuestion + 1
        );
    };


    // ==========================================
    // JSX
    // ==========================================

    return (

        <div className="bottom-actions">

            {!submitted && (

                <button
                    className="submit-btn"
                    disabled={
                        loading ||
                        !answer.trim()
                    }
                    onClick={handleSubmit}
                >

                    {loading
                        ? "🤖 AI is Evaluating..."
                        : "Submit Answer"
                    }

                </button>

            )}


            {submitted && (

                <button
                    className="next-btn"
                    onClick={handleNext}
                >

                    {currentQuestion ===
                    totalQuestions - 1

                        ? "🏁 Finish Interview"

                        : "Next Question →"

                    }

                </button>

            )}

        </div>
    );
}
