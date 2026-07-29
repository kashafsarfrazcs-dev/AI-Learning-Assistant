const express = require("express");

const router = express.Router();


const protect = require("../middleware/authMiddleware");


const {

    sendChat,

    getChatHistory

} = require("../controllers/chatController");




// Send AI Message

router.post(

    "/",

    protect,

    sendChat

);




// Get Previous Chats

router.get(

    "/history",

    protect,

    getChatHistory

);



module.exports = router;