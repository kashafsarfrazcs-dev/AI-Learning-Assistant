import { useState } from "react";

import Navbar from "../components/Navbar";

import API from "../api/axios";

import "../styles/notes.css";



function Notes(){


    const [topic,setTopic] = useState("");

    const [notes,setNotes] = useState("");

    const [loading,setLoading] = useState(false);



    const generateNotes = async()=>{


        if(!topic.trim()) return;



        try{


            setLoading(true);



            const token = localStorage.getItem("token");



            const res = await API.post(

                "/chat",

                {

                    prompt:

                    `Create clean study notes about ${topic}.

                    Make beginner friendly notes.

                    Include:

                    - Definition

                    - Important concepts

                    - Examples

                    - Code example if programming related

                    - Summary

                    Use Markdown format.`

                },

                {

                    headers:{

                        Authorization:`Bearer ${token}`

                    }

                }

            );



            setNotes(

                res.data.chat.response

            );



        }

        catch(error){


            console.log(error);



            setNotes(

                "Failed to generate notes."

            );


        }

        finally{


            setLoading(false);


        }


    };





    return(


        <div className="layout">


            <Navbar />



            <div className="notes-container">



                <h1>

                    📝 AI Notes Generator

                </h1>



                <p>

                    Convert any topic into organized study notes.

                </p>





                <div className="notes-input">


                    <input


                    type="text"


                    placeholder="Example: Database Normalization"


                    value={topic}


                    onChange={(e)=>

                        setTopic(e.target.value)

                    }


                    />





                    <button onClick={generateNotes}>


                        Generate Notes


                    </button>



                </div>





                {

                loading &&


                <div className="loading">

                    🤖 Creating notes...

                </div>


                }





                {

                notes &&


                <div className="notes-result">


                    {notes}


                </div>


                }



            </div>


        </div>


    );


}


export default Notes;