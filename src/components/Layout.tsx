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
        className="fixed top-4 left-4 z-[100] -translate-y-[200%] focus:translate-y-0 transition-transform bg-openai-blue text-white px-4 py-2 rounded shadow-lg font-medium"
      >
        Skip to content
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
