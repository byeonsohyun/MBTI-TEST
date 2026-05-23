import { motion } from 'framer-motion';
import type { Question } from '../types';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Props {
  question: Question;
  questionNumber: number;
  onAnswer: (selected: 'A' | 'B') => void;
}

const slideVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

const stillVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export function QuestionCard({ question, questionNumber, onAnswer }: Props): React.JSX.Element {
  const reduced = useReducedMotion();
  const variants = reduced ? stillVariants : slideVariants;

  return (
    <motion.div
      key={question.id}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="flex flex-col gap-8 px-6"
    >
      <div>
        <span className="text-[10px] font-semibold text-gray-300 tracking-[0.2em] uppercase">
          Question {String(questionNumber).padStart(2, '0')}
        </span>
        <p className="mt-3 text-xl font-bold text-gray-900 leading-snug">
          {question.text}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {(['A', 'B'] as const).map((key) => (
          <button
            key={key}
            onClick={() => onAnswer(key)}
            aria-label={`선택지 ${key}: ${question.options[key].text}`}
            className="w-full min-h-[64px] border border-gray-200 px-5 py-4 text-left text-sm text-gray-700
                       hover:bg-gray-900 hover:text-white hover:border-gray-900
                       active:scale-[0.99] transition-all duration-150
                       focus:outline-none focus-visible:ring-1 focus-visible:ring-gray-900"
          >
            <span className="text-gray-300 text-xs mr-4 font-medium">{key}</span>
            {question.options[key].text}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
