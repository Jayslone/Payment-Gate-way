import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CheckIcon from '../components/icons/CheckIcon';
import { useToast } from '../contexts/ToastContext';

interface LocationState {
    amount: number;
}

const UssdPaymentPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { amount } = (location.state as LocationState) || { amount: 0 };
    const ussdCode = `*737*1*${amount}*0123#`;
    const { showToast } = useToast();

    const [copied, setCopied] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    const handleCopy = () => {
        if (copied) return;
        navigator.clipboard.writeText(ussdCode).then(() => {
            showToast('USSD code copied!', 'success');
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const handleComplete = () => {
        setIsLoading(true);
        setTimeout(() => {
            navigate('/status', { state: { status: 'success', amount, message: "We will confirm your payment shortly." } });
        }, 1500);
    };
    
    if (amount === 0) {
        navigate('/');
        return null;
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full text-center">
            <Header />
            <div className="my-8">
                <p className="text-gray-600 mb-2">Dial or copy the code below on your mobile phone to complete the payment of</p>
                <p className="text-2xl font-bold text-green-600 mb-4">₦{amount.toLocaleString()}</p>
                <div className="bg-gray-100 p-4 rounded-lg flex justify-between items-center">
                    <p className="text-2xl md:text-3xl font-mono font-bold text-gray-800 tracking-wider break-all">{ussdCode}</p>
                     <button 
                        onClick={handleCopy} 
                        disabled={copied}
                        className={`flex items-center space-x-1 text-sm font-semibold transition-all duration-200 ml-2 px-2 py-1 rounded-md transform ${
                            copied 
                            ? 'bg-green-100 text-green-700' 
                            : 'text-green-600 hover:bg-gray-200 active:bg-gray-300 active:scale-95'
                        }`}
                        aria-live="polite"
                    >
                        {copied ? (
                            <>
                                <CheckIcon className="w-4 h-4" />
                                <span>Copied!</span>
                            </>
                        ) : (
                            <span>Copy</span>
                        )}
                    </button>
                </div>
                <p className="text-sm text-gray-500 mt-2">This is a sample USSD code.</p>
            </div>
            <button
                onClick={handleComplete}
                disabled={isLoading}
                className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-200 transform hover:shadow-md active:scale-[0.98] active:bg-green-800 disabled:bg-gray-400 flex items-center justify-center"
            >
                 {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Confirming...
                    </>
                ) : (
                    'I have completed the payment'
                )}
            </button>
            <Footer />
        </div>
    );
};

export default UssdPaymentPage;