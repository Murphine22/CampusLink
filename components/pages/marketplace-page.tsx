'use client';

import { useState } from 'react';

const products = [
  { name: 'Intro to Algorithms', type: 'Textbook', condition: 'Like New', price: '8,500', currency: '₦', image: 'bg-green-600' },
  { name: 'HP EliteBook 840', type: 'Laptop', condition: 'Used', price: '185,000', currency: '₦', image: 'bg-secondary' },
  { name: 'Study Desk', type: 'Furniture', condition: 'Fair', price: '12,000', currency: '₦', image: 'bg-amber-600' },
  { name: 'Casio fx-991ES', type: 'Calculator', condition: 'New', price: '7,200', currency: '₦', image: 'bg-green-600' },
  { name: 'Mini Fridge - 50L', type: 'Hostel', condition: 'Good', price: '42,000', currency: '₦', image: 'bg-secondary' },
  { name: 'Engineering Drawing', type: 'Textbook', condition: 'Good', price: '5,800', currency: '₦', image: 'bg-green-600' },
];

const categories = ['All', 'Textbooks', 'Gadgets', 'Furniture', 'Hostel', 'Fashion', 'Tickets'];

export function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <div className="p-6 md:p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Marketplace</h1>
        <p className="text-muted-foreground">Buy & sell textbooks, gadgets and hostel essentials — escrow-protected.</p>
      </div>

      {/* Categories and CTA */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between items-start md:items-center">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-muted text-foreground hover:bg-muted/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button className="px-6 py-2 bg-primary hover:bg-green-700 text-white rounded-lg text-sm font-semibold transition-colors">
          + List Item
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, idx) => (
          <div key={idx} className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <div className={`${product.image} h-32 flex items-center justify-center`}></div>
            <div className="p-4">
              <h3 className="font-bold text-foreground mb-1">{product.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{product.type} · {product.condition}</p>
              <div className="flex justify-between items-center mb-3">
                <span className="text-lg font-bold text-primary">{product.currency}{product.price}</span>
                <span className="text-xs bg-green-100 text-primary px-2 py-1 rounded">Escrow protected</span>
              </div>
              <button className="w-full px-4 py-2 bg-primary hover:bg-green-700 text-white rounded-lg font-semibold transition-colors text-sm">
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
