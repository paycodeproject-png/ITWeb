import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, ArrowRight } from 'lucide-react';

const PaymentCancel = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 text-center" data-testid="payment-cancel">
        <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-12 h-12 text-red-600 dark:text-red-400" />
        </div>
        <h1 className="font-syne font-bold text-4xl text-primary dark:text-white mb-4">Payment Cancelled</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
          Your payment was cancelled. No charges were made to your account.
        </p>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          If you encountered any issues or have questions, please don't hesitate to contact our support team.
        </p>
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
            to="/contact"
            data-testid="contact-support"
            className="inline-flex items-center bg-primary dark:bg-white text-white dark:text-primary font-bold rounded-full px-8 py-4 hover:scale-105 active:scale-95 transition-transform"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancel;