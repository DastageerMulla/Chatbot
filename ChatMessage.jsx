import React from 'react';
import './ChatMessage.css';

function ChatMessages({ message, sender }) {
  return (
    <div className={`message-wrapper ${sender}`}>
      {sender === 'robot' && (
        <img src="/robot.png" alt="robot" className="avatar" />
      )}

      <div className={`message-bubble ${sender}`}>{message}</div>

      {sender === 'user' && (
        <img src="/user.png" alt="user" className="avatar" />
      )}
    </div>
  );
}

export default ChatMessages;
