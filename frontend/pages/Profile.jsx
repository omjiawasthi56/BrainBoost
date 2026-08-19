import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    FiEdit3,
    FiHome,
    FiLogOut,
    FiMail,
    FiBookOpen,
    FiTarget,
    FiAward,
    FiZap,
    FiActivity,
    FiArrowUpRight,
    FiUser
} from "react-icons/fi";

import "../pages/Profile.css";

export default function Profile({
    user,
    setUser,
    countNotes,
    setCountNotes
}) {
    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    // =====================================================
    // FETCH PROFILE / COACH DATA
    // =====================================================

    useEffect(() => {
        const fetchProfileData = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await axios.get(
                    " https://brainboost-backend-xh86.onrender.com/api/coach/dashboard",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.data?.success) {
                    setDashboard(response.data);
                }
            } catch (error) {
                console.error(
                    "Profile Dashboard Error:",
                    error.response?.data || error
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, []);

    // =====================================================
    // LOGOUT
    // =====================================================

    const handleLogout = () => {
        localStorage.removeItem("token");

        setUser(null);

        if (setCountNotes) {
            setCountNotes(0);
        }

        navigate("/");
    };

    // =====================================================
    // USER DATA
    // =====================================================

    const name = user?.name || dashboard?.user?.name || "Student";

    const email =
        user?.email ||
        dashboard?.user?.email ||
        "Email not available";

    const image =
        user?.image ||
        dashboard?.user?.image ||
        "";

    const bio =
        user?.Bio ||
        dashboard?.user?.Bio ||
        "Start your learning journey with BrainBoost AI.";

    const initials = name
        .split(" ")
        .filter(Boolean)
        .map(word => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    // =====================================================
    // REAL STATS
    // =====================================================

    const notes =
        dashboard?.activity?.notes ??
        countNotes ??
        0;

    const quizzes =
        dashboard?.activity?.quizzes ??
        0;

    const interviews =
        dashboard?.activity?.interviews ??
        0;

    const practices =
        dashboard?.activity?.practices ??
        0;

    const streak =
        dashboard?.stats?.streak ??
        0;

    const score =
        dashboard?.performance?.averageScore ??
        0;

    const progress =
        dashboard?.stats?.progress ??
        0;

    // =====================================================
    // STAT CARD
    // =====================================================

    const StatCard = ({
        icon,
        value,
        title,
        subtitle,
        className = ""
    }) => (
        <div className={`profile-stat-card ${className}`}>
            <div className="stat-icon">
                {icon}
            </div>

            <div className="stat-content">
                <h2>{value}</h2>

                <p>{title}</p>

                {subtitle && (
                    <span>{subtitle}</span>
                )}
            </div>

            <FiArrowUpRight className="stat-arrow" />
        </div>
    );

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {
        return (
            <div className="profile-loading">
                <div className="profile-loader"></div>
                <p>Loading your profile...</p>
            </div>
        );
    }

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="profile-page">

            {/* =================================================
                BACKGROUND
            ================================================= */}

           
            <div className="profile-wrapper">

                {/* =================================================
                    PAGE HEADER
                ================================================= */}

                <div className="profile-page-header">

                    <div>
                        <span className="profile-eyebrow">
                            BRAINBOOST ACCOUNT
                        </span>

                        <h1>
                            My Profile
                        </h1>

                        <p>
                            Manage your profile and track your learning journey.
                        </p>
                    </div>

                    <button
                        className="profile-home-btn"
                        onClick={() => navigate("/")}
                    >
                        <FiHome />
                        Home
                    </button>

                </div>

                {/* =================================================
                    MAIN PROFILE CARD
                ================================================= */}

                <section className="profile-main-card">

                    <div className="profile-main-left">

                        <div className="profile-avatar-wrapper">

                            <div className="profile-avatar">

                                {image ? (
                                    <img
                                        src={image}
                                        alt={name}
                                    />
                                ) : (
                                    <span>
                                        {initials || "ST"}
                                    </span>
                                )}

                            </div>

                            <div className="online-dot"></div>

                        </div>

                        <div className="profile-user-info">

                            <div className="profile-badge">
                                <FiZap />
                                BrainBoost Student
                            </div>

                            <h2>
                                {name}
                            </h2>

                            <div className="profile-email">
                                <FiMail />
                                {email}
                            </div>

                            <p className="profile-bio">
                                {bio}
                            </p>

                            <div className="profile-actions">

                                <button
                                    className="edit-profile-btn"
                                    onClick={() =>
                                        navigate("/profile/edit")
                                    }
                                >
                                    <FiEdit3 />
                                    Edit Profile
                                </button>

                                <button
                                    className="profile-outline-btn"
                                    onClick={() =>
                                        navigate("/aiCoach")
                                    }
                                >
                                    <FiActivity />
                                    AI Coach
                                </button>

                            </div>

                        </div>

                    </div>

                    <div className="profile-account-status">

                        <span>
                            ACCOUNT
                        </span>

                        <strong>
                            Active
                        </strong>

                        <div className="status-indicator">
                            <span></span>
                            Learning
                        </div>

                    </div>

                </section>

                {/* =================================================
                    QUICK STATS
                ================================================= */}

                <section className="profile-section">

                    <div className="section-heading">

                        <div>
                            <span>
                                OVERVIEW
                            </span>

                            <h2>
                                Your Learning Stats
                            </h2>
                        </div>

                        <FiActivity />

                    </div>

                    <div className="profile-stats-grid">

                        <StatCard
                            icon={<FiBookOpen />}
                            value={notes}
                            title="Notes Uploaded"
                            subtitle="Study material"
                        />

                        <StatCard
                            icon={<FiTarget />}
                            value={quizzes}
                            title="Quizzes Taken"
                            subtitle="Knowledge checks"
                        />

                        <StatCard
                            icon={<FiAward />}
                            value={`${score}/10`}
                            title="Average Score"
                            subtitle="Overall performance"
                        />

                        <StatCard
                            icon={<FiZap />}
                            value={`${streak} ${streak === 1 ? "Day" : "Days"}`}
                            title="Study Streak"
                            subtitle="Keep it going"
                        />

                    </div>

                </section>

                {/* =================================================
                    LEARNING PROGRESS
                ================================================= */}

                <section className="profile-section">

                    <div className="section-heading">

                        <div>
                            <span>
                                PROGRESS
                            </span>

                            <h2>
                                Learning Journey
                            </h2>
                        </div>

                        <strong className="progress-percentage">
                            {progress}%
                        </strong>

                    </div>

                    <div className="learning-progress-box">

                        <div className="learning-progress-top">

                            <div>
                                <h3>
                                    Overall Learning Progress
                                </h3>

                                <p>
                                    Keep completing quizzes and practice sessions to improve your progress.
                                </p>
                            </div>

                            <div className="progress-number">
                                {progress}%
                            </div>

                        </div>

                        <div className="big-progress-bar">

                            <div
                                style={{
                                    width: `${Math.min(
                                        Math.max(progress, 0),
                                        100
                                    )}%`
                                }}
                            ></div>

                        </div>

                        <div className="progress-footer">

                            <span>
                                🚀 Keep learning
                            </span>

                            <span>
                                BrainBoost AI
                            </span>

                        </div>

                    </div>

                </section>

                {/* =================================================
                    ACTIVITY BREAKDOWN
                ================================================= */}

                <section className="profile-section">

                    <div className="section-heading">

                        <div>
                            <span>
                                ACTIVITY
                            </span>

                            <h2>
                                Learning Breakdown
                            </h2>
                        </div>

                    </div>

                    <div className="activity-grid">

                        <div className="activity-card">

                            <div className="activity-icon">
                                <FiTarget />
                            </div>

                            <div  className="DIV">
                                <h3>
                                    {quizzes}
                                </h3>

                                <p>
                                    Quizzes completed
                                </p>
                            </div>

                        </div>

                        <div className="activity-card">

                            <div className="activity-icon">
                                <FiUser />
                            </div>

                            <div className="DIV">
                                <h3>
                                    {interviews}
                                </h3>

                                <p>
                                    Interviews practiced
                                </p>
                            </div>

                        </div>

                        <div className="activity-card">

                            <div className="activity-icon">
                                <FiZap />
                            </div>

                            <div className="DIV">
                                <h3>
                                    {practices}
                                </h3>

                                <p>
                                    Practice sessions
                                </p>
                            </div>

                        </div>

                        <div className="activity-card">

                            <div className="activity-icon">
                                <FiBookOpen />
                            </div>

                            <div className="DIV">
                                <h3>
                                    {notes}
                                </h3>

                                <p>
                                    Study notes
                                </p>
                            </div>

                        </div>

                    </div>

                </section>

                {/* =================================================
                    AI COACH MESSAGE
                ================================================= */}

                <section className="ai-profile-card">

                    <div className="ai-profile-icon">
                        🧠
                    </div>

                    <div className="ai-profile-content">

                        <span>
                            BRAINBOOST AI COACH
                        </span>

                        <h2>
                            Your Learning Insight
                        </h2>

                        <p>
                            {dashboard?.coachMessage ||
                                "Complete your first quiz and BrainBoost AI will start analyzing your learning progress."}
                        </p>

                    </div>

                    <button
                        onClick={() =>
                            navigate("/aiCoach")
                        }
                    >
                        Open AI Coach
                        <FiArrowUpRight />
                    </button>

                </section>

                {/* =================================================
                    ACCOUNT ACTIONS
                ================================================= */}

                <section className="profile-account-actions">

                    <button
                        className="account-edit"
                        onClick={() =>
                            navigate("/profile/edit")
                        }
                    >
                        <FiEdit3 />
                        Edit Account
                    </button>

                    <button
                        className="account-logout"
                        onClick={handleLogout}
                    >
                        <FiLogOut />
                        Log Out
                    </button>

                </section>

                <p className="profile-footer-text">
                    BrainBoost • Learn smarter. Practice better. Grow faster.
                </p>

            </div>

        </div>
    );
}