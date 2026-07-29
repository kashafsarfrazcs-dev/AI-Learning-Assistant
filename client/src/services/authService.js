import API from "../api/axios";



// Register API

const register = async (userData) => {


    const response = await API.post(

        "/auth/register",

        userData

    );


    return response.data;


};




// Login API

const login = async (userData) => {


    const response = await API.post(

        "/auth/login",

        userData

    );


    return response.data;


};



export {

    register,

    login

};