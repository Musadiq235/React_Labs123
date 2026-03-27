import { useState, useEffect } from 'react';


function TimerBar({ timeLeft, totalTime }) {
  const pct = (timeLeft / totalTime) * 100;
  const color = pct > 50 ? '#2ecc71' : pct > 25 ? '#f39c12' : '#e74c3c';

  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '13px', color: '#888' }}>⏱️ Time Left</span>
        <span style={{
          fontWeight: '800', fontSize: '15px',
          color: pct <= 25 ? '#e74c3c' : '#2c3e50',
        }}>
          {timeLeft}s
        </span>
      </div>
      <div style={{ height: '8px', backgroundColor: '#e0e0e0', borderRadius: '999px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          backgroundColor: color, borderRadius: '999px',
          transition: 'width 1s linear, background-color 0.5s',
        }} />
      </div>
    </div>
  );
}

function QuizScreen({ questions, currentIndex, onAnswer, onNext, onPrev, selectedAnswer, showResult }) {
  const TOTAL_TIME = 30;
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  const question = questions[currentIndex];
  const isLast   = currentIndex === questions.length - 1;


  useEffect(() => {
    setTimeLeft(TOTAL_TIME);
  }, [currentIndex]);

  useEffect(() => {

    if (showResult || timeLeft === 0) {
      if (timeLeft === 0 && !showResult) onAnswer(null); 
      return;
    }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showResult]);


  const optionStyle = (index) => {
    let bg = 'white', border = '2px solid #e0e0e0', color = '#2c3e50';

    if (showResult) {
      if (index === question.correct) {
        bg = '#eafaf1'; border = '2px solid #2ecc71'; color = '#27ae60';
      } else if (index === selectedAnswer && index !== question.correct) {
        bg = '#fdecea'; border = '2px solid #e74c3c'; color = '#c0392b';
      }
    } else if (selectedAnswer === index) {
      bg = '#f0f0ff'; border = '2px solid #667eea'; color = '#667eea';
    }

    return {
      width: '100%', padding: '14px 18px',
      backgroundColor: bg, border, color,
      borderRadius: '12px', cursor: showResult ? 'default' : 'pointer',
      fontSize: '15px', fontWeight: '500', textAlign: 'left',
      display: 'flex', alignItems: 'center', gap: '12px',
      transition: 'all 0.2s', marginBottom: '10px',
    };
  };

  
  const optionIcon = (index) => {
    if (!showResult) return ['A', 'B', 'C', 'D'][index];
    if (index === question.correct)                              return '✅';
    if (index === selectedAnswer && index !== question.correct) return '❌';
    return ['A', 'B', 'C', 'D'][index];
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        backgroundColor: 'white', borderRadius: '24px',
        padding: '36px', maxWidth: '600px', width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      }}>

        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <span style={{
            backgroundColor: '#f0f0ff', color: '#667eea',
            padding: '4px 14px', borderRadius: '999px',
            fontSize: '13px', fontWeight: '700',
          }}>
            {question.subject}
          </span>
          <span style={{ color: '#aaa', fontSize: '14px', fontWeight: '600' }}>
            {currentIndex + 1} / {questions.length}
          </span>
        </div>

        
        <div style={{ display: 'flex', gap: '6px', marginBottom: '20px' }}>
          {questions.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: '5px', borderRadius: '999px',
              backgroundColor: i < currentIndex ? '#667eea'
                             : i === currentIndex ? '#764ba2'
                             : '#e0e0e0',
              transition: 'background-color 0.3s',
            }} />
          ))}
        </div>

        <TimerBar timeLeft={timeLeft} totalTime={TOTAL_TIME} />


        <h2 style={{
          fontSize: '20px', fontWeight: '700', color: '#2c3e50',
          marginBottom: '24px', lineHeight: 1.5,
        }}>
          {currentIndex + 1}. {question.question}
        </h2>

       
        <div>
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => !showResult && onAnswer(index)}
              style={optionStyle(index)}
            >
              <span style={{
                minWidth: '28px', height: '28px', borderRadius: '50%',
                backgroundColor: '#f0f0ff', color: '#667eea',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: '800', fontSize: '13px',
              }}>
                {optionIcon(index)}
              </span>
              {option}
            </button>
          ))}
        </div>

       
        {showResult && (
          <div style={{
            backgroundColor: '#f8f9ff', borderRadius: '12px',
            padding: '14px 18px', marginTop: '6px', marginBottom: '16px',
            borderLeft: '4px solid #667eea',
          }}>
            <p style={{ fontSize: '13px', color: '#555', lineHeight: 1.6 }}>
              💡 <strong>Explanation:</strong> {question.explanation}
            </p>
          </div>
        )}

       
        <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
          <button
            onClick={onPrev}
            disabled={currentIndex === 0}
            style={{
              flex: 1, padding: '12px',
              backgroundColor: currentIndex === 0 ? '#f0f0f0' : 'white',
              color: currentIndex === 0 ? '#ccc' : '#667eea',
              border: `2px solid ${currentIndex === 0 ? '#e0e0e0' : '#667eea'}`,
              borderRadius: '10px', cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
              fontWeight: '700', fontSize: '15px',
            }}>
            ← Prev
          </button>

          <button
            onClick={onNext}
            disabled={!showResult}
            style={{
              flex: 2, padding: '12px',
              background: showResult
                ? 'linear-gradient(135deg, #667eea, #764ba2)'
                : '#e0e0e0',
              color: showResult ? 'white' : '#aaa',
              border: 'none', borderRadius: '10px',
              cursor: showResult ? 'pointer' : 'not-allowed',
              fontWeight: '700', fontSize: '15px',
            }}>
            {isLast ? '🏁 Finish Quiz' : 'Next →'}
          </button>
        </div>

      </div>
    </div>
  );
}

export default QuizScreen;