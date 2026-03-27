import { useState } from 'react';
import products from '../data/products';


const Stars = ({ rating }) => {
  return (
    <span style={{ color: '#f39c12', fontSize: '13px' }}>
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: '#888', marginLeft: '4px' }}>({rating})</span>
    </span>
  );
};


function Products({ addToCart, cart }) {
  const [search,     setSearch]     = useState('');
  const [category,   setCategory]   = useState('All');
  const [sortBy,     setSortBy]     = useState('default');
  const [addedIds,   setAddedIds]   = useState([]);


  const categories = ['All', ...new Set(products.map(p => p.category))];

  
  let filtered = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => category === 'All' || p.category === category);

  if (sortBy === 'price-asc')  filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'rating')     filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sortBy === 'name')       filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));


  const handleAdd = (product) => {
    addToCart(product);
    setAddedIds(prev => [...prev, product.id]);
    setTimeout(() => setAddedIds(prev => prev.filter(id => id !== product.id)), 1500);
  };


  const inCart = (id) => cart.some(item => item.id === id);

  return (
    <div style={{ padding: '36px 40px', maxWidth: '1200px', margin: '0 auto' }}>


      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '30px', fontWeight: '800', color: '#2c3e50' }}>🛍️ All Products</h1>
        <p style={{ color: '#888', marginTop: '4px' }}>
          Showing <strong>{filtered.length}</strong> of {products.length} products
        </p>
      </div>


      <div style={{
        backgroundColor: 'white', borderRadius: '14px',
        padding: '18px 24px', marginBottom: '24px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center',
      }}>

 
        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            flex: 1, minWidth: '200px', padding: '10px 14px',
            borderRadius: '8px', border: '2px solid #e0e0e0',
            outline: 'none', fontSize: '14px',
          }}
        />

    
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{
            padding: '10px 14px', borderRadius: '8px',
            border: '2px solid #e0e0e0', outline: 'none',
            fontSize: '14px', cursor: 'pointer',
          }}>
          {categories.map(c => (
            <option key={c} value={c}>{c === 'All' ? '📂 All Categories' : c}</option>
          ))}
        </select>


        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={{
            padding: '10px 14px', borderRadius: '8px',
            border: '2px solid #e0e0e0', outline: 'none',
            fontSize: '14px', cursor: 'pointer',
          }}>
          <option value="default">🔀 Default</option>
          <option value="price-asc">💰 Price: Low → High</option>
          <option value="price-desc">💰 Price: High → Low</option>
          <option value="rating">⭐ Best Rated</option>
          <option value="name">🔤 Name A–Z</option>
        </select>

 
        <button
          onClick={() => { setSearch(''); setCategory('All'); setSortBy('default'); }}
          style={{
            padding: '10px 16px', backgroundColor: '#fdecea',
            color: '#e63946', border: '1px solid #e63946',
            borderRadius: '8px', cursor: 'pointer', fontWeight: '700', fontSize: '13px',
          }}>
          ✕ Reset
        </button>
      </div>


      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            style={{
              padding: '6px 16px', borderRadius: '999px',
              border: '2px solid',
              borderColor: category === c ? '#e63946' : '#ddd',
              backgroundColor: category === c ? '#e63946' : 'white',
              color: category === c ? 'white' : '#555',
              cursor: 'pointer', fontWeight: '600', fontSize: '13px',
              transition: 'all 0.2s',
            }}>
            {c}
          </button>
        ))}
      </div>

   
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#aaa' }}>
          😕 No products found. Try a different search.
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '20px',
        }}>
          {filtered.map(product => (
            <div key={product.id} style={{
              backgroundColor: 'white', borderRadius: '16px',
              padding: '22px', textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              position: 'relative',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 10px 28px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.07)';
              }}
            >
          
              {product.stock <= 5 && (
                <span style={{
                  position: 'absolute', top: '12px', right: '12px',
                  backgroundColor: '#fdecea', color: '#e63946',
                  fontSize: '10px', fontWeight: '700', padding: '3px 8px',
                  borderRadius: '999px', border: '1px solid #e63946',
                }}>
                  Only {product.stock} left!
                </span>
              )}

          
              <div style={{ fontSize: '56px', marginBottom: '14px' }}>{product.image}</div>

            
              <div style={{ fontSize: '11px', color: '#e63946', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
                {product.category}
              </div>

             
              <div style={{ fontWeight: '700', fontSize: '16px', color: '#2c3e50', marginBottom: '6px' }}>
                {product.name}
              </div>

           
              <div style={{ marginBottom: '10px' }}>
                <Stars rating={product.rating} />
              </div>

         
              <div style={{ fontSize: '20px', fontWeight: '800', color: '#e63946', marginBottom: '16px' }}>
                Rs. {product.price.toLocaleString()}
              </div>

             
              <button
                onClick={() => handleAdd(product)}
                style={{
                  width: '100%', padding: '10px',
                  backgroundColor: addedIds.includes(product.id) ? '#2ecc71' : '#e63946',
                  color: 'white', border: 'none', borderRadius: '8px',
                  cursor: 'pointer', fontWeight: '700', fontSize: '14px',
                  transition: 'background-color 0.3s',
                }}>
                {addedIds.includes(product.id) ? '✅ Added!' : inCart(product.id) ? '🛒 Add More' : '🛒 Add to Cart'}
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Products;