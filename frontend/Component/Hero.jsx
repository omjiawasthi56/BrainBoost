import "../Component/Hero.css";
import {useNavigate} from "react-router-dom"


export default function Hero({user ,countNotes }) {

 
  const navigation = useNavigate();

  console.log(user)
  return (
    <div className="Hero">
      <div className="left">
        <span className="tag">✨ AI-POWERED LEARNING</span>

        <h1 className="heading">
          Study Smarter
          <br />
          <span>with BrainBoost </span>
        </h1>

        <p>
          Upload notes, generate summaries, create quizzes,
          track progress and prepare for exams with AI.
        </p>

        <div className="btns">
     {user ? (
    
          <button className="startBtn" onClick={()=>navigation("/MyNotes")} >
           My Notes 📄
          </button>
          ):(
          <button className="startBtn" onClick={()=>navigation("/Login")}>
          Get Start
          </button>

          )
     }

         
        </div>
      </div>

      <div className="right">
        <div className="Rightcontainer">
          <h3>📊 YOUR DASHBOARD</h3>

          <div className="cards">
            <div className="card purple">
              <span>📝</span>
              
              <h2>{user ? countNotes : 0}</h2>
              <p>Notes Count</p>
            </div>

            <div className="card green">
              <span>🎯</span>
              <h2>87%</h2>
              <p>Quiz Score</p>
            </div>

            <div className="card orange">
              <span>🔥</span>
              <h2>12 Days</h2>
              <p>Study Streak</p>
            </div>

            <div className="card blue">
              <span>📈</span>
              <h2>Good</h2>
              <p>Weekly Report</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}