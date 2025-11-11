import React from 'react';

const products = [
  {
    id: 1,
    name: 'Fresh Produce Box',
    price: '₦5,000',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Artisanal Bread',
    price: '₦1,500',
    image: 'https://images.unsplash.com/photo-1534620808146-d33bb39128b2?q=80&w=1974&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Imported Spices',
    price: '₦2,500',
    image: 'https://images.unsplash.com/photo-1600742632288-e2b5e7188714?q=80&w=1964&auto=format&fit=crop',
  },
    {
    id: 4,
    name: 'Dairy & Eggs',
    price: '₦3,000',
    image: 'https://images.unsplash.com/photo-1628088062854-37a1e8b96582?q=80&w=1974&auto=format&fit=crop',
  },
];

const ProductCard = ({ name, price, image }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <img src={image} alt={name} className="w-full h-56 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold font-serif text-primary mb-2">{name}</h3>
      <p className="text-secondary font-semibold text-lg">{price}</p>
    </div>
  </div>
);

const Products = () => {
  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">Our Featured Products</h2>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
