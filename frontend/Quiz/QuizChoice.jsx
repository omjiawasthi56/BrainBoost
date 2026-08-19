import { useNavigate } from "react-router-dom";
import "../Quiz/QuizCss/QuizChoice.css";

export default function QuizChoice() {

    const navigate = useNavigate();

    return (

        <div className="quiz-choice-page">

            <div className="choice-container">

                <h1>🧠 Quiz Generator</h1>

                <p>

                    Choose how you want to generate your quiz.

                </p>

                <div className="choice-grid">

                    <div
                        className="choice-card"
                        onClick={() =>
                            navigate("/quiz/setup", {
                                state: {
                                    mode: "ai"
                                }
                            })
                        }
                    >

                        <div className="choice-icon">
                            🤖
                        </div>

                        <h2>AI Quiz</h2>

                        <p>

                            Generate a quiz from any topic using AI.

                        </p>

                        <button>

                            Continue →

                        </button>

                    </div>

                    <div
                        className="choice-card"
                        onClick={() =>
                            navigate("/quiz/setup", {
                                state: {
                                    mode: "notes"
                                }
                            })
                        }
                    >

                        <div className="choice-icon">
                            📄
                        </div>

                        <h2>Notes Quiz</h2>

                        <p>

                            Generate a quiz from your uploaded notes.

                        </p>

                        <button>

                            Continue →

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}