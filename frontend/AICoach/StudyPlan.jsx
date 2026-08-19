import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "../AICoach/StudyPlan.css";

export default function StudyPlan() {

  const [goal, setGoal] = useState("");
  const [dailyTime, setDailyTime] = useState("2");
  const [duration, setDuration] = useState("30");
  const [level, setLevel] = useState("Beginner");

  const [subjects, setSubjects] = useState("");

  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {

    if (!goal.trim()) {
      toast.error("Please enter your learning goal.");
      return;
    }

    if (!subjects.trim()) {
      toast.error("Please enter your subjects.");
      return;
    }

    try {

      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        " https://brainboost-backend-xh86.onrender.com/api/coach/study-plan",
        {
          goal,
          subjects,
          dailyTime,
          duration,
          level
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data.success) {

        setPlan(response.data.plan);

        toast.success(
          "Personalized study plan generated 🚀"
        );

      }

    } catch (error) {

      console.error(
        "Study Plan Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
        "Unable to generate study plan."
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="study-plan-page">

      {/* HEADER */}

      <div className="study-plan-header">

        <div className="study-plan-brand">
          ✦
        </div>

        <div>

          <h1>
            AI Study Planner
          </h1>

          <p>
            Let BrainBoost AI create a personalized
            study roadmap for you.
          </p>

        </div>

      </div>


      {/* SETUP */}

      <div className="study-plan-layout">

        <section className="study-plan-card">

          <div className="card-heading">

            <span>✦</span>

            <div>

              <h2>
                Build Your Study Plan
              </h2>

              <p>
                Tell your AI Coach what you want to achieve.
              </p>

            </div>

          </div>


          {/* GOAL */}

          <div className="form-group">

            <label>
              Learning Goal
            </label>

            <input
              type="text"
              placeholder="e.g. Become a Full Stack Developer"
              value={goal}
              onChange={(e) =>
                setGoal(e.target.value)
              }
            />

          </div>


          {/* SUBJECTS */}

          <div className="form-group">

            <label>
              Subjects / Topics
            </label>

            <textarea
              rows="4"
              placeholder="e.g. React, Node.js, MongoDB, DSA"
              value={subjects}
              onChange={(e) =>
                setSubjects(e.target.value)
              }
            />

          </div>


          {/* LEVEL */}

          <div className="form-group">

            <label>
              Current Level
            </label>

            <div className="option-grid">

              {[
                "Beginner",
                "Intermediate",
                "Advanced"
              ].map((item) => (

                <button
                  key={item}
                  type="button"
                  className={
                    level === item
                      ? "option-btn active"
                      : "option-btn"
                  }
                  onClick={() =>
                    setLevel(item)
                  }
                >
                  {item}
                </button>

              ))}

            </div>

          </div>


          {/* DAILY TIME */}

          <div className="form-group">

            <label>
              Daily Study Time
            </label>

            <div className="option-grid">

              {["1", "2", "3", "4"].map(
                (time) => (

                  <button
                    key={time}
                    type="button"
                    className={
                      dailyTime === time
                        ? "option-btn active"
                        : "option-btn"
                    }
                    onClick={() =>
                      setDailyTime(time)
                    }
                  >
                    {time} Hour
                    {time !== "1" ? "s" : ""}
                  </button>

                )
              )}

            </div>

          </div>


          {/* DURATION */}

          <div className="form-group">

            <label>
              Plan Duration
            </label>

            <div className="option-grid">

              {["14", "30", "60", "90"].map(
                (days) => (

                  <button
                    key={days}
                    type="button"
                    className={
                      duration === days
                        ? "option-btn active"
                        : "option-btn"
                    }
                    onClick={() =>
                      setDuration(days)
                    }
                  >
                    {days} Days
                  </button>

                )
              )}

            </div>

          </div>


          {/* GENERATE */}

          <button
            className="generate-plan-btn"
            disabled={loading}
            onClick={generatePlan}
          >

            {loading
              ? "✦ Creating Your Plan..."
              : "✦ Generate AI Study Plan"
            }

          </button>

        </section>


        {/* PLAN RESULT */}

        <section className="generated-plan-card">

          {!plan ? (

            <div className="empty-plan">

              <div className="empty-icon">
                ✦
              </div>

              <h2>
                Your AI Plan Will Appear Here
              </h2>

              <p>
                Complete your learning preferences
                and let BrainBoost AI build your
                personalized roadmap.
              </p>

            </div>

          ) : (

            <>

              <div className="generated-header">

                <div>

                  <span>
                    AI GENERATED ROADMAP
                  </span>

                  <h2>
                    {plan.title}
                  </h2>

                </div>

                <div className="plan-days">
                  {duration} Days
                </div>

              </div>


              {plan.overview && (

                <div className="plan-overview">

                  <strong>
                    ✦ Coach's Strategy
                  </strong>

                  <p>
                    {plan.overview}
                  </p>

                </div>

              )}


              <div className="plan-days-list">

                {plan.days?.map(
                  (day, index) => (

                    <div
                      className="plan-day"
                      key={index}
                    >

                      <div className="day-number">
                        {index + 1}
                      </div>

                      <div className="day-content">

                        <div className="day-top">

                          <h3>
                            {day.title}
                          </h3>

                          <span>
                            {day.duration} min
                          </span>

                        </div>

                        <p>
                          {day.description}
                        </p>


                        {day.tasks?.length > 0 && (

                          <div className="day-tasks">

                            {day.tasks.map(
                              (task, taskIndex) => (

                                <div
                                  className="task"
                                  key={taskIndex}
                                >

                                  <span>
                                    ✓
                                  </span>

                                  {task}

                                </div>

                              )
                            )}

                          </div>

                        )}

                      </div>

                    </div>

                  )
                )}

              </div>

            </>

          )}

        </section>

      </div>

    </div>

  );

}