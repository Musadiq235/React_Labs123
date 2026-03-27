import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const departments = ['Computer Science', 'Business', 'Engineering', 'Arts', 'Medicine'];

const empty = { name: '', age: '', department: 'Computer Science', gpa: '', email: '', status: 'Active' };

function AddStudent({ onAdd }) {
  const [form,    setForm]    = useState(empty);
  const [errors,  setErrors]  = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const err = {};
    if (form.name.trim().length < 3)                               err.name       = '❌ Min 3 characters';
    if (!form.age || form.age < 16 || form.age > 60)               err.age        = '❌ Age must be 16–60';
    if (!form.gpa || form.gpa < 0 || form.gpa > 4)                 err.gpa        = '❌ GPA must be 0.0–4.0';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))           err.email      = '❌ Invalid email';
    return err;
  };

  const handleSubmit = () => {
    const found = validate();
    if (Object.keys(found).length > 0) { setErrors(found); return; }

    onAdd({
      id:         Date.now(),
      name:       form.name.trim(),
      age:        Number(form.age),
      department: form.department,
      gpa:        Number(form.gpa),
      email:      form.email.trim(),
      status:     form.status,
    });

    setSuccess(true);
    setForm(empty);
    setErrors({});
    setTimeout(() => { setSuccess(false); navigate('/students'); }, 1500);
  };

  const field = (key) => ({
    value:    form[key],
    onChange: e => { setForm({ ...form, [key]: e.target.value }); setErrors({ ...errors, [key]: '' }); },
    style: {
      width: '100%', padding: '10px 14px', borderRadius: '8px', fontSize: '14px',
      border: errors[key] ? '2px solid #e74c3c' : '2px solid #e0e0e0',
      outline: 'none', boxSizing: 'border-box'
    }
  });

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

    
      <div style={{
        background: 'linear-gradient(135deg, #1a237e, #1565c0)',
        color: 'white', padding: '28px 40px'
      }}>
        <h1 style={{ fontSize: '26px', marginBottom: '4px' }}>➕ Add New Student</h1>
        <p style={{ opacity: 0.85, fontSize: '14px' }}>Fill in the details to register a new student</p>
      </div>

      <div style={{ padding: '36px 40px', maxWidth: '680px', margin: '0 auto' }}>

     
        {success && (
          <div style={{
            backgroundColor: '#e8f5e9', color: '#2e7d32',
            padding: '14px 20px', borderRadius: '10px',
            border: '1px solid #a5d6a7', marginBottom: '20px',
            fontWeight: 'bold', fontSize: '15px', textAlign: 'center'
          }}>
            ✅ Student added successfully! Redirecting...
          </div>
        )}

     
        <div style={{
          backgroundColor: 'white', borderRadius: '16px',
          padding: '32px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
        }}>

       
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '6px' }}>
              FULL NAME *
            </label>
            <input placeholder="e.g. Ali Khan" {...field('name')} />
            {errors.name && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.name}</p>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '6px' }}>
                AGE *
              </label>
              <input type="number" placeholder="e.g. 20" {...field('age')} />
              {errors.age && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.age}</p>}
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '6px' }}>
                GPA (0.0 – 4.0) *
              </label>
              <input type="number" step="0.01" placeholder="e.g. 3.75" {...field('gpa')} />
              {errors.gpa && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.gpa}</p>}
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '6px' }}>
              EMAIL *
            </label>
            <input type="email" placeholder="e.g. student@uni.edu" {...field('email')} />
            {errors.email && <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '4px' }}>{errors.email}</p>}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '6px' }}>
                DEPARTMENT
              </label>
              <select value={form.department}
                onChange={e => setForm({ ...form, department: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '8px',
                  fontSize: '14px', border: '2px solid #e0e0e0', outline: 'none'
                }}>
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#555', marginBottom: '6px' }}>
                STATUS
              </label>
              <select value={form.status}
                onChange={e => setForm({ ...form, status: e.target.value })}
                style={{
                  width: '100%', padding: '10px 14px', borderRadius: '8px',
                  fontSize: '14px', border: '2px solid #e0e0e0', outline: 'none'
                }}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={handleSubmit} style={{
              flex: 1, padding: '12px', backgroundColor: '#1a237e',
              color: 'white', border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '15px'
            }}>
              ✅ Add Student
            </button>
            <button onClick={() => navigate('/students')} style={{
              padding: '12px 20px', backgroundColor: '#f0f4f8',
              color: '#555', border: '1px solid #ddd', borderRadius: '10px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '15px'
            }}>
              Cancel
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddStudent;