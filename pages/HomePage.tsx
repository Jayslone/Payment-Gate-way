
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
    const navigate = useNavigate();
    const amount = 5000;
    const merchant = "Tech Innovate Inc.";

    const handlePay = () => {
        navigate('/select-method', { state: { amount, merchant } });
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full animate-fade-in">
            <Header />
            <div className="text-center space-y-4 my-10">
                <p className="text-gray-600">You are paying to</p>
                <h2 className="text-2xl font-semibold text-gray-800">{merchant}</h2>
                <p className="text-5xl font-bold text-green-600 tracking-tight">
                    ₦{amount.toLocaleString()}
                </p>
            </div>

            <button
                onClick={handlePay}
                className="w-full bg-green-600 text-white font-bold py-4 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105"
            >
                Pay Now
            </button>
            <Footer />
        </div>
    );
};

export default HomePage;
