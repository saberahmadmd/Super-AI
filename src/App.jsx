import React, { useState, useEffect } from 'react';
import './App.css';

import Sidebar from './components/Sidebar/Sidebar';
import ChatArea from './components/ChatArea/ChatArea';
import PremiumPlans from './components/PremiumPlans/PremiumPlans';
import Profile from './components/Profile/Profile';

import { startNewChat } from './api/gemini';
import { loadHistoryFromLS, saveHistoryToLS } from './utils/localStorage';
import { GoogleGenAI } from '@google/genai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });

const API_MODEL_NAME = "gemini-2.5-flash";
const DEFAULT_MODEL_ID = "superai-flash";

const App = () => {
  const user = { name: "John", email: "johndoe@gmail.com" };

  const [chatHistory, setChatHistory] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [activeModelId, setActiveModelId] = useState(DEFAULT_MODEL_ID);

  const rehydrateChatSession = (chat) => {
    const history = chat.messages.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    }));

    const geminiChat = ai.chats.create({
      model: API_MODEL_NAME,
      history,
    });

    return {
      ...chat,
      geminiChatSession: geminiChat,
      modelId: chat.modelId || API_MODEL_NAME,
    };
  };

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const togglePremiumModal = () => setIsPremiumModalOpen((prev) => !prev);
  const toggleProfileModal = () => setIsProfileModalOpen((prev) => !prev);

  const handleModelChange = (modelId) => {
    setActiveModelId(modelId);
    console.log(`Model switched to: ${modelId}. New chats will use this model.`);
  };

  const createNewChat = () => {
    try {
      console.log(`Starting new chat using UI-selected model: ${activeModelId}`);
      const geminiChat = startNewChat();
      const newChatId = Date.now().toString();

      const newChatSession = {
        id: newChatId,
        title: "New Chat",
        messages: [],
        modelId: activeModelId,
        geminiChatSession: geminiChat,
      };

      setChatHistory((prev) => [newChatSession, ...prev.filter((chat) => chat.id !== newChatId)]);
      setActiveChatId(newChatId);
    } catch (error) {
      console.error("Could not start new chat:", error.message);
    }
  };

  const getActiveChat = () => chatHistory.find((chat) => chat.id === activeChatId);

  const deleteChat = (chatId) => {
    const isDeletingActive = chatId === activeChatId;
    setChatHistory((prev) => {
      const newHistory = prev.filter((chat) => chat.id !== chatId);
      saveHistoryToLS(newHistory);

      if (isDeletingActive) {
        if (newHistory.length > 0) {
          setActiveChatId(newHistory[0].id);
        } else {
          createNewChat();
        }
      }
      return newHistory;
    });
  };

  const clearAllHistory = () => {
    console.log("CONFIRMATION: Are you sure you want to delete ALL chat history? (Action performed)");
    setChatHistory([]);
    setActiveChatId(null);
    localStorage.removeItem('aiChatAppHistory');
    createNewChat();
  };

  useEffect(() => {
    const storedHistory = loadHistoryFromLS();
    if (storedHistory.length > 0) {
      const rehydrated = storedHistory.map(rehydrateChatSession);
      setChatHistory(rehydrated);
      setActiveChatId(rehydrated[0].id);
    } else {
      createNewChat();
    }
  }, []);

  useEffect(() => {
    if (chatHistory.length > 0) {
      const historyToSave = chatHistory.filter(
        (chat) => chat.messages.length > 0 || chatHistory.length === 1
      );
      saveHistoryToLS(historyToSave);
    }
  }, [chatHistory]);

  return (
    <div className={`app-container ${!isSidebarOpen ? 'sidebar-hidden' : ''}`}>
      {isSidebarOpen && (
        <Sidebar
          user={user}
          chatHistory={chatHistory}
          activeChatId={activeChatId}
          setActiveChatId={setActiveChatId}
          createNewChat={createNewChat}
          deleteChat={deleteChat}
          clearAllHistory={clearAllHistory}
          togglePremiumModal={togglePremiumModal}
          toggleProfileModal={toggleProfileModal}
        />
      )}

      <ChatArea
        user={user}
        activeChat={getActiveChat()}
        setChatHistory={setChatHistory}
        createNewChat={createNewChat}
        toggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        activeModelId={activeModelId}
        onModelChange={handleModelChange}
      />

      {isPremiumModalOpen && <PremiumPlans onClose={togglePremiumModal} />}
      {isProfileModalOpen && <Profile user={user} onClose={toggleProfileModal} />}
    </div>
  );
};

export default App;
