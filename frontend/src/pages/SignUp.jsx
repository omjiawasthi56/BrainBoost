import "./SignUp.css"
import Login from "../pages/Login"
import { Link } from "react-router-dom";
import { useState } from "react";
import axios  from "axios"
import { useNavigate } from "react-router-dom";


export default function SignUp(){
const navigation = useNavigate();
     const [formData, setFormData] = useState({
        image:"",
        name:"",
    email: "",
    password: "",
    conPass:""
  });
   let [warning,setWarning] =useState("");
   let [userWarning,setUserWarning] =useState("");
   


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        " https://brainboost-backend-xh86.onrender.com/Signup",
        formData
      );
   if(!res.data.isExist){
     
     if(res.data.key){
       navigation("/Login")
     }
     else{
       setWarning("Password are MisMatch");
     }
    
   }
   else {
    setUserWarning("User is alrady exist ");
   }

    setTimeout(() => {
    setWarning("");
    setUserWarning("");
  }, 2000);



      console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  };

    return (
        <>
        


    <div className="Signcontainer">

        <div className="logo">
            <h1>BrainBoost</h1>
        </div>

        <p className="description">
            Only email registration is supported in your region.
            One Brain Boost account is all you need to access
            all Brain Boost services.
        </p>

        <form  onSubmit={handleSubmit}>


              <div className="input-box code-box">

                <input type="text"   name="image"  placeholder="Enter Image URL" onChange={handleChange}  />
            </div>
            <div className="input-box">
                <input type="text" placeholder="enter Name"  name="name" onChange={handleChange}/>
            </div>
            <div className="input-box">
                <input type="email" placeholder="Email address"  name="email" onChange={handleChange}/>
            </div>

            <div className="input-box password-box">
                <input type="password" placeholder="Password"  name="password" onChange={handleChange}/>
               
            </div>

            <div className="input-box password-box">
                <input type="password" placeholder="Confirm password" name="conPass" onChange={handleChange}/>
              
            </div>
             <div className="Warning">
    

     {(userWarning || warning) && (
  <p>{userWarning || warning}</p>
)}
             </div>

        

            <p className="terms">
                By signing up, you consent to Brain Boost's
                <a href="#">Terms of Use</a>
                and
                <a href="#">Privacy Policy</a>.
            </p>    

            <button className="signup-btn">
                Sign up
            </button>

         <Link to="/Login"  className="LoginBtn">Log in</Link>

        </form>

        <div className="Signfooter">
            @omji_awasthi11  :
            Contact us
        </div>

    </div>

        
        </>
    )
}