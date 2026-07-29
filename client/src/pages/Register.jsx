import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { register } from "../services/authService";

import "../styles/auth.css";



function Register(){


    const navigate = useNavigate();



    const [formData,setFormData] = useState({

        name:"",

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


            await register(formData);



            navigate("/login");



        }catch(error){


            console.log(
                error.response?.data || error.message
            );


            alert(
                error.response?.data?.message ||
                "Registration failed"
            );


        }


    };



    return(

        <div className="auth-container">


            <h1>
                Create Account
            </h1>



            <form onSubmit={handleSubmit}>


                <input

                    type="text"

                    name="name"

                    placeholder="Enter Name"

                    value={formData.name}

                    onChange={handleChange}

                    required

                />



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

                    Register

                </button>



            </form>



            <p>

                Already have an account?

                {" "}

                <Link to="/login">

                    Login

                </Link>


            </p>



        </div>

    );


}



export default Register;