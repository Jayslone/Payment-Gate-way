
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SuccessIcon from '../components/icons/SuccessIcon';
import FailureIcon from '../components/icons/FailureIcon';

interface LocationState {
    status: 'success' | 'failure';
    amount?: number;
    message?: string;
}

const StatusPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { status, amount, message } = (location.state as LocationState) || { status: 'failure' };

    const isSuccess = status === 'success';

    const details = {
        success: {
            icon: <SuccessIcon className="w-20 h-20 text-green-500" />,
            title: "Payment Successful",
            message: message || `You have successfully paid ₦${(amount || 0).toLocaleString()}.`,
            bgColor: "bg-green-50",
            textColor: "text-green-800",
        },
        failure: {
            icon: <FailureIcon className="w-20 h-20 text-red-500" />,
            title: "Payment Failed",
            message: "Unfortunately, we were unable to process your payment. Please try again.",
            bgColor: "bg-red-50",
            textColor: "text-red-800",
        }
    };

    const currentDetails = details[status];
    
    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full text-center">
            <Header />
            <div className={`my-8 p-6 rounded-lg ${currentDetails.bgColor} flex flex-col items-center space-y-4`}>
                {currentDetails.icon}
                <h2 className={`text-2xl font-bold ${currentDetails.textColor}`}>{currentDetails.title}</h2>
                <p className="text-gray-600">{currentDetails.message}</p>
            </div>
            <button
                onClick={() => navigate('/')}
                className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300"
            >
                {isSuccess ? 'Make Another Payment' : 'Try Again'}
            </button>
            <Footer />
        </div>
    );
};

export default StatusPage;
