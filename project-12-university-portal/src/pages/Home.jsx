import { useNavigate } from 'react-router-dom';

function Home({ students }) {
  const navigate = useNavigate();

  const total      = students.length;
  const active     = students.filter(s => s.status === 'Active').length;
  const avgGpa     = (students.reduce((sum, s) => sum + s.gpa, 0) / total).toFixed(2);
  const departments = [...new Set(students.map(s => s.department))].length;

  const stats = [
    { label: '👨‍🎓 Total Students', value: total,       bg: '#1565c0' },
    { label: '✅ Active',           value: active,      bg: '#2e7d32' },
    { label: '📊 Avg GPA',          value: avgGpa,      bg: '#6a1b9a' },
    { label: '🏛️ Departments',      value: departments, bg: '#e65100' },
  ];

  const deptCount = students.reduce((acc, s) => {
    acc[s.department] = (acc[s.department] || 0) + 1;
    return acc;
  }, {});

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

     
      <div style={{
        background: 'linear-gradient(135deg, #1a237e, #1565c0)',
        color: 'white', padding: '60px 40px', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '38px', marginBottom: '10px' }}>🎓 University Portal</h1>
        <p style={{ fontSize: '16px', opacity: 0.85, marginBottom: '28px' }}>
          Manage students, view records, and track academic progress
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/students')} style={{
            padding: '12px 28px', backgroundColor: 'white',
            color: '#1a237e', border: 'none', borderRadius: '10px',
            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
          }}>
            👨‍🎓 View Students
          </button>
          <button onClick={() => navigate('/add')} style={{
            padding: '12px 28px', backgroundColor: 'rgba(255,255,255,0.15)',
            color: 'white', border: '2px solid white', borderRadius: '10px',
            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
          }}>
            ➕ Add Student
          </button>
        </div>
      </div>

      <div style={{ padding: '36px 40px' }}>

       
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px', marginBottom: '32px'
        }}>
          {stats.map(stat => (
            <div key={stat.label} style={{
              backgroundColor: stat.bg, color: 'white',
              padding: '22px', borderRadius: '14px', textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '30px', fontWeight: 'bold' }}>{stat.value}</div>
              <div style={{ fontSize: '13px', marginTop: '6px', opacity: 0.9 }}>{stat.label}</div>
            </div>
          ))}
        </div>

    
        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '28px', boxShadow: '0 2px 12px rgba(0,0,0,0.07)'
        }}>
          <h2 style={{ fontSize: '18px', color: '#1a237e', marginBottom: '20px' }}>
            🏛️ Students by Department
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {Object.entries(deptCount).map(([dept, count]) => {
              const pct = Math.round((count / total) * 100);
              return (
                <div key={dept}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    marginBottom: '6px', fontSize: '14px', color: '#333'
                  }}>
                    <span>{dept}</span>
                    <span style={{ color: '#888' }}>{count} student{count > 1 ? 's' : ''} ({pct}%)</span>
                  </div>
                  <div style={{ backgroundColor: '#e8eaf6', borderRadius: '6px', height: '10px' }}>
                    <div style={{
                      width: `${pct}%`, height: '10px',
                      backgroundColor: '#1565c0', borderRadius: '6px',
                      transition: 'width 0.4s'
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;