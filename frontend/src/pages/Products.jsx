import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import './Products.css';
import Ring from '../img/ring.jpg';



const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching products:', err);
        // Fallback to static products
        setProducts([
          {
            id: 1,
            name: 'Gold Ring',
            price: 15000,
            description: 'Beautiful 22K gold ring with elegant design',
            image: Ring,
          },
          {
            id: 2,
            name: 'Diamond Necklace',
            price: 45000,
            description: 'Stunning diamond necklace set in white gold',
            image: 'https://via.placeholder.com/300x300?text=Diamond+Necklace',
          },
          {
            id: 3,
            name: 'Silver Earrings',
            price: 5000,
            description: 'Elegant silver earrings with pearl finish',
            image: 'https://via.placeholder.com/300x300?text=Silver+Earrings',
          },
          {
            id: 4,
            name: 'Pearl Bracelet',
            price: 8000,
            description: 'Premium pearl bracelet with gold clasp',
            image: 'https://via.placeholder.com/300x300?text=Pearl+Bracelet',
          },
          {
            id: 5,
            name: 'Gold Bangle',
            price: 25000,
            description: '18K gold bangle with intricate carvings',
            image: 'https://via.placeholder.com/300x300?text=Gold+Bangle',
          },
          {
            id: 6,
            name: 'Gemstone Ring',
            price: 20000,
            description: 'Elegant ring with precious gemstone',
            image: 'https://via.placeholder.com/300x300?text=Gemstone+Ring',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div className="products-container"><p>Loading products...</p></div>;
  }

  return (
    <div className="products-container">
      <h1>Our Jewelry Collection</h1>
      {error && <p className="error-message">{error}</p>}
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
