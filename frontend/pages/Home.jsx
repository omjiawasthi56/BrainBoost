
import { Link } from "react-router-dom"
import { useEffect, useState } from "react";

import axios from "axios";
import "../pages/Home.css"
import Nav from "../Component/Nav"
import Hero from "../Component/Hero";
import Features from "../Component/Features";
import Comparison from "../Component/Comparison";
import Trust from "../Component/Trust";
import Start from "../Component/Start";
import Footer from "../Component/Footer";


export default function Home({user ,setUser,countNotes,setCountNotes}){


     return (
<>
<div className="App">
<div className="Nav">
     <Nav user={user} setUser={setUser} setCountNotes={setCountNotes}/>
</div>

<section id="hero" >
  <Hero user={user} countNotes={countNotes}/>
</section>

<section id="features" >
  <Features user={user} />
</section>

<section id="comparison">
  <Comparison />
</section>




<div className="Footer">
  <Footer/>
</div>
</div>




</>

     )}