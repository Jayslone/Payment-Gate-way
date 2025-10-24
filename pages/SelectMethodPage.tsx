import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CardIcon from '../components/icons/CardIcon';
import BankIcon from '../components/icons/BankIcon';
import UssdIcon from '../components/icons/UssdIcon';

interface LocationState {
    amount: number;
    merchant: string;
}

const SelectMethodPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { amount, merchant } = (location.state as LocationState) || { amount: 0, merchant: 'Merchant' };

    const handleSelectMethod = (path: string) => {
        navigate(path, { state: { amount, merchant } });
    };
    
    if (amount === 0) {
        navigate('/');
        return null;
    }

    const paymentMethods = [
        { name: 'Pay with Card', icon: <CardIcon className="h-6 w-6" />, path: '/pay/card' },
        { name: 'Pay with USSD', icon: <UssdIcon className="h-6 w-6" />, path: '/pay/ussd' },
        { name: 'Pay with Bank Transfer', icon: <BankIcon className="h-6 w-6" />, path: '/pay/transfer' },
    ];

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full">
            <Header />
            <div className="text-center mb-6">
                <p className="text-lg text-gray-600">Choose a payment method</p>
                <p className="text-2xl font-bold text-green-600">₦{amount.toLocaleString()}</p>
            </div>
            
            <div className="space-y-4">
                {paymentMethods.map((method) => (
                    <button
                        key={method.name}
                        onClick={() => handleSelectMethod(method.path)}
                        className="w-full flex items-center py-5 px-4 bg-gray-100 rounded-lg text-left text-gray-800 font-semibold text-lg hover:bg-green-100 hover:text-green-800 hover:shadow-md hover:scale-[1.02] transform transition-all duration-300"
                    >
                        <div className="mr-5 text-green-600">{method.icon}</div>
                        {method.name}
                        <span className="ml-auto text-gray-400">&rarr;</span>
                    </button>
                ))}
            </div>

            <button 
                onClick={() => navigate('/')} 
                className="w-full text-center mt-8 text-gray-500 hover:text-gray-800 font-semibold"
            >
                Cancel Payment
            </button>
            
            <Footer />
        </div>
    );
};

export default SelectMethodPage;