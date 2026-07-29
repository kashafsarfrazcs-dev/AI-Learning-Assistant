import { Link, useLocation, useNavigate } from "react-router-dom";

import "../styles/navbar.css";


function Navbar({clearChat}){


    const location = useLocation();

    const navigate = useNavigate();



    const logout = ()=>{


        localStorage.removeItem("token");


        navigate("/login");


    };





    const newChat = ()=>{


        if(clearChat){

            clearChat();

        }


        navigate("/chat");


    };





    return(


        <div className="sidebar">



            <div>


                <div className="logo">


                    🤖


                    <h2>

                        AI Tutor

                    </h2>


                </div>





                <button

                className="new-chat-btn"

                onClick={newChat}

                >

                    ➕ New Chat

                </button>







                <Link

                to="/dashboard"

                className={location.pathname==="/dashboard"?"active":""}

                >

                    🏠 Dashboard

                </Link>





                <Link

                to="/chat"

                className={location.pathname==="/chat"?"active":""}

                >

                    💬 AI Chat

                </Link>





                <Link

                to="/roadmap"

                className={location.pathname==="/roadmap"?"active":""}

                >

                    🛣 Roadmap

                </Link>





                <Link

                to="/quiz"

                className={location.pathname==="/quiz"?"active":""}

                >

                    🧠 Quiz Generator

                </Link>





                <Link

                to="/notes"

                className={location.pathname==="/notes"?"active":""}

                >

                    📝 Notes Generator

                </Link>





                <Link

                to="/history"

                className={location.pathname==="/history"?"active":""}

                >

                    📜 History

                </Link>



            </div>





            <button

            className="logout-btn"

            onClick={logout}

            >

                🚪 Logout

            </button>



        </div>


    );


}


export default Navbar;