export async function downloadResultImage(type: string): Promise<void> {
  const element = document.getElementById('share-card');
  if (!element) return;

  const { default: html2canvas } = await import('html2canvas');
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: null,
  });

  const link = document.createElement('a');
  link.download = `mbti-result-${type}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function shareToTwitter(type: string, nickname: string): void {
  const text = encodeURIComponent(
    `나의 MBTI 유형은 ${type} "${nickname}"입니다! 당신은 어떤 유형인가요?`
  );
  const url = encodeURIComponent(window.location.href);
  window.open(
    `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
    '_blank',
    'noopener,noreferrer'
  );
}

export async function copyLink(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(window.location.href);
    return true;
  } catch {
    return false;
  }
}
