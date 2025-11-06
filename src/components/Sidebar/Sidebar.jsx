import React from 'react';
import './Sidebar.css';
import { BsChatDots, BsImage, BsCodeSlash, BsCameraVideo, BsThreeDots } from 'react-icons/bs';
import { TbPremiumRights } from 'react-icons/tb';
import { RiDeleteBinLine } from 'react-icons/ri';

const Navbar = ({ createNewChat }) => (
  <div className="sidebar-navbar">
    <div className="sidebar-logo">C</div>
    <button className="new-chat-btn-sidebar" onClick={createNewChat}>
      + New Chat
    </button>
  </div>
);

const GeneralMenu = () => (
  <div className="general-menu">
    <h3 className="menu-heading">General</h3>
    <div className="menu-item active"><BsChatDots /> AI Chat</div>
    <div className="menu-item"><BsCameraVideo /> AI Video</div>
    <div className="menu-item"><BsImage /> AI Image</div>
    <div className="menu-item"><BsCodeSlash /> AI Development</div>
  </div>
);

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

const UpgradePlan = ({ togglePremiumModal }) => (
  <div className="upgrade-plan-container">
    <div className="upgrade-plan-content">
      <div className="upgrade-plan-icon"><TbPremiumRights size={24} color="#fff" /></div>
      <div className="upgrade-plan-text">
        <h4>Upgrade Plan</h4>
        <p>More access to the best models</p>
      </div>
    </div>
    <button className="upgrade-button" onClick={togglePremiumModal}>Upgrade Plan</button>
  </div>
);

const UserDetails = ({ user, toggleProfileModal }) => (
  <div className="user-details-container" onClick={toggleProfileModal}>
    <div className="user-avatar">{user.name[0]}</div>
    <div className="user-info">
      <p className="user-name">{user.name}</p>
      <p className="user-email">{user.email}</p>
    </div>
    <BsThreeDots size={20} className="user-options-icon" />
  </div>
);

const Sidebar = ({ user, chatHistory, activeChatId, setActiveChatId, createNewChat, deleteChat, clearAllHistory, togglePremiumModal, toggleProfileModal }) => {
  return (
    <div className="sidebar">
      <Navbar createNewChat={createNewChat} />
      <div className="sidebar-scroll-area">
        <GeneralMenu />
        <ChatHistory
          chatHistory={chatHistory}
          activeChatId={activeChatId}
          setActiveChatId={setActiveChatId}
          deleteChat={deleteChat}
          clearAllHistory={clearAllHistory}
        />
      </div>
      <div className="sidebar-footer">
        <UpgradePlan togglePremiumModal={togglePremiumModal} />
        <UserDetails user={user} toggleProfileModal={toggleProfileModal} />
      </div>
    </div>
  );
};

export default Sidebar;
