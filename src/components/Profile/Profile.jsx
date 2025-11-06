import React from 'react';
import { AiOutlineClose, AiOutlineUser, AiOutlineMail, AiOutlineSetting, AiOutlineLogout } from 'react-icons/ai';
import './Profile.css';

const Profile = ({ user, onClose }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-content profile-modal">
        <button className="modal-close-btn" onClick={onClose}>
          <AiOutlineClose size={24} />
        </button>

        <div className="profile-header">
          <div className="profile-avatar-large">{user.name[0]}</div>
          <h2 className="profile-name">{user.name}</h2>
          <p className="profile-email">
            <AiOutlineMail className="icon-margin" />
            {user.email}
          </p>
        </div>

        <div className="settings-list">
          <div className="setting-item">
            <AiOutlineSetting size={20} className="icon-margin" />
            <span>Account Settings</span>
          </div>
          <div className="setting-item">
            <AiOutlineUser size={20} className="icon-margin" />
            <span>Manage Subscription</span>
          </div>
          <div className="setting-item logout-item">
            <AiOutlineLogout size={20} className="icon-margin red-icon" />
            <span>Log Out</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

