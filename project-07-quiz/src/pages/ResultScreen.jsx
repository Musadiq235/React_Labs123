
function ResultScreen({ score, total, answers, questions, onRestart }) {
  const percentage = Math.round((score / total) * 100);

  
  const getGrade = () => {
    if (percentage >= 90) return { label: 'A+', emoji: '🏆', color: '#f39c12', msg: 'Outstanding! You\'re a React master!' };
    if (percentage >= 80) return { label: 'A',  emoji: '🥇', color: '#2ecc71', msg: 'Excellent work! Almost perfect!' };
    if (percentage >= 70) return { label: 'B',  emoji: '🥈', color: '#3498db', msg: 'Good job! Keep practicing!' };
    if (percentage >= 60) return { label: 'C',  emoji: '🥉', color: '#f39c12', msg: 'Not bad! Review the topics below.' };
    return                       { label: 'F',  emoji: '📚', color: '#e74c3c', msg: 'Keep studying! You can do it!' };
  };

  const grade = getGrade();

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        backgroundColor: 'white', borderRadius: '24px',
        padding: '40px', maxWidth: '640px', width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      }}>

   
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '56px', marginBottom: '8px' }}>{grade.emoji}</div>
          <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#2c3e50', marginBottom: '4px' }}>
            Quiz Complete!
          </h1>
          <p style={{ color: '#888', marginBottom: '24px' }}>{grade.msg}</p>

       
          <div style={{
            display: 'inline-flex', flexDirection: 'column', alignItems: 'center',
            backgroundColor: '#f8f9ff', borderRadius: '20px',
            padding: '24px 48px', marginBottom: '20px',
          }}>
            <span style={{ fontSize: '52px', fontWeight: '900', color: grade.color }}>
              {percentage}%
            </span>
            <span style={{ color: '#888', fontSize: '14px' }}>
              {score} / {total} correct
            </span>
          </div>

          <div style={{ marginBottom: '8px' }}>
            <span style={{
              backgroundColor: grade.color, color: 'white',
              padding: '6px 24px', borderRadius: '999px',
              fontWeight: '800', fontSize: '18px',
            }}>
              Grade: {grade.label}
            </span>
          </div>
        </div>

  
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '12px', marginBottom: '28px',
        }}>
          {[
            { icon: '✅', value: score,         label: 'Correct',   color: '#2ecc71' },
            { icon: '❌', value: total - score,  label: 'Incorrect', color: '#e74c3c' },
            { icon: '📊', value: `${percentage}%`, label: 'Score',   color: '#667eea' },
          ].map(s => (
            <div key={s.label} style={{
              backgroundColor: '#f8f9ff', borderRadius: '12px',
              padding: '16px', textAlign: 'center',
            }}>
              <div style={{ fontSize: '22px' }}>{s.icon}</div>
              <div style={{ fontWeight: '800', fontSize: '22px', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '12px', color: '#aaa' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <h3 style={{ fontWeight: '800', color: '#2c3e50', marginBottom: '14px', fontSize: '16px' }}>
          📋 Answer Review
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '28px' }}>
          {questions.map((q, i) => {
            const userAnswer = answers[i];
            const isCorrect  = userAnswer === q.correct;
            const isTimeout  = userAnswer === null;

            return (
              <div key={q.id} style={{
                backgroundColor: isCorrect ? '#eafaf1' : '#fdecea',
                borderRadius: '10px', padding: '12px 16px',
                borderLeft: `4px solid ${isCorrect ? '#2ecc71' : '#e74c3c'}`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#2c3e50', flex: 1, paddingRight: '8px' }}>
                    Q{i + 1}. {q.question}
                  </p>
                  <span style={{ fontSize: '18px' }}>{isCorrect ? '✅' : '❌'}</span>
                </div>
                {!isCorrect && (
                  <div style={{ marginTop: '6px' }}>
                    <p style={{ fontSize: '12px', color: '#e74c3c' }}>
                      Your answer: {isTimeout ? '⏰ Time out' : q.options[userAnswer]}
                    </p>
                    <p style={{ fontSize: '12px', color: '#27ae60' }}>
                      Correct: {q.options[q.correct]}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

 
        <button
          onClick={onRestart}
          style={{
            width: '100%', padding: '15px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white', border: 'none', borderRadius: '12px',
            cursor: 'pointer', fontWeight: '800', fontSize: '17px',
          }}>
          🔄 Try Again
        </button>

      </div>
    </div>
  );
}

export default ResultScreen;