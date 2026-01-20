import React, { useEffect } from 'react';
import { IoClose } from 'react-icons/io5';

function Toast({ message, type = 'success', onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onClose]);

    const bgColor = type === 'success' ? 'bg-green-600' : 'bg-red-600';

    return (
        <div className={`fixed top-4 right-4 z-[9999] flex items-center gap-2 px-4 py-3 rounded shadow-lg text-white ${bgColor} transition-opacity duration-300`}>
            <span className="font-medium text-sm">{message}</span>
            <button onClick={onClose} className="text-white hover:text-gray-200">
                <IoClose size={20} />
            </button>
        </div>
    );
}

export default Toast;
