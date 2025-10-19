import React, { useState } from 'react';
import './App.css'
import "./Components/ChatMessage.css"
import InputMessage from './Components/InputMessage'
import ChatMessages from './Components/ChatMessage'
import ChatMessagess from './Components/ChatMessages'

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message:"Hello chatbot",
      sender:"user",
      id:"1"
    },
    {
      message:"Hello How can I help you?",
      sender:"robot",
      id:"2"
    },
    {
      message:"Can you get me today's date?",
      sender:"user",
      id:"3"
    },
    {
      message:"Today is September 27",
      sender:"robot",
      id:"4"
    }
  ]);

  return (
    <>
      <InputMessage chatMessages={chatMessages} setChatMessages={setChatMessages}/>
      <ChatMessagess chatMessages={chatMessages} />
    </>
  )
}

export default App;
