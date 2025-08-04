const secureStorage = {
  setItem: (key, value) => {
    const encrypted = btoa(JSON.stringify(value));
    console.log(`[secureStorage] Setting item: key=${key}, encryptedValue=${encrypted}`);
    localStorage.setItem(key, encrypted);
  },
  getItem: (key) => {
    const encrypted = localStorage.getItem(key);
    if (!encrypted) {
      console.log(`[secureStorage] No item found for key=${key}`);
      return null;
    }
    try {
      const decrypted = JSON.parse(atob(encrypted));
      console.log(`[secureStorage] Retrieved item: key=${key}, value=`, decrypted);
      return decrypted;
    } catch (error) {
      console.log(`[secureStorage] Failed to parse item for key=${key}`, error);
      return null;
    }
  },
  removeItem: (key) => {
    console.log(`[secureStorage] Removing item with key=${key}`);
    localStorage.removeItem(key);
  },
};

export default secureStorage;
