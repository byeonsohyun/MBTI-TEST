import { useState } from 'react';
import type { MbtiTypeInfo } from '../types';
import { downloadResultImage, shareToTwitter, copyLink } from '../utils/shareImage';

interface Props {
  info: MbtiTypeInfo;
}

export function ShareButtons({ info }: Props): React.JSX.Element {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async (): Promise<void> => {
    setDownloading(true);
    await downloadResultImage(info.type);
    setDownloading(false);
  };

  const handleCopy = async (): Promise<void> => {
    const ok = await copyLink();
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={handleDownload}
          disabled={downloading}
          aria-label="결과 이미지 저장"
          className="h-11 border border-gray-200 text-xs font-medium text-gray-600
                     hover:bg-gray-900 hover:text-white hover:border-gray-900
                     active:scale-[0.99] transition-all disabled:opacity-40"
        >
          {downloading ? '저장 중…' : '이미지 저장'}
        </button>

        <button
          onClick={() => shareToTwitter(info.type, info.nickname)}
          aria-label="트위터(X)에 공유"
          className="h-11 bg-black text-white text-xs font-medium
                     hover:bg-gray-800 active:scale-[0.99] transition-all"
        >
          X에 공유
        </button>
      </div>

      <button
        onClick={handleCopy}
        aria-label="링크 복사"
        className="h-11 border border-gray-200 text-xs text-gray-500
                   hover:border-gray-400 hover:text-gray-800
                   active:scale-[0.99] transition-all"
      >
        {copied ? '링크 복사 완료 ✓' : '링크 복사'}
      </button>
    </div>
  );
}
