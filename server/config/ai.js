const Groq = require("groq-sdk");


const aiClient = new Groq({

    apiKey: process.env.GROQ_API_KEY

});


module.exports = aiClient;