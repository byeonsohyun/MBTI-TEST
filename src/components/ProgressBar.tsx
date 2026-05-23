import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Props {
  current: number;
  total: number;
  onBack: () => void;
}

export function ProgressBar({ current, total, onBack }: Props): React.JSX.Element {
  const reduced = useReducedMotion();
  const percent = (current / total) * 100;

  return (
    <div>
      <div className="w-full h-[2px] bg-gray-100">
        <motion.div
          className="h-full bg-gray-900"
          initial={reduced ? false : { width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: reduced ? 0 : 0.3, ease: 'easeOut' }}
        />
      </div>
      <div className="flex items-center justify-between px-6 py-4">
        <button
          onClick={onBack}
          aria-label="이전 질문으로 돌아가기"
          className="text-sm text-gray-400 hover:text-gray-900 transition-colors"
        >
          ← 이전
        </button>
        <span className="text-xs font-medium text-gray-400 tabular-nums tracking-widest">
          {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
