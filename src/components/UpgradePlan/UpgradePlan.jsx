import React from 'react';
import './UpgradePlan.css';

const UpgradePlan = ({ togglePremiumModal }) => (
  <div className="upgrade-plan-container">
    <div className="upgrade-plan-content">
      <div className="upgrade-icon">✨</div>
      <div className="upgrade-plan-icon"><TbPremiumRights size={24} color="#fff" /></div>
      <div className="upgrade-plan-text">
        <h4>Upgrade Plan</h4>
        <p>More access to the best models</p>
      </div>
    </div>
    <button className="upgrade-btn" onClick={togglePremiumModal}>Upgrade Plan</button>
  </div>
);

export default UpgradePlan;