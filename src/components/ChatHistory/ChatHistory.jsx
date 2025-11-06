import React from 'react';
import { BsChatDots } from 'react-icons/bs';
import { RiDeleteBinLine } from 'react-icons/ri';

const ChatHistory = ({ chatHistory, activeChatId, setActiveChatId, deleteChat, clearAllHistory }) => {

  const historyItems = chatHistory.filter(chat => chat.messages.length > 0 || chat.id === activeChatId);

  return (
    <div className="chat-history">
      <h3 className="history-heading">
        Previous Chat
        {chatHistory.length > 0 && (
          <button className="clear-all-btn" onClick={clearAllHistory} title="Clear All History">
            <RiDeleteBinLine size={16} />
          </button>
        )}
      </h3>

      {historyItems.map((chat) => (
        <div
          key={chat.id}
          className={`history-item ${chat.id === activeChatId ? 'active-history-item' : ''}`}
        >
          <div className="history-item-content" onClick={() => setActiveChatId(chat.id)}>
            <BsChatDots size={16} />
            <span title={chat.title}>{chat.title}</span>
          </div>
          <button
            className="delete-chat-btn"
            onClick={(e) => {
              e.stopPropagation();
              deleteChat(chat.id);
            }}
            title="Delete this chat"
          >
            <RiDeleteBinLine size={16} />
          </button>
        </div>
      ))}
      {!historyItems.length && <p className="no-history">No previous chats.</p>}
    </div>
  );
};

export default ChatHistory; 