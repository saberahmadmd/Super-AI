import React, { useState, useEffect } from 'react';
import './ChatArea.css';
import { IoIosArrowForward } from 'react-icons/io';
import { BsChatDots, BsPaperclip, BsImage } from 'react-icons/bs';
import { AiOutlineSend, AiOutlineMenu, AiFillFileText, AiFillPieChart, AiOutlineRise } from 'react-icons/ai';
import { sendMessage } from '../../api/gemini';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
};

const ChatHeader = ({ createNewChat, toggleSidebar, isSidebarOpen, selectedModel, setSelectedModel, availableModels }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleModelSelect = (model) => {
    setSelectedModel(model);
    setIsDropdownOpen(false);
  };

  return (
    <div className="chat-header">
      <button
        className="sidebar-toggle-btn"
        onClick={toggleSidebar}
        title={isSidebarOpen ? "Hide Sidebar" : "Show Sidebar"}
      >
        <AiOutlineMenu size={24} />
      </button>
      <div className="chat-header-controls">
        <div className="model-dropdown-container">
          <button className="model-info" onClick={() => setIsDropdownOpen(prev => !prev)} title="Select AI Model">
            <BsChatDots size={18} />
            <span className="model-name">{selectedModel.name}</span>
            <IoIosArrowForward size={14} className={`model-arrow ${isDropdownOpen ? 'rotated' : ''}`} />
          </button>

          {isDropdownOpen && (
            <div className="model-dropdown-menu">
              {availableModels.map(model => (
                <div
                  key={model.id}
                  className={`dropdown-item ${model.id === selectedModel.id ? 'active-model' : ''}`}
                  onClick={() => handleModelSelect(model)}
                >
                  {model.name}
                </div>
              ))}
            </div>
          )}
        </div>
        <button className="new-chat-btn" onClick={createNewChat}>+ New Chat</button>
      </div>
    </div>
  );
};

const PromptCard = ({ icon: Icon, color, title, description, onClick }) => {
  const fullPrompt = `${title} ${description}`;

  return (
    <div className="prompt-card" onClick={() => onClick(fullPrompt)}>
      <div className="card-icon" style={{ backgroundColor: color }}>
        <Icon size={24} color="#fff" />
      </div>
      <div className="card-text">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
};

const ChatArea = ({ user, activeChat, setChatHistory, createNewChat, toggleSidebar, isSidebarOpen }) => {
  const [greeting, setGreeting] = useState(getGreeting());
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  const availableModels = [
    { id: 'flash', name: 'SuperAI Flash', description: 'Fast and versatile (gemini-2.5-flash)' },
    { id: 'pro', name: 'SuperAI Pro', description: 'Advanced reasoning (gemini-2.5-pro)' },
    { id: 'one', name: 'SuperAI 1.0', description: 'Classic Model (gemini-1.0-pro)' },
  ];
  const [selectedModel, setSelectedModel] = useState(availableModels[0]);

  useEffect(() => {
    const timer = setInterval(() => setGreeting(getGreeting()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const chatContent = document.querySelector('.chat-content');
    if (chatContent) {
      chatContent.scrollTop = chatContent.scrollHeight;
    }
  }, [activeChat?.messages.length]);

  const handleSendMessage = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    const userMessage = (e?.target?.value || input).trim();
    if (!userMessage || !activeChat || isSending) return;

    setInput('');
    setIsSending(true);

    const activeChatId = activeChat.id;
    const geminiSession = activeChat.geminiChatSession;
    const isFirstMessage = activeChat.messages.length === 0;

    const newUserMessage = { role: 'user', text: userMessage };
    setChatHistory(prevHistory => prevHistory.map(chat =>
      chat.id === activeChatId
        ? { ...chat, messages: [...chat.messages, newUserMessage] }
        : chat
    ));

    const newModelMessage = { role: 'model', text: '', isStreaming: true };
    setChatHistory(prevHistory => prevHistory.map(chat =>
      chat.id === activeChatId
        ? { ...chat, messages: [...chat.messages, newModelMessage] }
        : chat
    ));

    try {
      const responseStream = sendMessage(geminiSession, userMessage);
      let fullResponseText = '';

      for await (const chunk of responseStream) {
        fullResponseText += chunk;
        setChatHistory(prevHistory => prevHistory.map(chat => {
          if (chat.id === activeChatId) {
            const updatedMessages = [...chat.messages];
            updatedMessages[updatedMessages.length - 1] = { ...newModelMessage, text: fullResponseText, isStreaming: true };

            const currentTitle = isFirstMessage
              ? userMessage.substring(0, 30) + (userMessage.length > 30 ? '...' : '')
              : chat.title;

            return { ...chat, messages: updatedMessages, title: currentTitle };
          }
          return chat;
        }));
      }

      setChatHistory(prevHistory => prevHistory.map(chat => {
        if (chat.id === activeChatId) {
          const updatedMessages = [...chat.messages];
          updatedMessages[updatedMessages.length - 1] = { ...newModelMessage, text: fullResponseText, isStreaming: false };

          const finalTitle = isFirstMessage
            ? userMessage.substring(0, 30) + (userMessage.length > 30 ? '...' : '')
            : chat.title;

          return { ...chat, messages: updatedMessages, title: finalTitle };
        }
        return chat;
      }));

    } catch (error) {
      console.error("Chat streaming failed:", error);
    } finally {
      setIsSending(false);
    }
  };

  const handleCardClick = (prompt) => {
    if (activeChat && activeChat.messages.length > 0) {
      createNewChat();
    }
    setInput(prompt);
    handleSendMessage({ target: { value: prompt } });
  };

  const promptCards = [
    { icon: AiFillFileText, color: 'var(--icon-blue)', title: 'Help Me To Create A Personal', description: 'Branding And Web Page' },
    { icon: AiFillPieChart, color: 'var(--icon-pink)', title: 'Write A Report Based On My', description: 'Website Data' },
    { icon: AiOutlineRise, color: 'var(--icon-orange)', title: 'Write A Tailored, Engaging Content,', description: 'With A Focus Quality' },
  ];

  const showWelcomeScreen = activeChat && activeChat.messages.length === 0;

  return (
    <div className="chat-area">
      <ChatHeader
        createNewChat={createNewChat}
        toggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        selectedModel={selectedModel}
        setSelectedModel={setSelectedModel}
        availableModels={availableModels}
      />

      <div className="chat-content">
        {showWelcomeScreen ? (
          <div className="welcome-section">
            <div className="welcome-avatar"></div>
            <p className="welcome-greeting">{greeting}, {(user.name).toUpperCase()}</p>
            <h1 className="welcome-question">How can I assist you today?</h1>
            <div className="prompt-cards-grid">
              {promptCards.map((card, index) => (
                <PromptCard
                  key={index}
                  {...card}
                  onClick={handleCardClick}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="conversation">
            {activeChat?.messages.map((msg, index) => (
              <div key={index} className={`message-row ${msg.role}`}>
                <div className="message-avatar">
                  {msg.role === 'user' ? user.name[0] : 'AI'}
                </div>
                <div className="message-bubble">
                  {msg.text.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
                  {msg.isStreaming && <span className="typing-indicator"></span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <form className="chat-input-area" onSubmit={handleSendMessage}>
        <div className="input-bar-container">
          <div className="input-bar-controls">
            <input
              type="text"
              placeholder={`Ask me anything using ${selectedModel.name}...`}
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isSending}
            />
            <div className="web-search-toggle">
              All Web <IoIosArrowForward size={14} className="web-search-arrow" />
            </div>
          </div>
          <div className="input-submit-area">
            <div className="attachment-controls">
              <button type="button" className="attachment-btn"><BsPaperclip size={18} /> Add Attachment</button>
              <button type="button" className="attachment-btn"><BsImage size={18} /> Use Image</button>
            </div>
            <span className="char-count">{input.length}/1500</span>
            <button type="submit" className="send-btn" disabled={!input.trim() || isSending}>
              <AiOutlineSend size={24} />
            </button>
          </div>
        </div>
      </form>
      <p className="disclaimer">
        Centra may display inaccurate info, so please double check the response. **Your Privacy & Centra AI**
      </p>
    </div>
  );
};

export default ChatArea;
