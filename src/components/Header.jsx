import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = ['Home', 'About', 'Products', 'Contact'];

  return (
    <header className="bg-primary sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img src="/logo.svg" alt="Barakat Store Logo" className="h-8 w-8" />
          <h1 className="text-2xl font-serif font-bold text-secondary">Barakat Store</h1>
        </div>
        <nav className="hidden md:flex space-x-8">
          {navLinks.map(link => (
             <a href={`#${link.toLowerCase()}`} key={link} className="text-white hover:text-secondary transition duration-300 font-medium">{link}</a>
          ))}
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}></path>
            </svg>
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-primary/95 backdrop-blur-sm">
          <nav className="flex flex-col items-center px-2 pt-2 pb-4 space-y-3">
           {navLinks.map(link => (
             <a href={`#${link.toLowerCase()}`} key={link} onClick={() => setIsOpen(false)} className="text-white hover:text-secondary transition duration-300 font-medium py-2 w-full text-center">{link}</a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
