import { useNavigate } from 'react-router-dom';
import products from '../data/products';


function Home({ addToCart }) {
  const navigate = useNavigate();

 
  const featured = products.slice(0, 4);

 
  const categories = [
    { name: 'Electronics', icon: '📱', color: '#3498db' },
    { name: 'Footwear',    icon: '👟', color: '#e74c3c' },
    { name: 'Accessories', icon: '👜', color: '#9b59b6' },
    { name: 'Sports',      icon: '⚽', color: '#2ecc71' },
    { name: 'Clothing',    icon: '👕', color: '#f39c12' },
    { name: 'Kitchen',     icon: '🍳', color: '#1abc9c' },
  ];

  return (
    <div>

      
      <div style={{
        background: 'linear-gradient(135deg, #e63946, #c1121f)',
        color: 'white',
        padding: '80px 40px',
        textAlign: 'center',
      }}>
        <p style={{ fontSize: '14px', letterSpacing: '3px', opacity: 0.85, marginBottom: '12px', textTransform: 'uppercase' }}>
          Welcome to ShopZone
        </p>
        <h1 style={{ fontSize: '52px', fontWeight: '900', lineHeight: 1.2, marginBottom: '16px' }}>
          Shop Smart.<br />Live Better.
        </h1>
        <p style={{ fontSize: '18px', opacity: 0.9, marginBottom: '36px', maxWidth: '480px', margin: '0 auto 36px' }}>
          Discover thousands of quality products at unbeatable prices. Fast delivery, easy returns.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/products')}
            style={{
              padding: '14px 36px', backgroundColor: 'white',
              color: '#e63946', border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: '800', fontSize: '16px',
            }}>
            🛍️ Shop Now
          </button>
          <button
            onClick={() => navigate('/cart')}
            style={{
              padding: '14px 36px', backgroundColor: 'transparent',
              color: 'white', border: '2px solid white', borderRadius: '10px',
              cursor: 'pointer', fontWeight: '700', fontSize: '16px',
            }}>
            🛒 View Cart
          </button>
        </div>
      </div>

      <div style={{ padding: '50px 40px', maxWidth: '1200px', margin: '0 auto' }}>

        
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px', marginBottom: '50px',
        }}>
          {[
            { icon: '📦', value: '1200+', label: 'Products' },
            { icon: '🚚', value: 'Free',  label: 'Delivery over Rs.2000' },
            { icon: '⭐', value: '4.8',   label: 'Avg Rating' },
            { icon: '🔄', value: '30 Day', label: 'Easy Returns' },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: 'white', borderRadius: '12px',
              padding: '20px', textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
            }}>
              <div style={{ fontSize: '30px' }}>{stat.icon}</div>
              <div style={{ fontSize: '22px', fontWeight: '800', color: '#e63946', marginTop: '6px' }}>{stat.value}</div>
              <div style={{ fontSize: '13px', color: '#888' }}>{stat.label}</div>
            </div>
          ))}
        </div>

      
        <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#2c3e50', marginBottom: '20px' }}>
          🏷️ Shop by Category
        </h2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)',
          gap: '14px', marginBottom: '50px',
        }}>
          {categories.map(cat => (
            <div
              key={cat.name}
              onClick={() => navigate('/products')}
              style={{
                backgroundColor: 'white', borderRadius: '12px',
                padding: '20px 10px', textAlign: 'center',
                cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                borderTop: `4px solid ${cat.color}`,
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '28px' }}>{cat.icon}</div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#555', marginTop: '8px' }}>{cat.name}</div>
            </div>
          ))}
        </div>

        
        <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#2c3e50', marginBottom: '20px' }}>
          ⭐ Featured Products
        </h2>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px',
        }}>
          {featured.map(product => (
            <div key={product.id} style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '20px', textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.07)';
              }}
            >
              <div style={{ fontSize: '52px', marginBottom: '12px' }}>{product.image}</div>
              <div style={{ fontSize: '13px', color: '#e63946', fontWeight: '600', marginBottom: '4px' }}>
                {product.category}
              </div>
              <div style={{ fontWeight: '700', color: '#2c3e50', marginBottom: '6px' }}>{product.name}</div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#e63946', marginBottom: '14px' }}>
                Rs. {product.price.toLocaleString()}
              </div>
              <button
                onClick={() => addToCart(product)}
                style={{
                  width: '100%', padding: '9px',
                  backgroundColor: '#e63946', color: 'white',
                  border: 'none', borderRadius: '8px',
                  cursor: 'pointer', fontWeight: '700', fontSize: '13px',
                }}>
                🛒 Add to Cart
              </button>
            </div>
          ))}
        </div>

        
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <button
            onClick={() => navigate('/products')}
            style={{
              padding: '14px 40px', backgroundColor: '#e63946',
              color: 'white', border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: '700', fontSize: '16px',
            }}>
            View All Products →
          </button>
        </div>

      </div>
    </div>
  );
}

export default Home;