import { useState } from 'react';

const getAvatar = (name) =>
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`;


const roleColor = {
  Student:   '#3498db',
  Teacher:   '#2ecc71',
  Developer: '#9b59b6',
  Designer:  '#e67e22',
  Manager:   '#e74c3c',
};

const initialUsers = [
  { id: 1, firstName: 'Ali',  lastName: 'Khan',   email: 'ali@gmail.com',  role: 'Student',   city: 'Karachi'  },
  { id: 2, firstName: 'Sara', lastName: 'Ahmed',  email: 'sara@gmail.com', role: 'Developer', city: 'Lahore'   },
  { id: 3, firstName: 'Omar', lastName: 'Sheikh', email: 'omar@gmail.com', role: 'Designer',  city: 'Islamabad'},
];

function App() {
  const [users,     setUsers]     = useState(initialUsers);
  const [form,      setForm]      = useState({
    firstName: '', lastName: '', email: '',
    role: '', city: '', phone: ''
  });
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [search,    setSearch]    = useState('');
  const [showForm,  setShowForm]  = useState(true);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

 
  const validate = () => {
    const err = {};
    if (form.firstName.trim().length < 3) err.firstName = '❌ Min 3 characters';
    if (form.lastName.trim().length  < 3) err.lastName  = '❌ Min 3 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = '❌ Invalid email';
    if (!form.role)                        err.role      = '❌ Select a role';
    if (form.city.trim().length < 2)       err.city      = '❌ Enter your city';
    if (!/^03\d{9}$/.test(form.phone))     err.phone     = '❌ Format: 03001234567';
    return err;
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) { setErrors(found); return; }

    setUsers([...users, { id: Date.now(), ...form }]);
    setForm({ firstName: '', lastName: '', email: '', role: '', city: '', phone: '' });
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setShowForm(false);
  };


  const handleDelete = (id) => setUsers(users.filter(u => u.id !== id));

  
  const filtered = users.filter(u =>
    `${u.firstName} ${u.lastName} ${u.role} ${u.city}`
      .toLowerCase().includes(search.toLowerCase())
  );


  const inputStyle = (field) => ({
    display: 'block', width: '100%', padding: '11px 14px',
    marginTop: '5px', borderRadius: '8px', fontSize: '14px',
    border: errors[field] ? '2px solid #e74c3c' : '2px solid #e0e0e0',
    outline: 'none', boxSizing: 'border-box',
    backgroundColor: errors[field] ? '#fff5f5' : 'white'
  });

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#f0f4f8',
      fontFamily: 'Arial, sans-serif'
    }}>


      <div style={{
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white', padding: '30px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '28px', margin: '0 0 4px' }}>👥 User Registry</h1>
          <p style={{ margin: 0, opacity: 0.85, fontSize: '14px' }}>
            Register and manage users easily
          </p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{
          padding: '10px 22px', backgroundColor: 'white',
          color: '#764ba2', border: 'none', borderRadius: '10px',
          cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
        }}>
          {showForm ? '👁️ View Cards' : '➕ Add User'}
        </button>
      </div>

      <div style={{ padding: '30px 40px' }}>

  
        {submitted && (
          <div style={{
            backgroundColor: '#2ecc71', color: 'white', padding: '14px 20px',
            borderRadius: '10px', marginBottom: '20px', fontWeight: 'bold',
            textAlign: 'center', fontSize: '15px'
          }}>
            ✅ User registered successfully!
          </div>
        )}

      
        {showForm && (
          <div style={{
            backgroundColor: 'white', borderRadius: '16px',
            padding: '32px', marginBottom: '32px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            maxWidth: '680px', margin: '0 auto 32px'
          }}>
            <h2 style={{ color: '#2c3e50', marginBottom: '24px', textAlign: 'center' }}>
              📋 Register New User
            </h2>

            <form onSubmit={handleSubmit}>

            
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ fontWeight: 'bold', color: '#555', fontSize: '14px' }}>
                    First Name *
                  </label>
                  <input name="firstName" value={form.firstName}
                    onChange={handleChange} placeholder="Ali"
                    style={inputStyle('firstName')} />
                  {errors.firstName && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.firstName}</p>}
                </div>
                <div>
                  <label style={{ fontWeight: 'bold', color: '#555', fontSize: '14px' }}>
                    Last Name *
                  </label>
                  <input name="lastName" value={form.lastName}
                    onChange={handleChange} placeholder="Khan"
                    style={inputStyle('lastName')} />
                  {errors.lastName && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.lastName}</p>}
                </div>
              </div>

        
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontWeight: 'bold', color: '#555', fontSize: '14px' }}>
                  Email Address *
                </label>
                <input name="email" value={form.email}
                  onChange={handleChange} placeholder="ali@gmail.com"
                  style={inputStyle('email')} />
                {errors.email && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.email}</p>}
              </div>

        
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <label style={{ fontWeight: 'bold', color: '#555', fontSize: '14px' }}>
                    Role *
                  </label>
                  <select name="role" value={form.role}
                    onChange={handleChange} style={inputStyle('role')}>
                    <option value="">-- Select Role --</option>
                    {Object.keys(roleColor).map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                  {errors.role && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.role}</p>}
                </div>
                <div>
                  <label style={{ fontWeight: 'bold', color: '#555', fontSize: '14px' }}>
                    City *
                  </label>
                  <input name="city" value={form.city}
                    onChange={handleChange} placeholder="Karachi"
                    style={inputStyle('city')} />
                  {errors.city && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.city}</p>}
                </div>
              </div>

          
              <div style={{ marginBottom: '24px' }}>
                <label style={{ fontWeight: 'bold', color: '#555', fontSize: '14px' }}>
                  Phone Number *
                </label>
                <input name="phone" value={form.phone}
                  onChange={handleChange} placeholder="03001234567"
                  style={inputStyle('phone')} />
                {errors.phone && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.phone}</p>}
              </div>

       
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" style={{
                  flex: 1, padding: '13px', backgroundColor: '#764ba2',
                  color: 'white', border: 'none', borderRadius: '10px',
                  fontSize: '15px', fontWeight: 'bold', cursor: 'pointer'
                }}>
                  ➕ Register User
                </button>
                <button type="button"
                  onClick={() => { setForm({ firstName: '', lastName: '', email: '', role: '', city: '', phone: '' }); setErrors({}); }}
                  style={{
                    padding: '13px 20px', backgroundColor: '#f0f0f0',
                    color: '#555', border: 'none', borderRadius: '10px',
                    fontSize: '15px', fontWeight: 'bold', cursor: 'pointer'
                  }}>
                  🔄 Reset
                </button>
              </div>

            </form>
          </div>
        )}

    
        <div style={{ maxWidth: '680px', margin: '0 auto 24px' }}>
          <input
            type="text" value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search by name, role or city..."
            style={{
              width: '100%', padding: '13px 18px', fontSize: '15px',
              borderRadius: '12px', border: '2px solid #e0e0e0',
              outline: 'none', boxSizing: 'border-box',
              backgroundColor: 'white'
            }}
          />
        </div>

    
        <div style={{
          display: 'flex', gap: '12px', justifyContent: 'center',
          marginBottom: '28px', flexWrap: 'wrap'
        }}>
          {[
            { label: '👥 Total Users',  value: users.length },
            { label: '🔍 Showing',      value: filtered.length },
          ].map(s => (
            <div key={s.label} style={{
              backgroundColor: 'white', padding: '12px 24px',
              borderRadius: '10px', textAlign: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.07)'
            }}>
              <span style={{ fontWeight: 'bold', color: '#764ba2', fontSize: '20px' }}>
                {s.value}
              </span>
              <span style={{ color: '#888', marginLeft: '8px', fontSize: '14px' }}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#aaa' }}>
            <div style={{ fontSize: '52px' }}>🔍</div>
            <p style={{ marginTop: '12px', fontSize: '16px' }}>No users found!</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '20px', maxWidth: '900px', margin: '0 auto'
          }}>
            {filtered.map(user => (
              <div key={user.id} style={{
                backgroundColor: 'white', borderRadius: '16px',
                padding: '24px', textAlign: 'center',
                boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                transition: 'transform 0.2s',
                borderTop: `4px solid ${roleColor[user.role] || '#ccc'}`
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
               
                <img
                  src={getAvatar(`${user.firstName}${user.lastName}`)}
                  alt={user.firstName}
                  style={{
                    width: '80px', height: '80px', borderRadius: '50%',
                    border: `3px solid ${roleColor[user.role] || '#ccc'}`,
                    marginBottom: '12px'
                  }}
                />

               
                <h3 style={{ color: '#2c3e50', margin: '0 0 6px', fontSize: '17px' }}>
                  {user.firstName} {user.lastName}
                </h3>

              
                <span style={{
                  backgroundColor: roleColor[user.role] || '#ccc',
                  color: 'white', padding: '3px 12px',
                  borderRadius: '20px', fontSize: '12px', fontWeight: 'bold'
                }}>
                  {user.role}
                </span>

            
                <div style={{ marginTop: '14px', fontSize: '13px', color: '#888' }}>
                  <p style={{ margin: '4px 0' }}>📧 {user.email}</p>
                  <p style={{ margin: '4px 0' }}>📍 {user.city}</p>
                  <p style={{ margin: '4px 0' }}>📞 {user.phone}</p>
                </div>

      
                <button onClick={() => handleDelete(user.id)} style={{
                  marginTop: '14px', width: '100%', padding: '8px',
                  backgroundColor: '#fdecea', color: '#e74c3c',
                  border: '1px solid #e74c3c', borderRadius: '8px',
                  cursor: 'pointer', fontWeight: 'bold', fontSize: '13px'
                }}>
                  🗑️ Remove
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