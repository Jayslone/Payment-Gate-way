import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import SelectMethodPage from './pages/SelectMethodPage';
import CardPaymentPage from './pages/CardPaymentPage';
import UssdPaymentPage from './pages/UssdPaymentPage';
import TransferPaymentPage from './pages/TransferPaymentPage';
import StatusPage from './pages/StatusPage';
import { ToastProvider } from './contexts/ToastContext';

const App: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans flex flex-col items-center justify-center p-4">
       <div className="w-full max-w-md mx-auto">
        <ToastProvider>
          <HashRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/select-method" element={<SelectMethodPage />} />
              <Route path="/pay/card" element={<CardPaymentPage />} />
              <Route path="/pay/ussd" element={<UssdPaymentPage />} />
              <Route path="/pay/transfer" element={<TransferPaymentPage />} />
              <Route path="/status" element={<StatusPage />} />
            </Routes>
          </HashRouter>
        </ToastProvider>
      </div>
    </div>
  );
};

export default App;