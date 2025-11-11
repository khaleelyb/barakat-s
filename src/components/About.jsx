import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">About Barakat Store</h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-text-light text-lg leading-relaxed">
            Nestled in the vibrant city of Kano, Barakat Store is committed to providing our community with a wide range of high-quality products. From daily essentials to special treats, our mission is to offer convenience, value, and a friendly shopping experience to every customer who walks through our doors. We pride ourselves on our curated selection and our dedication to serving you.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
