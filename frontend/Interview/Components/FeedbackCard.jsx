import "./../InterviewCss/FeedbackCard.css";

export default function FeedbackCard({ feedback }) {

    if (!feedback) return null;

    const score = feedback.score || 0;

    return (

        <div className="feedback-card">

            <div className="feedback-header">

                <div className="score-circle">

                    <span>{score}</span>

                    <small>/10</small>

                </div>

                <div>

                    <h2>🤖 AI Feedback</h2>

                    <p>Your answer has been evaluated.</p>
                </div>

            </div>

            <div className="feedback-grid">

                <div className="feedback-box strength">

                    <h3>💪 Strengths</h3>

                    <p>

                        {feedback.strength ||
                            "No feedback available."}

                    </p>

                </div>

                <div className="feedback-box improvement">

                    <h3>📈 Improvements</h3>

                    <p>

                        {feedback.improvement ||
                            "No feedback available."}

                    </p>

                </div>

                <div className="feedback-box ideal">

                    <h3>💡 Ideal Answer</h3>

                    <p>

                        {feedback.idealAnswer ||
                            "No feedback available."}

                    </p>

                </div>

            </div>

        </div>

    );

}