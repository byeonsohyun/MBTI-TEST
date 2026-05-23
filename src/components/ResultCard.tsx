import type { MbtiTypeInfo } from '../types';

interface Props {
  info: MbtiTypeInfo;
}

export function ResultCard({ info }: Props): React.JSX.Element {
  return (
    <div
      id="share-card"
      className="bg-neutral-950 p-8 flex flex-col justify-between"
      style={{ minHeight: 300 }}
    >
      <div>
        <span className="text-2xl">{info.emoji}</span>
        <p
          className="mt-5 text-[4rem] font-black leading-none tracking-tighter text-white"
        >
          {info.type}
        </p>
        <p className="mt-2 text-sm font-semibold" style={{ color: info.color }}>
          {info.nickname}
        </p>
      </div>

      <div className="mt-6">
        <p className="text-xs text-white/40 leading-relaxed">
          {info.description}
        </p>
        <div className="mt-6 flex items-center justify-between">
          <div className="h-[1px] flex-1 mr-4" style={{ backgroundColor: info.color, opacity: 0.3 }} />
          <p className="text-[10px] text-white/20 tracking-widest uppercase shrink-0">
            MBTI Type Finder
          </p>
        </div>
      </div>
    </div>
  );
}
