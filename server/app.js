const express = require("express");

const cors = require("cors");


// Routes
const authRoutes = require("./routes/authRoutes");
const chatRoutes = require("./routes/chatRoutes");



const app = express();



// Middleware

app.use(
    cors({
        origin:"http://localhost:5173",
        credentials:true
    })
);


app.use(express.json());



// Test Route

app.get("/", (req,res)=>{

    res.send("AI Learning Assistant API Running");

});



// API Routes

app.use(
    "/api/auth",
    authRoutes
);


app.use(
    "/api/chat",
    chatRoutes
);



// Error Handler

app.use((err,req,res,next)=>{


    console.log(err);


    res.status(500).json({

        message:"Something went wrong"

    });


});



module.exports = app;