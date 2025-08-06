import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => (
  <div className="bg-white shadow-md rounded-lg p-4 max-w-sm w-full">
    <div className="flex justify-between items-start">
      <div>
        <h4 className="text-lg font-semibold">{title}</h4>
        <p className="text-sm text-gray-600">{message}</p>
      </div>
      <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
        &times;
      </button>
    </div>
  </div>
);

export default Notification;