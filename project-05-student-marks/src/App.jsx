import { useState } from 'react';

const initialStudents = [
  { id: 1,  name: 'Ali Khan',     math: 88, science: 92, english: 78, urdu: 85 },
  { id: 2,  name: 'Sara Ahmed',   math: 76, science: 85, english: 90, urdu: 88 },
  { id: 3,  name: 'Omar Sheikh',  math: 95, science: 90, english: 85, urdu: 92 },
  { id: 4,  name: 'Zara Malik',   math: 60, science: 72, english: 65, urdu: 70 },
  { id: 5,  name: 'Ahmed Raza',   math: 83, science: 78, english: 80, urdu: 75 },
  { id: 6,  name: 'Hina Fatima',  math: 91, science: 88, english: 94, urdu: 89 },
  { id: 7,  name: 'Bilal Syed',   math: 55, science: 63, english: 58, urdu: 60 },
  { id: 8,  name: 'Nida Tariq',   math: 70, science: 75, english: 72, urdu: 68 },
  { id: 9,  name: 'Usman Ali',    math: 98, science: 95, english: 88, urdu: 91 },
  { id: 10, name: 'Ayesha Noor',  math: 45, science: 55, english: 50, urdu: 48 },
];

const subjects = ['math', 'science', 'english', 'urdu'];

const getTotal   = (s) => s.math + s.science + s.english + s.urdu;
const getAverage = (s) => Math.round(getTotal(s) / subjects.length);

const getGrade = (avg) => {
  if (avg >= 90) return { label: 'A+', color: '#1abc9c' };
  if (avg >= 80) return { label: 'A',  color: '#2ecc71' };
  if (avg >= 70) return { label: 'B',  color: '#3498db' };
  if (avg >= 60) return { label: 'C',  color: '#f39c12' };
  if (avg >= 50) return { label: 'D',  color: '#e67e22' };
  return                 { label: 'F',  color: '#e74c3c' };
};

const markColor = (mark) =>
  mark >= 80 ? '#2ecc71' : mark >= 60 ? '#f39c12' : '#e74c3c';

const markBg = (mark) =>
  mark >= 80 ? '#eafaf1' : mark >= 60 ? '#fef9e7' : '#fdecea';

function App() {
  const [students,      setStudents]      = useState(initialStudents);
  const [search,        setSearch]        = useState('');
  const [sortField,     setSortField]     = useState('id');
  const [sortDir,       setSortDir]       = useState('asc');
  const [filterSubject, setFilterSubject] = useState('all');
  const [filterGrade,   setFilterGrade]   = useState('all');
  const [showAdd,       setShowAdd]       = useState(false);
  const [newStudent,    setNewStudent]    = useState({ name: '', math: '', science: '', english: '', urdu: '' });
  const [errors,        setErrors]        = useState({});

  
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };


  const arrow = (field) =>
    sortField === field ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ' ↕';

  
  const validate = () => {
    const err = {};
    if (newStudent.name.trim().length < 3) err.name = '❌ Min 3 chars';
    subjects.forEach(sub => {
      const val = Number(newStudent[sub]);
      if (newStudent[sub] === '' || isNaN(val) || val < 0 || val > 100)
        err[sub] = '❌ 0–100';
    });
    return err;
  };

  const handleAdd = () => {
    const found = validate();
    if (Object.keys(found).length > 0) { setErrors(found); return; }
    setStudents([...students, {
      id: Date.now(),
      name:    newStudent.name.trim(),
      math:    Number(newStudent.math),
      science: Number(newStudent.science),
      english: Number(newStudent.english),
      urdu:    Number(newStudent.urdu),
    }]);
    setNewStudent({ name: '', math: '', science: '', english: '', urdu: '' });
    setErrors({});
    setShowAdd(false);
  };

  
  const handleDelete = (id) => setStudents(students.filter(s => s.id !== id));

  
  let display = students
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()))
    .filter(s => filterSubject === 'all' || s[filterSubject] >= 0)
    .filter(s => {
      if (filterGrade === 'all') return true;
      return getGrade(getAverage(s)).label === filterGrade;
    });

  display = [...display].sort((a, b) => {
    let aVal = sortField === 'total'   ? getTotal(a)
             : sortField === 'average' ? getAverage(a)
             : sortField === 'name'    ? a.name.localeCompare(b.name)
             : a[sortField] ?? a.id;
    let bVal = sortField === 'total'   ? getTotal(b)
             : sortField === 'average' ? getAverage(b)
             : sortField === 'name'    ? b.name.localeCompare(a.name)
             : b[sortField] ?? b.id;
    if (sortField === 'name') return sortDir === 'asc' ? aVal : -aVal;
    return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
  });

  
  const allAvgs  = students.map(getAverage);
  const classAvg = Math.round(allAvgs.reduce((a, b) => a + b, 0) / allAvgs.length);
  const highest  = Math.max(...allAvgs);
  const lowest   = Math.min(...allAvgs);
  const passing  = students.filter(s => getAverage(s) >= 50).length;

  const inputStyle = (field) => ({
    padding: '8px 10px', borderRadius: '6px', fontSize: '13px',
    border: errors[field] ? '2px solid #e74c3c' : '1px solid #ddd',
    outline: 'none', width: '100%', boxSizing: 'border-box'
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

      
      <div style={{
        background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
        color: 'white', padding: '28px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '28px', margin: '0 0 4px' }}>📊 Student Marks</h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
            Sort, filter and manage student results
          </p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} style={{
          padding: '10px 22px', backgroundColor: 'white',
          color: '#4facfe', border: 'none', borderRadius: '10px',
          cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
        }}>
          {showAdd ? '✕ Cancel' : '➕ Add Student'}
        </button>
      </div>

      <div style={{ padding: '28px 40px' }}>

      
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px', marginBottom: '24px'
        }}>
          {[
            { label: '👨‍🎓 Total Students', value: students.length, bg: '#3498db' },
            { label: '📈 Class Average',   value: classAvg + '%',  bg: '#2ecc71' },
            { label: '🏆 Highest Avg',     value: highest + '%',   bg: '#f39c12' },
            { label: '✅ Passing',          value: passing,         bg: '#9b59b6' },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: stat.bg, color: 'white',
              padding: '18px', borderRadius: '12px', textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '26px', fontWeight: 'bold' }}>{stat.value}</div>
              <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.9 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        
        {showAdd && (
          <div style={{
            backgroundColor: 'white', borderRadius: '14px',
            padding: '24px', marginBottom: '24px',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
          }}>
            <h3 style={{ marginBottom: '16px', color: '#2c3e50' }}>➕ Add New Student</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr auto', gap: '12px', alignItems: 'end' }}>

             
              <div>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#888' }}>NAME</label>
                <input placeholder="Student name" value={newStudent.name}
                  onChange={e => setNewStudent({ ...newStudent, name: e.target.value })}
                  style={inputStyle('name')} />
                {errors.name && <p style={{ color: '#e74c3c', fontSize: '11px', marginTop: '2px' }}>{errors.name}</p>}
              </div>

            
              {subjects.map(sub => (
                <div key={sub}>
                  <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', textTransform: 'uppercase' }}>
                    {sub}
                  </label>
                  <input type="number" placeholder="0-100" value={newStudent[sub]}
                    onChange={e => setNewStudent({ ...newStudent, [sub]: e.target.value })}
                    style={inputStyle(sub)} />
                  {errors[sub] && <p style={{ color: '#e74c3c', fontSize: '11px', marginTop: '2px' }}>{errors[sub]}</p>}
                </div>
              ))}

             
              <button onClick={handleAdd} style={{
                padding: '9px 18px', backgroundColor: '#4facfe',
                color: 'white', border: 'none', borderRadius: '8px',
                cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
                whiteSpace: 'nowrap'
              }}>
                ✅ Add
              </button>
            </div>
          </div>
        )}

        
        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '18px 24px', marginBottom: '20px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
          display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center'
        }}>

         
          <input type="text" value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search student..."
            style={{
              flex: 1, minWidth: '180px', padding: '10px 14px',
              borderRadius: '8px', border: '2px solid #e0e0e0',
              outline: 'none', fontSize: '14px'
            }} />

    
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: '#888' }}>Grade:</label>
            <select value={filterGrade} onChange={e => setFilterGrade(e.target.value)} style={{
              padding: '9px 12px', borderRadius: '8px',
              border: '2px solid #e0e0e0', outline: 'none', fontSize: '13px'
            }}>
              {['all', 'A+', 'A', 'B', 'C', 'D', 'F'].map(g => (
                <option key={g} value={g}>{g === 'all' ? 'All Grades' : `Grade ${g}`}</option>
              ))}
            </select>
          </div>

      
          <span style={{ color: '#888', fontSize: '13px' }}>
            Showing <strong>{display.length}</strong> students
          </span>

          
          <button onClick={() => { setSearch(''); setFilterGrade('all'); setSortField('id'); setSortDir('asc'); }}
            style={{
              padding: '9px 16px', backgroundColor: '#fdecea',
              color: '#e74c3c', border: '1px solid #e74c3c',
              borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px'
            }}>
            ✕ Reset
          </button>
        </div>

        
        <div style={{ overflowX: 'auto', borderRadius: '14px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', fontSize: '14px' }}>

           
            <thead>
              <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                {[
                  { label: '#',        field: 'id'      },
                  { label: 'Name',     field: 'name'    },
                  { label: 'Math',     field: 'math'    },
                  { label: 'Science',  field: 'science' },
                  { label: 'English',  field: 'english' },
                  { label: 'Urdu',     field: 'urdu'    },
                  { label: 'Total',    field: 'total'   },
                  { label: 'Average',  field: 'average' },
                  { label: 'Grade',    field: null      },
                  { label: 'Action',   field: null      },
                ].map(col => (
                  <th key={col.label}
                    onClick={() => col.field && handleSort(col.field)}
                    style={{
                      padding: '14px 16px', textAlign: 'left',
                      cursor: col.field ? 'pointer' : 'default',
                      userSelect: 'none', whiteSpace: 'nowrap',
                      backgroundColor: sortField === col.field ? '#1a252f' : 'transparent'
                    }}>
                    {col.label}{col.field ? arrow(col.field) : ''}
                  </th>
                ))}
              </tr>
            </thead>

           
            <tbody>
              {display.length === 0 ? (
                <tr>
                  <td colSpan={10} style={{ textAlign: 'center', padding: '40px', color: '#aaa' }}>
                    😕 No students found
                  </td>
                </tr>
              ) : display.map((student, index) => {
                const total   = getTotal(student);
                const average = getAverage(student);
                const grade   = getGrade(average);
                return (
                  <tr key={student.id} style={{
                    backgroundColor: index % 2 === 0 ? '#ffffff' : '#f8f9fa',
                  }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#eaf4ff'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#ffffff' : '#f8f9fa'}
                  >
                
                    <td style={{ padding: '12px 16px', color: '#aaa', fontWeight: 'bold' }}>
                      {index + 1}
                    </td>

                  
                    <td style={{ padding: '12px 16px', fontWeight: '600', color: '#2c3e50' }}>
                      {student.name}
                    </td>

                    
                    {subjects.map(sub => (
                      <td key={sub} style={{ padding: '12px 16px', textAlign: 'center' }}>
                        <span style={{
                          backgroundColor: markBg(student[sub]),
                          color: markColor(student[sub]),
                          padding: '3px 10px', borderRadius: '6px', fontWeight: 'bold'
                        }}>
                          {student[sub]}
                        </span>
                      </td>
                    ))}

                   
                    <td style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 'bold', color: '#2c3e50' }}>
                      {total}
                    </td>

                  
                    <td style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 'bold', color: '#2c3e50' }}>
                      {average}%
                    </td>

                 
                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <span style={{
                        backgroundColor: grade.color, color: 'white',
                        padding: '3px 12px', borderRadius: '20px',
                        fontWeight: 'bold', fontSize: '13px'
                      }}>
                        {grade.label}
                      </span>
                    </td>

                    
                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <button onClick={() => handleDelete(student.id)} style={{
                        padding: '6px 14px', backgroundColor: '#e74c3c',
                        color: 'white', border: 'none', borderRadius: '6px',
                        cursor: 'pointer', fontWeight: 'bold', fontSize: '12px'
                      }}>
                        🗑️
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>

           
            <tfoot>
              <tr style={{ backgroundColor: '#ecf0f1', fontWeight: 'bold' }}>
                <td colSpan={2} style={{ padding: '12px 16px', color: '#2c3e50' }}>
                  📊 Class Summary
                </td>
                {subjects.map(sub => {
                  const avg = Math.round(students.reduce((a, s) => a + s[sub], 0) / students.length);
                  return (
                    <td key={sub} style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <span style={{
                        backgroundColor: markBg(avg), color: markColor(avg),
                        padding: '3px 10px', borderRadius: '6px', fontWeight: 'bold'
                      }}>
                        {avg}
                      </span>
                    </td>
                  );
                })}
                <td style={{ padding: '12px 16px', textAlign: 'center', color: '#2c3e50' }}>
                  {Math.round(students.reduce((a, s) => a + getTotal(s), 0) / students.length)}
                </td>
                <td style={{ padding: '12px 16px', textAlign: 'center', color: '#2c3e50' }}>
                  {classAvg}%
                </td>
                <td colSpan={2} />
              </tr>
            </tfoot>

          </table>
        </div>

      
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px', flexWrap: 'wrap' }}>
          {[
            { color: '#2ecc71', bg: '#eafaf1', label: '≥80 Excellent' },
            { color: '#f39c12', bg: '#fef9e7', label: '60–79 Average' },
            { color: '#e74c3c', bg: '#fdecea', label: '<60 Needs Work' },
          ].map(l => (
            <span key={l.label} style={{
              backgroundColor: l.bg, color: l.color,
              padding: '5px 14px', borderRadius: '20px',
              fontSize: '12px', fontWeight: 'bold',
              border: `1px solid ${l.color}`
            }}>
              {l.label}
            </span>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
