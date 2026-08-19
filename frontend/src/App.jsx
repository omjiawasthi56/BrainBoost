
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Login from "/pages/Login";
import SignUp from "/pages/SignUp"

import Home from "/pages/Home";
import Profile from "../pages/Profile";
import { useState ,useEffect} from "react";
import axios from "axios";
import EditProfile from "../Component/EditProfile";
import NotesUpload from "../pages/Notes/NotesUpload"
import MyNotes from "../pages/Notes/myNotes"
import NoteViewer from "../pages/Notes/NoteViewer";


import Chatbot from "../Chatbot/components/Chatbot";

import QuizSetup from "../Quiz/QuizSetup";
import QuizPage from "../Quiz/QuizPage";
import QuizResult from "../Quiz/QuizResult";
import QuizChoice from "../Quiz/QuizChoice";

import InterviewSetup from "../Interview/InterviewSetup"
import InterviewPlay from "../Interview/InterviewPlay"
import InterviewResult from "../Interview/InterviewResult"

import Aicoachdashboard from "../AICoach/Aicoachdashboard"
import StudyPlan from "../AICoach/StudyPlan"
import AICoachChat from "../AICoach/AICoachChat"
import WeaknessDetection from "../AICoach/WeaknessDetection"

import ProgressTracking from "../ProgressTracking/ProgressTracking"


// import { useNavigate } from "react-router-dom";

function App() {
    // const navigate =useNavigate();

      const [user, setUser] = useState(null);
 
  
      const fetchUser = async () => {
          try {
  
              const token = localStorage.getItem("token");
  
              if (!token) return;
  
              const res = await axios.get(
                  "http:// https:/brainboost-backend-xh86.onrender.com/me",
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
