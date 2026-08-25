import { Link } from "react-router-dom";
import { useState ,useEffect} from "react";
import "../Component/Nav.css";
import { useNavigate } from "react-router-dom";
import { Logout } from "@mui/icons-material";
import axios from "axios";


export default  function  Nav({user , setUser}) {
  const navigation = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
 
 

      

function LogoutF(){
  localStorage.removeItem("token");
  setUser(null)
  navigation("/");
 
}



  return (
    <>
      <nav className="main1">
        <div className="left">
          <h2>BrainBoost</h2>
        </div>

        {/* Desktop Menu */}
        <div className="Mid">
         <a href="#hero">Careers</a>
<a href="#features">Features</a>
<a href="#about">Explore</a>

        </div>


<div className="rightNav">

   {user ? (
    <Link to="/profile" className="ProLink">
      <div className="RProfile">
        <h3>{user?.name}</h3>

        <div className="image">
          {user?.image ? (

    <img
      src={user.image}
      alt="Profile"
    />

  ) : (
 user?.name
      ? user.name
          .split(" ")
          .map(word => word[0])
          .join("")
          .toUpperCase()
      : "AJ"

  )}
        </div>
      </div>
    </Link>
  ) : (
    <>
      <Link to="/signup" className="Signup">
        Signup
      </Link>

      <Link to="/login" className="Login">
        Login
      </Link>
    </>
  )}

  

</div>



        {/* Hamburger */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>
      </nav>

      {/* Sidebar */}

   
      <div className={`sidebar ${menuOpen ? "active" : ""}`}>

        {!user ?(
          <>
        <div className="close" onClick={() => setMenuOpen(false)}>
          ✕
        </div>

        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>

        <Link to="/features" onClick={() => setMenuOpen(false)}>
          Features
        </Link>

        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>
<div className="buttonLS">
  <Link to="/Login"   className="SideLogin" >Login</Link>

       <Link to="SignUp" className="SideSignup">Sign Up</Link></div>
       
        
      </>
        ):(
      <>
        <Link to="/Profile" onClick={() => setMenuOpen(false)}>
          My Profile   
        </Link>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Dashboard
        </Link>
        <Link to="/MyNotes" onClick={() => setMenuOpen(false)}>
          My Notes
        </Link>
        <Link to="/aiCoach" onClick={() => setMenuOpen(false)}>
          AI Study coach
        </Link>
        <Link to="/quiz" onClick={() => setMenuOpen(false)}>
          Adaptive Quiz
        </Link>
        <Link to="/ai-coach/weakness" onClick={() => setMenuOpen(false)}>
          Weakness Detection

        </Link>
        <Link to="/interview" onClick={() => setMenuOpen(false)}>
          AI Mock Interview
        </Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>
          Study Planner
        </Link>
        <Link to="/ai-coach/progress" onClick={() => setMenuOpen(false)}>
         Progress
        </Link>
         <button onClick={LogoutF}>Log Out</button>
      
      </>
        )
      }
      </div>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </>
  );
}