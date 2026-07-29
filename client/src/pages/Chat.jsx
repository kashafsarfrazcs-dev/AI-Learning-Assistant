import { useEffect, useRef, useState } from "react";

import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";


import Navbar from "../components/Navbar";

import { sendChatMessage } from "../services/chatService";

import "../styles/chat.css";



function Chat(){


    const [prompt,setPrompt] = useState("");

    const [messages,setMessages] = useState([]);

    const [loading,setLoading] = useState(false);


    const chatEndRef = useRef(null);



    useEffect(()=>{


        chatEndRef.current?.scrollIntoView({

            behavior:"smooth"

        });


    },[messages]);





    const clearChat = ()=>{


        setMessages([]);


    };





    const typeAIResponse = (text)=>{


        let index = 0;



        setMessages((prev)=>[

            ...prev,

            {

                role:"ai",

                text:""

            }

        ]);



        const interval = setInterval(()=>{


            setMessages((prev)=>{


                const updated = [...prev];


                updated[updated.length-1].text =

                text.slice(0,index);



                return updated;


            });



            index++;



            if(index > text.length){


                clearInterval(interval);


            }


        },15);


    };





    const handleSubmit = async(e)=>{


        e.preventDefault();



        if(!prompt.trim()) return;



        const question = prompt;



        setMessages((prev)=>[

            ...prev,

            {

                role:"user",

                text:question

            }

        ]);



        setPrompt("");

        setLoading(true);



        try{


            const data = await sendChatMessage(question);



            typeAIResponse(

                data.chat.response

            );


        }

        catch(error){


            console.log(error);



            typeAIResponse(

                "❌ AI response failed. Please try again."

            );


        }

        finally{


            setLoading(false);


        }


    };
        return(

        <div className="layout">


            <Navbar clearChat={clearChat}/>



            <div className="main-content">



                <div className="chat-header">


                    <h1>

                        🤖 AI Learning Assistant

                    </h1>


                    <p>

                        Learn Programming • MERN • AI • Computer Science

                    </p>


                </div>





                <div className="chat-box">



                    {

                    messages.length===0 &&


                    <div className="welcome">


                        <h2>

                            👋 Welcome Student

                        </h2>


                        <p>

                            Ask anything and start learning.

                        </p>


                    </div>

                    }





                    {

                    messages.map((msg,index)=>(



                        <div

                        key={index}

                        className={`message ${msg.role}`}

                        >



                            <div className="avatar">


                                {

                                msg.role==="user"

                                ? "👤"

                                : "🤖"

                                }


                            </div>





                            <div className="message-content">



                                <strong>


                                    {

                                    msg.role==="user"

                                    ? "You"

                                    : "AI Tutor"

                                    }


                                </strong>





                                <div className="ai-response">



                                    {

                                    msg.role==="ai" ?



                                    (

                                    <ReactMarkdown


                                    remarkPlugins={[remarkGfm]}


                                    components={{



                                        code({

                                            inline,

                                            className,

                                            children,

                                            ...props

                                        }){


                                            const match =

                                            /language-(\w+)/.exec(

                                                className || ""

                                            );



                                            return !inline && match ?



                                            (



                                                <SyntaxHighlighter


                                                style={oneDark}


                                                language={match[1]}


                                                PreTag="div"


                                                {...props}

                                                >


                                                    {

                                                    String(children)

                                                    .replace(/\n$/,"")

                                                    }


                                                </SyntaxHighlighter>



                                            )



                                            :



                                            (



                                                <code {...props}>


                                                    {children}


                                                </code>



                                            );


                                        }


                                    }}


                                    >


                                        {msg.text}


                                    </ReactMarkdown>



                                    )



                                    :



                                    (

                                        <p>

                                            {msg.text}

                                        </p>

                                    )

                                    }



                                </div>



                            </div>



                        </div>



                    ))

                    }







                    {

                    loading &&


                    <div className="message ai">


                        <div className="avatar">

                            🤖

                        </div>



                        <div className="message-content">


                            <strong>

                                AI Tutor

                            </strong>


                            <p>

                                Thinking...

                            </p>


                        </div>


                    </div>


                    }





                    <div ref={chatEndRef}></div>



                </div>







                <form

                className="chat-input"

                onSubmit={handleSubmit}

                >



                    <input


                    type="text"


                    placeholder="Ask anything about programming..."


                    value={prompt}


                    onChange={(e)=>

                        setPrompt(e.target.value)

                    }


                    />





                    <button type="submit">


                        Send ➜


                    </button>



                </form>



            </div>



        </div>


    );


}



export default Chat;