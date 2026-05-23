import type { Question } from '../types';

export const questions: Question[] = [
  // E / I (1~3)
  {
    id: 1,
    dimension: 'EI',
    text: '주말에 에너지를 충전하는 나만의 방법은?',
    options: {
      A: { text: '친구들과 만나 활동적으로 보낸다', score: 'E' },
      B: { text: '혼자 집에서 조용히 쉰다', score: 'I' },
    },
  },
  {
    id: 2,
    dimension: 'EI',
    text: '처음 만나는 사람들이 많은 모임에 참석하게 됐다. 나는?',
    options: {
      A: { text: '먼저 말을 걸고 새로운 인연을 만든다', score: 'E' },
      B: { text: '아는 사람 옆에 있거나 조용히 관찰한다', score: 'I' },
    },
  },
  {
    id: 3,
    dimension: 'EI',
    text: '오랫동안 혼자 있으면?',
    options: {
      A: { text: '심심하고 누군가 만나고 싶어진다', score: 'E' },
      B: { text: '오히려 편안하고 충전이 된다', score: 'I' },
    },
  },
  // S / N (4~6)
  {
    id: 4,
    dimension: 'SN',
    text: '여행 계획을 세울 때 나는?',
    options: {
      A: { text: '숙소·교통·일정을 꼼꼼히 조사한다', score: 'S' },
      B: { text: '큰 흐름만 잡고 현지에서 즉흥적으로 움직인다', score: 'N' },
    },
  },
  {
    id: 5,
    dimension: 'SN',
    text: '새로운 아이디어를 들었을 때 먼저 드는 생각은?',
    options: {
      A: { text: '실제로 실현 가능한지, 비용은 얼마인지 따진다', score: 'S' },
      B: { text: '이 아이디어가 앞으로 어떤 가능성을 열지 상상한다', score: 'N' },
    },
  },
  {
    id: 6,
    dimension: 'SN',
    text: '문제를 해결할 때 주로 믿는 것은?',
    options: {
      A: { text: '경험으로 검증된 방법과 데이터', score: 'S' },
      B: { text: '직감과 새로운 접근 방식', score: 'N' },
    },
  },
  // T / F (7~9)
  {
    id: 7,
    dimension: 'TF',
    text: '친구가 힘든 상황을 털어놓는다. 나는?',
    options: {
      A: { text: '원인을 분석하고 해결책을 제시한다', score: 'T' },
      B: { text: '먼저 충분히 공감하고 감정을 나눈다', score: 'F' },
    },
  },
  {
    id: 8,
    dimension: 'TF',
    text: '중요한 결정을 내릴 때 더 중요하게 보는 것은?',
    options: {
      A: { text: '논리적 근거와 객관적 사실', score: 'T' },
      B: { text: '관련된 사람들의 감정과 가치관', score: 'F' },
    },
  },
  {
    id: 9,
    dimension: 'TF',
    text: '팀 프로젝트에서 의견 충돌이 생겼을 때 나는?',
    options: {
      A: { text: '데이터와 논리로 상대를 설득한다', score: 'T' },
      B: { text: '분위기를 살피며 서로 양보할 지점을 찾는다', score: 'F' },
    },
  },
  // J / P (10~12)
  {
    id: 10,
    dimension: 'JP',
    text: '일상에서 나의 생활 방식은?',
    options: {
      A: { text: '계획을 세우고 그대로 실행하는 편이다', score: 'J' },
      B: { text: '그때그때 상황에 맞게 유연하게 움직인다', score: 'P' },
    },
  },
  {
    id: 11,
    dimension: 'JP',
    text: '마감 기한이 있는 과제가 생겼다. 나는?',
    options: {
      A: { text: '미리 끝내고 여유롭게 검토한다', score: 'J' },
      B: { text: '마감 직전에 집중력이 폭발해 완성한다', score: 'P' },
    },
  },
  {
    id: 12,
    dimension: 'JP',
    text: '나의 책상 또는 방 상태는?',
    options: {
      A: { text: '항상 정리된 상태를 유지하려 한다', score: 'J' },
      B: { text: '어디에 뭐가 있는지 나만 아는 나만의 질서가 있다', score: 'P' },
    },
  },
];
