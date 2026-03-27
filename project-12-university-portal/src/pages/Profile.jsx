import { useParams, useNavigate } from 'react-router-dom';

const gpaColor = (gpa) => {
  if (gpa >= 3.5) return { color: '#1b5e20', bg: '#e8f5e9', label: 'Excellent' };
  if (gpa >= 3.0) return { color: '#1565c0', bg: '#e3f2fd', label: 'Good'      };
  if (gpa >= 2.5) return { color: '#e65100', bg: '#fff3e0', label: 'Average'   };
  return                 { color: '#b71c1c', bg: '#ffebee', label: 'Below Avg'  };
};

const deptColors = {
  'Computer Science': '#1565c0',
  'Business':         '#6a1b9a',
  'Engineering':      '#2e7d32',
  'Arts':             '#c62828',
  'Medicine':         '#00695c',
};

function Profile({ students }) {
  const { id }   = useParams();
  const navigate = useNavigate();
  const student  = students.find(s => s.id === Number(id));

  if (!student) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Arial, sans-serif', color: '#aaa'
      }}>
        <h2 style={{ fontSize: '28px', marginBottom: '12px' }}>😕 Student Not Found</h2>
        <button onClick={() => navigate('/students')} style={{
          padding: '10px 24px', backgroundColor: '#1a237e', color: 'white',
          border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px'
        }}>
          ← Back to Students
        </button>
      </div>
    );
  }

  const gpa       = gpaColor(student.gpa);
  const deptColor = deptColors[student.department] || '#555';
  const initials  = student.name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>


      <div style={{
        backgroundColor: 'white', padding: '16px 40px',
        borderBottom: '1px solid #eee',
        display: 'flex', alignItems: 'center', gap: '12px'
      }}>
        <button onClick={() => navigate('/students')} style={{
          padding: '8px 16px', backgroundColor: '#f0f4f8',
          color: '#2c3e50', border: 'none', borderRadius: '8px',
          cursor: 'pointer', fontWeight: 'bold', fontSize: '13px'
        }}>
          ← Back to Students
        </button>
        <span style={{ color: '#ccc' }}>|</span>
        <span style={{ color: '#888', fontSize: '13px' }}>🎓 UniPortal</span>
      </div>

      <div style={{ maxWidth: '680px', margin: '0 auto', padding: '40px 24px' }}>

  
        <div style={{
          backgroundColor: 'white', borderRadius: '18px',
          overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.1)'
        }}>

   
          <div style={{
            background: `linear-gradient(135deg, ${deptColor}, #1a237e)`,
            padding: '40px', textAlign: 'center', color: 'white'
          }}>
            <div style={{
              width: '90px', height: '90px', borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 16px', fontSize: '32px', fontWeight: 'bold', color: 'white'
            }}>
              {initials}
            </div>
            <h1 style={{ fontSize: '26px', marginBottom: '6px' }}>{student.name}</h1>
            <p style={{ opacity: 0.85, fontSize: '15px' }}>{student.department}</p>
          </div>

    
          <div style={{ padding: '32px' }}>

       
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: '16px', marginBottom: '28px'
            }}>
              <div style={{
                backgroundColor: gpa.bg, borderRadius: '12px',
                padding: '18px', textAlign: 'center'
              }}>
                <div style={{ fontSize: '11px', color: gpa.color, fontWeight: 'bold', marginBottom: '6px' }}>
                  GPA
                </div>
                <div style={{ fontSize: '28px', fontWeight: 'bold', color: gpa.color }}>
                  {student.gpa.toFixed(2)}
                </div>
                <div style={{ fontSize: '12px', color: gpa.color, marginTop: '4px' }}>
                  {gpa.label}
                </div>
              </div>

              <div style={{
                backgroundColor: student.status === 'Active' ? '#e8f5e9' : '#ffebee',
                borderRadius: '12px', padding: '18px', textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '11px', fontWeight: 'bold', marginBottom: '6px',
                  color: student.status === 'Active' ? '#2e7d32' : '#b71c1c'
                }}>
                  STATUS
                </div>
                <div style={{
                  fontSize: '24px', fontWeight: 'bold',
                  color: student.status === 'Active' ? '#2e7d32' : '#b71c1c'
                }}>
                  {student.status === 'Active' ? '✅' : '❌'}
                </div>
                <div style={{
                  fontSize: '14px', fontWeight: 'bold', marginTop: '4px',
                  color: student.status === 'Active' ? '#2e7d32' : '#b71c1c'
                }}>
                  {student.status}
                </div>
              </div>
            </div>


            {[
              { label: '👤 Full Name',    value: student.name       },
              { label: '📧 Email',        value: student.email      },
              { label: '🎂 Age',          value: `${student.age} years old` },
              { label: '🏛️ Department',   value: student.department },
            ].map((item, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', padding: '14px 0',
                borderBottom: i < 3 ? '1px solid #f0f0f0' : 'none'
              }}>
                <span style={{ color: '#888', fontSize: '14px' }}>{item.label}</span>
                <span style={{ color: '#2c3e50', fontWeight: 'bold', fontSize: '14px' }}>{item.value}</span>
              </div>
            ))}

    
            <button onClick={() => navigate('/students')} style={{
              width: '100%', marginTop: '24px', padding: '12px',
              backgroundColor: '#1a237e', color: 'white',
              border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
            }}>
              ← Back to Student List
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;