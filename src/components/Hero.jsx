import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative h-[60vh] min-h-[400px] bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1528698827591-e19a72a5ac8c?q=80&w=2070&auto=format&fit=crop')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-50" />
      <div className="relative container mx-auto px-6 h-full flex flex-col justify-center items-center text-center text-white">
        <h2 className="text-5xl md:text-7xl font-serif font-bold text-secondary mb-4">Welcome to Barakat Store</h2>
        <p className="text-lg md:text-xl max-w-2xl font-light">Your one-stop shop for quality goods and exceptional service in the heart of Kano.</p>
        <a href="#products" className="mt-8 bg-secondary text-primary font-bold py-3 px-8 rounded-full hover:bg-yellow-500 transition duration-300 transform hover:scale-105">
          Explore Products
        </a>
      </div>
    </section>
  );
};

export default Hero;
