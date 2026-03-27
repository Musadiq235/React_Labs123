import { useState } from 'react';


const toFahrenheit = (c) => Math.round((c * 9) / 5 + 32);
const toCelsius    = (f) => Math.round(((f - 32) * 5) / 9);

const getCategory = (celsius) => {
  if (celsius <= 0)  return { label: '🧊 Freezing',  color: '#3498db', bg: '#eaf4fb' };
  if (celsius <= 15) return { label: '🌬️ Cold',       color: '#5dade2', bg: '#eaf4fb' };
  if (celsius <= 25) return { label: '🌤️ Pleasant',   color: '#2ecc71', bg: '#eafaf1' };
  if (celsius <= 35) return { label: '☀️ Warm',        color: '#f39c12', bg: '#fef9e7' };
  return                    { label: '🔥 Hot',         color: '#e74c3c', bg: '#fdecea' };
};

const getThermometerHeight = (celsius) => {
  const clamped = Math.min(Math.max(celsius, -50), 100);
  return Math.round(((clamped + 50) / 150) * 100);
};

function App() {
  const [inputValue, setInputValue] = useState('');
  const [mode,       setMode]       = useState('CtoF'); 
  const [history,    setHistory]    = useState([]);


  const numericInput = parseFloat(inputValue);
  const isValid      = inputValue !== '' && !isNaN(numericInput);

  const celsius     = isValid ? (mode === 'CtoF' ? numericInput : toCelsius(numericInput))    : null;
  const fahrenheit  = isValid ? (mode === 'CtoF' ? toFahrenheit(numericInput) : numericInput) : null;
  const category    = celsius !== null ? getCategory(celsius) : null;
  const thermHeight = celsius !== null ? getThermometerHeight(celsius) : 0;


  const handleConvert = () => {
    if (!isValid) return;
    const entry = {
      id:          Date.now(),
      from:        mode === 'CtoF' ? `${numericInput}°C` : `${numericInput}°F`,
      to:          mode === 'CtoF' ? `${toFahrenheit(numericInput)}°F` : `${toCelsius(numericInput)}°C`,
      celsius:     celsius,
      fahrenheit:  fahrenheit,
      category:    getCategory(celsius).label,
      time:        new Date().toLocaleTimeString(),
    };
    setHistory([entry, ...history]);
    setInputValue('');
  };

 
  const handleSwitch = () => {
    setMode(mode === 'CtoF' ? 'FtoC' : 'CtoF');
    setInputValue('');
  };

 
  const clearHistory = () => setHistory([]);


  const presets = [
    { label: '🧊 Freezing',  celsius: 0   },
    { label: '🌤️ Room Temp', celsius: 22  },
    { label: '🤒 Fever',     celsius: 38  },
    { label: '🔥 Boiling',   celsius: 100 },
  ];

  const handlePreset = (c) => {
    if (mode === 'CtoF') {
      setInputValue(String(c));
    } else {
      setInputValue(String(toFahrenheit(c)));
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f0f4f8', fontFamily: 'Arial, sans-serif' }}>

      {/* ── Header ── */}
      <div style={{
        background: 'linear-gradient(135deg, #f093fb, #f5576c)',
        color: 'white', padding: '28px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '28px', margin: '0 0 4px' }}>🌡️ Temperature Converter</h1>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
            Celsius ↔ Fahrenheit with history log
          </p>
        </div>
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: '12px', padding: '12px 20px', textAlign: 'center'
        }}>
          <div style={{ fontSize: '26px', fontWeight: 'bold' }}>{history.length}</div>
          <div style={{ fontSize: '12px', opacity: 0.9 }}>Conversions Done</div>
        </div>
      </div>

      <div style={{ padding: '28px 40px' }}>


        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px', marginBottom: '24px'
        }}>
          {[
            { label: '🧊 Water Freezes', value: '0°C / 32°F',   bg: '#3498db' },
            { label: '🌡️ Body Temp',     value: '37°C / 98.6°F', bg: '#2ecc71' },
            { label: '☀️ Room Temp',      value: '22°C / 72°F',   bg: '#f39c12' },
            { label: '🔥 Water Boils',   value: '100°C / 212°F', bg: '#e74c3c' },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: stat.bg, color: 'white',
              padding: '18px', borderRadius: '12px', textAlign: 'center',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>{stat.value}</div>
              <div style={{ fontSize: '12px', marginTop: '4px', opacity: 0.9 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>


          <div>

           
            <div style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '28px', marginBottom: '20px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ marginBottom: '20px', color: '#2c3e50', fontSize: '16px' }}>
                🔄 Convert Temperature
              </h3>

     
              <div style={{
                display: 'flex', backgroundColor: '#f0f4f8',
                borderRadius: '10px', padding: '4px',
                marginBottom: '20px'
              }}>
                {[
                  { value: 'CtoF', label: '°C → °F' },
                  { value: 'FtoC', label: '°F → °C' },
                ].map(m => (
                  <button key={m.value} onClick={() => { setMode(m.value); setInputValue(''); }}
                    style={{
                      flex: 1, padding: '10px',
                      backgroundColor: mode === m.value ? '#f5576c' : 'transparent',
                      color: mode === m.value ? 'white' : '#888',
                      border: 'none', borderRadius: '8px',
                      cursor: 'pointer', fontWeight: 'bold', fontSize: '14px',
                      transition: 'all 0.2s'
                    }}>
                    {m.label}
                  </button>
                ))}
              </div>

     
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#888', display: 'block', marginBottom: '6px' }}>
                  ENTER {mode === 'CtoF' ? 'CELSIUS (°C)' : 'FAHRENHEIT (°F)'}
                </label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="number"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleConvert()}
                    placeholder={mode === 'CtoF' ? 'e.g. 100' : 'e.g. 212'}
                    style={{
                      flex: 1, padding: '12px 16px',
                      borderRadius: '10px', fontSize: '18px', fontWeight: 'bold',
                      border: '2px solid #e0e0e0', outline: 'none',
                      color: '#2c3e50'
                    }}
                  />
                  <button onClick={handleSwitch} style={{
                    padding: '12px 16px', backgroundColor: '#f0f4f8',
                    border: '2px solid #e0e0e0', borderRadius: '10px',
                    cursor: 'pointer', fontSize: '20px'
                  }}>
                    ⇄
                  </button>
                </div>
              </div>

         
              {isValid && (
                <div style={{
                  backgroundColor: category.bg,
                  borderRadius: '12px', padding: '18px',
                  marginBottom: '16px', textAlign: 'center',
                  border: `2px solid ${category.color}`
                }}>
                  <div style={{ fontSize: '32px', fontWeight: 'bold', color: category.color }}>
                    {mode === 'CtoF'
                      ? `${numericInput}°C = ${toFahrenheit(numericInput)}°F`
                      : `${numericInput}°F = ${toCelsius(numericInput)}°C`}
                  </div>
                  <div style={{ marginTop: '8px', fontSize: '16px', color: category.color }}>
                    {category.label}
                  </div>
                </div>
              )}

          
              <button onClick={handleConvert} disabled={!isValid}
                style={{
                  width: '100%', padding: '13px',
                  backgroundColor: isValid ? '#f5576c' : '#ddd',
                  color: 'white', border: 'none', borderRadius: '10px',
                  cursor: isValid ? 'pointer' : 'not-allowed',
                  fontWeight: 'bold', fontSize: '15px'
                }}>
                ➕ Add to History Log
              </button>
            </div>

      
            <div style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
            }}>
              <h3 style={{ marginBottom: '14px', color: '#2c3e50', fontSize: '15px' }}>
                ⚡ Quick Presets
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {presets.map(p => (
                  <button key={p.label} onClick={() => handlePreset(p.celsius)}
                    style={{
                      padding: '10px', backgroundColor: '#f8f9fa',
                      border: '1px solid #e0e0e0', borderRadius: '8px',
                      cursor: 'pointer', fontSize: '13px', fontWeight: 'bold',
                      color: '#2c3e50', textAlign: 'left'
                    }}>
                    {p.label}
                    <span style={{ display: 'block', fontSize: '11px', color: '#aaa', marginTop: '2px' }}>
                      {p.celsius}°C / {toFahrenheit(p.celsius)}°F
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

         
          <div>

          
            <div style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '24px', marginBottom: '20px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              textAlign: 'center'
            }}>
              <h3 style={{ marginBottom: '16px', color: '#2c3e50', fontSize: '15px' }}>
                🌡️ Thermometer
              </h3>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '20px' }}>

              
                <div style={{ position: 'relative', width: '40px', height: '160px' }}>
                 
                  <div style={{
                    position: 'absolute', bottom: 0, left: '50%',
                    transform: 'translateX(-50%)',
                    width: '24px', height: '160px',
                    backgroundColor: '#f0f4f8',
                    borderRadius: '12px',
                    border: '2px solid #ddd',
                    overflow: 'hidden'
                  }}>
           
                    <div style={{
                      position: 'absolute', bottom: 0, width: '100%',
                      height: `${thermHeight}%`,
                      backgroundColor: category ? category.color : '#ddd',
                      borderRadius: '10px',
                      transition: 'height 0.5s ease, background-color 0.5s ease'
                    }} />
                  </div>
                </div>

      
                <div style={{ textAlign: 'left' }}>
                  <div style={{
                    fontSize: '36px', fontWeight: 'bold',
                    color: category ? category.color : '#ccc'
                  }}>
                    {celsius !== null ? `${celsius}°C` : '--'}
                  </div>
                  <div style={{ fontSize: '20px', color: '#888', marginTop: '4px' }}>
                    {fahrenheit !== null ? `${fahrenheit}°F` : '--'}
                  </div>
                  {category && (
                    <div style={{
                      marginTop: '10px', padding: '5px 14px',
                      backgroundColor: category.bg,
                      color: category.color,
                      borderRadius: '20px', fontSize: '13px', fontWeight: 'bold',
                      border: `1px solid ${category.color}`, display: 'inline-block'
                    }}>
                      {category.label}
                    </div>
                  )}
                </div>
              </div>
            </div>

        
            <div style={{
              backgroundColor: 'white', borderRadius: '14px',
              padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h3 style={{ color: '#2c3e50', fontSize: '15px', margin: 0 }}>
                  📋 History Log
                </h3>
                {history.length > 0 && (
                  <button onClick={clearHistory} style={{
                    padding: '5px 12px', backgroundColor: '#fdecea',
                    color: '#e74c3c', border: '1px solid #e74c3c',
                    borderRadius: '6px', cursor: 'pointer',
                    fontWeight: 'bold', fontSize: '12px'
                  }}>
                    🗑️ Clear All
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#aaa', padding: '30px 0', fontSize: '14px' }}>
                  😕 No conversions yet. <br />
                  <span style={{ fontSize: '12px' }}>Enter a value and click "Add to History Log"</span>
                </div>
              ) : (
                <div style={{ maxHeight: '260px', overflowY: 'auto' }}>
                  {history.map((entry, index) => {
                    const cat = getCategory(entry.celsius);
                    return (
                      <div key={entry.id} style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '10px 14px', marginBottom: '8px',
                        backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white',
                        borderRadius: '8px', border: '1px solid #f0f0f0'
                      }}>
                        <div>
                          <div style={{ fontWeight: 'bold', color: '#2c3e50', fontSize: '14px' }}>
                            {entry.from} → {entry.to}
                          </div>
                          <div style={{ fontSize: '11px', color: '#aaa', marginTop: '2px' }}>
                            🕐 {entry.time}
                          </div>
                        </div>
                        <span style={{
                          backgroundColor: cat.bg, color: cat.color,
                          padding: '3px 10px', borderRadius: '20px',
                          fontSize: '11px', fontWeight: 'bold',
                          border: `1px solid ${cat.color}`, whiteSpace: 'nowrap'
                        }}>
                          {entry.category}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;