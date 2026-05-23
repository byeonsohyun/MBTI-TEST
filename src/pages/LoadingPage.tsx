import { motion } from 'framer-motion';

export function LoadingPage(): React.JSX.Element {
  return (
    <div className="flex flex-col flex-1 items-center justify-center gap-6">
      <motion.div
        className="w-8 h-8 rounded-full border-2 border-gray-200 border-t-gray-900"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      />
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-900 tracking-wide">분석 중</p>
        <p className="text-xs text-gray-400 mt-1">잠시만 기다려 주세요</p>
      </div>
    </div>
  );
}
