import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Services = () => {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'technology', name: 'Technology Solutions' },
    { id: 'creative', name: 'Creative Services' },
    { id: 'marketing', name: 'Digital Marketing' },
  ];

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredServices(services);
    } else {
      setFilteredServices(services.filter((s) => s.category === selectedCategory));
    }
  }, [selectedCategory, services]);

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/services`);
      setServices(response.data);
      setFilteredServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h1 className="font-syne font-bold text-4xl md:text-6xl text-primary dark:text-white mb-4">Our Services</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Comprehensive IT solutions and creative services tailored to your business needs
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
            <Filter className="w-5 h-5" />
            <span className="font-dmSans text-sm">Filter:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              data-testid={`filter-${category.id}`}
              className={`px-6 py-2 rounded-full font-dmSans text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-secondary text-primary'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              data-testid={`service-card-${service.id}`}
              className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 hover:border-secondary dark:hover:border-secondary transition-all hover:shadow-2xl"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary text-xs font-bold rounded-full mb-3">
                  {service.category.charAt(0).toUpperCase() + service.category.slice(1)}
                </div>
                <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">{service.name}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="text-secondary mt-0.5">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center text-secondary font-bold text-sm">
                  View Details <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-600 dark:text-slate-400">No services found in this category.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Services;