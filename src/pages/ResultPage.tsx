import { motion } from 'framer-motion';
import { ResultCard } from '../components/ResultCard';
import { ShareButtons } from '../components/ShareButtons';
import { mbtiTypes } from '../data/mbtiTypes';
import type { MbtiType } from '../types';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Props {
  result: MbtiType;
  onReset: () => void;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const stillVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

export function ResultPage({ result, onReset }: Props): React.JSX.Element {
  const reduced = useReducedMotion();
  const info = mbtiTypes[result] ?? mbtiTypes['INFP'];
  const container = reduced ? stillVariants : containerVariants;
  const item = reduced ? stillVariants : itemVariants;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex flex-col px-6 py-8 gap-0"
    >
      {/* 결과 카드 */}
      <motion.div variants={item}>
        <ResultCard info={info} />
      </motion.div>

      {/* 섹션 구분선 */}
      <motion.div variants={item} className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-gray-100" />
        <span className="text-[10px] text-gray-300 uppercase tracking-[0.2em]">분석 결과</span>
        <div className="flex-1 h-px bg-gray-100" />
      </motion.div>

      {/* 강점 */}
      <motion.div variants={item} className="py-5 border-t border-gray-100">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.18em] mb-4">
          강점
        </p>
        <div className="flex flex-wrap gap-2">
          {info.strengths.map((s) => (
            <span
              key={s}
              className="text-xs font-medium px-3 py-1.5 border border-gray-200 text-gray-700"
            >
              {s}
            </span>
          ))}
        </div>
      </motion.div>

      {/* 약점 */}
      <motion.div variants={item} className="py-5 border-t border-gray-100">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.18em] mb-4">
          약점
        </p>
        <div className="flex flex-col gap-2.5">
          {info.weaknesses.map((w) => (
            <p key={w} className="text-sm text-gray-600">
              <span className="text-gray-300 mr-2">—</span>{w}
            </p>
          ))}
        </div>
      </motion.div>

      {/* 추천 직업 */}
      <motion.div variants={item} className="py-5 border-t border-gray-100">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.18em] mb-4">
          추천 직업
        </p>
        <div className="flex flex-wrap gap-2">
          {info.careers.map((c) => (
            <span
              key={c}
              className="text-xs font-medium px-3 py-1.5 bg-gray-50 text-gray-600"
            >
              {c}
            </span>
          ))}
        </div>
      </motion.div>

      {/* 공유 */}
      <motion.div variants={item} className="py-5 border-t border-gray-100">
        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-[0.18em] mb-4">
          결과 공유
        </p>
        <ShareButtons info={info} />
      </motion.div>

      {/* 다시 검사 */}
      <motion.div variants={item} className="pt-2 pb-6">
        <button
          onClick={onReset}
          aria-label="처음부터 다시 검사하기"
          className="w-full h-12 border border-gray-200 text-xs text-gray-400
                     hover:border-gray-400 hover:text-gray-700
                     active:scale-[0.99] transition-all tracking-wide"
        >
          다시 검사하기
        </button>
      </motion.div>
    </motion.div>
  );
}
