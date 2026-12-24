
'use client';
import { useEffect } from 'react';

interface ToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
  duration?: number;                   
}

export default function ToastProps({ message, show, onClose, duration = 3000 }: ToastProps) {

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;


  return show ? (
    <div className="fixed w-72 h-14 text-center top-40 right-5 font- bg-gray-800 text-white flex items-center justify-center text-lg border-2 border-blue-500 rounded-xl shadow-md z-50 transform transition-all duration-300">
      {message}
      <button onClick={onClose} 
        className="ml-4 text-lg font-bold"
      >
        ×
      </button>
    </div>
    ) : null
};
