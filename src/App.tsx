import { useReducer, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AppState, AppAction, Answer } from './types';
import { calculateResult } from './utils/calculateResult';
import { StartPage } from './pages/StartPage';
import { QuestionPage } from './pages/QuestionPage';
import { LoadingPage } from './pages/LoadingPage';
import { ResultPage } from './pages/ResultPage';
import { questions } from './data/questions';

const initialState: AppState = {
  step: 'start',
  currentIndex: 0,
  answers: [],
  result: null,
};

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'START_TEST':
      return { ...initialState, step: 'question' };

    case 'ANSWER': {
      const answers = [...state.answers, action.payload];
      const isLast = state.currentIndex === questions.length - 1;
      return isLast
        ? { ...state, answers, step: 'loading' }
        : { ...state, answers, currentIndex: state.currentIndex + 1 };
    }

    case 'SHOW_RESULT':
      return { ...state, step: 'result', result: action.payload };

    case 'RESET':
      return initialState;

    case 'GO_BACK': {
      if (state.currentIndex === 0) return { ...state, step: 'start' };
      return {
        ...state,
        currentIndex: state.currentIndex - 1,
        answers: state.answers.slice(0, -1),
      };
    }
  }
}

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export default function App(): React.JSX.Element {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleAnswer = (answer: Answer): void => {
    dispatch({ type: 'ANSWER', payload: answer });
  };

  useEffect(() => {
    if (state.step !== 'loading') return;
    const timer = setTimeout(() => {
      const result = calculateResult(state.answers);
      dispatch({ type: 'SHOW_RESULT', payload: result });
    }, 1800);
    return () => clearTimeout(timer);
  }, [state.step, state.answers]);

  return (
    <div className="min-h-svh flex flex-col bg-white">
      <div className="flex flex-col flex-1 w-full max-w-[480px] mx-auto">
        <AnimatePresence mode="wait">
          {state.step === 'start' && (
            <motion.div
              key="start"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex flex-col flex-1"
            >
              <StartPage onStart={() => dispatch({ type: 'START_TEST' })} />
            </motion.div>
          )}

          {state.step === 'question' && (
            <motion.div
              key="question"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex flex-col flex-1"
            >
              <QuestionPage
                currentIndex={state.currentIndex}
                onAnswer={handleAnswer}
                onBack={() => dispatch({ type: 'GO_BACK' })}
              />
            </motion.div>
          )}

          {state.step === 'loading' && (
            <motion.div
              key="loading"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex flex-col flex-1"
            >
              <LoadingPage />
            </motion.div>
          )}

          {state.step === 'result' && state.result && (
            <motion.div
              key="result"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="flex flex-col flex-1"
            >
              <ResultPage
                result={state.result}
                onReset={() => dispatch({ type: 'RESET' })}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
