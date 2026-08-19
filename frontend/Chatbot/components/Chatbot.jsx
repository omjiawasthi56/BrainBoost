import { useState , useEffect } from "react";
import { toast } from "react-toastify";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import EmptyScreen from "../components/EmptyScreen";
import ChatMessages from "../components/ChatMessages";
import ChatInput from "../components//ChatInput";

import axios from "axios";
import "../Css/ChatBot.css";

export default function Chatbot() {
const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [messages, setMessages] = useState([]);

  const [isTyping, setIsTyping] = useState(false);

  const [chats, setChats] = useState(() => {

    const saved = localStorage.getItem("brainboost_chats");

    return saved ? JSON.parse(saved) : [];

});

  const [activeChat, setActiveChat] = useState(null);

const handleSend = async (text) => {

    let currentChatId = activeChat;
  

    // Agar koi active chat nahi hai to nayi chat banao
    if (!currentChatId) {

        currentChatId = Date.now();

        const newChat = {
            id: currentChatId,
            title: text.slice(0, 30),
            messages: []
        };

        setChats(prev => [newChat, ...prev]);

        setActiveChat(currentChatId);
    }

    const userMessage = {
        id: Date.now() + 1,
        sender: "user",
        text,
        timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);

    setChats(prev =>
        prev.map(chat =>
            chat.id === currentChatId
                ? {
                    ...chat,
                    title:
                        chat.messages.length === 0
                            ? text.slice(0, 30)
                            : chat.title,
                    messages: updatedMessages
                }
                : chat
        )
    );

    setIsTyping(true);

 
try {


const token = localStorage.getItem("token");


const res = await axios.post(

" https://brainboost-backend-xh86.onrender.com/chat",

{
 message:text,

 history:messages
},

{
 headers:{
 Authorization:`Bearer ${token}`
 }
}

);



const botMessage = {

id:Date.now()+2,

sender:"bot",

text:res.data.reply,

timestamp:new Date().toLocaleTimeString([],{
hour:"2-digit",
minute:"2-digit"
})

};



const finalMessages=[
...updatedMessages,
botMessage
];


setMessages(finalMessages);



setChats(prev=>

prev.map(chat=>

chat.id===currentChatId

?

{
...chat,
messages:finalMessages
}

:
chat

)

);



setIsTyping(false);



}

catch(error){

console.log(error);

setIsTyping(false);


if (error.response?.status === 429) {

        toast.error("🚫 You have reached your AI request limit.", {
            position: "top-right",
            autoClose: 3000,
        });

        return;
    }

    toast.error(
        error.response?.data?.message || "Something went wrong!",
        {
            position: "top-right",
            autoClose: 3000,
        }
    );

}

};

  const handleNewChat = () => {

   const newChat = {
        id: Date.now(),
        title: "New Chat",
        messages: []
    };

    setChats(prev => [newChat, ...prev]);

    setActiveChat(newChat.id);

    setMessages([]);

  };

  const handleDeleteChat = (id) => {

    const updatedChats = chats.filter(chat => chat.id !== id);

    setChats(updatedChats);

    if (activeChat === id) {

        if (updatedChats.length > 0) {

            setActiveChat(updatedChats[0].id);

            setMessages(updatedChats[0].messages || []);

        } else {

            setActiveChat(null);

            setMessages([]);

        }

    }

};

  useEffect(() => {

    const current = chats.find(c => c.id === activeChat);

    if(current){

        setMessages(current.messages);

    }

},[activeChat,chats]);

useEffect(() => {

    localStorage.setItem(
        "brainboost_chats",
        JSON.stringify(chats)
    );

}, [chats]);

useEffect(() => {

    if(activeChat){

        localStorage.setItem(
            "brainboost_active",
            activeChat
        );

    }

}, [activeChat]);


useEffect(() => {

    if(chats.length===0){

        setMessages([]);

        return;

    }

    const current = chats.find(
        c => c.id == activeChat
    );

    if(current){

        setMessages(current.messages);

    }

}, [activeChat, chats]);
  return (

     
    <div className="chatbot-layout">
   
      <Sidebar

     isOpen={isSidebarOpen}
    chats={chats}
    activeChat={activeChat}
    onSelectChat={setActiveChat}
    onNewChat={handleNewChat}
    onDeleteChat={handleDeleteChat}
      />

      <div className={`chatbot ${isSidebarOpen ? "" : "expand"}`}>

        <Header

             toggleSidebar={() =>
        setIsSidebarOpen(prev => !prev)
    }
    onNewChat={handleNewChat}
        />

        <main className="chat-body">

          {

            messages.length === 0

              ?

              <EmptyScreen />

              :

              <ChatMessages

                messages={messages}

                isTyping={isTyping}

              />

          }

        </main>

        <ChatInput

          onSend={handleSend}

          isTyping={isTyping}

        />

      </div>

    </div>

  );

}