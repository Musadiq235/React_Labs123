
function StartScreen({ onStart, totalQuestions }) {

  const topics = [
    { icon: '🟨', name: 'JavaScript', count: 3 },
    { icon: '⚛️',  name: 'React',      count: 4 },
    { icon: '🟧', name: 'HTML',        count: 2 },
    { icon: '🎨', name: 'CSS',         count: 1 },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    }}>
      <div style={{
        backgroundColor: 'white', borderRadius: '24px',
        padding: '48px 40px', maxWidth: '520px', width: '100%',
        textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      }}>

    
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🧠</div>

        {/* Title */}
        <h1 style={{ fontSize: '34px', fontWeight: '900', color: '#2c3e50', marginBottom: '8px' }}>
          React Quiz
        </h1>
        <p style={{ color: '#888', fontSize: '15px', marginBottom: '32px' }}>
          Test your knowledge of React, JavaScript, HTML & CSS
        </p>

       
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
          gap: '14px', marginBottom: '32px',
        }}>
          {[
            { icon: '❓', value: totalQuestions, label: 'Questions' },
            { icon: '⏱️', value: '30s',          label: 'Per Question' },
            { icon: '🏆', value: '100',           label: 'Max Score' },
          ].map(stat => (
            <div key={stat.label} style={{
              backgroundColor: '#f8f9ff', borderRadius: '12px',
              padding: '16px 8px',
            }}>
              <div style={{ fontSize: '22px' }}>{stat.icon}</div>
              <div style={{ fontWeight: '800', fontSize: '20px', color: '#667eea' }}>{stat.value}</div>
              <div style={{ fontSize: '11px', color: '#aaa', marginTop: '2px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

       
        <div style={{ marginBottom: '32px', textAlign: 'left' }}>
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#aaa', marginBottom: '12px', letterSpacing: '1px' }}>
            TOPICS COVERED
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {topics.map(t => (
              <div key={t.name} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                backgroundColor: '#f8f9ff', borderRadius: '10px', padding: '10px 16px',
              }}>
                <span style={{ fontSize: '15px' }}>{t.icon} {t.name}</span>
                <span style={{
                  backgroundColor: '#667eea', color: 'white',
                  fontSize: '11px', fontWeight: '700',
                  padding: '2px 10px', borderRadius: '999px',
                }}>
                  {t.count} Qs
                </span>
              </div>
            ))}
          </div>
        </div>

        
        <button
          onClick={onStart}
          style={{
            width: '100%', padding: '16px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white', border: 'none', borderRadius: '12px',
            cursor: 'pointer', fontWeight: '800', fontSize: '18px',
            letterSpacing: '0.5px',
          }}>
          🚀 Start Quiz
        </button>

      </div>
    </div>
  );
}

export default StartScreen;