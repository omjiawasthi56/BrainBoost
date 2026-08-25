import "./Login.css"
import SignUp from "../pages/SignUp"
import { Link } from "react-router-dom";
import { useState } from "react";
import { Email } from "@mui/icons-material";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function Login( {fetchUser}){

    let [Data,setData] =useState({
        email:"",
        password:""
        
    })
    let [warning,setWarning] =useState("");
    
    const navigation = useNavigate();
function handleChange(e){
setData({
    ...Data,
    [e.target.name]:e.target.value
})

}
let  handleSubmit= async(e)=>{
    e.preventDefault();
try{
const res =await axios.post(
    " https://brainboost-backend-xh86.onrender.com/Login",
    Data
)

localStorage.setItem("token",res.data.token);

 const showWarning = () => {
  setWarning("Invalid Email or Password");

  setTimeout(() => {
    setWarning("");
  }, 4000);
 }
  
console.log(res.data);

  if (res.data.islogin) {
 await fetchUser();

navigation("/");
    } else {

        showWarning();
      // 4 seconds
}
    
  }


catch(e){
console.log(e);
}



}


      return (
        <div id="MainBody">

    <div className="Logincontainer">

        <div className="logo">
            <h1>BrainBoost</h1>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>

            <div className="input-box">
                <input type="text" placeholder="Phone number / email address"  name="email" onChange={handleChange} />
            </div>

            <div className="input-box password-box">
                <input type="password" placeholder="Password" name="password" value={Data.password} onChange={handleChange} />
                <div className="Warning">
             {warning && <p>{warning}</p>}</div>
             
            </div>

            <p className="terms">
                By signing up or logging in, you consent to BrainBoost's  
                <a href="#">Terms of Use</a> and
                <a href="#">Privacy Policy</a>.
            </p>

            <div className="links">
                <a href="#">Forgot password?</a>
              <Link to="/Signup">Sign up</Link>
            </div>

            <button type="submit">Log in</button>

            <div className="social-login">
                <a href="#">Log in with Google</a>
                <span>|</span>
                <a href="#">Login with Apple</a>
            </div>

        </form>

        <div className="Logfooter">
            Contact us
            <br />
            @Omji_awasthi11
        </div>

    </div>


       </div>
    )
}