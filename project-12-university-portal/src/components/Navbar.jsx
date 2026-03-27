import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const links = [
    { path: '/',          label: '🏠 Home'      },
    { path: '/students',  label: '👨‍🎓 Students'  },
    { path: '/add',       label: '➕ Add Student' },
  ];

  return (
    <nav style={{
      backgroundColor: '#1a237e',
      padding: '0 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
    }}>
   
      <div style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', padding: '16px 0' }}>
        🎓 UniPortal
      </div>

    
      <div style={{ display: 'flex', gap: '4px' }}>
        {links.map(link => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              style={{
                color:           isActive ? '#1a237e' : 'rgba(255,255,255,0.85)',
                backgroundColor: isActive ? 'white'   : 'transparent',
                padding:         '10px 20px',
                borderRadius:    '6px',
                textDecoration:  'none',
                fontWeight:      isActive ? 'bold' : 'normal',
                fontSize:        '14px',
                transition:      'all 0.2s'
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;