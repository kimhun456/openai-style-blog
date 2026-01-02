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
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-white dark:bg-black text-black dark:text-white border border-black dark:border-white rounded-md shadow-lg"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className="flex-grow container mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-20"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
