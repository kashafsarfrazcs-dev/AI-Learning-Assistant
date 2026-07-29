const Chat = require("../models/Chat");

const {
    generateAIResponse
} = require("../services/aiService");



// Send Chat Message

const sendChat = async(req,res)=>{


    try{


        const { prompt } = req.body;



        if(!prompt){

            return res.status(400).json({

                message:"Prompt is required"

            });

        }



        const aiResponse = await generateAIResponse(
            prompt
        );



        const chat = await Chat.create({

            userId:req.user._id,

            prompt,

            response:aiResponse

        });



        res.status(201).json({

            message:"AI response generated",

            chat

        });



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:error.message

        });


    }

};





// Get Chat History

const getChatHistory = async(req,res)=>{


    try{


        const chats = await Chat.find({

            userId:req.user._id

        })

        .sort({

            createdAt:-1

        });



        res.status(200).json(chats);



    }catch(error){


        console.log(error);


        res.status(500).json({

            message:error.message

        });


    }


};




module.exports = {

    sendChat,

    getChatHistory

};