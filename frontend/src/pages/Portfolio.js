import React, { useEffect, useState } from 'react';
import { Filter } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Portfolio = () => {
  const [portfolios, setPortfolios] = useState([]);
  const [filteredPortfolios, setFilteredPortfolios] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'technology', name: 'Technology' },
    { id: 'creative', name: 'Creative' },
    { id: 'marketing', name: 'Marketing' },
  ];

  useEffect(() => {
    fetchPortfolios();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredPortfolios(portfolios);
    } else {
      setFilteredPortfolios(portfolios.filter((p) => p.category === selectedCategory));
    }
  }, [selectedCategory, portfolios]);

  const fetchPortfolios = async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/portfolio`);
      setPortfolios(response.data);
      setFilteredPortfolios(response.data);
    } catch (error) {
      console.error('Error fetching portfolios:', error);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h1 className="font-syne font-bold text-4xl md:text-6xl text-primary dark:text-white mb-4">Our Portfolio</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Explore our successful projects and client achievements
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPortfolios.map((portfolio) => (
            <div
              key={portfolio.id}
              data-testid={`portfolio-item-${portfolio.id}`}
              className="group relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 hover:border-secondary dark:hover:border-secondary transition-all hover:shadow-2xl"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={portfolio.images[0]}
                  alt={portfolio.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="inline-block px-3 py-1 bg-secondary/20 text-secondary text-xs font-bold rounded-full mb-3">
                  {portfolio.category.charAt(0).toUpperCase() + portfolio.category.slice(1)}
                </div>
                <h3 className="font-syne font-bold text-2xl text-primary dark:text-white mb-3">{portfolio.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">{portfolio.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-500">Client</p>
                    <p className="font-bold text-primary dark:text-white">{portfolio.client}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 dark:text-slate-500">Results</p>
                    <p className="font-bold text-secondary">{portfolio.results}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPortfolios.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-600 dark:text-slate-400">No projects found in this category.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Portfolio;