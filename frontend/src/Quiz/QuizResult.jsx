import { useLocation, useNavigate } from "react-router-dom";
import "../Quiz/QuizCss/QuizResult.css";

export default function QuizResult() {

    const navigate = useNavigate();

    const { state } = useLocation();

    if (!state) {

        return <h2>No Result Found</h2>;

    }

    const { score, quiz, answers } = state;

    const total = quiz.questions.length;

    const accuracy = Math.round((score / total) * 100);

    let performance = "";
    let emoji = "";

    if (accuracy >= 90) {

        performance = "Excellent";
        emoji = "🏆";

    }

    else if (accuracy >= 75) {

        performance = "Very Good";
        emoji = "🎉";

    }

    else if (accuracy >= 50) {

        performance = "Good";
        emoji = "👍";

    }

    else {

        performance = "Needs Improvement";
        emoji = "📚";

    }

    return (

        <div className="quiz-result-container">

            <div className="result-card">

                <h1>

                    {emoji}

                </h1>

                <h2>

                    Quiz Completed

                </h2>

                <p>

                    {performance}
                </p>

                <div className="score-circle">

                    <h1>

                        {score}

                    </h1>

                    <span>

                        / {total}

                    </span>

                </div>

                <div className="stats">

                    <div className="stat">

                        <h3>

                            Accuracy

                        </h3>

                        <p>

                            {accuracy}%

                        </p>

                    </div>

                    <div className="stat">

                        <h3>

                            Correct

                        </h3>

                        <p>

                            {score}

                        </p>

                    </div>

                    <div className="stat">

                        <h3>

                            Wrong

                        </h3>

                        <p>

                            {total - score}

                        </p>

                    </div>

                </div>

                <div className="analysis">

                    <h3>

                        🧠 AI Performance Analysis

                    </h3>

                    <ul>

                        {

                            answers.map((item, index) => (

                                <li key={index}>

                                    {

                                        item.isCorrect

                                            ?

                                            "✅"

                                            :

                                            "❌"

                                    }

                                    {" "}

                                    {item.question}

                                </li>

                            ))

                        }

                    </ul>

                </div>

<div className="result-buttons">

    <button
        className="retry-btn"
        onClick={() =>
            navigate("/quiz/play", {
                state: {
                    quiz
                }
            })
        }
    >
        🔄 Retry Quiz
    </button>

    <button
        className="new-btn"
        onClick={() =>
            navigate("/quiz")
        }
    >
        ✨ Generate New Quiz
    </button>

    <button
        className="home-btn"
        onClick={() =>
            navigate("/")
        }
    >
        🏠 Home
    </button>

</div>

            </div>

        </div>

    );

}