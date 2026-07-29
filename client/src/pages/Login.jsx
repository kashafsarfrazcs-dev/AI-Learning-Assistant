import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { login } from "../services/authService";

import "../styles/auth.css";



function Login(){


    const navigate = useNavigate();



    const [formData,setFormData] = useState({

        email:"",

        password:""

    });



    const handleChange = (e)=>{


        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });


    };



    const handleSubmit = async(e)=>{


        e.preventDefault();


        try{


            const data = await login(formData);



            localStorage.setItem(

                "token",

                data.token

            );



            navigate("/chat");



        }catch(error){


            console.log(
                error.response?.data || error.message
            );


            alert(
                error.response?.data?.message ||
                "Login failed"
            );


        }


    };



    return(

        <div className="auth-container">


            <h1>
                Login
            </h1>



            <form onSubmit={handleSubmit}>


                <input

                    type="email"

                    name="email"

                    placeholder="Enter Email"

                    value={formData.email}

                    onChange={handleChange}

                    required

                />



                <input

                    type="password"

                    name="password"

                    placeholder="Enter Password"

                    value={formData.password}

                    onChange={handleChange}

                    required

                />



                <button type="submit">

                    Login

                </button>



            </form>



            <p>

                Don't have an account?

                {" "}

                <Link to="/register">

                    Register

                </Link>


            </p>



        </div>

    );


}



export default Login;