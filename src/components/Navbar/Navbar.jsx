import React, { useState } from 'react';
import { Menu, Plus, ChevronDown, Sparkles } from 'lucide-react';
import './Navbar.css';

const MODELS = [
  { id: 'gemini-2.5-flash', name: 'gemini-2.5-flash' },
  { id: 'gemini-2.5-pro', name: 'gemini-2.5-pro' },
];

const Navbar = ({ onToggleSidebar, currentModel, setCurrentModel, createNewChat }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button className="nav-icon-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar">
          <Menu size={20} />
        </button>
        <div className="nav-brand">
          <span className="brand-c">C</span>SuperAI
        </div>
      </div>

      <div className="nav-center">
        <div className="model-selector-wrapper">
          <button className="model-version">
            <Sparkles size={14} className="star-icon" />
            SuperAI 2.0
          </button>

          <div className="model-dropdown-container">
            <button
              className="model-select-btn"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              {currentModel} <ChevronDown size={14} />
            </button>
            {isDropdownOpen && (
              <div className="model-dropdown">
                {MODELS.map(model => (
                  <button
                    key={model.id}
                    onClick={() => { setCurrentModel(model.id); setIsDropdownOpen(false); }}
                    className={currentModel === model.id ? 'active' : ''}
                  >
                    {model.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="nav-right">
        <button className="model-version">
          <Sparkles size={14} className="star-icon" />
          SuperAI 2.0
        </button>
        <button className="new-chat-btn" onClick={createNewChat}>
          <Plus size={16} /> New Chat
        </button>
      </div>
    </nav>
  );
};

export default Navbar;