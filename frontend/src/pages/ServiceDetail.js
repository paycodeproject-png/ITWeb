import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchService();
  }, [id]);

  const fetchService = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/services/${id}`);
      setService(response.data);
    } catch (error) {
      console.error('Error fetching service:', error);
      toast.error('Service not found');
      navigate('/services');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (tier) => {
    try {
      const originUrl = window.location.origin;
      const response = await axios.post(`${BACKEND_URL}/api/checkout/session`, {
        package_id: tier.package_id,
        origin_url: originUrl,
      });

      if (response.data.url) {
        window.location.href = response.data.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to initiate checkout. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!service) return null;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <button
          onClick={() => navigate('/services')}
          data-testid="back-button"
          className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-secondary mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Services</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="inline-block px-4 py-1 bg-secondary/20 text-secondary text-sm font-bold rounded-full mb-4">
              {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
            </div>
            <h1 className="font-syne font-bold text-4xl md:text-5xl text-primary dark:text-white mb-6">{service.name}</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">{service.description}</p>

            <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-4">Key Features</h3>
            <ul className="space-y-3">
              {service.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-400">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl overflow-hidden">
            <img
              src={service.image}
              alt={service.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mb-16">
          <h2 className="font-syne font-bold text-3xl md:text-4xl text-primary dark:text-white text-center mb-12">Pricing Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.pricing_tiers.map((tier, index) => (
              <div
                key={index}
                data-testid={`pricing-tier-${tier.name.toLowerCase().replace(/\s+/g, '-')}`}
                className={`relative rounded-3xl p-10 transition-all duration-500 ${
                  tier.recommended
                    ? 'bg-primary dark:bg-slate-900 border-2 border-secondary shadow-2xl shadow-secondary/20 scale-105'
                    : 'bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:shadow-2xl hover:shadow-primary/10'
                }`}
              >
                {tier.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-block px-4 py-1 bg-secondary text-primary text-sm font-bold rounded-full">
                      Recommended
                    </span>
                  </div>
                )}
                
                <h3 className={`font-syne font-bold text-2xl mb-2 ${
                  tier.recommended ? 'text-white' : 'text-primary dark:text-white'
                }`}>
                  {tier.name}
                </h3>
                
                <div className="mb-6">
                  <span className={`font-syne font-bold text-4xl ${
                    tier.recommended ? 'text-white' : 'text-primary dark:text-white'
                  }`}>
                    ${tier.price.toLocaleString()}
                  </span>
                  <span className={tier.recommended ? 'text-slate-300' : 'text-slate-500'}> / project</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                        tier.recommended ? 'text-secondary' : 'text-secondary'
                      }`} />
                      <span className={`text-sm ${
                        tier.recommended ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
                      }`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchase(tier)}
                  data-testid={`purchase-button-${tier.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`w-full py-3 rounded-full font-bold transition-all ${
                    tier.recommended
                      ? 'bg-secondary text-primary btn-glow hover:scale-105 active:scale-95'
                      : 'bg-primary dark:bg-white text-white dark:text-primary hover:scale-105 active:scale-95'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;