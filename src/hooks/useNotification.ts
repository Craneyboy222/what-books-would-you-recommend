import { useState } from 'react';

interface NotificationOptions {
  body?: string;
  icon?: string;
  dir?: NotificationDirection;
  lang?: string;
  tag?: string;
}

export function useNotification(title: string, options?: NotificationOptions) {
  const [permission, setPermission] = useState(Notification.permission);

  const requestPermission = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then((perm) => {
        setPermission(perm);
      });
    }
  };

  const notify = () => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { notify, requestPermission, permission };
}
