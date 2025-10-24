import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CheckIcon from '../components/icons/CheckIcon';
import { useToast } from '../contexts/ToastContext';

interface LocationState {
    amount: number;
    merchant: string;
}

const TransferPaymentPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { amount, merchant } = (location.state as LocationState) || { amount: 0, merchant: 'Merchant' };
    const { showToast } = useToast();

    const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
    const [isLoading, setIsLoading] = useState(false);

    const bankDetails = {
        bankName: 'Wema Bank',
        accountNumber: '0123456789',
        accountName: merchant,
    };
    
    const [copied, setCopied] = useState(false);
    
    // Effect to handle navigation and timer logic
    useEffect(() => {
        // If amount is not set or timer expires, navigate to home.
        if (amount === 0 || timeLeft <= 0) {
            navigate('/');
            return;
        }

        // Set up the interval to count down every second.
        const timerId = setInterval(() => {
            setTimeLeft((prevTime) => prevTime - 1);
        }, 1000);

        // Clean up the interval when the component unmounts or dependencies change.
        return () => clearInterval(timerId);
    }, [timeLeft, amount, navigate]);

    const handleCopy = () => {
        if (copied) return;
        navigator.clipboard.writeText(bankDetails.accountNumber).then(() => {
            showToast('Account number copied!', 'success');
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    const handleComplete = () => {
        setIsLoading(true);
        setTimeout(() => {
            navigate('/status', { state: { status: 'success', amount, message: "We will confirm your payment once received." } });
        }, 1500);
    };

    // Helper function to format seconds into MM:SS
    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    // Prevent rendering the page while the redirect is processing.
    if (amount === 0) {
        return null;
    }

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full text-center">
            <Header />
            <div className="my-8">
                <p className="text-gray-600 mb-2">Transfer the sum of <span className="font-bold text-green-600">₦{amount.toLocaleString()}</span> to the account below</p>
                <div className="bg-green-50 border-l-4 border-green-500 text-green-800 p-4 rounded-lg mt-4 text-left space-y-2">
                    <p><span className="font-semibold">Bank:</span> {bankDetails.bankName}</p>
                    <p><span className="font-semibold">Account Name:</span> {bankDetails.accountName}</p>
                    <div className="flex justify-between items-center">
                        <p><span className="font-semibold">Account Number:</span> {bankDetails.accountNumber}</p>
                        <button 
                            onClick={handleCopy} 
                            disabled={copied}
                            className={`flex items-center space-x-1 text-sm font-semibold transition-all duration-200 px-2 py-1 rounded-md transform ${
                                copied 
                                ? 'bg-green-100 text-green-700' 
                                : 'text-green-600 hover:bg-green-100 active:bg-green-200 active:scale-95'
                            }`}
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
                </div>
                 
                 {/* Countdown Timer Display */}
                 <div className="mt-6">
                    <p className="text-gray-500 text-sm">This account will expire in</p>
                    <p className="text-3xl font-mono font-bold text-red-600 mt-1">
                        {formatTime(timeLeft)}
                    </p>
                </div>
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
                    'I have made the transfer'
                )}
            </button>
            <Footer />
        </div>
    );
};

export default TransferPaymentPage;