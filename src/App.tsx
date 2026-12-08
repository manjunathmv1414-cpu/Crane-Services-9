import React, { useState, useEffect, useCallback } from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES, RESOURCE_ARTICLES } from './data/siteData';
import { Header, RouteState } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import {
  AboutPage,
  ArticleDetailPage,
  ContactPage,
  EquipmentPage,
  FaqPage,
  IndustriesPage,
  LegalPage,
  NotFoundPage,
  ProjectsPage,
  ResourcesPage,
  ServiceDetailPage,
  ServicesOverviewPage,
} from './components/InnerPages';

function parseHashToRoute(hash: string): RouteState {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'home') return { page: 'home' };
  if (clean === 'about') return { page: 'about' };
  if (clean === 'services') return { page: 'services' };
  if (clean.startsWith('services/')) {
    const slug = clean.slice('services/'.length);
    if (SERVICES.some((s) => s.slug === slug)) {
      return { page: 'service-detail', slug };
    }
    return { page: 'not-found' };
  }
  if (clean === 'equipment') return { page: 'equipment' };
  if (clean === 'industries') return { page: 'industries' };
  if (clean === 'projects') return { page: 'projects' };
  if (clean === 'contact') return { page: 'contact' };
  if (clean === 'faq') return { page: 'faq' };
  if (clean === 'resources') return { page: 'resources' };
  if (clean.startsWith('resources/')) {
    const slug = clean.slice('resources/'.length);
    if (RESOURCE_ARTICLES.some((a) => a.slug === slug)) {
      return { page: 'article', slug };
    }
    return { page: 'not-found' };
  }
  if (clean === 'privacy') return { page: 'privacy' };
  if (clean === 'terms') return { page: 'terms' };
  return { page: 'not-found' };
}

function routeToHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'service-detail':
      return `#/services/${route.slug}`;
    case 'article':
      return `#/resources/${route.slug}`;
    default:
      return `#/${route.page}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parseHashToRoute(window.location.hash) : { page: 'home' }
  );
  const [quotePreset, setQuotePreset] = useState<{
    service?: string;
    equipment?: string;
  }>({});

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: RouteState) => {
    setRoute(next);
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRequestQuote = useCallback(
    (preset?: { service?: string; equipment?: string }) => {
      if (preset) {
        setQuotePreset(preset);
      }

      // If current page already has an enquiry section, scroll smoothly to it; otherwise route to Contact
      const existingSection =
        document.getElementById('quote-enquiry') ||
        document.getElementById('contact-enquiry') ||
        document.querySelector('section[id$="-enquiry"]');

      if (existingSection) {
        existingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate({ page: 'contact' });
        setTimeout(() => {
          document
            .getElementById('contact-enquiry')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8FA] text-[#3F403F] pb-14 sm:pb-0">
      <Header
        route={route}
        onNavigate={navigate}
        onRequestQuote={handleRequestQuote}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
            quotePreset={quotePreset}
          />
        )}
        {route.page === 'about' && (
          <AboutPage onNavigate={navigate} onRequestQuote={handleRequestQuote} />
        )}
        {route.page === 'services' && (
          <ServicesOverviewPage
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {route.page === 'service-detail' && (
          <ServiceDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {route.page === 'equipment' && (
          <EquipmentPage
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {route.page === 'industries' && (
          <IndustriesPage
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {route.page === 'projects' && (
          <ProjectsPage
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {route.page === 'contact' && <ContactPage quotePreset={quotePreset} />}
        {route.page === 'faq' && (
          <FaqPage onNavigate={navigate} onRequestQuote={handleRequestQuote} />
        )}
        {route.page === 'resources' && (
          <ResourcesPage
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {route.page === 'article' && (
          <ArticleDetailPage
            slug={route.slug}
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
        {route.page === 'privacy' && <LegalPage type="privacy" />}
        {route.page === 'terms' && <LegalPage type="terms" />}
        {route.page === 'not-found' && (
          <NotFoundPage
            onNavigate={navigate}
            onRequestQuote={handleRequestQuote}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onRequestQuote={handleRequestQuote} />

      {/* Compact Sticky Mobile Enquiry Bar (≤ 52px tall, well within 15% mobile sticky cap) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 h-[52px] bg-[#252625] border-t border-white/15 grid grid-cols-2">
        <a
          href={COMPANY_INFO.phoneHref}
          className="flex items-center justify-center gap-2 text-xs font-bold text-white border-r border-white/15"
        >
          <Phone className="w-4 h-4 text-[#D80428]" />
          <span>Call Our Team</span>
        </a>
        <button
          type="button"
          onClick={() => handleRequestQuote()}
          className="flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#D80428] cursor-pointer"
        >
          <span>Request Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
