import React, { createContext, useCallback, useContext, useState } from 'react';

const NotificationContext = createContext(null);

let idCounter = 0;

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const notify = useCallback(
    (message, type = 'success') => {
      const id = ++idCounter;
      setNotifications((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeNotification(id), 4000);
    },
    [removeNotification]
  );

  const value = {
    notifySuccess: (message) => notify(message, 'success'),
    notifyError: (message) => notify(message, 'error'),
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0">
        {notifications.map((n) => (
          <div
            key={n.id}
            role="status"
            className={`rounded-lg border px-4 py-3 text-sm font-medium shadow-lg transition-all ${
              n.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-red-200 bg-red-50 text-red-800'
            }`}
          >
            {n.message}
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return ctx;
};
