'use client';

import { AnalysisResult, GenerateResult, Subject } from '@/types';
import { SUBJECTS } from './SubjectSelector';

interface ResultViewProps {
  subject: Subject;
  analysis: AnalysisResult;
  result: GenerateResult;
  imagePreview: string;
  onReset: () => void;
}

export function ResultView({ subject, analysis, result, imagePreview, onReset }: ResultViewProps) {
  const subjectInfo = SUBJECTS.find((s) => s.id === subject)!;

  return (
    <div className="w-full space-y-6">
      {/* 헤더 */}
      <div className="text-center space-y-2">
        <div
          className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold"
          style={{ backgroundColor: subjectInfo.bgColor, color: subjectInfo.color }}
        >
          {subjectInfo.label}
        </div>
        <h2 className="text-2xl font-bold text-gray-800">분석 & 문제 생성 완료!</h2>
      </div>

      {/* 분석 결과 */}
      <Section title="📋 문제 분석" color={subjectInfo.color} bgColor={subjectInfo.bgColor}>
        <div className="grid grid-cols-2 gap-4">
          <InfoCard label="주제" value={analysis.topic} />
          <InfoCard label="문제 유형" value={analysis.problemType} />
          <InfoCard label="난이도" value={analysis.difficulty} />
        </div>
        {analysis.concepts.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-semibold text-gray-600 mb-2">관련 개념</p>
            <div className="flex flex-wrap gap-2">
              {analysis.concepts.map((concept, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{ backgroundColor: subjectInfo.bgColor, color: subjectInfo.color, border: `1px solid ${subjectInfo.borderColor}` }}
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        )}
      </Section>

      {/* 단원 핵심 개념 요약 */}
      <Section title="📚 단원 핵심 개념 요약" color="#6B8E5A" bgColor="#EDFAF0">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{result.unitSummary}</p>
      </Section>

      {/* 유사 문제 */}
      <Section title={`✏️ 유사 문제 (${result.problems.length}문제)`} color={subjectInfo.color} bgColor={subjectInfo.bgColor}>
        <div className="space-y-5">
          {result.problems.map((problem, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <p className="font-semibold text-gray-800 mb-3">
                <span
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold text-white mr-2"
                  style={{ backgroundColor: subjectInfo.color }}
                >
                  {i + 1}
                </span>
                {problem.question}
              </p>
              {problem.options && problem.options.length > 0 && (
                <div className="space-y-1.5 ml-9 mb-3">
                  {problem.options.map((opt, j) => (
                    <div key={j} className="text-sm text-gray-600">
                      {j + 1}. {opt}
                    </div>
                  ))}
                </div>
              )}
              <div className="ml-9 space-y-1">
                <p className="text-sm font-semibold" style={{ color: subjectInfo.color }}>
                  정답: {problem.answer}
                </p>
                <p className="text-sm text-gray-500">{problem.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 빈칸 채우기 */}
      <Section title="🔲 빈칸 채우기 (10문제)" color="#7B5EA7" bgColor="#F4EEFE">
        <div className="space-y-3">
          {result.fillInBlanks.map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-purple-100">
              <p className="font-medium text-gray-800 mb-2">
                <span className="text-purple-500 font-bold mr-2">{i + 1}.</span>
                {item.sentence}
              </p>
              <div className="flex items-center gap-4 ml-5">
                <span className="text-sm font-semibold text-purple-600">정답: {item.answer}</span>
                {item.hint && <span className="text-xs text-gray-400">힌트: {item.hint}</span>}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 다시 시작 버튼 */}
      <button
        onClick={onReset}
        className="w-full py-4 rounded-2xl text-lg font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-xl"
        style={{ background: 'linear-gradient(135deg, #6B8E5A 0%, #4A7040 100%)' }}
      >
        🌿 새 문제 풀기
      </button>
    </div>
  );
}

function Section({ title, color, bgColor, children }: { title: string; color: string; bgColor: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100">
      <div className="px-5 py-3" style={{ backgroundColor: color }}>
        <h3 className="text-white font-bold text-lg">{title}</h3>
      </div>
      <div className="p-5 bg-white">{children}</div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="font-semibold text-gray-800">{value}</p>
    </div>
  );
}
