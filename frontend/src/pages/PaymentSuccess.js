import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentStatus, setPaymentStatus] = useState('checking');
  const [paymentDetails, setPaymentDetails] = useState(null);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (sessionId) {
      pollPaymentStatus(sessionId);
    }
  }, [sessionId]);

  const pollPaymentStatus = async (sessionId, attempts = 0) => {
    const maxAttempts = 5;
    const pollInterval = 2000;

    if (attempts >= maxAttempts) {
      setPaymentStatus('timeout');
      return;
    }

    try {
      const response = await axios.get(`${BACKEND_URL}/api/checkout/status/${sessionId}`);
      const data = response.data;

      if (data.payment_status === 'paid') {
        setPaymentStatus('success');
        setPaymentDetails(data);
        return;
      } else if (data.status === 'expired') {
        setPaymentStatus('expired');
        return;
      }

      setTimeout(() => pollPaymentStatus(sessionId, attempts + 1), pollInterval);
    } catch (error) {
      console.error('Error checking payment status:', error);
      setPaymentStatus('error');
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 text-center">
        {paymentStatus === 'checking' && (
          <div data-testid="payment-checking">
            <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <h1 className="font-syne font-bold text-3xl text-primary dark:text-white mb-4">Processing Payment...</h1>
            <p className="text-slate-600 dark:text-slate-400">Please wait while we confirm your payment.</p>
          </div>
        )}

        {paymentStatus === 'success' && (
          <div data-testid="payment-success">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h1 className="font-syne font-bold text-4xl text-primary dark:text-white mb-4">Payment Successful!</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              Thank you for your purchase. We've received your payment and will start working on your project shortly.
            </p>
            {paymentDetails && (
              <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 mb-8 text-left">
                <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-4">Payment Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Amount:</span>
                    <span className="font-bold text-primary dark:text-white">
                      ${(paymentDetails.amount_total / 100).toFixed(2)} {paymentDetails.currency.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Status:</span>
                    <span className="font-bold text-secondary capitalize">{paymentDetails.payment_status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Transaction ID:</span>
                    <span className="font-mono text-xs text-primary dark:text-white">{sessionId.slice(-12)}</span>
                  </div>
                </div>
              </div>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/services"
                data-testid="back-to-services"
                className="inline-flex items-center bg-secondary text-primary font-bold rounded-full px-8 py-4 btn-glow hover:scale-105 active:scale-95 transition-transform"
              >
                Browse Services
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/"
                data-testid="back-to-home"
                className="inline-flex items-center bg-primary dark:bg-white text-white dark:text-primary font-bold rounded-full px-8 py-4 hover:scale-105 active:scale-95 transition-transform"
              >
                Go Home
              </Link>
            </div>
          </div>
        )}

        {(paymentStatus === 'timeout' || paymentStatus === 'error' || paymentStatus === 'expired') && (
          <div data-testid="payment-error">
            <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">⚠️</span>
            </div>
            <h1 className="font-syne font-bold text-4xl text-primary dark:text-white mb-4">Payment Status Unknown</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
              We couldn't confirm your payment status. Please check your email for confirmation or contact support.
            </p>
            <Link
              to="/contact"
              data-testid="contact-support"
              className="inline-flex items-center bg-secondary text-primary font-bold rounded-full px-8 py-4 btn-glow hover:scale-105 active:scale-95 transition-transform"
            >
              Contact Support
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccess;