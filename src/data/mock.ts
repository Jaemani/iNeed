import { IconName } from '../design-system/components';

export type PolicyStatus = 'open' | 'soon' | 'closing' | 'applied' | 'closed';

export type Policy = {
  id: string;
  title: string;
  category: '출산' | '양육' | '의료';
  status: PolicyStatus;
  amount: string;
  period: string;
  tags: string[];
  dday?: number;
  date: string;
};

export type Reminder = {
  id: string;
  title: string;
  icon: IconName;
  interval: string;
  due: string;
  urgency: 'normal' | 'soon' | 'overdue';
  done: boolean;
};

export const childProfile = {
  name: '윤서',
  age: '14개월',
  birthday: '2025년 4월생',
  region: '서울 강남구',
  income: '소득 3구간',
};

export const policies: Policy[] = [
  {
    id: 'first-voucher',
    title: '첫만남 이용권',
    category: '출산',
    status: 'open',
    amount: '200만원',
    period: '6.25 - 7.24',
    tags: ['서울 강남구', '소득 3구간'],
    dday: 2,
    date: '2026-06-25',
  },
  {
    id: 'infant-allowance',
    title: '영아수당',
    category: '양육',
    status: 'closing',
    amount: '월 70만원',
    period: '오늘 마감',
    tags: ['전국', '0~11개월'],
    dday: 0,
    date: '2026-06-23',
  },
  {
    id: 'postpartum-care',
    title: '산후조리비 지원',
    category: '의료',
    status: 'open',
    amount: '100만원',
    period: '6.25 - 9.25',
    tags: ['서울시', '소득 무관'],
    dday: 2,
    date: '2026-06-25',
  },
  {
    id: 'diaper-voucher',
    title: '기저귀·조제분유 바우처',
    category: '양육',
    status: 'soon',
    amount: '월 10만원',
    period: '6.28 시작',
    tags: ['전국', '0~24개월'],
    dday: 5,
    date: '2026-06-28',
  },
  {
    id: 'child-allowance',
    title: '아동수당',
    category: '양육',
    status: 'applied',
    amount: '월 10만원',
    period: '신청 완료',
    tags: ['전국'],
    date: '2026-06-20',
  },
];

export const reminders: Reminder[] = [
  {
    id: 'pacifier',
    title: '쪽쪽이 교체',
    icon: 'baby',
    interval: '2주',
    due: '오늘',
    urgency: 'soon',
    done: false,
  },
  {
    id: 'bottle',
    title: '젖병 소독',
    icon: 'heart',
    interval: '1일',
    due: '오후 8시',
    urgency: 'normal',
    done: false,
  },
  {
    id: 'toothbrush',
    title: '칫솔 교체',
    icon: 'gift',
    interval: '3개월',
    due: '2일 지남',
    urgency: 'overdue',
    done: false,
  },
  {
    id: 'vitamin',
    title: '영양제',
    icon: 'clock',
    interval: '1일',
    due: '완료',
    urgency: 'normal',
    done: true,
  },
];
