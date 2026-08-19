import "../Component/EditProfile.css"
import { useState ,useEffect} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import SignUp from "../pages/SignUp";


export default function EditProfile({fetchUser,user}){
    const navigation = useNavigate();

   
const [formData, setFormData]=useState({
     image: user?.image || "",
  name: user?.name || "",
  email: user?.email || "",
  Bio: user?.Bio || ""
})
 
useEffect(() => {
  if (user) {
    setFormData({
      image: user.image || "",
      name: user.name || "",
      email: user.email || "",
      Bio: user.Bio || ""
    });
  }
}, [user]);
   



const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
   

    const handleSubmit = async (e) => {

    e.preventDefault();

    try{

        const token =localStorage.getItem("token");
        const res = await axios.put(
            " https://brainboost-backend-xh86.onrender.com/update-profile",
           formData,
         {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
        );
        
          await fetchUser();
  navigation("/Profile")

    }catch(err){
        console.log(err)
    }
    };
    return(<>
        


    <div className="Signcontainer">

        <div className="logo">
            <h1>BrainBoost</h1>
        </div>

        <p className="description">
            Update your BrainBoost profile information.
        </p>

        <form  onSubmit={handleSubmit}>

            <div className="input-box code-box">

                <input type="text" name="image"  placeholder="Enter Image URL" onChange={handleChange} value={formData.iamge} />
            </div>
            <div className="input-box">
                <input type="text" placeholder="enter new Name"  name="name" onChange={handleChange} value={formData.name}/>
            </div>
            <div className="input-box">
                <input type="email" placeholder="new Email address"  name="email" onChange={handleChange} value={formData.email}/>
            </div>

            <div className="input-box">
                <input type="text" placeholder="Bio"  name="Bio" onChange={handleChange} value={formData.Bio}/>
            </div>
           
            <button className="EditSave-btn">
                Save Change
            </button>
            <button className="EditCencel-btn" onClick={()=>{navigation("/Profile")}}>
              Cencel
            </button>

        

        </form>

        <div className="Signfooter">
            @omji_awasthi11  :
            Contact us
        </div>

    </div>

        
        </>)
}