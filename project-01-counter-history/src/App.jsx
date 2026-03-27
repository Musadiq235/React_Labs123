import { useState } from 'react';

function App() {
  const [count,   setCount]   = useState(0);
  const [history, setHistory] = useState([]);

  
  const addToHistory = (action, value) => {
    setHistory(prev => [
      { id: Date.now(), action, value, time: new Date().toLocaleTimeString() },
      ...prev
    ]);
  };

  const increment = () => {
    const next = count + 1;
    setCount(next);
    addToHistory('Increment ➕', next);
  };

  const decrement = () => {
    const next = count - 1;
    setCount(next);
    addToHistory('Decrement ➖', next);
  };

  const reset = () => {
    setCount(0);
    addToHistory('Reset 🔄', 0);
  };


  const countColor = count > 0 ? '#2ecc71' : count < 0 ? '#e74c3c' : '#3498db';

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#f0f4f8',
      fontFamily: 'Arial, sans-serif', padding: '40px 20px'
    }}>

      {/* Title */}
      <h1 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '8px' }}>
        🔢 Counter with History
      </h1>
      <p style={{ textAlign: 'center', color: '#888', marginBottom: '40px' }}>
        Track every change you make!
      </p>

 
      <div style={{
        backgroundColor: 'white', maxWidth: '400px',
        margin: '0 auto 40px', borderRadius: '16px',
        padding: '40px', textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
      }}>

   
        <div style={{
          fontSize: '80px', fontWeight: 'bold',
          color: countColor, marginBottom: '30px',
          transition: 'color 0.3s ease'
        }}>
          {count}
        </div>

   
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          {[
            { label: '➖ Decrement', action: decrement, bg: '#e74c3c' },
            { label: '🔄 Reset',     action: reset,     bg: '#95a5a6' },
            { label: '➕ Increment', action: increment, bg: '#2ecc71' },
          ].map(btn => (
            <button key={btn.label} onClick={btn.action} style={{
              padding: '12px 20px', backgroundColor: btn.bg,
              color: 'white', border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
              transition: 'opacity 0.2s'
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>


      <div style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: '16px'
        }}>
          <h2 style={{ margin: 0, color: '#2c3e50' }}>
            📋 History ({history.length})
          </h2>
          {history.length > 0 && (
            <button onClick={() => setHistory([])} style={{
              padding: '6px 14px', backgroundColor: '#e74c3c',
              color: 'white', border: 'none', borderRadius: '6px',
              cursor: 'pointer', fontSize: '13px', fontWeight: 'bold'
            }}>
              Clear All
            </button>
          )}
        </div>


        {history.length === 0 ? (
          <div style={{
            backgroundColor: 'white', borderRadius: '12px',
            padding: '40px', textAlign: 'center', color: '#aaa',
            boxShadow: '0 2px 10px rgba(0,0,0,0.06)'
          }}>
            <div style={{ fontSize: '40px' }}>📭</div>
            <p>No history yet. Start clicking!</p>
          </div>
        ) : (

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {history.map((item, index) => (
              <div key={item.id} style={{
                backgroundColor: 'white', borderRadius: '10px',
                padding: '14px 18px', display: 'flex',
                justifyContent: 'space-between', alignItems: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.07)',
                borderLeft: `4px solid ${
                  item.action.includes('Increment') ? '#2ecc71' :
                  item.action.includes('Decrement') ? '#e74c3c' : '#95a5a6'
                }`
              }}>
                <div>
            
                  {index === 0 && (
                    <span style={{
                      fontSize: '10px', backgroundColor: '#3498db',
                      color: 'white', padding: '2px 8px',
                      borderRadius: '10px', marginRight: '8px',
                      fontWeight: 'bold'
                    }}>
                      LATEST
                    </span>
                  )}
                  <span style={{ fontWeight: 'bold', color: '#2c3e50' }}>
                    {item.action}
                  </span>
                  <div style={{ fontSize: '12px', color: '#aaa', marginTop: '2px' }}>
                    🕐 {item.time}
                  </div>
                </div>
                <div style={{
                  fontSize: '24px', fontWeight: 'bold',
                  color: item.value > 0 ? '#2ecc71' :
                         item.value < 0 ? '#e74c3c' : '#95a5a6'
                }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;