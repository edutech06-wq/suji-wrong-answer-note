'use client';

import { Subject, SubjectInfo } from '@/types';

const SUBJECTS: SubjectInfo[] = [
  { id: 'korean', label: '국어', color: '#D97757', bgColor: '#FEF3EE', borderColor: '#F4A58A' },
  { id: 'english', label: '영어', color: '#4A90D9', bgColor: '#EEF4FE', borderColor: '#8AB8F4' },
  { id: 'math', label: '수학', color: '#7B5EA7', bgColor: '#F4EEFE', borderColor: '#B89CD4' },
  { id: 'science', label: '과학', color: '#3A9B6F', bgColor: '#EDFAF3', borderColor: '#7ECBA8' },
  { id: 'history', label: '역사', color: '#C17D3C', bgColor: '#FEF5EB', borderColor: '#DFB07A' },
];

interface SubjectSelectorProps {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

export function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <div className="w-full">
      <h2 className="text-center text-2xl font-bold text-gray-700 mb-8">
        과목을 선택해주세요
      </h2>
      <div className="grid grid-cols-5 gap-4">
        {SUBJECTS.map((subject) => {
          const isSelected = selected === subject.id;
          return (
            <button
              key={subject.id}
              onClick={() => onSelect(subject.id)}
              className="flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                backgroundColor: isSelected ? subject.bgColor : 'white',
                borderColor: isSelected ? subject.color : '#E5E7EB',
                boxShadow: isSelected ? `0 4px 20px ${subject.color}40` : undefined,
              }}
            >
              <SubjectIcon subject={subject.id} color={subject.color} selected={isSelected} />
              <span
                className="text-lg font-bold"
                style={{ color: isSelected ? subject.color : '#6B7280' }}
              >
                {subject.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SubjectIcon({ subject, color, selected }: { subject: Subject; color: string; selected: boolean }) {
  const size = 56;
  const opacity = selected ? 1 : 0.5;

  if (subject === 'korean') {
    return (
      <svg width={size} height={size} viewBox="0 0 56 56" opacity={opacity}>
        <rect x="8" y="6" width="40" height="44" rx="4" fill={color} opacity="0.15" />
        <rect x="8" y="6" width="40" height="44" rx="4" stroke={color} strokeWidth="2" fill="none" />
        <text x="28" y="36" textAnchor="middle" fontSize="22" fontWeight="bold" fill={color}>가</text>
      </svg>
    );
  }
  if (subject === 'english') {
    return (
      <svg width={size} height={size} viewBox="0 0 56 56" opacity={opacity}>
        <circle cx="28" cy="28" r="22" fill={color} opacity="0.12" />
        <circle cx="28" cy="28" r="22" stroke={color} strokeWidth="2" fill="none" />
        <text x="28" y="36" textAnchor="middle" fontSize="22" fontWeight="bold" fill={color}>A</text>
      </svg>
    );
  }
  if (subject === 'math') {
    return (
      <svg width={size} height={size} viewBox="0 0 56 56" opacity={opacity}>
        <rect x="6" y="6" width="44" height="44" rx="8" fill={color} opacity="0.12" />
        <rect x="6" y="6" width="44" height="44" rx="8" stroke={color} strokeWidth="2" fill="none" />
        <text x="28" y="36" textAnchor="middle" fontSize="22" fontWeight="bold" fill={color}>π</text>
      </svg>
    );
  }
  if (subject === 'science') {
    return (
      <svg width={size} height={size} viewBox="0 0 56 56" opacity={opacity}>
        <path d="M20 10 L20 28 L8 46 L48 46 L36 28 L36 10 Z" fill={color} opacity="0.12" />
        <path d="M20 10 L20 28 L8 46 L48 46 L36 28 L36 10 Z" stroke={color} strokeWidth="2" fill="none" />
        <line x1="16" y1="18" x2="40" y2="18" stroke={color} strokeWidth="2" />
        <circle cx="22" cy="36" r="4" fill={color} opacity="0.5" />
        <circle cx="34" cy="36" r="3" fill={color} opacity="0.4" />
      </svg>
    );
  }
  if (subject === 'history') {
    return (
      <svg width={size} height={size} viewBox="0 0 56 56" opacity={opacity}>
        <path d="M28 6 L50 18 L50 38 L28 50 L6 38 L6 18 Z" fill={color} opacity="0.12" />
        <path d="M28 6 L50 18 L50 38 L28 50 L6 38 L6 18 Z" stroke={color} strokeWidth="2" fill="none" />
        <text x="28" y="36" textAnchor="middle" fontSize="18" fontWeight="bold" fill={color}>史</text>
      </svg>
    );
  }
  return null;
}

export { SUBJECTS };
