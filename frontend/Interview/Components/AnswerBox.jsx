import { useEffect, useRef } from "react";
import "./../InterviewCss/AnswerBox.css";

export default function AnswerBox({

    answer,

    setAnswer

}) {

    const textareaRef = useRef(null);

    useEffect(() => {

        if (!textareaRef.current) return;

        textareaRef.current.style.height = "auto";

        textareaRef.current.style.height =
            textareaRef.current.scrollHeight + "px";

    }, [answer]);

    const wordCount = answer
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;

    const characterCount = answer.length;

    return (

        <div className="answer-card">

            <div className="answer-header">

                <h3>

                    💬 Your Answer

                </h3>

                <span>

                    AI will evaluate your response

                </span>

            </div>

            <textarea

                ref={textareaRef}

                className="answer-textarea"

                placeholder="Start typing your answer here..."

                value={answer}

                onChange={(e) => setAnswer(e.target.value)}

            />

            <div className="answer-footer">

                <div className="typing-hint">

                    ✨ Try explaining with examples.

                </div>

                <div className="counter-box">

                    <span>

                        {wordCount} Words

                    </span>

                    <span>

                        {characterCount} Characters

                    </span>

                </div>

            </div>

        </div>

    );

}