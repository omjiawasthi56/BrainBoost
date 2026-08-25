import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProgressTracking.css";

const API = " https://brainboost-backend-xh86.onrender.com";

export default function ProgressTracking() {
  const navigate = useNavigate();

  const [progressData, setProgressData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // FETCH PROGRESS
  // =========================================================

  const fetchProgress = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch(
        `${API}/api/coach/progress`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load progress"
        );
      }

      setProgressData(data);
    } catch (err) {
      console.error(
        "Progress Tracking Error:",
        err
      );

      setError(
        err.message ||
          "Unable to load progress data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProgress();
  }, []);

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="progress-loading">
        <div className="progress-loading-icon">
          ✦
        </div>

        <h2>
          Analyzing Your Progress...
        </h2>

        <p>
          AI Coach is studying your performance
        </p>
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================

  if (error) {
    return (
      <div className="progress-error-page">
        <div className="progress-error-card">

          <div className="error-icon">
            ⚠
          </div>

          <h2>
            Unable to Load Progress
          </h2>

          <p>
            {error}
          </p>

          <div className="error-actions">

            <button
              onClick={fetchProgress}
            >
              ↻ Retry
            </button>

            <button
              onClick={() =>
                navigate("/ai-coach")
              }
            >
              ← Dashboard
            </button>

          </div>

        </div>
      </div>
    );
  }

  if (!progressData) {
    return null;
  }

  // =========================================================
  // DATA
  // =========================================================

  const stats =
    progressData.stats || {};

  const trend =
    progressData.trend || [];

  const topics =
    progressData.topics || [];

  const activity =
    progressData.activity || [];

  const insight =
    progressData.insight ||
    "Keep practicing to build your learning profile.";

  // =========================================================
  // SAFE VALUES
  // =========================================================

  const averageScore =
    Number(
      stats.averageScore || 0
    ).toFixed(1);

  const totalActivities =
    Number(
      stats.totalActivities || 0
    );

  const quizzes =
    Number(
      stats.quizzes || 0
    );

  const interviews =
    Number(
      stats.interviews || 0
    );

  const practices =
    Number(
      stats.practices || 0
    );

  const progress =
    Math.min(
      Number(
        stats.progress || 0
      ),
      100
    );

  // =========================================================
  // IMPROVEMENT
  // =========================================================

const improvement = (() => {
  if (!trend || trend.length < 2) {
    return {
      value: 0,
      label: "Not enough data",
      className: "neutral",
    };
  }

  const first = Number(trend[0]?.score || 0);

  const last = Number(
    trend[trend.length - 1]?.score || 0
  );

  const difference = last - first;

  if (difference > 0) {
    return {
      value: difference,
      label: "Improving",
      className: "positive",
    };
  }

  if (difference < 0) {
    return {
      value: difference,
      label: "Needs Attention",
      className: "negative",
    };
  }

  return {
    value: 0,
    label: "Stable",
    className: "neutral",
  };
})();

  // =========================================================
  // SCORE HELPERS
  // =========================================================

  const getScoreClass = (score) => {

    const value =
      Number(score || 0);

    if (value >= 8) {
      return "score-excellent";
    }

    if (value >= 6) {
      return "score-good";
    }

    if (value >= 4) {
      return "score-average";
    }

    return "score-low";
  };

  const getPerformanceText = (score) => {

    const value =
      Number(score || 0);

    if (value >= 8) {
      return "Excellent";
    }

    if (value >= 6) {
      return "Good";
    }

    if (value >= 4) {
      return "Average";
    }

    return "Needs Practice";
  };

  // =========================================================
  // MAX TOPIC SCORE
  // =========================================================

  const maxTopicScore =
    Math.max(
      ...topics.map(
        topic =>
          Number(topic.score || 0)
      ),
      10
    );

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="progress-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="progress-header">

        <div className="progress-header-left">

          <button
            className="back-button"
            onClick={() =>
              navigate(-1)
            }
          >
            ←
          </button>

          <div>

            <span className="progress-label">
              AI COACH
            </span>

            <h1>
              Progress Tracking
            </h1>

            <p>
              Understand how your learning is improving
              over time.
            </p>

          </div>

        </div>

        <button
          className="refresh-progress"
          onClick={fetchProgress}
        >
          ↻ Refresh
        </button>

      </header>


      {/* =====================================================
          HERO INSIGHT
      ===================================================== */}

      <section className="progress-insight">

        <div className="insight-icon">
          ✦
        </div>

        <div>

          <span>
            AI COACH INSIGHT
          </span>

          <h2>
            Your learning progress
          </h2>

          <p>
            {insight}
          </p>

        </div>

      </section>


      {/* =====================================================
          MAIN STATS
      ===================================================== */}

      <section className="progress-stats">

        {/* Average Score */}

        <div className="progress-stat-card">

          <div className="stat-card-icon">
            ★
          </div>

          <div>

            <span>
              AVERAGE SCORE
            </span>

            <strong>
              {averageScore}
              <small>/10</small>
            </strong>

            <p>
              Overall performance
            </p>

          </div>

        </div>


        {/* Activities */}

        <div className="progress-stat-card">

          <div className="stat-card-icon">
            ◉
          </div>

          <div>

            <span>
              TOTAL ACTIVITIES
            </span>

            <strong>
              {totalActivities}
            </strong>

            <p>
              Learning sessions
            </p>

          </div>

        </div>


        {/* Progress */}

        <div className="progress-stat-card">

          <div className="stat-card-icon">
            ◈
          </div>

          <div>

            <span>
              OVERALL PROGRESS
            </span>

            <strong>
              {progress}%
            </strong>

            <div className="progress-mini-bar">

              <span
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>

        </div>


        {/* Improvement */}

        <div className="progress-stat-card">

          <div className="stat-card-icon">
            ↗
          </div>

          <div>

            <span>
              PERFORMANCE TREND
            </span>

            <strong
              className={
                improvement.className
              }
            >
              {improvement.value > 0
                ? `+${improvement.value}`
                : improvement.value}
            </strong>

            <p>
              {improvement.label}
            </p>

          </div>

        </div>

      </section>


      {/* =====================================================
          ACTIVITY BREAKDOWN
      ===================================================== */}

      <section className="progress-section">

        <div className="section-heading">

          <div>

            <span>
              ACTIVITY BREAKDOWN
            </span>

            <h2>
              Your Learning Activity
            </h2>

          </div>

        </div>


        <div className="activity-breakdown">

          <div className="breakdown-card">

            <div className="breakdown-icon">
              📝
            </div>

            <strong>
              {quizzes}
            </strong>

            <span>
              Quizzes
            </span>

          </div>


          <div className="breakdown-card">

            <div className="breakdown-icon">
              🎤
            </div>

            <strong>
              {interviews}
            </strong>

            <span>
              Interviews
            </span>

          </div>


          <div className="breakdown-card">

            <div className="breakdown-icon">
              ⚡
            </div>

            <strong>
              {practices}
            </strong>

            <span>
              Practice
            </span>

          </div>


          <div className="breakdown-card">

            <div className="breakdown-icon">
              🚀
            </div>

            <strong>
              {totalActivities}
            </strong>

            <span>
              Total Sessions
            </span>

          </div>

        </div>

      </section>


      {/* =====================================================
          SCORE TREND
      ===================================================== */}

      <section className="progress-section">

        <div className="section-heading">

          <div>

            <span>
              PERFORMANCE
            </span>

            <h2>
              Score Trend
            </h2>

          </div>

          <span className="trend-description">
            Recent learning performance
          </span>

        </div>


        <div className="trend-card">

          {trend.length === 0 ? (

            <div className="empty-progress">

              <div>
                📊
              </div>

              <h3>
                No performance data yet
              </h3>

              <p>
                Complete a quiz or interview to
                start tracking your progress.
              </p>

            </div>

          ) : (

            <div className="trend-list">

              {trend.map(
                (item, index) => {

                  const score =
                    Number(
                      item.score || 0
                    );

                  const width =
                    Math.min(
                      score * 10,
                      100
                    );

                  return (
                    <div
                      className="trend-row"
                      key={index}
                    >

                      <div className="trend-info">

                        <strong>
                          {item.topic ||
                            item.title ||
                            "Learning Session"}
                        </strong>

                        <span>
                          {item.type ||
                            "activity"}
                        </span>

                      </div>

                      <div className="trend-bar">

                        <span
                          style={{
                            width: `${width}%`,
                          }}
                        />

                      </div>

                      <strong
                        className={
                          getScoreClass(score)
                        }
                      >
                        {score}/10
                      </strong>

                    </div>
                  );
                }
              )}

            </div>

          )}

        </div>

      </section>


      {/* =====================================================
          TOPIC PERFORMANCE
      ===================================================== */}

      <section className="progress-section">

        <div className="section-heading">

          <div>

            <span>
              TOPIC ANALYSIS
            </span>

            <h2>
              Topic-wise Performance
            </h2>

          </div>

        </div>


        <div className="topic-performance">

          {topics.length === 0 ? (

            <div className="empty-progress">

              <div>
                🎯
              </div>

              <h3>
                No topic data available
              </h3>

              <p>
                Complete more learning activities
                to see topic-wise performance.
              </p>

            </div>

          ) : (

            topics.map(
              (topic, index) => {

                const score =
                  Number(
                    topic.score || 0
                  );

                const percentage =
                  Math.min(
                    (score / maxTopicScore) *
                      100,
                    100
                  );

                return (
                  <div
                    className="topic-card"
                    key={index}
                  >

                    <div className="topic-top">

                      <div>

                        <strong>
                          {topic.topic ||
                            "General"}
                        </strong>

                        <span>
                          {topic.type ||
                            "Learning"}
                        </span>

                      </div>

                      <strong
                        className={
                          getScoreClass(score)
                        }
                      >
                        {score}/10
                      </strong>

                    </div>


                    <div className="topic-bar">

                      <span
                        style={{
                          width: `${percentage}%`,
                        }}
                      />

                    </div>


                    <div className="topic-bottom">

                      <span>
                        {getPerformanceText(
                          score
                        )}
                      </span>

                      {topic.attempts && (
                        <span>
                          {topic.attempts} attempts
                        </span>
                      )}

                    </div>

                  </div>
                );
              }
            )

          )}

        </div>

      </section>


      {/* =====================================================
          RECENT ACTIVITY
      ===================================================== */}

      <section className="progress-section">

        <div className="section-heading">

          <div>

            <span>
              RECENT ACTIVITY
            </span>

            <h2>
              Latest Learning Sessions
            </h2>

          </div>

        </div>


        <div className="recent-activity">

          {activity.length === 0 ? (

            <div className="empty-progress">

              <div>
                📚
              </div>

              <h3>
                No recent activity
              </h3>

              <p>
                Start a quiz or interview to
                build your progress history.
              </p>

            </div>

          ) : (

            activity.map(
              (item, index) => {

                const score =
                  Number(
                    item.score || 0
                  );

                return (
                  <div
                    className="recent-item"
                    key={index}
                  >

                    <div className="recent-icon">

                      {item.type ===
                      "quiz"
                        ? "📝"
                        : item.type ===
                          "interview"
                        ? "🎤"
                        : "⚡"}

                    </div>


                    <div className="recent-content">

                      <strong>
                        {item.topic ||
                          item.title ||
                          "Learning Session"}
                      </strong>

                      <span>
                        {item.type ||
                          "Activity"}
                      </span>

                    </div>


                    <div
                      className={
                        `recent-score ${
                          getScoreClass(
                            score
                          )
                        }`
                      }
                    >
                      {score}/10
                    </div>

                  </div>
                );
              }
            )

          )}

        </div>

      </section>


      {/* =====================================================
          FINAL ACTION
      ===================================================== */}

      <section className="progress-footer">

        <div>

          <span>
            KEEP GOING 🚀
          </span>

          <h2>
            Small progress every day
            creates big results.
          </h2>

          <p>
            Continue practicing to improve your
            AI Coach learning profile.
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/aiCoach")
          }
        >
          ← Back to AI Coach
        </button>

      </section>

    </div>
  );
}
