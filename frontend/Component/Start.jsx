import "../Component/Start.css";
import { useNavigate } from "react-router-dom";

export default function Start({ user }) {
  const navigate = useNavigate();

  return (
    <section className="start">

      <h1>Ready to Study Smarter?</h1>

      <p>
        Join thousands of students already using
        BrainBoost to ace their exams.
      </p>

      <div>
        {user ? (
          <button onClick={() => navigate("/")}>
            Welcome {user.name}
          </button>
        ) : (
          <button onClick={() => navigate("/Signup")}>
            Get Started for Free →
          </button>
        )}
      </div>

    </section>
  );
}