import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


import Login from "./pages/Login";

import Register from "./pages/Register";

import Chat from "./pages/Chat";

import History from "./pages/History";

import Dashboard from "./pages/Dashboard";

import Roadmap from "./pages/Roadmap";

import Quiz from "./pages/Quiz";

import Notes from "./pages/Notes";



function App(){



    return(


        <BrowserRouter>



            <Routes>



                <Route

                path="/"

                element={

                    <Navigate to="/dashboard"/>

                }

                />





                <Route

                path="/login"

                element={<Login/>}

                />





                <Route

                path="/register"

                element={<Register/>}

                />





                <Route

                path="/dashboard"

                element={<Dashboard/>}

                />





                <Route

                path="/chat"

                element={<Chat/>}

                />





                <Route

                path="/history"

                element={<History/>}

                />





                <Route

                path="/roadmap"

                element={<Roadmap/>}

                />





                <Route

                path="/quiz"

                element={<Quiz/>}

                />





                <Route

                path="/notes"

                element={<Notes/>}

                />





            </Routes>



        </BrowserRouter>


    );


}


export default App;