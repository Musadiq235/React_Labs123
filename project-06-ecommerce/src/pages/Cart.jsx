import { useNavigate } from 'react-router-dom';


function Cart({ cart, removeFromCart, updateQty }) {
  const navigate = useNavigate();


  const subtotal  = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping  = subtotal === 0 ? 0 : subtotal >= 2000 ? 0 : 150;
  const total     = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>🛒</div>
        <h2 style={{ color: '#2c3e50', marginBottom: '10px' }}>Your cart is empty!</h2>
        <p style={{ color: '#888', marginBottom: '28px' }}>Add some products to get started.</p>
        <button
          onClick={() => navigate('/products')}
          style={{
            padding: '13px 36px', backgroundColor: '#e63946',
            color: 'white', border: 'none', borderRadius: '10px',
            cursor: 'pointer', fontWeight: '700', fontSize: '16px',
          }}>
          🛍️ Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '36px 40px', maxWidth: '1100px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#2c3e50', marginBottom: '28px' }}>
        🛒 Your Cart ({cart.length} item{cart.length > 1 ? 's' : ''})
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px', alignItems: 'start' }}>

    
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {cart.map(item => (
            <div key={item.id} style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '18px 22px', display: 'flex',
              alignItems: 'center', gap: '18px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.07)',
            }}>
          
              <div style={{ fontSize: '44px', minWidth: '60px', textAlign: 'center' }}>{item.image}</div>

          
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: '700', color: '#2c3e50', fontSize: '16px' }}>{item.name}</div>
                <div style={{ color: '#888', fontSize: '13px', marginTop: '2px' }}>{item.category}</div>
                <div style={{ color: '#e63946', fontWeight: '700', fontSize: '15px', marginTop: '4px' }}>
                  Rs. {item.price.toLocaleString()}
                </div>
              </div>

              
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    border: '2px solid #ddd', backgroundColor: 'white',
                    cursor: 'pointer', fontSize: '18px', fontWeight: '700',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                  −
                </button>
                <span style={{ fontWeight: '800', fontSize: '16px', minWidth: '24px', textAlign: 'center' }}>
                  {item.qty}
                </span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  style={{
                    width: '32px', height: '32px', borderRadius: '8px',
                    border: '2px solid #ddd', backgroundColor: 'white',
                    cursor: 'pointer', fontSize: '18px', fontWeight: '700',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                  +
                </button>
              </div>

             
              <div style={{ fontWeight: '800', color: '#2c3e50', fontSize: '16px', minWidth: '100px', textAlign: 'right' }}>
                Rs. {(item.price * item.qty).toLocaleString()}
              </div>

          
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  background: '#fdecea', border: '1px solid #e63946',
                  color: '#e63946', borderRadius: '8px',
                  padding: '7px 12px', cursor: 'pointer', fontWeight: '700', fontSize: '13px',
                }}>
                🗑️
              </button>
            </div>
          ))}
        </div>

        
        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        }}>
          <h3 style={{ fontWeight: '800', fontSize: '18px', color: '#2c3e50', marginBottom: '20px' }}>
            📋 Order Summary
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#555' }}>
              <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
              <span>Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#555' }}>
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? '#2ecc71' : '#555', fontWeight: '600' }}>
                {shipping === 0 ? '🎉 FREE' : `Rs. ${shipping}`}
              </span>
            </div>
            {shipping > 0 && (
              <div style={{
                backgroundColor: '#eafaf1', borderRadius: '8px',
                padding: '8px 12px', fontSize: '12px', color: '#27ae60',
              }}>
                Add Rs. {(2000 - subtotal).toLocaleString()} more for free shipping!
              </div>
            )}
            <hr style={{ border: 'none', borderTop: '2px dashed #eee' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '800', fontSize: '18px', color: '#2c3e50' }}>
              <span>Total</span>
              <span style={{ color: '#e63946' }}>Rs. {total.toLocaleString()}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            style={{
              width: '100%', padding: '14px',
              backgroundColor: '#e63946', color: 'white',
              border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: '700', fontSize: '16px', marginBottom: '10px',
            }}>
            ✅ Proceed to Checkout
          </button>

          <button
            onClick={() => navigate('/products')}
            style={{
              width: '100%', padding: '11px',
              backgroundColor: 'transparent', color: '#e63946',
              border: '2px solid #e63946', borderRadius: '10px',
              cursor: 'pointer', fontWeight: '600', fontSize: '14px',
            }}>
            ← Continue Shopping
          </button>
        </div>

      </div>
    </div>
  );
}

export default Cart;