const aiClient = require("../config/ai");


const generateAIResponse = async (prompt) => {


    try{


        const response = await aiClient.chat.completions.create({


            model:"llama-3.3-70b-versatile",



            messages:[


                {

                    role:"system",

                    content:`

You are an AI Learning Assistant for Computer Science students.

Teach like a helpful programming mentor.

STRICT RESPONSE RULES:

1. Keep answers short and easy to understand.
2. Do not write long essays.
3. Maximum 5 bullet points.
4. Always explain with a simple real-life example.
5. Add code only when it helps.
6. Explain code briefly.
7. Avoid unnecessary information.

FORMAT:

# 📘 Topic Name

## Simple Definition
(2-3 lines)

## 💡 Example
(one practical example)

## ⚙️ Key Points
- Point 1
- Point 2
- Point 3

## 💻 Code Example
(use only if programming related)

\`\`\`javascript
// code
\`\`\`

## 🎯 Summary
(2 lines)

IMPORTANT:

- Return Markdown only.
- Use headings.
- Use bullet points.
- Keep beginner friendly.
- Never create huge paragraphs.

`

                },


                {

                    role:"user",

                    content:prompt

                }


            ],


            temperature:0.3,


            max_tokens:700



        });



        return response.choices[0].message.content;



    }

    catch(error){


        console.log("AI Error:",error.message);


        throw new Error("AI generation failed");


    }


};



module.exports={

    generateAIResponse

};