import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import VisaIcon from '../components/icons/VisaIcon';
import MastercardIcon from '../components/icons/MastercardIcon';
import VerveIcon from '../components/icons/VerveIcon';
import { useToast } from '../contexts/ToastContext';

interface LocationState {
    amount: number;
}

// --- Refined Pure Validation Functions ---
const getCardNumberError = (value: string): string | undefined => {
    const rawCardNumber = value.replace(/\s/g, '');
    if (!rawCardNumber) return 'Card number is required.';
    if (rawCardNumber.length !== 16) return 'Card number must be 16 digits.';
    return undefined;
};

const getExpiryDateError = (value: string): string | undefined => {
    if (!value) return 'Expiry date is required.';
    
    if (!/^\d{2} \/ \d{2}$/.test(value)) {
        return 'Expiry date is incomplete.';
    }

    const [monthStr, yearStr] = value.split(' / ');
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10);

    if (month < 1 || month > 12) return 'Invalid month. Must be between 01 and 12.';

    const currentYear = new Date().getFullYear() % 100;
    const currentMonth = new Date().getMonth() + 1;

    if (year < currentYear || (year === currentYear && month < currentMonth)) {
        return 'This card has expired.';
    }

    return undefined;
};

const getCvvError = (value: string): string | undefined => {
    if (!value) return 'CVV is required.';
    if (!/^\d{3,4}$/.test(value)) return 'CVV must be 3 or 4 digits.';
    return undefined;
};


const CardPaymentPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { amount } = (location.state as LocationState) || { amount: 0 };
    const { showToast } = useToast();

    const [cardNumber, setCardNumber] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');
    
    const [errors, setErrors] = useState<{ cardNumber?: string; expiryDate?: string; cvv?: string }>({});
    const [touched, setTouched] = useState<{ cardNumber?: boolean; expiryDate?: boolean; cvv?: boolean }>({});
    
    const [isLoading, setIsLoading] = useState(false);
    const [cardBrand, setCardBrand] = useState<string | null>(null);

    const handleBlur = (field: 'cardNumber' | 'expiryDate' | 'cvv') => {
        if (touched[field]) return; // Don't re-validate on blur if already touched

        setTouched(prev => ({ ...prev, [field]: true }));
        
        if (field === 'cardNumber') setErrors(prev => ({ ...prev, cardNumber: getCardNumberError(cardNumber) }));
        if (field === 'expiryDate') setErrors(prev => ({ ...prev, expiryDate: getExpiryDateError(expiryDate) }));
        if (field === 'cvv') setErrors(prev => ({ ...prev, cvv: getCvvError(cvv) }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        const cardNumberError = getCardNumberError(cardNumber);
        const expiryDateError = getExpiryDateError(expiryDate);
        const cvvError = getCvvError(cvv);

        const newErrors = { cardNumber: cardNumberError, expiryDate: expiryDateError, cvv: cvvError };
        setErrors(newErrors);
        setTouched({ cardNumber: true, expiryDate: true, cvv: true });

        if (!cardNumberError && !expiryDateError && !cvvError) {
            setIsLoading(true);
            showToast('Processing your payment...', 'info');
            setTimeout(() => {
                const isSuccess = Math.random() > 0.2; // 80% success rate
                navigate('/status', { state: { status: isSuccess ? 'success' : 'failure', amount } });
            }, 2000);
        }
    };
    
    const detectCardBrand = (cardNumber: string): string | null => {
        const cleanedNumber = cardNumber.replace(/\s/g, '');
        if (cleanedNumber.length < 4) return null;

        if (cleanedNumber.startsWith('4')) return 'visa';

        const firstTwo = parseInt(cleanedNumber.substring(0, 2), 10);
        if (firstTwo >= 51 && firstTwo <= 55) return 'mastercard';

        const firstSix = parseInt(cleanedNumber.substring(0, 6), 10);
        if ((firstSix >= 506099 && firstSix <= 506198) || (firstSix >= 650002 && firstSix <= 650027) || (firstSix >= 507865 && firstSix <= 507964)) {
            return 'verve';
        }

        return null;
    };

    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 16) value = value.slice(0, 16);
        const formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
        setCardNumber(formattedValue);

        setCardBrand(detectCardBrand(formattedValue));

        if (touched.cardNumber) {
            setErrors(prev => ({ ...prev, cardNumber: getCardNumberError(formattedValue) }));
        }
    };

    const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 4) value = value.slice(0, 4);
        if (value.length > 2) {
            value = `${value.slice(0, 2)} / ${value.slice(2)}`;
        }
        setExpiryDate(value);
        if (touched.expiryDate) {
            setErrors(prev => ({ ...prev, expiryDate: getExpiryDateError(value) }));
        }
    };

    const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 4) value = value.slice(0, 4);
        setCvv(value);
         if (touched.cvv) {
            setErrors(prev => ({ ...prev, cvv: getCvvError(value) }));
        }
    };

    if (amount === 0) {
        navigate('/');
        return null;
    }

    const showCardNumberError = touched.cardNumber && errors.cardNumber;
    const showExpiryDateError = touched.expiryDate && errors.expiryDate;
    const showCvvError = touched.cvv && errors.cvv;
    
    const cardLogos: { [key: string]: React.ReactNode } = {
        visa: <VisaIcon className="h-5 w-auto" />,
        mastercard: <MastercardIcon className="h-6 w-auto" />,
        verve: <VerveIcon className="h-5 w-auto" />,
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg w-full">
            <Header />
            <div className="text-center mb-6">
                <p className="text-lg text-gray-600">Enter your card details to pay</p>
                <p className="text-2xl font-bold text-green-600">₦{amount.toLocaleString()}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">Card Number</label>
                    <div className="relative mt-1">
                        <input 
                            type="tel" 
                            id="cardNumber"
                            autoComplete="cc-number"
                            placeholder="0000 0000 0000 0000" 
                            required 
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            onBlur={() => handleBlur('cardNumber')}
                            className={`block w-full px-3 py-2 bg-white border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 ${cardBrand ? 'pr-12' : ''} ${showCardNumberError ? 'border-red-500' : 'border-gray-300'}`}
                            aria-invalid={!!showCardNumberError}
                            aria-describedby="cardNumber-error"
                        />
                        {cardBrand && (
                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                {cardLogos[cardBrand]}
                            </div>
                        )}
                    </div>
                    {showCardNumberError && <p id="cardNumber-error" className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>}
                </div>
                <div className="flex space-x-4">
                    <div className="w-1/2">
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">Expiry Date</label>
                        <input 
                            type="tel" 
                            id="expiryDate"
                            autoComplete="cc-exp"
                            placeholder="MM / YY" 
                            required 
                            value={expiryDate}
                            onChange={handleExpiryDateChange}
                            onBlur={() => handleBlur('expiryDate')}
                            className={`mt-1 block w-full px-3 py-2 bg-white border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 ${showExpiryDateError ? 'border-red-500' : 'border-gray-300'}`} 
                            aria-invalid={!!showExpiryDateError}
                            aria-describedby="expiryDate-error"
                        />
                         {showExpiryDateError && <p id="expiryDate-error" className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>}
                    </div>
                    <div className="w-1/2">
                        <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">CVV</label>
                        <input 
                            type="tel" 
                            id="cvv"
                            autoComplete="cc-csc"
                            placeholder="123" 
                            required 
                            value={cvv}
                            onChange={handleCvvChange}
                            onBlur={() => handleBlur('cvv')}
                            className={`mt-1 block w-full px-3 py-2 bg-white border rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-green-500 focus:border-green-500 ${showCvvError ? 'border-red-500' : 'border-gray-300'}`} 
                            aria-invalid={!!showCvvError}
                            aria-describedby="cvv-error"
                        />
                        {showCvvError && <p id="cvv-error" className="mt-1 text-sm text-red-600">{errors.cvv}</p>}
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-200 transform hover:shadow-md active:scale-[0.98] active:bg-green-800 disabled:bg-gray-400 flex items-center justify-center"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing...
                        </>
                    ) : (
                        `Pay ₦${amount.toLocaleString()}`
                    )}
                </button>
            </form>
            <Footer />
        </div>
    );
};

export default CardPaymentPage;