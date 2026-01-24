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
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-openai-black focus:font-medium focus:outline-none focus:ring-2 focus:ring-openai-blue focus:shadow-lg focus:rounded-md dark:focus:bg-openai-gray-800 dark:focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-grow container mx-auto px-6 sm:px-8 lg:px-12 py-16 md:py-20 focus:outline-none"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
