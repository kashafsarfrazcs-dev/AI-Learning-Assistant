import { useEffect, useState } from "react";

import ReactMarkdown from "react-markdown";

import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";

import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import Navbar from "../components/Navbar";

import API from "../api/axios";

import "../styles/history.css";



function History(){


    const [chats,setChats] = useState([]);



    useEffect(()=>{


        const fetchHistory = async()=>{


            try{


                const token = localStorage.getItem("token");



                const res = await API.get(

                    "/chat/history",

                    {

                        headers:{

                            Authorization:`Bearer ${token}`

                        }

                    }

                );



                setChats(res.data);



            }catch(error){


                console.log(error);


            }


        };



        fetchHistory();



    },[]);





    return(


        <div className="layout">


            <Navbar />



            <div className="history-container">



                <h1>

                    📜 Chat History

                </h1>



                {

                    chats.length===0 &&


                    <div className="empty-history">


                        No previous conversations found.


                    </div>


                }





                {

                    chats.map((chat,index)=>(



                        <div

                        className="history-card"

                        key={index}

                        >



                            <div className="date">


                                {new Date(chat.createdAt)

                                .toLocaleString()}


                            </div>





                            <h3>

                                👤 You

                            </h3>



                            <p className="question">


                                {chat.prompt}


                            </p>





                            <h3>

                                🤖 AI Tutor

                            </h3>





                            <div className="history-response">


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



                                        return !inline && match ? (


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



                                        ):(



                                            <code {...props}>


                                                {children}


                                            </code>


                                        );


                                    }



                                }}


                                >


                                    {chat.response}


                                </ReactMarkdown>



                            </div>



                        </div>


                    ))


                }



            </div>



        </div>


    );


}



export default History;