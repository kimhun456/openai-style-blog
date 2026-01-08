import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-dvh flex flex-col bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-white dark:focus:bg-openai-black focus:text-openai-black dark:focus:text-openai-white focus:font-medium focus:shadow-xl focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-openai-blue transition-opacity duration-300"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className="flex-grow container mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-20"
        tabIndex={-1}
      >
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
