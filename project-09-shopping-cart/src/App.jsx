import { useState } from 'react';


const allProducts = [
  { id: 1,  name: 'Wireless Headphones', price: 2999, category: 'Electronics', emoji: '🎧' },
  { id: 2,  name: 'Running Shoes',       price: 3499, category: 'Footwear',    emoji: '👟' },
  { id: 3,  name: 'Backpack',            price: 1899, category: 'Bags',        emoji: '🎒' },
  { id: 4,  name: 'Sunglasses',          price: 1299, category: 'Accessories', emoji: '🕶️' },
  { id: 5,  name: 'Smart Watch',         price: 5999, category: 'Electronics', emoji: '⌚' },
  { id: 6,  name: 'Water Bottle',        price: 599,  category: 'Fitness',     emoji: '🍶' },
  { id: 7,  name: 'Notebook',            price: 299,  category: 'Stationery',  emoji: '📓' },
  { id: 8,  name: 'Desk Lamp',           price: 1099, category: 'Home',        emoji: '💡' },
  { id: 9,  name: 'Yoga Mat',            price: 799,  category: 'Fitness',     emoji: '🧘' },
  { id: 10, name: 'Coffee Mug',          price: 449,  category: 'Home',        emoji: '☕' },
  { id: 11, name: 'Bluetooth Speaker',   price: 2499, category: 'Electronics', emoji: '🔊' },
  { id: 12, name: 'Wallet',              price: 899,  category: 'Accessories', emoji: '👛' },
];

const categories = ['All', ...new Set(allProducts.map(p => p.category))];


const fmt = (n) => `Rs. ${n.toLocaleString()}`;

function App() {
  const [cart,    setCart]    = useState([]);
  const [search,  setSearch]  = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [showCart, setShowCart]   = useState(false);

 
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const changeQty = (id, delta) => {
    setCart(prev => prev
      .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
      .filter(i => i.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  // ── Derived ────────────────────────────────────
  const totalItems    = cart.reduce((a, i) => a + i.qty, 0);
  const totalPrice    = cart.reduce((a, i) => a + i.price * i.qty, 0);
  const discount      = totalPrice >= 5000 ? Math.round(totalPrice * 0.1) : 0;
  const deliveryFee   = totalPrice >= 3000 ? 0 : 199;
  const grandTotal    = totalPrice - discount + deliveryFee;

  const inCart = (id) => cart.find(i => i.id === id);

  const filtered = allProducts
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => catFilter === 'All' || p.category === catFilter);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

  
      <div style={{
        background: 'linear-gradient(135deg, #11998e, #38ef7d)',
        color: 'white', padding: '20px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)'
      }}>
        <div>
          <h1 style={{ fontSize: '26px', margin: '0 0 2px' }}>🛒 ShopEasy</h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '13px' }}>Find your favourite products</p>
        </div>
        <button onClick={() => setShowCart(!showCart)} style={{
          padding: '10px 22px', backgroundColor: 'white',
          color: '#11998e', border: 'none', borderRadius: '10px',
          cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
          display: 'flex', alignItems: 'center', gap: '8px'
        }}>
          🛒 Cart
          {totalItems > 0 && (
            <span style={{
              backgroundColor: '#e74c3c', color: 'white',
              borderRadius: '50%', width: '22px', height: '22px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: 'bold'
            }}>
              {totalItems}
            </span>
          )}
        </button>
      </div>

      <div style={{ padding: '28px 40px' }}>

    
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px', marginBottom: '24px'
        }}>
          {[
            { label: '🛍️ Total Products',  value: allProducts.length,  bg: '#3498db' },
            { label: '🛒 Items in Cart',   value: totalItems,           bg: '#2ecc71' },
            { label: '💰 Cart Total',      value: fmt(totalPrice),      bg: '#f39c12' },
            { label: '🚚 Free Delivery',   value: totalPrice >= 3000 ? '✅ Yes' : `Rs. ${3000 - totalPrice} away`, bg: '#9b59b6' },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: stat.bg, color: 'white',
              padding: '18px', borderRadius: '12px', textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{stat.value}</div>
              <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.9 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: showCart ? '1fr 380px' : '1fr', gap: '24px' }}>

          
          <div>

         
            <div style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '16px 20px', marginBottom: '20px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
              display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center'
            }}>
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                placeholder="🔍 Search products..."
                style={{
                  flex: 1, minWidth: '180px', padding: '10px 14px',
                  borderRadius: '8px', border: '2px solid #e0e0e0',
                  outline: 'none', fontSize: '14px'
                }} />

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {categories.map(cat => (
                  <button key={cat} onClick={() => setCatFilter(cat)} style={{
                    padding: '7px 14px', borderRadius: '20px', fontSize: '12px',
                    fontWeight: 'bold', cursor: 'pointer', border: 'none',
                    backgroundColor: catFilter === cat ? '#11998e' : '#f0f4f8',
                    color: catFilter === cat ? 'white' : '#666',
                  }}>
                    {cat}
                  </button>
                ))}
              </div>

              <span style={{ color: '#888', fontSize: '13px', whiteSpace: 'nowrap' }}>
                {filtered.length} products
              </span>
            </div>

         
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '16px'
            }}>
              {filtered.length === 0 ? (
                <div style={{ gridColumn: '1/-1', textAlign: 'center', color: '#aaa', padding: '40px' }}>
                  😕 No products found
                </div>
              ) : filtered.map(product => {
                const cartItem = inCart(product.id);
                return (
                  <div key={product.id} style={{
                    backgroundColor: 'white', borderRadius: '14px',
                    padding: '20px', textAlign: 'center',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
                    border: cartItem ? '2px solid #11998e' : '2px solid transparent',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>{product.emoji}</div>
                    <div style={{ fontWeight: 'bold', color: '#2c3e50', marginBottom: '4px', fontSize: '14px' }}>
                      {product.name}
                    </div>
                    <div style={{ fontSize: '11px', color: '#aaa', marginBottom: '8px' }}>
                      {product.category}
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#11998e', marginBottom: '12px' }}>
                      {fmt(product.price)}
                    </div>

                    {cartItem ? (
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '8px' }}>
                          <button onClick={() => changeQty(product.id, -1)} style={{
                            width: '28px', height: '28px', borderRadius: '50%',
                            border: 'none', backgroundColor: '#fdecea', color: '#e74c3c',
                            cursor: 'pointer', fontWeight: 'bold', fontSize: '16px'
                          }}>−</button>
                          <span style={{ fontWeight: 'bold', fontSize: '16px', color: '#2c3e50' }}>
                            {cartItem.qty}
                          </span>
                          <button onClick={() => changeQty(product.id, 1)} style={{
                            width: '28px', height: '28px', borderRadius: '50%',
                            border: 'none', backgroundColor: '#eafaf1', color: '#2ecc71',
                            cursor: 'pointer', fontWeight: 'bold', fontSize: '16px'
                          }}>+</button>
                        </div>
                        <div style={{ fontSize: '12px', color: '#11998e', fontWeight: 'bold' }}>
                          ✅ In Cart
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => addToCart(product)} style={{
                        width: '100%', padding: '9px',
                        backgroundColor: '#11998e', color: 'white',
                        border: 'none', borderRadius: '8px',
                        cursor: 'pointer', fontWeight: 'bold', fontSize: '13px'
                      }}>
                        ➕ Add to Cart
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        
          {showCart && (
            <div style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              alignSelf: 'start', position: 'sticky', top: '90px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <h3 style={{ color: '#2c3e50', margin: 0 }}>🛒 Your Cart ({totalItems})</h3>
                {cart.length > 0 && (
                  <button onClick={clearCart} style={{
                    padding: '5px 12px', backgroundColor: '#fdecea',
                    color: '#e74c3c', border: '1px solid #e74c3c',
                    borderRadius: '6px', cursor: 'pointer',
                    fontWeight: 'bold', fontSize: '12px'
                  }}>
                    🗑️ Clear
                  </button>
                )}
              </div>

              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#aaa', padding: '40px 0' }}>
                  🛒 Your cart is empty<br />
                  <span style={{ fontSize: '12px' }}>Add some products!</span>
                </div>
              ) : (
                <>
                
                  <div style={{ maxHeight: '340px', overflowY: 'auto', marginBottom: '16px' }}>
                    {cart.map(item => (
                      <div key={item.id} style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        padding: '10px 0', borderBottom: '1px solid #f0f0f0'
                      }}>
                        <span style={{ fontSize: '28px' }}>{item.emoji}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 'bold', fontSize: '13px', color: '#2c3e50' }}>
                            {item.name}
                          </div>
                          <div style={{ fontSize: '12px', color: '#11998e', fontWeight: 'bold' }}>
                            {fmt(item.price)} × {item.qty}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <button onClick={() => changeQty(item.id, -1)} style={{
                            width: '24px', height: '24px', borderRadius: '50%',
                            border: 'none', backgroundColor: '#fdecea', color: '#e74c3c',
                            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
                          }}>−</button>
                          <span style={{ fontSize: '13px', fontWeight: 'bold', minWidth: '16px', textAlign: 'center' }}>
                            {item.qty}
                          </span>
                          <button onClick={() => changeQty(item.id, 1)} style={{
                            width: '24px', height: '24px', borderRadius: '50%',
                            border: 'none', backgroundColor: '#eafaf1', color: '#2ecc71',
                            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
                          }}>+</button>
                          <button onClick={() => removeFromCart(item.id)} style={{
                            width: '24px', height: '24px', borderRadius: '50%',
                            border: 'none', backgroundColor: '#fdecea', color: '#e74c3c',
                            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', marginLeft: '2px'
                          }}>×</button>
                        </div>
                      </div>
                    ))}
                  </div>

                 
                  <div style={{
                    backgroundColor: '#f8f9fa', borderRadius: '10px',
                    padding: '14px', marginBottom: '14px'
                  }}>
                    {[
                      { label: 'Subtotal',     value: fmt(totalPrice) },
                      { label: discount > 0 ? '🎉 Discount (10%)' : 'Discount',
                        value: discount > 0 ? `− ${fmt(discount)}` : 'None',
                        color: discount > 0 ? '#2ecc71' : '#aaa' },
                      { label: '🚚 Delivery',  value: deliveryFee === 0 ? 'FREE' : fmt(deliveryFee),
                        color: deliveryFee === 0 ? '#2ecc71' : '#e74c3c' },
                    ].map(row => (
                      <div key={row.label} style={{
                        display: 'flex', justifyContent: 'space-between',
                        marginBottom: '8px', fontSize: '13px'
                      }}>
                        <span style={{ color: '#666' }}>{row.label}</span>
                        <span style={{ fontWeight: 'bold', color: row.color || '#2c3e50' }}>{row.value}</span>
                      </div>
                    ))}
                    <div style={{ borderTop: '1px solid #ddd', paddingTop: '10px', marginTop: '4px',
                      display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 'bold', color: '#2c3e50' }}>Grand Total</span>
                      <span style={{ fontWeight: 'bold', fontSize: '16px', color: '#11998e' }}>
                        {fmt(grandTotal)}
                      </span>
                    </div>
                  </div>

                
                  {discount === 0 && (
                    <div style={{
                      backgroundColor: '#fff8e1', borderRadius: '8px',
                      padding: '10px 12px', marginBottom: '12px',
                      fontSize: '12px', color: '#f39c12', fontWeight: 'bold',
                      border: '1px solid #f39c12'
                    }}>
                      🎉 Add Rs. {fmt(5000 - totalPrice)} more for 10% discount!
                    </div>
                  )}

                  
                  <button onClick={() => alert(`✅ Order placed!\n\nItems: ${totalItems}\nTotal: ${fmt(grandTotal)}\n\nThank you for shopping! 🎉`)}
                    style={{
                      width: '100%', padding: '13px',
                      backgroundColor: '#11998e', color: 'white',
                      border: 'none', borderRadius: '10px',
                      cursor: 'pointer', fontWeight: 'bold', fontSize: '15px'
                    }}>
                    ✅ Place Order — {fmt(grandTotal)}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;