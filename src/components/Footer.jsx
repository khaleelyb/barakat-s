import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-serif font-bold text-secondary">Barakat Store</h3>
            <p className="text-gray-300 mt-2">39 Korau Rd, Kano 700213, Kano</p>
            <p className="text-gray-300">0907 695 7618</p>
          </div>
          <div className="flex space-x-4 mb-6 md:mb-0">
            <a href="#" className="text-gray-300 hover:text-secondary text-2xl transition-colors"><FaFacebook /></a>
            <a href="#" className="text-gray-300 hover:text-secondary text-2xl transition-colors"><FaInstagram /></a>
            <a href="#" className="text-gray-300 hover:text-secondary text-2xl transition-colors"><FaTwitter /></a>
            <a href="#" className="text-gray-300 hover:text-secondary text-2xl transition-colors"><FaWhatsapp /></a>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {year} Barakat Store. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
