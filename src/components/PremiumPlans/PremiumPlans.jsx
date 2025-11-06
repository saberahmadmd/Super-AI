import React from 'react';
import { AiOutlineClose, AiOutlineCheckCircle, AiOutlineStar } from 'react-icons/ai';
import './PremiumPlans.css';

const plans = [
  { name: 'Standard', price: 'Free', features: ['Basic Chat Access', 'Standard Response Time', '50 Chat History Items'] },
  { name: 'Pro', price: '$9.99/mo', features: ['Everything in Standard', 'Priority Response Time', 'Unlimited History', 'SuperAI Flash Access'], primary: true },
  { name: 'Enterprise', price: '$29.99/mo', features: ['Everything in Pro', 'Dedicated Support', 'Custom Model Access', 'API Integration'] }
];

const PremiumPlans = ({ onClose }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-content premium-modal">
        <button className="modal-close-btn" onClick={onClose}>
          <AiOutlineClose size={24} />
        </button>

        <h2 className="modal-title text-center">Unlock SuperAI Power</h2>
        <p className="modal-description text-center">Choose the plan that fits your needs and elevate your AI experience.</p>

        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`plan-card ${plan.primary ? 'primary-plan' : 'secondary-plan'}`}
            >
              <div className="plan-header-row">
                <h3 className="plan-name">{plan.name} {plan.primary && <AiOutlineStar className="star-icon" />}</h3>
                <p className="price-tag">{plan.price}</p>
              </div>

              <ul className="features-list">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="feature-item">
                    <AiOutlineCheckCircle size={18} className="feature-check-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`select-plan-btn ${plan.primary ? 'primary-btn' : 'secondary-btn'}`}>
                {plan.primary ? 'Start Pro Trial' : 'Select Plan'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PremiumPlans;