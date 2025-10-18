import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';
import '../App.css';
import { FaPaperPlane } from 'react-icons/fa';
import SocketIOClient from 'socket.io-client';

const ChatPage = () => {
  const { username } = useParams();
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([]);
  const [socket, setSocket] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const newSocket = SocketIOClient('http://localhost:3000');
    setSocket(newSocket);
    newSocket.on('chat', (chatMessage) => {
      setChats((prevChats) => [...prevChats, chatMessage]);
    });

    return () => {
      newSocket.close();
    };
  }, [setSocket]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      socket.emit('chat', { sender: username, message, timestamp });
      setMessage('');
    }
  };

  return (
    <main>
      <Header showLogout={true} />
      <div className='chat-container'>
        {chats.map((chat, index) => (
          <div key={index} className={chat.sender === username ? 'my-chat' : 'notmy-chat'}>
            <p>
              <span className='user'>{chat.sender === username ? `You: ${username}` : `User: ${chat.sender}`}</span>
              <span className='msg'>{chat.message}</span>
              <span className='timestamp'>{chat.timestamp}</span>
            </p>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      
      <div className='chatbox-container'>
        <div className='chatbox'>
          <form onSubmit={handleSubmit}>
            <div className='input-button-container'>
              <input
                type='text'
                placeholder='Enter a new message'
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <button type='submit'>
                <FaPaperPlane />
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};

export default ChatPage;
