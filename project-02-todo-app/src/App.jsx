import { useState } from 'react';

function App() {
  const [todos,  setTodos]  = useState([
    { id: 1, text: 'Learn React', done: false },
    { id: 2, text: 'Build Projects', done: false },
    { id: 3, text: 'Deploy to Vercel', done: false },
  ]);
  const [input,  setInput]  = useState('');
  const [filter, setFilter] = useState('all'); 
  const [error,  setError]  = useState('');


  const handleAdd = () => {
    if (input.trim().length < 3) {
      setError('❌ Todo must be at least 3 characters!');
      return;
    }
    setTodos([...todos, {
      id: Date.now(),
      text: input.trim(),
      done: false
    }]);
    setInput('');
    setError('');
  };

  
  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };


  const handleToggle = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };


  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.done));
  };

  
  const filtered = todos.filter(todo => {
    if (filter === 'active') return !todo.done;
    if (filter === 'done')   return  todo.done;
    return true; 
  });

  const doneCount   = todos.filter(t =>  t.done).length;
  const activeCount = todos.filter(t => !t.done).length;

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#667eea',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif',
      padding: '40px 20px',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center'
    }}>

      <div style={{
        backgroundColor: 'white', borderRadius: '20px',
        padding: '36px', width: '100%', maxWidth: '500px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>

      
        <h1 style={{
          textAlign: 'center', color: '#2c3e50',
          fontSize: '28px', marginBottom: '6px'
        }}>
          📝 Todo App
        </h1>
        <p style={{ textAlign: 'center', color: '#aaa', marginBottom: '28px' }}>
          Stay organized, stay productive!
        </p>

        
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px', marginBottom: '24px'
        }}>
          {[
            { label: 'Total',     value: todos.length,  bg: '#3498db' },
            { label: 'Active',    value: activeCount,   bg: '#e67e22' },
            { label: 'Completed', value: doneCount,     bg: '#2ecc71' },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: stat.bg, color: 'white',
              padding: '12px', borderRadius: '10px', textAlign: 'center'
            }}>
              <div style={{ fontSize: '22px', fontWeight: 'bold' }}>{stat.value}</div>
              <div style={{ fontSize: '12px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

    
        <div style={{ display: 'flex', gap: '10px', marginBottom: '6px' }}>
          <input
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setError(''); }}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="Add a new todo... (press Enter)"
            style={{
              flex: 1, padding: '12px 16px', fontSize: '15px',
              borderRadius: '10px', border: error ? '2px solid red' : '2px solid #e0e0e0',
              outline: 'none'
            }}
          />
          <button onClick={handleAdd} style={{
            padding: '12px 20px', backgroundColor: '#764ba2',
            color: 'white', border: 'none', borderRadius: '10px',
            cursor: 'pointer', fontWeight: 'bold', fontSize: '20px'
          }}>
            +
          </button>
        </div>

      
        {error && (
          <p style={{ color: 'red', fontSize: '13px', marginBottom: '12px' }}>
            {error}
          </p>
        )}

       
        <div style={{
          display: 'flex', gap: '8px',
          marginBottom: '20px', marginTop: '16px'
        }}>
          {['all', 'active', 'done'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '7px 18px', borderRadius: '20px', border: 'none',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '13px',
              backgroundColor: filter === f ? '#764ba2' : '#f0f0f0',
              color:           filter === f ? 'white'   : '#555',
              textTransform: 'capitalize'
            }}>
              {f === 'all'    ? `📋 All (${todos.length})`      :
               f === 'active' ? `🔥 Active (${activeCount})`    :
                                `✅ Done (${doneCount})`}
            </button>
          ))}
        </div>

    
        {filtered.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '40px',
            color: '#ccc', fontSize: '15px'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}>
              {filter === 'done' ? '😴' : '🎉'}
            </div>
            {filter === 'done' ? 'No completed todos yet!'  :
             filter === 'active' ? 'All tasks completed! 🎉' :
             'No todos yet! Add one above.'}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filtered.map(todo => (
              <div key={todo.id} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                backgroundColor: todo.done ? '#f8fff8' : '#fafafa',
                padding: '14px 16px', borderRadius: '10px',
                border: `2px solid ${todo.done ? '#2ecc71' : '#f0f0f0'}`,
                transition: 'all 0.2s'
              }}>

             
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => handleToggle(todo.id)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />

             
                <span style={{
                  flex: 1, fontSize: '15px',
                  color: todo.done ? '#aaa' : '#2c3e50',
                  textDecoration: todo.done ? 'line-through' : 'none',
                  transition: 'all 0.2s'
                }}>
                  {todo.text}
                </span>

             
                {todo.done && (
                  <span style={{
                    fontSize: '11px', backgroundColor: '#2ecc71',
                    color: 'white', padding: '2px 8px',
                    borderRadius: '10px', fontWeight: 'bold'
                  }}>
                    DONE
                  </span>
                )}

              
                <button onClick={() => handleDelete(todo.id)} style={{
                  backgroundColor: '#e74c3c', color: 'white',
                  border: 'none', borderRadius: '6px',
                  padding: '6px 10px', cursor: 'pointer',
                  fontSize: '13px', fontWeight: 'bold'
                }}>
                  🗑️
                </button>

              </div>
            ))}
          </div>
        )}

   
        {doneCount > 0 && (
          <button onClick={clearCompleted} style={{
            marginTop: '20px', width: '100%', padding: '10px',
            backgroundColor: '#fdecea', color: '#e74c3c',
            border: '2px solid #e74c3c', borderRadius: '10px',
            cursor: 'pointer', fontWeight: 'bold', fontSize: '14px'
          }}>
            🗑️ Clear {doneCount} Completed Todo{doneCount > 1 ? 's' : ''}
          </button>
        )}

      </div>
    </div>
  );
}

export default App;
