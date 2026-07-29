import { useState } from "react";

import Navbar from "../components/Navbar";

import API from "../api/axios";

import "../styles/roadmap.css";



function Roadmap(){


    const [goal,setGoal] = useState("");

    const [roadmap,setRoadmap] = useState("");

    const [loading,setLoading] = useState(false);



    const generateRoadmap = async()=>{


        if(!goal.trim()) return;



        try{


            setLoading(true);



            const token = localStorage.getItem("token");



            const res = await API.post(

                "/chat",

                {

                    prompt:

                    `Create a learning roadmap for:

                    ${goal}

                    Keep it beginner friendly.

                    Include timeline, topics, projects and important skills.`

                },

                {

                    headers:{

                        Authorization:`Bearer ${token}`

                    }

                }

            );



            setRoadmap(

                res.data.chat.response

            );



        }

        catch(error){


            console.log(error);


            setRoadmap(

                "Failed to generate roadmap."

            );


        }

        finally{


            setLoading(false);


        }


    };





    return(


        <div className="layout">


            <Navbar />



            <div className="roadmap-container">



                <h1>

                    🛣️ AI Learning Roadmap

                </h1>



                <p>

                    Generate a personalized learning path with AI.

                </p>





                <div className="roadmap-input">


                    <input


                    type="text"


                    placeholder="Example: Become MERN Stack Developer"


                    value={goal}


                    onChange={(e)=>

                        setGoal(e.target.value)

                    }


                    />





                    <button onClick={generateRoadmap}>


                        Generate


                    </button>



                </div>





                {

                loading &&

                <div className="loading">

                    🤖 Creating roadmap...

                </div>

                }





                {

                roadmap &&


                <div className="roadmap-result">


                    {roadmap}


                </div>

                }



            </div>


        </div>


    );


}


export default Roadmap;