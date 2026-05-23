import type { Answer, MbtiType } from '../types';

export function calculateResult(answers: Answer[]): MbtiType {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  answers.forEach((a) => {
    scores[a.score]++;
  });

  // 동점 시 기본값: I, N, F, P
  const ei = scores.E > scores.I ? 'E' : 'I';
  const sn = scores.S > scores.N ? 'S' : 'N';
  const tf = scores.T > scores.F ? 'T' : 'F';
  const jp = scores.J > scores.P ? 'J' : 'P';

  return `${ei}${sn}${tf}${jp}`;
}
