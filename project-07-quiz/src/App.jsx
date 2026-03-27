import { useState }      from 'react';
import questions         from './data/questions';
import StartScreen       from './pages/StartScreen';
import QuizScreen        from './pages/QuizScreen';
import ResultScreen      from './pages/ResultScreen';

// ── Quiz States ────────────────────────────────
// 'start'  → StartScreen
// 'quiz'   → QuizScreen
// 'result' → ResultScreen

function App() {
  const [screen,       setScreen]       = useState('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers,      setAnswers]      = useState([]);       // stores selected answer per question
  const [selected,     setSelected]     = useState(null);     // currently selected option
  const [showResult,   setShowResult]   = useState(false);    // show correct/wrong after answering

  // ── Score = count of correct answers ──────────
  const score = answers.filter((ans, i) => ans === questions[i].correct).length;

  // ── Start Quiz ─────────────────────────────────
  const handleStart = () => {
    setScreen('quiz');
    setCurrentIndex(0);
    setAnswers([]);
    setSelected(null);
    setShowResult(false);
  };

  // ── User selects an option ─────────────────────
  const handleAnswer = (optionIndex) => {
    setSelected(optionIndex);
    setShowResult(true);

    // Save answer (null means timeout)
    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = optionIndex;
    setAnswers(updatedAnswers);
  };

  // ── Next question ──────────────────────────────
  const handleNext = () => {
    if (currentIndex === questions.length - 1) {
      // Last question — go to results
      setScreen('result');
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelected(null);
      setShowResult(false);
    }
  };

  // ── Previous question ──────────────────────────
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      // Restore previous answer
      setSelected(answers[currentIndex - 1] ?? null);
      setShowResult(answers[currentIndex - 1] !== undefined);
    }
  };

  // ── Restart ────────────────────────────────────
  const handleRestart = () => {
    setScreen('start');
    setCurrentIndex(0);
    setAnswers([]);
    setSelected(null);
    setShowResult(false);
  };

  return (
    <>
      {screen === 'start' && (
        <StartScreen
          onStart={handleStart}
          totalQuestions={questions.length}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          questions={questions}
          currentIndex={currentIndex}
          onAnswer={handleAnswer}
          onNext={handleNext}
          onPrev={handlePrev}
          selectedAnswer={selected}
          showResult={showResult}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          score={score}
          total={questions.length}
          answers={answers}
          questions={questions}
          onRestart={handleRestart}
        />
      )}
    </>
  );
}

export default App;