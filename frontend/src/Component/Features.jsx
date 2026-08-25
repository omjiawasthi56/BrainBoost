import "../Component/Features.css";
import { Link } from "react-router-dom";

export default function Features({user}) {

  const features = [
    {
      icon: "📄",
      title: "Smart Notes",
      desc: "Upload PDFs and chat with your notes using AI.   -------------------------📄Adaptive ",
       route: "/notes-upload"
    },
    {
      icon: "✨",
      title: "AI Study Coach",
      desc: "Your personal AI mentor that explains tests and guides you according to your learning speed.",
       route: "/aiCoach"
    },
    {
      icon: "🧩",
      title: "Adaptive Quiz",
      desc: "Questions become easier or harder based on your previous answers.",
       route: "/quiz"
    },
    {
      icon: "⌨️",
      title: "Weakness Detection",
      desc: "AI finds your weak topics and creates revision plans. ---------------------🎯",
       route: "/ai-coach/weakness"
    },
    {
      icon: "📊",
      title: "Progress Tracking",
      desc: "AI tracks your strengths weaknesses and learning consistency.",
      route: "/ai-coach/progress"
    },
    {
      icon: "💬",
      title: "AI Mock Interview",
      desc: "Real interview simulation with instant AI feedback and scoring.",
       route: "/interview"
    }
  ];

  return (
    <section className="features">
      
      <span className="feature-tag">
        EVERYTHING YOU NEED
      </span>

      <h1>Powerful Features</h1>

      <p className="feature-desc">
        Six powerful tools to supercharge your study sessions.
      </p>

      <div className="feature-grid">

          {features.map((item, index) => (
  
  
    <Link
      
       to={user ? item.route : "/Login"}
      className="feature-link"
      key={index}
    >

      <div className="feature-card">

        <div className="icon-box">
          {item.icon}
        </div>

        <h3>{item.title}</h3>

        <p>{item.desc}</p>

      </div>

    </Link>

  ))}
      </div>

    </section>
  );
}