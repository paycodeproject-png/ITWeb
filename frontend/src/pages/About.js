import React from 'react';
import { CheckCircle, Users, Award, Globe } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, label: 'Happy Clients', value: '500+' },
    { icon: Award, label: 'Projects Completed', value: '1000+' },
    { icon: Globe, label: 'Countries Served', value: '50+' },
    { icon: CheckCircle, label: 'Success Rate', value: '99%' },
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions that give you a competitive advantage.',
    },
    {
      title: 'Client-Centric',
      description: 'Your success is our success. We work closely with you to understand your needs and exceed expectations.',
    },
    {
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in every project, ensuring reliable and scalable solutions.',
    },
    {
      title: 'Transparent Process',
      description: 'Clear communication and honest pricing. No hidden fees or surprises.',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-24">
        <div className="text-center mb-16">
          <h1 className="font-syne font-bold text-4xl md:text-6xl text-primary dark:text-white mb-6">About TechSolutions</h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            We are a global leader in IT solutions and creative services, empowering businesses with innovative technology and world-class production.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`} className="text-center">
                <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-secondary" />
                </div>
                <div className="font-syne font-bold text-4xl text-primary dark:text-white mb-2">{stat.value}</div>
                <div className="text-slate-600 dark:text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl overflow-hidden mb-24">
          <img
            src="https://images.unsplash.com/photo-1758518731468-98e90ffd7430?crop=entropy&cs=srgb&fm=jpg&q=85"
            alt="Our team"
            className="w-full h-96 object-cover"
          />
        </div>
      </section>

      <section className="bg-slate-50 dark:bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-syne font-bold text-3xl md:text-5xl text-primary dark:text-white mb-4">Our Mission</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              To transform businesses through innovative technology solutions and creative excellence, making advanced digital services accessible to companies worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                data-testid={`value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="p-8 rounded-3xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10"
              >
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">{value.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center">
            <h2 className="font-syne font-bold text-3xl md:text-5xl text-primary dark:text-white mb-6">Our Expertise</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900">
                <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">Technology Solutions</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Enterprise-grade ERP systems, custom software development, cloud infrastructure, and automation solutions.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900">
                <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">Creative Production</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Professional video editing, audio production, music creation, and motion graphics for brands worldwide.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900">
                <h3 className="font-syne font-bold text-xl text-primary dark:text-white mb-3">Digital Marketing</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Data-driven marketing strategies, SEO optimization, social media management, and performance advertising.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;