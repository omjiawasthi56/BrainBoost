import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../AICoach/Aicoachdashboard.css";

const API = " https://brainboost-backend-xh86.onrender.com";

const AICoachDashboard = () => {
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const features = [
    {
      icon: "✦",
      title: "Smart Learning Paths",
      description: "Personalized roadmaps based on your goals and pace",
      route: "/ai-coach/plan",
    },
    {
      icon: "◯",
      title: "Real-time Feedback",
      description: "Get instant AI guidance on your learning",
      route: "/ai-coach/chat",
    },
    {
      icon: "⌁",
      title: "Progress Analytics",
      description: "Understand your learning performance",
      route: "/ai-coach/progress",
    },
    {
      icon: "◎",
      title: "Goal Setting",
      description: "Set meaningful learning objectives",
      route: "/ai-coach/plan",
    },
    {
      icon: "▣",
      title: "Resource Recommendations",
      description: "Get resources based on your learning needs",
      route: "/ai-coach/chat",
    },
    {
      icon: "♙",
      title: "Weak Topic Detection",
      description: "Find topics that need more practice",
      route: "/ai-coach/weakness",
    },
  ];

  const defaultData = {
    user: {
      name: "Student",
      image: "",
    },

    stats: {
      streak: 0,
      progress: 0,
      completed: "0/20",
      score: "0/10",
    },

    coachMessage:
      "Start studying and your AI Coach will analyze your learning activity.",

    nextLesson: {
  title: "Start Your First Learning Session",
  duration: 30,
  route: "/quiz",
},

    activity: {
      notes: 0,
      lessons: 0,
      quizzes: 0,
      interviews: 0,
    },
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(`${API}/api/coach/dashboard`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to load AI Coach dashboard"
        );
      }

      setDashboardData({
        ...defaultData,
        ...data,

        user: {
          ...defaultData.user,
          ...(data.user || {}),
        },

        stats: {
          ...defaultData.stats,
          ...(data.stats || {}),
        },

        nextLesson: {
          ...defaultData.nextLesson,
          ...(data.nextLesson || {}),
        },

        activity: {
          ...defaultData.activity,
          ...(data.activity || {}),
        },
      });
    } catch (error) {
      console.error("AI Coach Dashboard:", error);

      setError(error.message);

      setDashboardData(defaultData);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="coach-loading">
        <div className="loading-icon">✦</div>

        <h2>Preparing your AI Coach...</h2>

        <p>Analyzing your learning activity</p>
      </div>
    );
  }

  if (!dashboardData) return null;

  const {
    user,
    stats,
    coachMessage,
    nextLesson,
    activity,
  } = dashboardData;

  return (
    <div className="ai-coach-page">

      {/* ================= HEADER ================= */}

      <header className="coach-top">

        <div className="coach-title">

          <div className="coach-logo">
            ✦
          </div>

          <div>
            <h1>AI Coach</h1>

            <p>
              Your personal AI-powered study mentor
            </p>
          </div>

        </div>

        <div className="coach-user">

          <div>
            <span>Welcome back</span>

            <strong>
              {user?.name || "Student"}
            </strong>
          </div>

          <div className="coach-avatar" onClick={()=> navigate("/profile")}>
               
            {user?.image ? (
              <img
                src={user.image}
                alt="Profile"
              />
            ) : (
              (user?.name || "S").charAt(0).toUpperCase()
            )}

          </div>

        </div>

      </header>


      {/* ================= ERROR ================= */}

      {error && (
        <div className="coach-error">

          <span>⚠</span>

          <p>{error}</p>

          <button onClick={fetchDashboard}>
            Retry
          </button>

        </div>
      )}


      {/* ================= HERO ================= */}

      <section className="coach-hero">

        <div>

          <span className="hero-badge">
            ✦ AI PERSONALIZED
          </span>

          <h2>
            Learn smarter.
            <br />
            <span>Grow faster.</span>
          </h2>

          <p>
            Your AI Coach studies your learning activity
            and helps you decide what to learn next.
          </p>

        </div>

        <div className="hero-orb">
          ✦
        </div>

      </section>


      {/* ================= FEATURES ================= */}

      <section className="coach-features">

        {features.map((feature, index) => (

          <button
            className="coach-feature-card"
            key={index}
            onClick={() => navigate(feature.route)}
          >

            <div className="feature-icon">
              {feature.icon}
            </div>

            <div>

              <h3>
                {feature.title}
              </h3>

              <p>
                {feature.description}
              </p>

            </div>

            <span className="feature-arrow">
              →
            </span>

          </button>

        ))}

      </section>


      {/* ================= DASHBOARD ================= */}

      <section className="coach-dashboard">

        <div className="dashboard-title">

          <div>

            <span>
              YOUR LEARNING
            </span>

            <h2>
              AI Coach Dashboard
            </h2>

          </div>

          <button
            onClick={fetchDashboard}
            className="refresh-btn"
          >
            ↻ Refresh
          </button>

        </div>


        {/* ================= STATS ================= */}

        <div className="coach-stats">

          <div className="coach-stat">

            <div className="stat-top">
              <span>🔥</span>
              <small>STREAK</small>
            </div>

            <strong>
              {stats.streak}
            </strong>

            <p>
              {stats.streak === 1
                ? "day"
                : "days"}
            </p>

          </div>


          <div className="coach-stat">

            <div className="stat-top">
              <span>◉</span>
              <small>PROGRESS</small>
            </div>

            <strong>
              {stats.progress}%
            </strong>

            <div className="progress-line">
              <span
                style={{
                  width: `${Math.min(
                    stats.progress,
                    100
                  )}%`,
                }}
              />
            </div>

          </div>


          <div className="coach-stat">

            <div className="stat-top">
              <span>✓</span>
              <small>COMPLETED</small>
            </div>

            <strong>
              {stats.completed}
            </strong>

            <p>
              lessons
            </p>

          </div>


          <div className="coach-stat">

            <div className="stat-top">
              <span>★</span>
              <small>AVERAGE SCORE</small>
            </div>

            <strong>
              {stats.score}
            </strong>

            <p>
              performance
            </p>

          </div>

        </div>


        {/* ================= AI RECOMMENDATION ================= */}

        <div className="coach-recommendation">

          <div className="recommendation-icon">
            ✦
          </div>

          <div className="recommendation-content">

            <span>
              AI COACH INSIGHT
            </span>

            <h3>
              Here's what you should focus on
            </h3>

            <p>
              {coachMessage}
            </p>

          </div>

        </div>


        {/* ================= NEXT LESSON ================= */}

        <div className="next-lesson">

          <div className="next-lesson-header">

            <div>

              <span>
                → NEXT RECOMMENDED
              </span>

              <h3>
                {nextLesson.title}
              </h3>

            </div>

            <span className="lesson-time">
              ⏱ {nextLesson.duration} min
            </span>

          </div>

          <button
  className="next-lesson-button"
  onClick={() => navigate(nextLesson.route || "/quiz")}
>
  Start Learning
  <span>→</span>
</button>

        </div>


        {/* ================= ACTIVITY ================= */}

        <div className="activity-section">

          <div className="activity-header">

            <div>

              <span>
                LEARNING ACTIVITY
              </span>

              <h3>
                Your activity overview
              </h3>

            </div>

          </div>


          <div className="activity-grid1">

            <div>
              <strong>{activity.notes}</strong>
              <span>Notes</span>
            </div>

            <div>
              <strong>{activity.lessons}</strong>
              <span>Lessons</span>
            </div>

            <div>
              <strong>{activity.quizzes}</strong>
              <span>Quizzes</span>
            </div>

            <div>
              <strong>{activity.interviews}</strong>
              <span>Interviews</span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= QUICK ACTIONS ================= */}

      <section className="coach-actions">

        <button
          onClick={() =>
            navigate("/ai-coach/chat")
          }
        >
          <span>✦</span>
          <div>
            <strong>Ask AI Coach</strong>
            <small>Get instant study help</small>
          </div>
          <b>→</b>
        </button>


        <button
          onClick={() =>
            navigate("/ai-coach/plan")
          }
        >
          <span>◫</span>
          <div>
            <strong>Study Plan</strong>
            <small>Create your personalized plan</small>
          </div>
          <b>→</b>
        </button>


        <button
          onClick={() =>
            navigate("/ai-coach/weakness")
          }
        >
          <span>⌁</span>
          <div>
            <strong>Weak Topics</strong>
            <small>Find topics that need practice</small>
          </div>
          <b>→</b>
        </button>

      </section>

    </div>
  );
};

export default AICoachDashboard;