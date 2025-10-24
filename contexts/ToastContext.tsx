import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import ReactDOM from 'react-dom';
import SuccessIcon from '../components/icons/SuccessIcon';
import FailureIcon from '../components/icons/FailureIcon';
import InfoIcon from '../components/icons/InfoIcon';

type ToastType = 'success' | 'failure' | 'info';

interface ToastMessage {
    id: string;
    message: string;
    type: ToastType;
}

interface ToastContextType {
    showToast: (message: string, type: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const Toast: React.FC<{ toast: ToastMessage; onClose: () => void }> = ({ toast, onClose }) => {
    const [isFadingOut, setIsFadingOut] = useState(false);

    React.useEffect(() => {
        const autoDismissTimer = setTimeout(() => {
            setIsFadingOut(true);
            setTimeout(onClose, 300); // Wait for fade-out transition
        }, 4000);

        return () => clearTimeout(autoDismissTimer);
    }, [onClose]);

    const handleClose = () => {
        setIsFadingOut(true);
        setTimeout(onClose, 300);
    };

    const icons: Record<ToastType, React.ReactNode> = {
        success: <SuccessIcon className="w-6 h-6 text-green-500" />,
        failure: <FailureIcon className="w-6 h-6 text-red-500" />,
        info: <InfoIcon className="w-6 h-6 text-blue-500" />,
    };

    const borderColors: Record<ToastType, string> = {
        success: 'border-green-500',
        failure: 'border-red-500',
        info: 'border-blue-500',
    };

    return (
        <div
            className={`flex items-center bg-white p-4 rounded-lg shadow-xl border-l-4 ${borderColors[toast.type]} animate-slide-in-right transition-opacity duration-300 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}
            role="alert"
            aria-live="assertive"
        >
            <div className="flex-shrink-0">{icons[toast.type]}</div>
            <div className="ml-3 text-sm font-medium text-gray-700">{toast.message}</div>
            <button
                onClick={handleClose}
                className="ml-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex h-8 w-8"
                aria-label="Dismiss"
            >
                <span className="sr-only">Dismiss</span>
                &times;
            </button>
        </div>
    );
};

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const showToast = useCallback((message: string, type: ToastType) => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((prevToasts) => [...prevToasts, { id, message, type }]);
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {ReactDOM.createPortal(
                <div className="fixed top-4 right-4 z-50 space-y-2">
                    {toasts.map((toast) => (
                        <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
                    ))}
                </div>,
                document.body
            )}
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (context === undefined) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};
