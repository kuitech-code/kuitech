import React, { useState } from 'react';
import { PROJECTS, PRICING_TIERS, CONTACT_INFO } from '../data/projects';
import ProjectCard from './ProjectCard';
import ImageLightbox from './ImageLightbox';

export default function PortfolioSection() {
  const [filter, setFilter] = useState('All');
  const [lightboxState, setLightboxState] = useState({
    project: null,
    index: 0,
  });

  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const getWhatsAppUrl = (projectTitle) => {
    const msg = encodeURIComponent(
      `Hello Kuitech Solutions, I'm interested in "${projectTitle}". Could you share more details and pricing?`
    );
    return `https://wa.me{CONTACT_INFO.whatsappNumber}?text=${msg}`;
  };

  return (
    <div id="projects" className="scroll-mt-20 bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER & FILTER TABS */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
             Projects & Portfolio
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-8">
            Browse desktop & mobile previews of our client websites, or explore module screenshots of our business apps and bots.
          </p>

          <div className="inline-flex rounded-lg bg-slate-900 p-1 border border-slate-800">
            {['All', 'Websites', 'Apps'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                  filter === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              whatsappUrl={getWhatsAppUrl(project.title)}
              onOpenGallery={(proj, idx) =>
                setLightboxState({ project: proj, index: idx })
              }
            />
          ))}
        </div>

        {/* PRICING & PACKAGES SECTION */}
        <div id="pricing" className="pt-8 border-t border-slate-800">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">
              Flexible Pricing for Every Project
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Project costs depend on the size and type of your software, from simple blogs to full e-commerce stores, custom apps or bots.{' '}
              <span className="text-blue-400 font-medium">
                Every website package includes SEO set up and a free Google Business Profile setup
              </span>{' '}
              so customers can find you on Google Search & Maps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-8 flex flex-col ${
                  tier.featured
                    ? 'bg-gradient-to-b from-blue-950/60 to-slate-900 border-2 border-blue-500'
                    : 'bg-slate-900 border border-slate-800'
                }`}
              >
                <h3 className="text-xl font-bold text-white mb-2">
                  {tier.name}
                </h3>
                <p className="text-slate-400 text-sm mb-6">{tier.subtitle}</p>
                <div className="text-lg font-semibold text-blue-400 mb-6">
                  Custom Quote Based on Scope
                </div>
                <ul className="space-y-3 text-sm text-slate-300 mb-8 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={getWhatsAppUrl(`${tier.name} Quote`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700 transition"
                >
                  Request a Quote
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* FULL-SCREEN LIGHTBOX GALLERY */}
      {lightboxState.project && (
        <ImageLightbox
          project={lightboxState.project}
          initialIndex={lightboxState.index}
          onClose={() => setLightboxState({ project: null, index: 0 })}
        />
      )}
    </div>
  );
}
