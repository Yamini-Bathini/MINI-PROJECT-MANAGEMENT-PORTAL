import React, { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

export const useToast = () => {
  return useContext(ToastContext);
};

let toastId = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info", duration = 4000) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type, exiting: false }]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, exiting: true } : t))
      );
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, duration);
  }, []);

  const success = useCallback(
    (msg, duration) => addToast(msg, "success", duration),
    [addToast]
  );
  const error = useCallback(
    (msg, duration) => addToast(msg, "error", duration),
    [addToast]
  );
  const info = useCallback(
    (msg, duration) => addToast(msg, "info", duration),
    [addToast]
  );
  const warning = useCallback(
    (msg, duration) => addToast(msg, "warning", duration),
    [addToast]
  );

  return (
    <ToastContext.Provider value={{ success, error, info, warning }}>
      {children}
      {/* Toast Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast-custom toast-${toast.type} ${toast.exiting ? "toast-exit" : "toast-enter"}`}
          >
            <div className="toast-content">
              <i className={`toast-icon bi ${toast.type === "success" ? "bi-check-circle-fill" : toast.type === "error" ? "bi-exclamation-circle-fill" : toast.type === "warning" ? "bi-exclamation-triangle-fill" : "bi-info-circle-fill"}`}></i>
              <span className="toast-message">{toast.message}</span>
            </div>
            <button
              className="toast-close"
              onClick={() => {
                setToasts((prev) =>
                  prev.map((t) => (t.id === toast.id ? { ...t, exiting: true } : t))
                );
                setTimeout(() => {
                  setToasts((prev) => prev.filter((t) => t.id !== toast.id));
                }, 300);
              }}
            >
              <i className="bi bi-x"></i>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export default ToastProvider;
