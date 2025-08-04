const secureStorage = {
  setItem: (key, value) => {
    const encrypted = btoa(JSON.stringify(value));
    localStorage.setItem(key, encrypted);
  },
  getItem: (key) => {
    const encrypted = localStorage.getItem(key);
    if (!encrypted) return null;
    try {
      return JSON.parse(atob(encrypted));
    } catch {
      return null;
    }
  },
  removeItem: (key) => localStorage.removeItem(key),
};

export default secureStorage;
