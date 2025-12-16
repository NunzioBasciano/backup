'use client';

import { notification } from 'antd';
import { createContext, useContext } from 'react';

type NotificationType = 'success' | 'info' | 'warning' | 'error';

type ToastContextProps = {
  showToast: (
    type: NotificationType,
    message: string,
    description?: string,
    /*   durata?: number, */
  ) => void;
};

const ToastContext = createContext<ToastContextProps>({
  showToast: () => {},
});

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [api, contextHolder] = notification.useNotification();

  const showToast = (
    type: NotificationType,
    message: string,
    description?: string,
    /*     durata?: number, */
  ) => {
    api[type]({
      message,
      description,
      placement: 'bottomRight',
      pauseOnHover: true,
      style: { cursor: 'pointer' },
      /*       duration: durata, */
    });
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      <div className="">{contextHolder}</div>
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
