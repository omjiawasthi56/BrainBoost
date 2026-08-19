import { useState } from "react";
import "../Quiz/QuizCss/QuizSetup.css";
import axios from "axios"
import {toast}  from "react-toastify"
import {useNavigate , useLocation} from "react-router-dom"

export default function QuizSetup() {
    const navigate =useNavigate();

    const { state } = useLocation();

const mode = state?.mode || "ai";

    const [topic, setTopic] = useState("");
    const [selectedNote, setSelectedNote] = useState("");

    const [difficulty, setDifficulty] = useState("Beginner");

    const [questions, setQuestions] = useState(10);

    const [studyText, setStudyText] = useState("");

    
   const handleGenerate = async () => {

   if (mode === "ai") {

    if (!topic.trim()) {

        toast.error("Please enter a topic.");

        return;

    }

    if (!studyText.trim()) {

        toast.error("Please describe what you're studying.");

        return;

    }

}

if (mode === "notes") {

    if (!selectedNote) {

        toast.error("Please select a note.");

        return;

    }

}

    try {

        const token = localStorage.getItem("token");
        

        const res = await axios.post(

            " https://brainboost-backend-xh86.onrender.com/generate-quiz",

            {
                   mode,

    topic,

    difficulty,

    questions,

    studyText,

    noteId: selectedNote

            },

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );


        // console.log(res.data)

        navigate("/quiz/play",{
            state:{
                quiz:res.data.quiz
            }
        });
        alert("quiz genrate succesfully")

    }

    catch (err) {

        console.log(err);

        toast.error("Unable to generate quiz.");

    }

};



    return (

        <div className="quiz-setup-page">

            <div className="quiz-card">

               <h1>

{

mode==="ai"

?

"🧠 AI Quiz Generator"

:

"📄 Notes Quiz Generator"

}

</h1>

                <p>

{

mode==="ai"

?

"Generate an AI quiz from any topic."

:

"Generate a quiz from your uploaded notes."

}

</p>

           
{
    mode === "ai" && (

        <>

            <label>Topic</label>

            <input
                type="text"
                placeholder="e.g. React, DBMS, Operating System"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
            />

            <label>What are you studying?</label>

            <textarea
                rows="5"
                placeholder="Example: React Hooks, useState, useEffect..."
                value={studyText}
                onChange={(e) => setStudyText(e.target.value)}
            />

        </>

    )
}

{
    mode === "notes" && (

        <>

            <label>Select Notes</label>

            <select
                value={selectedNote}
                onChange={(e) => setSelectedNote(e.target.value)}
            >

                <option value="">Choose Notes</option>

                <option value="1">React Notes</option>

                <option value="2">DBMS Notes</option>

            </select>

        </>

    )
}

{/* Difficulty */}

<label>Difficulty</label>

<select
    value={difficulty}
    onChange={(e) => setDifficulty(e.target.value)}
>

    <option>Beginner</option>

    <option>Intermediate</option>

    <option>Advanced</option>

</select>

{/* Questions */}

<label>Number of Questions</label>

<select
    value={questions}
    onChange={(e) => setQuestions(e.target.value)}
>

    <option>5</option>

    <option>10</option>

    <option>15</option>

    <option>20</option>

</select>

<button

    className="generate-btn"

    onClick={handleGenerate}

>

    {

        mode === "ai"

            ?

            "Generate AI Quiz"

            :

            "Generate Notes Quiz"

    }

</button>

            </div>

        </div>

    );

}