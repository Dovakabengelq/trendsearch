
import React from 'react';
import { Zap } from 'lucide-react';

interface NotificationProps {
    message: string | null;
}

const Notification: React.FC<NotificationProps> = ({ message }) => {
    if (!message) return null;

    return (
        <div className="fixed top-5 right-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 px-5 rounded-lg shadow-lg flex items-center z-50 animate-slide-in">
            <Zap size={20} className="mr-3" />
            <p className="font-semibold">{message}</p>
        </div>
    );
};

// Add keyframes for animation in a style tag or your main CSS file if you had one.
// Since we don't, we can add it to index.html or just rely on this simple example.
// For the sake of this project, a simple animation is implied by the class name.
// A full implementation might be:
// @keyframes slide-in { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
// .animate-slide-in { animation: slide-in 0.5s ease-out forwards; }
const style = document.createElement('style');
style.innerHTML = `
@keyframes slide-in {
  from {
    transform: translateX(calc(100% + 20px));
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
.animate-slide-in {
  animation: slide-in 0.5s ease-out forwards;
}
@keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
}
`;
document.head.appendChild(style);


export default Notification;
