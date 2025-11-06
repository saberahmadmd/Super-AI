# 🚀 SuperAI Chat Application
A modern, feature-rich AI chat application built with **React** that provides an intuitive interface for interacting with AI models.  
The application offers a **clean, dark-themed UI** with real-time chat capabilities, model selection, and persistent chat history.

## ✨ Features

### 🤖 AI Capabilities
- **Multiple AI Models:** Choose between *SuperAI Flash*, *Pro*, and *1.0* models  
- **Real-time Streaming:** Watch responses stream in real-time  
- **Smart Prompt Suggestions:** Pre-built prompt cards for quick starts  
- **Contextual Responses:** Maintains conversation context  

### 💬 Chat Experience
- **Persistent History:** Automatically saves and restores chat sessions  
- **Multiple Conversations:** Create and manage multiple chat threads  
- **Quick Actions:** Prompt cards for common tasks  
- **Character Counter:** Input validation with character limits  

### 🎨 User Interface
- **Dark Theme:** Easy-on-the-eyes dark color scheme  
- **Responsive Design:** Works seamlessly on desktop and mobile  
- **Collapsible Sidebar:** Maximize chat area when needed  
- **Smooth Animations:** Polished transitions and interactions  

### 🔧 Advanced Features
- **Model Switching:** Change AI models on the fly  
- **Chat Management:** Delete individual chats or clear all history  
- **Premium Integration:** Upgrade prompts for enhanced features  
- **User Profiles:** Manage account settings and preferences  

## 🚀 Quick Start

### Prerequisites
- Node.js **16+** and npm  
- Google Gemini **API key**

### Installation

**1. Clone the repository**
git clone https://github.com/your-username/superai-chat.git
cd superai-chat
2. Install dependencies
npm install
3. Set up environment variables
Create a .env file in the root directory:
env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
4. Start the development server
npm run dev
5. Open your browser
Navigate to 👉 http://localhost:5173

🏗️ Project Structure
src/
├── components/
│   ├── App/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── ChatArea/
│   │   ├── ChatArea.jsx
│   │   └── ChatArea.css
│   ├── Sidebar/
│   │   ├── Sidebar.jsx
│   │   └── Sidebar.css
│   ├── PremiumPlans/
│   │   ├── PremiumPlans.jsx
│   │   └── PremiumPlans.css
│   └── Profile/
│       ├── Profile.jsx
│       └── Profile.css
├── api/
│   └── gemini.js
├── utils/
│   └── localStorage.js
└── assets/
    └── (icons and images)
🎯 Core Components
🧩 App (App.jsx)
Manages global state, chat history, modal toggles, model selection, and session rehydration.
💬 ChatArea (ChatArea.jsx)
Handles real-time messaging, model dropdowns, prompt cards, message input, and streaming output.
📁 Sidebar (Sidebar.jsx)
Displays chat history, navigation menu, upgrade widget, and user profile.
💎 PremiumPlans (PremiumPlans.jsx)
Modal showcasing tiered pricing plans and upgrade actions.
👤 Profile (Profile.jsx)
Modal for user account info, subscription details, and logout.
🔌 API Integration
Gemini AI Configuration
javascript

import { GoogleGenAI } from '@google/genai';
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey });
export const startNewChat = () => {
  return ai.chats.create({
    model: "gemini-2.5-flash",
  });
};

Available Models
Name	Model ID	Description
SuperAI Flash	gemini-2.5-flash	Fast and versatile
SuperAI Pro	gemini-2.5-pro	Advanced reasoning
SuperAI 1.0	gemini-1.0-pro	Classic model

💾 Data Persistence
Local Storage Management
javascript
const CHAT_HISTORY_KEY = 'aiChatAppHistory';
export const loadHistoryFromLS = () => {
  // Loads serialized chat history from localStorage
};
export const saveHistoryToLS = (history) => {
  // Saves chat history, stripping non-serializable objects
};

Chat Session Rehydration
Automatically restores chat sessions on app load
Maintains conversation context and history
Handles serialization of Gemini session objects
🎨 Styling System
CSS Variables
css
:root {
  --sidebar-bg: #1d1e21;
  --chat-bg: #27282b;
  --text-color: #ffffff;
  --subtle-text: #a8a8a8;
  --accent-color: #5b5b63;
  --upgrade-bg: #303135;
  --upgrade-btn: #8a2be2;
}
Component Styling
Modular CSS files for each component
Consistent dark color scheme
Responsive breakpoints
Smooth transitions and hover effects

🔄 State Management
Key State Variables
javascript
const [chatHistory, setChatHistory] = useState([]);
const [activeChatId, setActiveChatId] = useState(null);
const [isSidebarOpen, setIsSidebarOpen] = useState(true);
const [activeModelId, setActiveModelId] = useState('superai-flash');

Chat Session Structure
javascript
{
  id: "timestamp",
  title: "Chat Title",
  messages: [
    { role: "user", text: "User message", isStreaming: false },
    { role: "model", text: "AI response", isStreaming: true }
  ],
  modelId: "superai-flash",
  geminiChatSession: // Live Gemini session object
}

📱 Responsive Design
Breakpoints
Desktop: Full sidebar and chat area
Tablet: Collapsible sidebar with toggle
Mobile: Minimal sidebar, focus on chat
Sidebar Behavior
Toggle button in chat header
Smooth slide animations
Auto-hide on small screens

🚀 Deployment
Build for Production
npm run build
Preview Build
npm run preview
Deployment Options
Netlify: Connect GitHub repo for auto-deploy
Vercel: Zero-config deployment
GitHub Pages: Static site hosting

🔧 Customization
Adding New AI Models
Update availableModels in ChatArea.jsx
Add corresponding API config in gemini.js
Update model selection dropdown
Modifying Color Scheme
Edit CSS variables in App.css:
:root {
  --upgrade-btn: #your-color;
  --sidebar-bg: #your-background;
}

Adding New Prompt Cards
Extend promptCards in ChatArea.jsx:

javascript
const promptCards = [
  {
    icon: YourIcon,
    color: '#color',
    title: 'Card Title',
    description: 'Card description'
  }
];

🐛 Troubleshooting
Common Issues
API Key Errors
Ensure VITE_GEMINI_API_KEY is set in .env
Verify API key permissions
Chat History Not Saving
Check localStorage permissions
Verify serialization logic
Streaming Not Working
Confirm Gemini API supports streaming
Check network connectivity

Debug Mode
javascript
localStorage.setItem('debug', 'true');
🤝 Contributing
We welcome contributions! Please see our Contributing Guide for details.
Workflow
Fork the repo
Create a feature branch
Commit changes
Push and open a Pull Request

🙏 Acknowledgments
Google Gemini for AI capabilities
React Icons for beautiful icons
Google GenAI SDK for JavaScript integration

<div align="center">
Built with ❤️ using React and Google Gemini
Report Bug · Request Feature
</div>