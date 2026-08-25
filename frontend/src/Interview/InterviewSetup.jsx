import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

import "../Interview/InterviewCss/InterviewSetup.css";

export default function InterviewSetup() {

    const navigate = useNavigate();

    const [role, setRole] = useState("Full Stack Developer");

    const [experience, setExperience] = useState("Fresher");

    const [interviewType, setInterviewType] = useState("Technical");

    const [difficulty, setDifficulty] = useState("Easy");

    const [questions, setQuestions] = useState(5);

    const [loading, setLoading] = useState(false);

    const estimateTime = questions * 3;

    const handleStartInterview = async () => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

if(!token){

    toast.error("Please login first.");

    return;

}

            const res = await axios.post(

                " https://brainboost-backend-xh86.onrender.com/generate-interview",

                {

                    role,

                    experience,

                    interviewType,

                    difficulty,

                    questions

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

           if (res.data.success) {

    toast.success("Interview Generated Successfully 🚀");

    navigate("/interview/play", {

        state: {

            interview: res.data.interview

        }

    });

}
else{

    toast.error(res.data.message);

}

        }

        catch (err) {

            console.log(err);

            toast.error("Unable to generate interview.");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="interview-setup-page">

            <div className="interview-setup-card">

                <h1>🎤 AI Mock Interview</h1>

                <p>

                    Practice realistic AI-powered interviews and receive instant professional feedback.

                </p>

                {/* Role */}

                <label>Role</label>

                <select

                    value={role}

                    onChange={(e) =>

                        setRole(e.target.value)

                    }

                >

                    <option>Frontend Developer</option>

                    <option>Backend Developer</option>

                    <option>Full Stack Developer</option>

                    <option>React Developer</option>

                    <option>Node.js Developer</option>

                    <option>Java Developer</option>

                    <option>Python Developer</option>

                    <option>C++ Developer</option>

                    <option>Software Engineer</option>

                    <option>SDE-1</option>

                    <option>Data Analyst</option>

                    <option>Data Scientist</option>

                    <option>Machine Learning Engineer</option>

                    <option>AI Engineer</option>

                    <option>DevOps Engineer</option>

                    <option>Cloud Engineer</option>

                    <option>Cyber Security Analyst</option>

                    <option>Flutter Developer</option>

                    <option>Android Developer</option>

                    <option>UI / UX Designer</option>

                    <option>QA Engineer</option>

                </select>

                {/* Experience */}

                <label>Experience</label>

                <select

                    value={experience}

                    onChange={(e) =>

                        setExperience(e.target.value)

                    }

                >

                    <option>Fresher</option>

                    <option>0 - 1 Years</option>

                    <option>1 - 3 Years</option>

                    <option>3 - 5 Years</option>

                    <option>5+ Years</option>

                </select>

                {/* Interview Type */}

                <label>Interview Type</label>

                <div className="radio-group">

                    {

                        [

                            "Technical",

                            "HR",

                            "Mixed"

                        ].map(type => (

                            <button

                                key={type}

                                className={

                                    interviewType === type

                                        ?

                                        "radio-btn active"

                                        :

                                        "radio-btn"

                                }

                                onClick={() =>

                                    setInterviewType(type)

                                }

                            >

                                {type}

                            </button>

                        ))

                    }

                </div>

                {/* Difficulty */}

                <label>Difficulty</label>

                <div className="radio-group">

                    {

                        [

                            "Easy",

                            "Medium",

                            "Hard"

                        ].map(level => (

                            <button

                                key={level}

                                className={

                                    difficulty === level

                                        ?

                                        "radio-btn active"

                                        :

                                        "radio-btn"

                                }

                                onClick={() =>

                                    setDifficulty(level)

                                }

                            >

                                {level}

                            </button>

                        ))

                    }

                </div>

                {/* Questions */}

                <label>Number of Questions</label>

                <div className="radio-group">

                    {

                        [5, 10, 15].map(q => (

                            <button

                                key={q}

                                className={

                                    questions === q

                                        ?

                                        "radio-btn active"

                                        :

                                        "radio-btn"

                                }

                                onClick={() =>

                                    setQuestions(q)

                                }

                            >

                                {q}

                            </button>

                        ))

                    }

                </div>

                {/* Estimated Time */}

                <div className="estimate-box">

                    ⏱ Estimated Time :

                    <span>

                        {" "}~ {estimateTime} Minutes

                    </span>

                </div>

                {/* Button */}

                <button

                    className="start-btn"

                    disabled={loading}

                    onClick={handleStartInterview}

                >

                    {

                        loading

                            ?

                            "Generating Interview..."

                            :

                            "🚀 Start Interview"

                    }

                </button>

            </div>

        </div>

    );

}