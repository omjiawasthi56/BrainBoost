import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./WeaknessDetection.css";

export default function WeaknessDetection() {

    const [weaknesses, setWeaknesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);

    const token = localStorage.getItem("token");

    // ==========================================
    // FETCH EXISTING WEAKNESSES// ==========================================

    const fetchWeaknesses = async () => {

        try {

            setLoading(true);

            const res = await axios.get(
                " https://brainboost-backend-xh86.onrender.com/api/coach/weakness",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (res.data.success) {

                setWeaknesses(
                    res.data.weaknesses || []
                );

            }

        }

        catch (error) {

            console.log(
                "Weakness Fetch Error:",
                error
            );

            toast.error(
                "Unable to load weaknesses."
            );

        }

        finally {

            setLoading(false);

        }

    };


    // ==========================================
    // ANALYZE WEAKNESSES
    // ==========================================

    const analyzeWeaknesses = async () => {

        try {

            setAnalyzing(true);

            const res = await axios.post(

                " https://brainboost-backend-xh86.onrender.com/api/coach/weakness/analyze",

                {},

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );


            if (res.data.success) {

                setWeaknesses(
                    res.data.weaknesses || []
                );

                toast.success(
                    "Weakness analysis completed! 🧠"
                );

            }

            else {

                toast.error(
                    res.data.message ||
                    "Analysis failed."
                );

            }

        }

        catch (error) {

            console.log(
                "Weakness Analysis Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to analyze weaknesses."
            );

        }

        finally {

            setAnalyzing(false);

        }

    };


    // ==========================================
    // INITIAL LOAD
    // ==========================================

    useEffect(() => {

        if (!token) {

            setLoading(false);

            return;

        }

        fetchWeaknesses();

    }, []);


    // ==========================================
    // LEVEL CLASS
    // ==========================================

    const getLevelClass = (level) => {

        if (
            level?.toLowerCase() === "high"
        ) {

            return "weakness-high";

        }

        if (
            level?.toLowerCase() === "medium"
        ) {

            return "weakness-medium";

        }

        return "weakness-low";

    };


    // ==========================================
    // EMPTY STATE
    // ==========================================

    if (!loading && weaknesses.length === 0) {

        return (

            <div className="weakness-page">

                <div className="weakness-header">

                    <div>

                        <span className="section-label">
                            AI COACH
                        </span>

                        <h1>
                            Weakness Detection
                        </h1>

                        <p>
                            Let BrainBoost AI analyze your
                            learning performance and identify
                            topics that need more practice.
                        </p>

                    </div>

                    <button
                        className="analyze-btn"
                        onClick={analyzeWeaknesses}
                        disabled={analyzing}
                    >

                        {analyzing
                            ? "🤖 Analyzing..."
                            : "🧠 Analyze My Weaknesses"
                        }

                    </button>

                </div>


                <div className="weakness-empty">

                    <div className="empty-icon">
                        🧠
                    </div>

                    <h2>
                        No Weaknesses Detected Yet
                    </h2>

                    <p>
                        Complete some quizzes or mock
                        interviews first. BrainBoost AI will
                        use your performance data to identify
                        the topics you should focus on.
                    </p>

                    <button
                        className="empty-analyze-btn"
                        onClick={analyzeWeaknesses}
                        disabled={analyzing}
                    >

                        {analyzing
                            ? "Analyzing..."
                            : "Analyze Performance"
                        }

                    </button>

                </div>

            </div>

        );

    }


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="weakness-page">

                <div className="weakness-loading">

                    <div className="loader"></div>

                    <h2>
                        Loading AI Analysis...
                    </h2>

                    <p>
                        Preparing your learning insights.
                    </p>

                </div>

            </div>

        );

    }


    // ==========================================
    // MAIN UI
    // ==========================================

    return (

        <div className="weakness-page">

            {/* HEADER */}

            <div className="weakness-header">

                <div>

                    <span className="section-label">
                        AI COACH
                    </span>

                    <h1>
                        Weakness Detection
                    </h1>

                    <p>
                        Your AI Coach has analyzed your
                        recent learning performance.
                    </p>

                </div>


                <button
                    className="analyze-btn"
                    onClick={analyzeWeaknesses}
                    disabled={analyzing}
                >

                    {analyzing
                        ? "🤖 Re-analyzing..."
                        : "🔄 Analyze Again"
                    }

                </button>

            </div>


            {/* SUMMARY */}

            <div className="weakness-summary">

                <div className="summary-card">

                    <span>
                        Total Weak Areas
                    </span>

                    <strong>
                        {weaknesses.length}
                    </strong>

                </div>


                <div className="summary-card high">

                    <span>
                        High Priority
                    </span>

                    <strong>
                        {
                            weaknesses.filter(
                                item =>
                                    item.level?.toLowerCase() ===
                                    "high"
                            ).length
                        }
                    </strong>

                </div>


                <div className="summary-card medium">

                    <span>
                        Medium Priority
                    </span>

                    <strong>
                        {
                            weaknesses.filter(
                                item =>
                                    item.level?.toLowerCase() ===
                                    "medium"
                            ).length
                        }
                    </strong>

                </div>


                <div className="summary-card low">

                    <span>
                        Low Priority
                    </span>

                    <strong>
                        {
                            weaknesses.filter(
                                item =>
                                    item.level?.toLowerCase() ===
                                    "low"
                            ).length
                        }
                    </strong>

                </div>

            </div>


            {/* WEAKNESS CARDS */}

            <div className="weakness-list">

                {weaknesses.map(
                    (weakness, index) => (

                        <div
                            className="weakness-card"
                            key={index}
                        >

                            {/* CARD TOP */}

                            <div className="weakness-card-top">

                                <div>

                                    <span className="topic-number">
                                        #{index + 1}
                                    </span>

                                    <h2>
                                        {weakness.topic}
                                    </h2>

                                </div>


                                <span
                                    className={`level-badge ${getLevelClass(
                                        weakness.level
                                    )}`}
                                >

                                    {weakness.level}

                                </span>

                            </div>


                            {/* SCORE */}

                            <div className="weakness-score-section">

                                <div className="score-info">

                                    <span>
                                        Weakness Score
                                    </span>

                                    <strong>
                                        {weakness.score ?? 0}
                                        <small>/100</small>
                                    </strong>

                                </div>


                                <div className="score-bar">

                                    <div
                                        className={`score-fill ${getLevelClass(
                                            weakness.level
                                        )}`}
                                        style={{
                                            width: `${Math.min(
                                                Math.max(
                                                    Number(
                                                        weakness.score
                                                    ) || 0,
                                                    0
                                                ),
                                                100
                                            )}%`
                                        }}
                                    />

                                </div>

                            </div>


                            {/* REASON */}

                            <div className="weakness-section">

                                <h3>
                                    🔍 Why This Needs Attention
                                </h3>

                                <p>
                                    {weakness.reason}
                                </p>

                            </div>


                            {/* RECOMMENDATION */}

                            <div className="recommendation-section">

                                <h3>
                                    💡 AI Recommendation
                                </h3>

                                <p>
                                    {weakness.recommendation}
                                </p>

                            </div>


                            {/* ACTION */}

                            <button
                                className="practice-btn"
                                onClick={() =>
                                    toast.info(
                                        `Start practicing ${weakness.topic}`
                                    )
                                }
                            >

                                📚 Practice This Topic

                            </button>

                        </div>

                    )
                )}

            </div>

        </div>

    );

}