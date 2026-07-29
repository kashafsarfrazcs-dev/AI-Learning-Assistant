import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import "../styles/dashboard.css";


function Dashboard(){


    return(

        <div className="layout">


            <Navbar />



            <div className="dashboard-container">


                <h1>

                    🚀 AI Learning Dashboard

                </h1>



                <p className="subtitle">

                    Learn smarter with your personal AI tutor.

                </p>





                <div className="feature-grid">



                    <Link to="/chat" className="feature-card">


                        <div>

                            💬

                        </div>


                        <h2>

                            AI Chat Assistant

                        </h2>


                        <p>

                            Ask programming and CS questions.

                        </p>


                    </Link>





                    <Link to="/roadmap" className="feature-card">


                        <div>

                            🛣️

                        </div>


                        <h2>

                            Learning Roadmap

                        </h2>


                        <p>

                            Generate a step-by-step learning path.

                        </p>


                    </Link>





                    <Link to="/quiz" className="feature-card">


                        <div>

                            🧠

                        </div>


                        <h2>

                            AI Quiz Generator

                        </h2>


                        <p>

                            Practice concepts with AI quizzes.

                        </p>


                    </Link>





                    <Link to="/notes" className="feature-card">


                        <div>

                            📝

                        </div>


                        <h2>

                            AI Notes Generator

                        </h2>


                        <p>

                            Convert topics into clean notes.

                        </p>


                    </Link>



                </div>



            </div>



        </div>

    );

}


export default Dashboard;