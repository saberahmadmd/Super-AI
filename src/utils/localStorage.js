const CHAT_HISTORY_KEY = 'aiChatAppHistory';

export const loadHistoryFromLS = () => {
  try {
    const serializedState = localStorage.getItem(CHAT_HISTORY_KEY);
    if (serializedState === null) {
      return [];
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Error loading state from localStorage:", err);
    return [];
  }
};

export const saveHistoryToLS = (history) => {
  try {
    const serializableHistory = history.map(chat => ({
      id: chat.id,
      title: chat.title,
      messages: chat.messages,
    }));
    const serializedState = JSON.stringify(serializableHistory);
    localStorage.setItem(CHAT_HISTORY_KEY, serializedState);
  } catch (err) {
    console.error("Error saving state to localStorage:", err);
  }
};