import React, { createContext, useContext, useState, useCallback } from "react";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((notification) => {
    const id = Date.now() + Math.random();
    const newNotification = {
      id,
      type: 'info',
      title: '',
      message: '',
      duration: 5000,
      ...notification
    };

    setNotifications(prev => [...prev, newNotification]);

    setTimeout(() => {
      removeNotification(id);
    }, newNotification.duration);

    return id;
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const notify = {
    success: (message, title = 'Success') => addNotification({ type: 'success', title, message }),
    error: (message, title = 'Error') => addNotification({ type: 'error', title, message }),
    warning: (message, title = 'Warning') => addNotification({ type: 'warning', title, message }),
    info: (message, title = 'Info') => addNotification({ type: 'info', title, message }),
    withdrawal: (animal, daysRemaining) => addNotification({
      type: daysRemaining <= 0 ? 'success' : daysRemaining <= 3 ? 'error' : 'warning',
      title: 'Withdrawal Status',
      message: `${animal} is ${daysRemaining <= 0 ? 'safe for consumption' : `in withdrawal for ${daysRemaining} more days`}`,
      duration: 8000
    }),
    compliance: (status) => addNotification({
      type: status === 'compliant' ? 'success' : 'error',
      title: 'Compliance Alert',
      message: `Farm compliance status: ${status.toUpperCase()}`,
      duration: 6000
    })
  };

  const value = {
    notifications,
    addNotification,
    removeNotification,
    clearAll,
    notify
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationContainer />
    </NotificationContext.Provider>
  );
}

function NotificationContainer() {
  const { notifications, removeNotification } = useContext(NotificationContext);

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      {notifications.map(notification => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </div>
  );
}

function NotificationItem({ notification, onClose }) {
  const getNotificationStyle = (type) => {
    const baseStyle = {
      padding: '12px 16px',
      borderRadius: '6px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      minWidth: '300px',
      maxWidth: '400px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '10px',
      position: 'relative',
      animation: 'slideIn 0.3s ease-out'
    };

    const typeStyles = {
      success: { background: '#d4edda', border: '1px solid #c3e6cb', color: '#155724' },
      error: { background: '#f8d7da', border: '1px solid #f5c6cb', color: '#721c24' },
      warning: { background: '#fff3cd', border: '1px solid #ffeaa7', color: '#856404' },
      info: { background: '#d1ecf1', border: '1px solid #bee5eb', color: '#0c5460' }
    };

    return { ...baseStyle, ...typeStyles[type] };
  };

  const getIcon = (type) => {
    const icons = {
      success: '✅',
      error: '❌',
      warning: '⚠️',
      info: 'ℹ️'
    };
    return icons[type] || 'ℹ️';
  };

  return (
    <div style={getNotificationStyle(notification.type)}>
      <span style={{ fontSize: '16px', flexShrink: 0 }}>
        {getIcon(notification.type)}
      </span>
      <div style={{ flex: 1 }}>
        {notification.title && (
          <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
            {notification.title}
          </div>
        )}
        <div style={{ fontSize: '14px' }}>
          {notification.message}
        </div>
      </div>
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          fontSize: '18px',
          cursor: 'pointer',
          padding: '0',
          color: 'inherit',
          opacity: 0.7
        }}
      >
        ×
      </button>
      
      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
