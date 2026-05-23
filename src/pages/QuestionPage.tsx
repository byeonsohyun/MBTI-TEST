import { AnimatePresence } from 'framer-motion';
import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';
import { questions } from '../data/questions';
import type { Answer } from '../types';

interface Props {
  currentIndex: number;
  onAnswer: (answer: Answer) => void;
  onBack: () => void;
}

export function QuestionPage({ currentIndex, onAnswer, onBack }: Props): React.JSX.Element {
  const question = questions[currentIndex];

  const handleAnswer = (selected: 'A' | 'B'): void => {
    onAnswer({
      questionId: question.id,
      selected,
      score: question.options[selected].score,
    });
  };

  return (
    <div className="flex flex-col flex-1">
      <ProgressBar current={currentIndex + 1} total={questions.length} onBack={onBack} />
      <div className="flex-1 flex flex-col justify-center py-4">
        <AnimatePresence mode="wait">
          <QuestionCard
            key={question.id}
            question={question}
            questionNumber={currentIndex + 1}
            onAnswer={handleAnswer}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
