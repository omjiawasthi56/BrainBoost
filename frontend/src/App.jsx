
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "../src/pages/Login.jsx";
import SignUp from "../src/pages/SignUp.jsx"

import Home from "../src/pages/Home";
import Profile from "../src/pages/Profile";
import { useState ,useEffect} from "react";
import axios from "axios";
import EditProfile from "../src/Component/EditProfile.jsx"
import NotesUpload from "../src/pages/Notes/NotesUpload.jsx"
import MyNotes from "../src/pages/Notes/myNotes.jsx"
import NoteViewer from "../src/pages/Notes/NoteViewer.jsx";


import Chatbot from "../src/Chatbot/components/Chatbot.jsx";

import QuizSetup from "../src/Quiz/QuizSetup.jsx"
import QuizPage from "../src/Quiz/QuizPage.jsx";
import QuizResult from "../src/Quiz/QuizResult.jsx";
import QuizChoice from "../src/Quiz/QuizChoice.jsx";

import InterviewSetup from "../src/Interview/InterviewSetup.jsx"
import InterviewPlay from "../src/Interview/InterviewPlay.jsx"
import InterviewResult from "../src/Interview/InterviewResult.jsx"

import Aicoachdashboard from "../src/AICoach/Aicoachdashboard.jsx"
import StudyPlan from "../src/AICoach/StudyPlan.jsx"
import AICoachChat from "../src/AICoach/AICoachChat.jsx"
import WeaknessDetection from "../src/AICoach/WeaknessDetection.jsx"

import ProgressTracking from "../src/ProgressTracking/ProgressTracking.jsx"


// import { useNavigate } from "react-router-dom";

function App() {
    // const navigate =useNavigate();

      const [user, setUser] = useState(null);
 
  
      const fetchUser = async () => {
          try {
  
              const token = localStorage.getItem("token");
  
              if (!token) return;
  
              const res = await axios.get(
                  "https://brainboost-backend-xh86.onrender.com/me",
                  {
                      headers: {
                          Authorization: `Bearer ${token}`
                      }
                  }
              );
  
              console.log(res.data)
              setUser(res.data);
  
          } catch (err) {
              console.log(err);
              localStorage.removeItem("token");
          }
      };
  
       
       const [countNotes,setCountNotes] =useState(0);
      
      const fetchNotesCount = async () => {
      
        try {
      
          const token =
            localStorage.getItem("token");
      
          const res = await axios.get(
            " https://brainboost-backend-xh86.onrender.com/notes/count",
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );
          // await fetchNotesCount();
      
      
          console.log(res.data.totalNotes);
          setCountNotes(
            res.data.totalNotes
          );
      
      
        } catch (err) {
          console.log(err);
        }
      
      };
      
      
      useEffect(()=>{
        if(user){
           fetchNotesCount();
          
        }
      },[user])
     
  
 

  useEffect(() => {
 fetchUser()
},[]);
     
  
  
  return (

    
        <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Home user={user} setUser={setUser}  countNotes={countNotes}  setCountNotes={setCountNotes}/>} />
        <Route path="/Login" element={<Login fetchUser={fetchUser} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/MyNotes" element={<MyNotes user={user} setCountNotes={setCountNotes} countNotes={countNotes} />} />
      



        <Route path="/Profile" element={
    user ? (
      <Profile user={user} setUser={setUser} countNotes={countNotes}  />
    ) : (
      <Navigate to="/" />
    )
  } />

      <Route path="/Profile/edit" element={<EditProfile
      user={user}
      setUser={setUser}
      fetchUser={fetchUser}/>} />
<Route path="/notes-upload"  element={<NotesUpload
user={user}
fetchNotesCount={fetchNotesCount}
/>}
/>      
      <Route  path="/workspace/:id" element={<Chatbot/>}></Route>


<Route
    path="/quiz"
    element={<QuizChoice />}
/>
<Route
    path="/quiz/setup"
    element={<QuizSetup/>}
/>

<Route
    path="/quiz/play"
    element={<QuizPage />}
/>

<Route
    path="/quiz/result"
    element={<QuizResult />}
/>


<Route 
path="/interview"
element={<InterviewSetup/>}
/>

<Route 
path="/interview/play"
element={<InterviewPlay/>}
/>

<Route 
path="/interview/result"
element={<InterviewResult/>}
/>
     

<Route 
path="/aiCoach"
element={<Aicoachdashboard/>}
/>

<Route
  path="/ai-coach/plan"
  element={<StudyPlan />}
/>

<Route
  path="/ai-coach/chat"
  element={<AICoachChat />}
/>


<Route
  path="/ai-coach/weakness"
  element={<WeaknessDetection />}
/>

<Route
  path="/ai-coach/progress"
  element={<ProgressTracking/>}
/>

<Route
  path="/notes/:id"
  element={<NoteViewer />}
/>

      </Routes>

 <ToastContainer
      position="top-right"
    autoClose={3000}
    hideProgressBar={false}
    newestOnTop
    closeOnClick
    pauseOnHover
    draggable
    theme="colored"
    />


    </BrowserRouter>



  )
  
}

export default App
