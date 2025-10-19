import React, { useState } from "react";
import ChatMessages from "./ChatMessage";
import "./ChatMessage.css"

function ChatMessagess({chatMessages}){

  return(
    <>
    {/* <button onClick={sendMessage}>Send Message</button> */}
    {chatMessages.map((chatMessage)=>{
    return(
      <ChatMessages
      message={chatMessage.message}
      sender={chatMessage.sender}
      key={chatMessage.id}
      />
        )
    }
)
}
</>
)
}

export default ChatMessagess