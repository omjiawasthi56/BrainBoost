import "./../InterviewCss/QuestionCard.css";

export default function QuestionCard({

    question,

    difficulty = "Easy",

    questionNo,

    totalQuestions

}) {

    const speakQuestion = () => {

        if (!window.speechSynthesis) {

            alert("Speech Synthesis is not supported.");

            return;

        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(question);

        speech.lang = "en-US";

        speech.rate = 0.95;

        speech.pitch = 1;

        window.speechSynthesis.speak(speech);

    };

    return (

        <div className="question-card">

            <div className="question-top">

                <div className="question-number">

                    Question {questionNo} / {totalQuestions}

                </div>

                <div

                    className={`difficulty-badge ${difficulty.toLowerCase()}`}

                >

                    {difficulty}

                </div>

            </div>

            <div className="question-content">

                <div className="question-icon">

                    🤖

                </div>

                <h2>

                    {question}

                </h2>

            </div>

            <button

                className="listen-btn"

                onClick={speakQuestion}

            >

                🔊 Listen Question

            </button>

        </div>

    );

}