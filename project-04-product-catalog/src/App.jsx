import { useState } from 'react';


const products = [
  { id: 1,  name: 'Laptop Pro',       price: 999,  category: 'Electronics', rating: 4.8, emoji: '💻', desc: 'High performance laptop'        },
  { id: 2,  name: 'Wireless Buds',    price: 49,   category: 'Electronics', rating: 4.5, emoji: '🎧', desc: 'Crystal clear sound quality'     },
  { id: 3,  name: 'Running Shoes',    price: 89,   category: 'Fashion',     rating: 4.3, emoji: '👟', desc: 'Lightweight & comfortable'       },
  { id: 4,  name: 'Coffee Maker',     price: 59,   category: 'Kitchen',     rating: 4.6, emoji: '☕', desc: 'Brew perfect coffee every time'  },
  { id: 5,  name: 'Mechanical KB',    price: 79,   category: 'Electronics', rating: 4.7, emoji: '⌨️', desc: 'Tactile typing experience'       },
  { id: 6,  name: 'Backpack',         price: 39,   category: 'Fashion',     rating: 4.2, emoji: '🎒', desc: 'Spacious & durable backpack'     },
  { id: 7,  name: 'Desk Lamp',        price: 29,   category: 'Kitchen',     rating: 4.0, emoji: '💡', desc: 'Adjustable brightness lamp'      },
  { id: 8,  name: 'Monitor 27"',      price: 349,  category: 'Electronics', rating: 4.9, emoji: '🖥️', desc: '4K ultra wide display'           },
  { id: 9,  name: 'Yoga Mat',         price: 25,   category: 'Sports',      rating: 4.4, emoji: '🧘', desc: 'Non-slip premium yoga mat'       },
  { id: 10, name: 'Water Bottle',     price: 19,   category: 'Sports',      rating: 4.1, emoji: '🍶', desc: 'Insulated stainless steel'       },
  { id: 11, name: 'Sunglasses',       price: 69,   category: 'Fashion',     rating: 4.3, emoji: '🕶️', desc: 'UV400 protection lenses'         },
  { id: 12, name: 'Smart Watch',      price: 199,  category: 'Electronics', rating: 4.6, emoji: '⌚', desc: 'Health & fitness tracking'       },
];

const categories = ['All', 'Electronics', 'Fashion', 'Kitchen', 'Sports'];
const sortOptions = [
  { label: 'Default',        value: 'default'     },
  { label: 'Price: Low→High',value: 'price_asc'   },
  { label: 'Price: High→Low',value: 'price_desc'  },
  { label: 'Top Rated',      value: 'rating'      },
  { label: 'Name A→Z',       value: 'name'        },
];


function Stars({ rating }) {
  return (
    <span style={{ color: '#f39c12', fontSize: '13px' }}>
      {'★'.repeat(Math.floor(rating))}
      {'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: '#888', marginLeft: '4px' }}>{rating}</span>
    </span>
  );
}

function App() {
  const [search,   setSearch]   = useState('');
  const [category, setCategory] = useState('All');
  const [sort,     setSort]     = useState('default');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [wishlist, setWishlist] = useState([]);

  
  const toggleWishlist = (id) => {
    setWishlist(prev =>
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    );
  };

  
  let filtered = products
    .filter(p => category === 'All' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => minPrice === '' || p.price >= Number(minPrice))
    .filter(p => maxPrice === '' || p.price <= Number(maxPrice));

  if (sort === 'price_asc')  filtered = [...filtered].sort((a, b) => a.price  - b.price);
  if (sort === 'price_desc') filtered = [...filtered].sort((a, b) => b.price  - a.price);
  if (sort === 'rating')     filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sort === 'name')       filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  const clearFilters = () => {
    setSearch(''); setCategory('All');
    setSort('default'); setMinPrice(''); setMaxPrice('');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f7fa', fontFamily: 'Arial, sans-serif' }}>

     
      <div style={{
        background: 'linear-gradient(135deg, #f093fb, #f5576c)',
        color: 'white', padding: '30px 40px', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '32px', margin: '0 0 6px' }}>🛍️ Product Catalog</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>
          {products.length} products — find exactly what you need!
        </p>
      </div>

      <div style={{ padding: '30px 40px' }}>

      
        <div style={{ maxWidth: '600px', margin: '0 auto 24px' }}>
          <input
            type="text" value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search products by name..."
            style={{
              width: '100%', padding: '14px 20px', fontSize: '16px',
              borderRadius: '30px', border: '2px solid #e0e0e0',
              outline: 'none', boxSizing: 'border-box',
              boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
            }}
          />
        </div>

        
        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '20px 24px', marginBottom: '24px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
          display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end'
        }}>

          
          <div>
            <p style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', marginBottom: '8px' }}>
              CATEGORY
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)} style={{
                  padding: '7px 16px', borderRadius: '20px', border: 'none',
                  cursor: 'pointer', fontWeight: 'bold', fontSize: '13px',
                  backgroundColor: category === cat ? '#f5576c' : '#f0f0f0',
                  color:           category === cat ? 'white'   : '#555',
                }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          
          <div>
            <p style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', marginBottom: '8px' }}>
              SORT BY
            </p>
            <select value={sort} onChange={e => setSort(e.target.value)} style={{
              padding: '8px 14px', borderRadius: '8px',
              border: '2px solid #e0e0e0', fontSize: '14px',
              outline: 'none', cursor: 'pointer'
            }}>
              {sortOptions.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          
          <div>
            <p style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', marginBottom: '8px' }}>
              PRICE RANGE ($)
            </p>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <input type="number" placeholder="Min" value={minPrice}
                onChange={e => setMinPrice(e.target.value)}
                style={{ width: '80px', padding: '8px', borderRadius: '8px',
                  border: '2px solid #e0e0e0', outline: 'none', fontSize: '14px' }} />
              <span style={{ color: '#888' }}>—</span>
              <input type="number" placeholder="Max" value={maxPrice}
                onChange={e => setMaxPrice(e.target.value)}
                style={{ width: '80px', padding: '8px', borderRadius: '8px',
                  border: '2px solid #e0e0e0', outline: 'none', fontSize: '14px' }} />
            </div>
          </div>

          
          <button onClick={clearFilters} style={{
            padding: '9px 18px', backgroundColor: '#fdecea',
            color: '#e74c3c', border: '1px solid #e74c3c',
            borderRadius: '8px', cursor: 'pointer',
            fontWeight: 'bold', fontSize: '13px'
          }}>
            ✕ Clear Filters
          </button>

        </div>

       
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px'
        }}>
          <p style={{ color: '#888', fontSize: '14px' }}>
            Showing <strong style={{ color: '#2c3e50' }}>{filtered.length}</strong> of{' '}
            <strong style={{ color: '#2c3e50' }}>{products.length}</strong> products
          </p>
          <span style={{
            backgroundColor: '#fff3cd', color: '#856404',
            padding: '6px 14px', borderRadius: '20px',
            fontSize: '13px', fontWeight: 'bold'
          }}>
            ❤️ Wishlist: {wishlist.length}
          </span>
        </div>

     
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#aaa' }}>
            <div style={{ fontSize: '52px' }}>😕</div>
            <h3 style={{ marginTop: '12px' }}>No products found!</h3>
            <button onClick={clearFilters} style={{
              marginTop: '16px', padding: '10px 24px',
              backgroundColor: '#f5576c', color: 'white',
              border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
            }}>
              Clear Filters
            </button>
          </div>
        ) : (

          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px'
          }}>
            {filtered.map(product => (
              <div key={product.id} style={{
                backgroundColor: 'white', borderRadius: '14px',
                padding: '20px', textAlign: 'center',
                boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
                transition: 'transform 0.2s',
                position: 'relative'
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >

             
                <button onClick={() => toggleWishlist(product.id)} style={{
                  position: 'absolute', top: '12px', right: '12px',
                  background: 'none', border: 'none', fontSize: '20px',
                  cursor: 'pointer'
                }}>
                  {wishlist.includes(product.id) ? '❤️' : '🤍'}
                </button>

              
                <span style={{
                  position: 'absolute', top: '12px', left: '12px',
                  backgroundColor: '#f0f4ff', color: '#764ba2',
                  padding: '2px 8px', borderRadius: '10px',
                  fontSize: '11px', fontWeight: 'bold'
                }}>
                  {product.category}
                </span>

              
                <div style={{ fontSize: '52px', margin: '20px 0 10px' }}>
                  {product.emoji}
                </div>

           
                <h3 style={{ color: '#2c3e50', margin: '0 0 6px', fontSize: '16px' }}>
                  {product.name}
                </h3>

                
                <p style={{ color: '#aaa', fontSize: '12px', margin: '0 0 10px' }}>
                  {product.desc}
                </p>

             
                <div style={{ marginBottom: '12px' }}>
                  <Stars rating={product.rating} />
                </div>

             
                <div style={{
                  fontSize: '22px', fontWeight: 'bold',
                  color: '#f5576c', marginBottom: '14px'
                }}>
                  ${product.price}
                </div>

                <button style={{
                  width: '100%', padding: '10px',
                  background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                  color: 'white', border: 'none', borderRadius: '8px',
                  cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
                }}>
                  🛒 Add to Cart
                </button>

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
