import { Link, useLocation } from 'react-router-dom';


function Navbar({ cartCount }) {
  const location = useLocation();


  const isActive = (path) => location.pathname === path;

  const linkStyle = (path) => ({
    textDecoration: 'none',
    padding: '8px 18px',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '15px',
    color: isActive(path) ? '#fff' : '#555',
    backgroundColor: isActive(path) ? '#e63946' : 'transparent',
    transition: 'all 0.2s',
  });

  return (
    <nav style={{
      backgroundColor: '#fff',
      boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      padding: '0 40px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>

     
      <Link to="/" style={{ textDecoration: 'none' }}>
        <span style={{ fontSize: '24px', fontWeight: '800', color: '#e63946' }}>
          🛍️ ShopZone
        </span>
      </Link>

   
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Link to="/"         style={linkStyle('/')}>Home</Link>
        <Link to="/products" style={linkStyle('/products')}>Products</Link>

   
        <Link to="/cart" style={{ textDecoration: 'none' }}>
          <button style={{
            padding: '9px 20px',
            backgroundColor: '#e63946',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '700',
            fontSize: '15px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            position: 'relative',
          }}>
            🛒 Cart
           
            {cartCount > 0 && (
              <span style={{
                backgroundColor: '#fff',
                color: '#e63946',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '11px',
                fontWeight: '800',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;