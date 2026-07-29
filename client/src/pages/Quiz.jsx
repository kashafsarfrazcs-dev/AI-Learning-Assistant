import { useState } from "react";

import Navbar from "../components/Navbar";

import API from "../api/axios";

import "../styles/quiz.css";



function Quiz(){


    const [topic,setTopic] = useState("");

    const [quiz,setQuiz] = useState("");

    const [loading,setLoading] = useState(false);



    const generateQuiz = async()=>{


        if(!topic.trim()) return;



        try{


            setLoading(true);



            const token = localStorage.getItem("token");



            const res = await API.post(

                "/chat",

                {

                    prompt:

                    `Generate a beginner friendly quiz about ${topic}.

                    Create 5 multiple choice questions.

                    Include 4 options.

                    Mention correct answer and short explanation.

                    Use Markdown format.`

                },

                {

                    headers:{

                        Authorization:`Bearer ${token}`

                    }

                }

            );



            setQuiz(

                res.data.chat.response

            );



        }

        catch(error){


            console.log(error);



            setQuiz(

                "Failed to generate quiz."

            );


        }

        finally{


            setLoading(false);


        }


    };





    return(


        <div className="layout">


            <Navbar />



            <div className="quiz-container">



                <h1>

                    🧠 AI Quiz Generator

                </h1>



                <p>

                    Test your knowledge with AI generated quizzes.

                </p>





                <div className="quiz-input">


                    <input


                    type="text"


                    placeholder="Example: React Hooks"


                    value={topic}


                    onChange={(e)=>

                        setTopic(e.target.value)

                    }


                    />





                    <button onClick={generateQuiz}>


                        Generate Quiz


                    </button>



                </div>





                {

                loading &&


                <div className="loading">

                    🤖 Creating quiz...

                </div>


                }





                {

                quiz &&


                <div className="quiz-result">


                    {quiz}


                </div>


                }



            </div>



        </div>


    );


}



export default Quiz;