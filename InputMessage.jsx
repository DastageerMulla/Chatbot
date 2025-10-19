import React, { useState } from 'react'
import "./InputMessage.css"

function InputMessage({chatMessages,setChatMessages}) {

  const [inputText, setInputText]=useState('');

  function saveInputText(event){
    setInputText(event.target.value);
  }

  function sendMessage(){
     const newChatMessages=[
        ...chatMessages,
        {
          message:inputText,
          sender:'user',
          id:crypto.randomUUID()
        }
      ];

      setChatMessages(newChatMessages);

      const response=Chatbot.getResponse(inputText);
      setChatMessages([
        ...newChatMessages,
        {
          message:response,
          sender:'robot',
          id:crypto.randomUUID()
        }
      ]);
      

      setInputText('');
    
  }
  return (
    <>
    <input type="text" placeholder="Ask me Something" size="50" onChange={saveInputText} value={inputText} />
    <button onClick={sendMessage}>Send</button>
    </>
  )
}

export default InputMessage