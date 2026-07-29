import API from "../api/axios";



const sendChatMessage = async(prompt)=>{


    const token = localStorage.getItem(
        "token"
    );



    const response = await API.post(

        "/chat",

        {
            prompt
        },

        {
            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );



    return response.data;


};



export {

    sendChatMessage

};