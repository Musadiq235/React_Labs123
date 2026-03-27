import { useState } from 'react';


const profileData = {
  name:     'Musadique Hussain',
  email:    'musadiquehussain@email.com',
  phone:    '+92 300 1234567',
  city:     'Karachi, Pakistan',
  role:     'Full Stack Developer',
  joined:   'January 2023',
  avatar:   '👨‍💻',
  bio:      'Passionate developer with 3 years of experience in React, Node.js and MongoDB. Love building clean and user-friendly interfaces.',
  skills:   ['React', 'JavaScript', 'Node.js', 'MongoDB', 'CSS', 'Git'],
  stats: [
    { label: 'Projects Done', value: 24,    color: '#3498db' },
    { label: 'Tasks Complete', value: 138,  color: '#2ecc71' },
    { label: 'Reviews Given',  value: 57,   color: '#f39c12' },
    { label: 'Badges Earned',  value: 12,   color: '#9b59b6' },
  ],
};

const settingsData = {
  notifications: [
    { id: 1, label: 'Email Notifications',   desc: 'Receive updates via email',         value: true  },
    { id: 2, label: 'SMS Alerts',            desc: 'Get SMS for important events',       value: false },
    { id: 3, label: 'Push Notifications',    desc: 'Browser push notifications',         value: true  },
    { id: 4, label: 'Weekly Report',         desc: 'Receive weekly summary email',       value: true  },
    { id: 5, label: 'Order Updates',         desc: 'Track your order status',            value: false },
  ],
  privacy: [
    { id: 6, label: 'Public Profile',        desc: 'Let others find your profile',       value: true  },
    { id: 7, label: 'Show Online Status',    desc: 'Display when you are active',        value: false },
    { id: 8, label: 'Data Analytics',        desc: 'Help improve with usage data',       value: true  },
  ],
};

const ordersData = [
  { id: '#ORD-001', item: 'Wireless Headphones', emoji: '🎧', date: '15 Mar 2024', amount: 2999,  status: 'Delivered'  },
  { id: '#ORD-002', item: 'Running Shoes',        emoji: '👟', date: '10 Mar 2024', amount: 3499,  status: 'Delivered'  },
  { id: '#ORD-003', item: 'Smart Watch',          emoji: '⌚', date: '05 Mar 2024', amount: 5999,  status: 'Shipped'    },
  { id: '#ORD-004', item: 'Backpack',             emoji: '🎒', date: '28 Feb 2024', amount: 1899,  status: 'Processing' },
  { id: '#ORD-005', item: 'Desk Lamp',            emoji: '💡', date: '20 Feb 2024', amount: 1099,  status: 'Delivered'  },
  { id: '#ORD-006', item: 'Bluetooth Speaker',    emoji: '🔊', date: '14 Feb 2024', amount: 2499,  status: 'Cancelled'  },
  { id: '#ORD-007', item: 'Yoga Mat',             emoji: '🧘', date: '08 Feb 2024', amount: 799,   status: 'Delivered'  },
  { id: '#ORD-008', item: 'Coffee Mug',           emoji: '☕', date: '01 Feb 2024', amount: 449,   status: 'Shipped'    },
];


const fmt = (n) => `Rs. ${n.toLocaleString()}`;

const statusStyle = (status) => {
  const map = {
    Delivered:  { bg: '#eafaf1', color: '#2ecc71', border: '#2ecc71' },
    Shipped:    { bg: '#eaf4fb', color: '#3498db', border: '#3498db' },
    Processing: { bg: '#fef9e7', color: '#f39c12', border: '#f39c12' },
    Cancelled:  { bg: '#fdecea', color: '#e74c3c', border: '#e74c3c' },
  };
  return map[status] || { bg: '#f0f4f8', color: '#888', border: '#888' };
};


function Toggle({ checked, onChange }) {
  return (
    <div onClick={onChange} style={{
      width: '44px', height: '24px', borderRadius: '12px',
      backgroundColor: checked ? '#2ecc71' : '#ddd',
      position: 'relative', cursor: 'pointer',
      transition: 'background-color 0.3s'
    }}>
      <div style={{
        position: 'absolute', top: '3px',
        left: checked ? '22px' : '3px',
        width: '18px', height: '18px',
        borderRadius: '50%', backgroundColor: 'white',
        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
        transition: 'left 0.3s'
      }} />
    </div>
  );
}


function ProfileTab() {
  const [editing, setEditing] = useState(false);
  const [form, setForm]       = useState({
    name:  profileData.name,
    email: profileData.email,
    phone: profileData.phone,
    city:  profileData.city,
    bio:   profileData.bio,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const field = (label, key, type = 'text') => (
    <div style={{ marginBottom: '14px' }}>
      <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', display: 'block', marginBottom: '5px' }}>
        {label}
      </label>
      {editing ? (
        key === 'bio'
          ? <textarea value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
              rows={3} style={{
                width: '100%', padding: '10px 12px', borderRadius: '8px',
                border: '2px solid #3498db', outline: 'none', fontSize: '14px',
                resize: 'none', fontFamily: 'Arial', boxSizing: 'border-box'
              }} />
          : <input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
              style={{
                width: '100%', padding: '10px 12px', borderRadius: '8px',
                border: '2px solid #3498db', outline: 'none',
                fontSize: '14px', boxSizing: 'border-box'
              }} />
      ) : (
        <div style={{ padding: '10px 12px', backgroundColor: '#f8f9fa', borderRadius: '8px', fontSize: '14px', color: '#2c3e50' }}>
          {form[key]}
        </div>
      )}
    </div>
  );

  return (
    <div>
      {saved && (
        <div style={{
          backgroundColor: '#eafaf1', border: '1px solid #2ecc71',
          borderRadius: '10px', padding: '12px 16px',
          color: '#2ecc71', fontWeight: 'bold', marginBottom: '18px', fontSize: '14px'
        }}>
          ✅ Profile updated successfully!
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>

    
        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '28px', textAlign: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,0.07)'
        }}>
          <div style={{ fontSize: '72px', marginBottom: '14px' }}>{profileData.avatar}</div>
          <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#2c3e50', marginBottom: '4px' }}>
            {form.name}
          </div>
          <div style={{ fontSize: '13px', color: '#888', marginBottom: '14px' }}>{profileData.role}</div>
          <div style={{
            display: 'inline-block', padding: '4px 14px',
            backgroundColor: '#eafaf1', color: '#2ecc71',
            borderRadius: '20px', fontSize: '12px', fontWeight: 'bold',
            border: '1px solid #2ecc71', marginBottom: '16px'
          }}>
            ✅ Active
          </div>
          <div style={{ fontSize: '12px', color: '#aaa' }}>Member since {profileData.joined}</div>

          {/* Skills */}
          <div style={{ marginTop: '18px', textAlign: 'left' }}>
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', marginBottom: '8px' }}>SKILLS</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {profileData.skills.map(skill => (
                <span key={skill} style={{
                  backgroundColor: '#eaf4fb', color: '#3498db',
                  padding: '3px 10px', borderRadius: '12px',
                  fontSize: '11px', fontWeight: 'bold', border: '1px solid #3498db'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

   
        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ color: '#2c3e50', margin: 0 }}>Personal Information</h3>
            <button onClick={() => editing ? handleSave() : setEditing(true)} style={{
              padding: '8px 18px', border: 'none', borderRadius: '8px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '13px',
              backgroundColor: editing ? '#2ecc71' : '#3498db', color: 'white'
            }}>
              {editing ? '💾 Save' : '✏️ Edit'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
            {field('FULL NAME', 'name')}
            {field('EMAIL', 'email', 'email')}
            {field('PHONE', 'phone', 'tel')}
            {field('CITY', 'city')}
          </div>
          {field('BIO', 'bio')}

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '8px' }}>
            {profileData.stats.map(stat => (
              <div key={stat.label} style={{
                backgroundColor: stat.color, color: 'white',
                padding: '12px', borderRadius: '10px', textAlign: 'center'
              }}>
                <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{stat.value}</div>
                <div style={{ fontSize: '10px', marginTop: '2px', opacity: 0.9 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


function SettingsTab() {
  const [toggles, setToggles] = useState(() => {
    const map = {};
    [...settingsData.notifications, ...settingsData.privacy].forEach(s => { map[s.id] = s.value; });
    return map;
  });
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState('light');
  const [lang,  setLang]  = useState('English');

  const toggle = (id) => setToggles(prev => ({ ...prev, [id]: !prev[id] }));

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const ToggleRow = ({ item }) => (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '14px 0', borderBottom: '1px solid #f0f0f0'
    }}>
      <div>
        <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#2c3e50' }}>{item.label}</div>
        <div style={{ fontSize: '12px', color: '#aaa', marginTop: '2px' }}>{item.desc}</div>
      </div>
      <Toggle checked={toggles[item.id]} onChange={() => toggle(item.id)} />
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

      {/* Notifications */}
      <div style={{ backgroundColor: 'white', borderRadius: '14px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
        <h3 style={{ color: '#2c3e50', marginBottom: '4px' }}>🔔 Notifications</h3>
        <p style={{ color: '#aaa', fontSize: '13px', marginBottom: '16px' }}>Manage how you receive alerts</p>
        {settingsData.notifications.map(item => <ToggleRow key={item.id} item={item} />)}
      </div>

    
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Privacy */}
        <div style={{ backgroundColor: 'white', borderRadius: '14px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '4px' }}>🔒 Privacy</h3>
          <p style={{ color: '#aaa', fontSize: '13px', marginBottom: '16px' }}>Control your privacy settings</p>
          {settingsData.privacy.map(item => <ToggleRow key={item.id} item={item} />)}
        </div>

       
        <div style={{ backgroundColor: 'white', borderRadius: '14px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '16px' }}>⚙️ Preferences</h3>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', display: 'block', marginBottom: '6px' }}>
              THEME
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['light', 'dark', 'system'].map(t => (
                <button key={t} onClick={() => setTheme(t)} style={{
                  flex: 1, padding: '8px', borderRadius: '8px', cursor: 'pointer',
                  border: 'none', fontWeight: 'bold', fontSize: '12px',
                  backgroundColor: theme === t ? '#3498db' : '#f0f4f8',
                  color: theme === t ? 'white' : '#666',
                  textTransform: 'capitalize'
                }}>
                  {t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '💻'} {t}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', display: 'block', marginBottom: '6px' }}>
              LANGUAGE
            </label>
            <select value={lang} onChange={e => setLang(e.target.value)} style={{
              width: '100%', padding: '9px 12px', borderRadius: '8px',
              border: '2px solid #e0e0e0', outline: 'none', fontSize: '13px',
              color: '#2c3e50'
            }}>
              {['English', 'Urdu', 'Arabic', 'French'].map(l => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>

          {saved && (
            <div style={{
              backgroundColor: '#eafaf1', border: '1px solid #2ecc71', borderRadius: '8px',
              padding: '10px', color: '#2ecc71', fontWeight: 'bold', fontSize: '13px', marginBottom: '10px'
            }}>
              ✅ Settings saved!
            </div>
          )}
          <button onClick={handleSave} style={{
            width: '100%', padding: '10px', backgroundColor: '#3498db',
            color: 'white', border: 'none', borderRadius: '8px',
            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
          }}>
            💾 Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}

function OrdersTab() {
  const [filter,  setFilter]  = useState('All');
  const [search,  setSearch]  = useState('');

  const statuses = ['All', 'Delivered', 'Shipped', 'Processing', 'Cancelled'];

  const filtered = ordersData
    .filter(o => filter === 'All' || o.status === filter)
    .filter(o => o.item.toLowerCase().includes(search.toLowerCase()) ||
                 o.id.toLowerCase().includes(search.toLowerCase()));

  const total = ordersData.reduce((a, o) => a + o.amount, 0);

  return (
    <div>
     
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '20px' }}>
        {[
          { label: '📦 Total Orders',   value: ordersData.length,                                      bg: '#3498db' },
          { label: '✅ Delivered',       value: ordersData.filter(o => o.status === 'Delivered').length, bg: '#2ecc71' },
          { label: '🚚 In Transit',      value: ordersData.filter(o => o.status === 'Shipped').length,   bg: '#f39c12' },
          { label: '💰 Total Spent',    value: fmt(total),                                              bg: '#9b59b6' },
        ].map(s => (
          <div key={s.label} style={{
            backgroundColor: s.bg, color: 'white',
            padding: '16px', borderRadius: '12px', textAlign: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{s.value}</div>
            <div style={{ fontSize: '11px', marginTop: '3px', opacity: 0.9 }}>{s.label}</div>
          </div>
        ))}
      </div>

    
      <div style={{
        backgroundColor: 'white', borderRadius: '14px',
        padding: '16px 20px', marginBottom: '16px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
        display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center'
      }}>
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="🔍 Search orders..."
          style={{
            flex: 1, minWidth: '160px', padding: '9px 13px',
            borderRadius: '8px', border: '2px solid #e0e0e0',
            outline: 'none', fontSize: '13px'
          }} />
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {statuses.map(s => {
            const st = statusStyle(s);
            return (
              <button key={s} onClick={() => setFilter(s)} style={{
                padding: '6px 14px', borderRadius: '20px', fontSize: '12px',
                fontWeight: 'bold', cursor: 'pointer',
                border: filter === s ? `1px solid ${st.color}` : '1px solid #e0e0e0',
                backgroundColor: filter === s ? st.bg : 'white',
                color: filter === s ? st.color : '#888',
              }}>
                {s}
              </button>
            );
          })}
        </div>
        <span style={{ fontSize: '12px', color: '#aaa' }}>{filtered.length} orders</span>
      </div>

    
      <div style={{ overflowX: 'auto', borderRadius: '14px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
              {['Order ID', 'Item', 'Date', 'Amount', 'Status'].map(h => (
                <th key={h} style={{ padding: '14px 18px', textAlign: 'left', fontWeight: 'bold' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: '#aaa' }}>
                😕 No orders found
              </td></tr>
            ) : filtered.map((order, i) => {
              const st = statusStyle(order.status);
              return (
                <tr key={order.id}
                  style={{ backgroundColor: i % 2 === 0 ? '#ffffff' : '#f8f9fa' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#eaf4ff'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = i % 2 === 0 ? '#ffffff' : '#f8f9fa'}
                >
                  <td style={{ padding: '12px 18px', fontWeight: 'bold', color: '#3498db' }}>{order.id}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{ marginRight: '8px', fontSize: '20px' }}>{order.emoji}</span>
                    <span style={{ color: '#2c3e50', fontWeight: '500' }}>{order.item}</span>
                  </td>
                  <td style={{ padding: '12px 18px', color: '#888', fontSize: '13px' }}>{order.date}</td>
                  <td style={{ padding: '12px 18px', fontWeight: 'bold', color: '#2c3e50' }}>{fmt(order.amount)}</td>
                  <td style={{ padding: '12px 18px' }}>
                    <span style={{
                      backgroundColor: st.bg, color: st.color,
                      padding: '4px 12px', borderRadius: '20px',
                      fontSize: '12px', fontWeight: 'bold',
                      border: `1px solid ${st.border}`
                    }}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}


function App() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile',  label: '👤 Profile'  },
    { id: 'settings', label: '⚙️ Settings' },
    { id: 'orders',   label: '📦 Orders'   },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

 
      <div style={{
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        color: 'white', padding: '24px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '26px', margin: '0 0 4px' }}>🖥️ My Dashboard</h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '13px' }}>
            Welcome back, {profileData.name} 👋
          </p>
        </div>
        <div style={{ fontSize: '40px' }}>{profileData.avatar}</div>
      </div>


      <div style={{
        backgroundColor: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        padding: '0 40px',
        display: 'flex', gap: '4px'
      }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            padding: '16px 28px', border: 'none', cursor: 'pointer',
            backgroundColor: 'transparent', fontSize: '14px', fontWeight: 'bold',
            color: activeTab === tab.id ? '#667eea' : '#888',
            borderBottom: activeTab === tab.id ? '3px solid #667eea' : '3px solid transparent',
            transition: 'all 0.2s'
          }}>
            {tab.label}
          </button>
        ))}
      </div>

      
      <div style={{ padding: '28px 40px' }}>
        {activeTab === 'profile'  && <ProfileTab  />}
        {activeTab === 'settings' && <SettingsTab />}
        {activeTab === 'orders'   && <OrdersTab   />}
      </div>

    </div>
  );
}

export default App;