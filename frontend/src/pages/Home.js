import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Zap, Shield, TrendingUp } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchTestimonials();
    fetchServices();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/testimonials`);
      setTestimonials(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching testimonials:', error);
    }
  };

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/services`);
      setServices(response.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  return (
    <div className="min-h-screen">
      <section data-testid="hero-section" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-slate-900 to-black pt-20">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1765164478579-2c041dad2c7d?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Abstract technology background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <h1 className="font-syne font-bold text-5xl md:text-7xl lg:text-8xl text-white mb-6 tracking-tight">
            Innovative IT Solutions
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">& Creative Services</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
            Transform your business with cutting-edge technology and world-class creative production. We deliver excellence across ERP systems, custom development, video production, and digital marketing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/services"
              data-testid="hero-cta-services"
              className="bg-secondary text-primary font-bold rounded-full px-8 py-4 btn-glow flex items-center space-x-2 hover:scale-105 active:scale-95 transition-transform"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              data-testid="hero-cta-contact"
              className="glass-effect text-white font-bold rounded-full px-8 py-4 hover:bg-white/10 transition-all"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section data-testid="features-section" className="py-24 md:py-32 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary dark:text-white mb-4">Why Choose Us</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Excellence, innovation, and results-driven approach</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 hover:border-secondary dark:hover:border-secondary transition-all hover:shadow-xl">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">Fast Delivery</h3>
              <p className="text-slate-600 dark:text-slate-400">Rapid turnaround times without compromising quality. We value your time and deadlines.</p>
            </div>

            <div className="group p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 hover:border-secondary dark:hover:border-secondary transition-all hover:shadow-xl">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">Enterprise Security</h3>
              <p className="text-slate-600 dark:text-slate-400">Bank-grade security and compliance standards to protect your business data.</p>
            </div>

            <div className="group p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 hover:border-secondary dark:hover:border-secondary transition-all hover:shadow-xl">
              <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">Proven Results</h3>
              <p className="text-slate-600 dark:text-slate-400">Track record of delivering measurable ROI and business growth for our clients.</p>
            </div>
          </div>
        </div>
      </section>

      <section data-testid="services-preview-section" className="py-24 md:py-32 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary dark:text-white mb-4">Our Services</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Comprehensive solutions for your business needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                data-testid={`service-card-${service.id}`}
                className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 p-8 hover:border-secondary dark:hover:border-secondary transition-all hover:shadow-2xl"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">{service.name}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{service.description}</p>
                  <span className="inline-flex items-center text-secondary font-bold text-sm">
                    Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              data-testid="view-all-services"
              className="inline-flex items-center bg-primary dark:bg-white text-white dark:text-primary font-bold rounded-full px-8 py-4 hover:scale-105 transition-transform"
            >
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section data-testid="testimonials-section" className="py-24 md:py-32 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-syne font-bold text-4xl md:text-5xl text-primary dark:text-white mb-4">Client Success Stories</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Trusted by businesses worldwide</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                data-testid={`testimonial-${testimonial.id}`}
                className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-primary dark:text-white">{testimonial.client_name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-500">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="cta-section" className="py-24 md:py-32 bg-gradient-to-br from-primary via-accent to-primary">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <h2 className="font-syne font-bold text-4xl md:text-5xl text-white mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg text-slate-200 mb-8">
            Let's discuss how our services can help you achieve your goals.
          </p>
          <Link
            to="/contact"
            data-testid="cta-contact-button"
            className="inline-flex items-center bg-secondary text-primary font-bold rounded-full px-8 py-4 btn-glow hover:scale-105 active:scale-95 transition-transform"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;