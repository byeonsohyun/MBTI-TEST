import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Props {
  onStart: () => void;
}

const ALL_TYPES = ['INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP','ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP'];

export function StartPage({ onStart }: Props): React.JSX.Element {
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col flex-1 px-6 py-10">
      <p className="text-[10px] font-semibold tracking-[0.25em] text-gray-300 uppercase">
        MBTI Type Finder
      </p>

      <div className="flex-1 flex flex-col justify-center">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-10">
            {ALL_TYPES.map((t) => (
              <span key={t} className="text-[11px] font-medium text-gray-200">
                {t}
              </span>
            ))}
          </div>

          <h1 className="text-[2.6rem] font-bold text-gray-900 leading-[1.1] tracking-tight">
            나는 어떤<br />유형일까?
          </h1>

          <div className="mt-5 h-[1px] bg-gray-100" />

          <div className="mt-4 flex items-center gap-4 text-xs text-gray-400">
            <span>12문항</span>
            <span className="w-px h-3 bg-gray-200" />
            <span>16가지 유형</span>
            <span className="w-px h-3 bg-gray-200" />
            <span>약 3분</span>
          </div>

          <button
            onClick={onStart}
            aria-label="검사 시작하기"
            className="mt-10 w-full h-14 bg-gray-900 text-white text-sm font-semibold
                       tracking-wide hover:bg-gray-800 active:scale-[0.99]
                       transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-gray-900"
          >
            검사 시작하기 →
          </button>
        </motion.div>
      </div>
    </div>
  );
}
