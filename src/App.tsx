import React, { useState, useEffect } from 'react';
import { Header, Footer } from './components/Layout';
import { Page } from './types';
import { HomePage } from './pages/HomePage';
import { SolutionsPage, IndustriesPage } from './pages/SolutionsPage';
import { MethodologyPage, AuditPage, TrustPage } from './pages/MethodologyPage';
import { AboutPage, ContactPage, InsightsPage, CaseStudiesPage } from './pages/AboutPage';
import { CaseStudyDetail, ArticleDetail } from './pages/Details';

const App = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={setCurrentPage} />;
      case 'solutions':
        return <SolutionsPage onPageChange={setCurrentPage} />;
      case 'industries':
        return <IndustriesPage onPageChange={setCurrentPage} />;
      case 'methodology':
        return <MethodologyPage onPageChange={setCurrentPage} />;
      case 'case-studies':
        return <CaseStudiesPage onPageChange={setCurrentPage} />;
      case 'case-study-detail':
        return <CaseStudyDetail onPageChange={setCurrentPage} />;
      case 'insights':
        return <InsightsPage onPageChange={setCurrentPage} />;
      case 'article':
        return <ArticleDetail onPageChange={setCurrentPage} />;
      case 'audit':
        return <AuditPage onPageChange={setCurrentPage} />;
      case 'trust':
        return <TrustPage />;
      case 'about':
        return <AboutPage onPageChange={setCurrentPage} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-primary-bg text-text-main selection:bg-accent-blue/30">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
      <Footer onPageChange={setCurrentPage} />
    </div>
  );
};

export default App;
