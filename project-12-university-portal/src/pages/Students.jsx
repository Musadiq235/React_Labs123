import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const gpaColor = (gpa) => {
  if (gpa >= 3.5) return { color: '#1b5e20', bg: '#e8f5e9' };
  if (gpa >= 3.0) return { color: '#1565c0', bg: '#e3f2fd' };
  if (gpa >= 2.5) return { color: '#e65100', bg: '#fff3e0' };
  return                 { color: '#b71c1c', bg: '#ffebee' };
};

function Students({ students, onDelete }) {
  const [search,  setSearch]  = useState('');
  const [dept,    setDept]    = useState('All');
  const [status,  setStatus]  = useState('All');
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const navigate = useNavigate();

  const departments = ['All', ...new Set(students.map(s => s.department))];

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const arrow = (key) => sortKey === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ' ↕';

  let display = students
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()) ||
                 s.email.toLowerCase().includes(search.toLowerCase()))
    .filter(s => dept   === 'All' || s.department === dept)
    .filter(s => status === 'All' || s.status     === status);

  display = [...display].sort((a, b) => {
    let aVal = a[sortKey];
    let bVal = b[sortKey];
    if (typeof aVal === 'string') aVal = aVal.toLowerCase();
    if (typeof bVal === 'string') bVal = bVal.toLowerCase();
    if (aVal < bVal) return sortDir === 'asc' ? -1 :  1;
    if (aVal > bVal) return sortDir === 'asc' ?  1 : -1;
    return 0;
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

  
      <div style={{
        background: 'linear-gradient(135deg, #1a237e, #1565c0)',
        color: 'white', padding: '28px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '26px', marginBottom: '4px' }}>👨‍🎓 Student List</h1>
          <p style={{ opacity: 0.85, fontSize: '14px' }}>View, search, sort and manage all students</p>
        </div>
        <button onClick={() => navigate('/add')} style={{
          padding: '10px 22px', backgroundColor: 'white',
          color: '#1a237e', border: 'none', borderRadius: '10px',
          cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
        }}>
          ➕ Add Student
        </button>
      </div>

      <div style={{ padding: '28px 40px' }}>

        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '18px 24px', marginBottom: '20px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
          display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center'
        }}>
          <input
            type="text" value={search} placeholder="🔍 Search name or email..."
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1, minWidth: '200px', padding: '10px 14px',
              borderRadius: '8px', border: '2px solid #e0e0e0',
              outline: 'none', fontSize: '14px'
            }}
          />

          <select value={dept} onChange={e => setDept(e.target.value)} style={{
            padding: '10px 12px', borderRadius: '8px',
            border: '2px solid #e0e0e0', outline: 'none', fontSize: '13px'
          }}>
            {departments.map(d => <option key={d} value={d}>{d === 'All' ? 'All Departments' : d}</option>)}
          </select>

          <select value={status} onChange={e => setStatus(e.target.value)} style={{
            padding: '10px 12px', borderRadius: '8px',
            border: '2px solid #e0e0e0', outline: 'none', fontSize: '13px'
          }}>
            {['All', 'Active', 'Inactive'].map(s => (
              <option key={s} value={s}>{s === 'All' ? 'All Status' : s}</option>
            ))}
          </select>

          <span style={{ color: '#888', fontSize: '13px' }}>
            Showing <strong>{display.length}</strong> student{display.length !== 1 ? 's' : ''}
          </span>

          <button onClick={() => { setSearch(''); setDept('All'); setStatus('All'); setSortKey('id'); setSortDir('asc'); }}
            style={{
              padding: '9px 16px', backgroundColor: '#ffebee',
              color: '#b71c1c', border: '1px solid #ef9a9a',
              borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px'
            }}>
            ✕ Reset
          </button>
        </div>

        
        <div style={{ overflowX: 'auto', borderRadius: '14px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#1a237e', color: 'white' }}>
                {[
                  { label: '#',           key: 'id'         },
                  { label: 'Name',        key: 'name'       },
                  { label: 'Age',         key: 'age'        },
                  { label: 'Department',  key: 'department' },
                  { label: 'GPA',         key: 'gpa'        },
                  { label: 'Email',       key: 'email'      },
                  { label: 'Status',      key: 'status'     },
                  { label: 'Actions',     key: null         },
                ].map(col => (
                  <th key={col.label}
                    onClick={() => col.key && handleSort(col.key)}
                    style={{
                      padding: '14px 16px', textAlign: 'left',
                      cursor: col.key ? 'pointer' : 'default',
                      userSelect: 'none', whiteSpace: 'nowrap',
                      backgroundColor: sortKey === col.key ? '#0d1b6e' : 'transparent'
                    }}>
                    {col.label}{col.key ? arrow(col.key) : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {display.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '50px', color: '#aaa' }}>
                    😕 No students found
                  </td>
                </tr>
              ) : display.map((student, index) => {
                const gpa = gpaColor(student.gpa);
                return (
                  <tr key={student.id}
                    style={{ backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8f9fa' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#e8eaf6'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : '#f8f9fa'}
                  >
                    <td style={{ padding: '12px 16px', color: '#aaa', fontWeight: 'bold' }}>{index + 1}</td>
                    <td style={{ padding: '12px 16px', fontWeight: 'bold', color: '#1a237e' }}>{student.name}</td>
                    <td style={{ padding: '12px 16px', color: '#555' }}>{student.age}</td>
                    <td style={{ padding: '12px 16px', color: '#555' }}>{student.department}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <span style={{
                        backgroundColor: gpa.bg, color: gpa.color,
                        padding: '3px 12px', borderRadius: '20px', fontWeight: 'bold'
                      }}>
                        {student.gpa.toFixed(2)}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#555', fontSize: '13px' }}>{student.email}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{
                        backgroundColor: student.status === 'Active' ? '#e8f5e9' : '#ffebee',
                        color:           student.status === 'Active' ? '#2e7d32' : '#b71c1c',
                        padding: '3px 12px', borderRadius: '20px',
                        fontWeight: 'bold', fontSize: '12px'
                      }}>
                        {student.status === 'Active' ? '✅ Active' : '❌ Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => navigate(`/profile/${student.id}`)} style={{
                          padding: '5px 12px', backgroundColor: '#e3f2fd',
                          color: '#1565c0', border: '1px solid #90caf9',
                          borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold'
                        }}>
                          👤 Profile
                        </button>
                        <button onClick={() => onDelete(student.id)} style={{
                          padding: '5px 12px', backgroundColor: '#ffebee',
                          color: '#b71c1c', border: '1px solid #ef9a9a',
                          borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold'
                        }}>
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Students;