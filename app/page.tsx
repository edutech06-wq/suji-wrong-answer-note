'use client';

import { useState } from 'react';
import { SubjectSelector } from '@/components/SubjectSelector';
import { ImageUploader } from '@/components/ImageUploader';
import { ResultView } from '@/components/ResultView';
import { LilyOfValleyDecor } from '@/components/LilyOfValley';
import { AnalysisResult, GenerateResult, Step, Subject } from '@/types';

export default function Home() {
  const [step, setStep] = useState<Step>('subject');
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState(5);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [loadingMsg, setLoadingMsg] = useState('');

  const handleSubjectSelect = (s: Subject) => {
    setSubject(s);
    setStep('upload');
  };

  const handleImageSelect = (file: File, preview: string) => {
    setImagePreview(preview);
    const reader = new FileReader();
    reader.onload = (e) => setImageBase64(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!imageBase64 || !subject) return;

    setLoadingMsg('문제를 분석하는 중...');
    setStep('analyzing');

    try {
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64, subject }),
      });
      const analysisData: AnalysisResult = await analyzeRes.json();
      setAnalysis(analysisData);

      setLoadingMsg(`유사 문제 ${problemCount}개를 생성하는 중...`);
      setStep('generating');

      const generateRes = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ analysis: analysisData, subject, problemCount }),
      });
      const generateData: GenerateResult = await generateRes.json();
      setResult(generateData);
      setStep('result');
    } catch (err) {
      console.error(err);
      setStep('upload');
      alert('오류가 발생했습니다. 다시 시도해주세요.');
    }
  };

  const handleReset = () => {
    setStep('subject');
    setSubject(null);
    setImagePreview(null);
    setImageBase64(null);
    setProblemCount(5);
    setAnalysis(null);
    setResult(null);
  };

  const isLoading = step === 'analyzing' || step === 'generating';

  return (
    <div className="min-h-screen relative" style={{ backgroundColor: '#E0E0E0' }}>
      <LilyOfValleyDecor />

      <div className="relative z-10 max-w-3xl mx-auto px-4 py-8">
        {/* 헤더 */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-3 bg-white rounded-3xl px-6 py-4 shadow-md border border-gray-200">
            <span className="text-3xl">🌿</span>
            <div>
              <h1 className="text-2xl font-black text-gray-800">수지의 오답노트</h1>
              <p className="text-xs text-gray-500">AI가 도와주는 중학교 문제 생성기</p>
            </div>
            <span className="text-3xl">🌿</span>
          </div>
        </header>

        {/* 스텝 인디케이터 */}
        {step !== 'result' && (
          <div className="flex justify-center gap-2 mb-6">
            {(['subject', 'upload'] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                  style={{
                    backgroundColor: step === s || ((step === 'analyzing' || step === 'generating') && s === 'upload') ? '#6B8E5A' : '#D1D5DB',
                    color: 'white',
                  }}
                >
                  {i + 1}
                </div>
                {i === 0 && <div className="w-8 h-0.5 bg-gray-300" />}
              </div>
            ))}
          </div>
        )}

        {/* 메인 카드 */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100">
          {step === 'subject' && (
            <SubjectSelector selected={subject} onSelect={handleSubjectSelect} />
          )}

          {(step === 'upload' || isLoading) && (
            <div>
              {isLoading ? (
                <div className="text-center py-16 space-y-6">
                  <div className="flex justify-center">
                    <LoadingFlower />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-gray-700">{loadingMsg}</p>
                    <p className="text-sm text-gray-400 mt-2">잠시만 기다려주세요...</p>
                  </div>
                </div>
              ) : (
                <ImageUploader
                  problemCount={problemCount}
                  onCountChange={setProblemCount}
                  onImageSelect={handleImageSelect}
                  imagePreview={imagePreview}
                  onGenerate={handleGenerate}
                  isLoading={false}
                />
              )}
            </div>
          )}

          {step === 'result' && analysis && result && subject && imagePreview && (
            <ResultView
              subject={subject}
              analysis={analysis}
              result={result}
              imagePreview={imagePreview}
              onReset={handleReset}
            />
          )}
        </div>

        {/* 뒤로가기 버튼 */}
        {step === 'upload' && (
          <button
            onClick={() => setStep('subject')}
            className="mt-4 mx-auto flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
          >
            ← 과목 다시 선택
          </button>
        )}

        <footer className="text-center mt-8 text-xs text-gray-400">
          수지의 오답노트 🌿 AI로 만드는 나만의 문제집
        </footer>
      </div>
    </div>
  );
}

function LoadingFlower() {
  return (
    <svg width="80" height="80" viewBox="0 0 80 80" className="animate-spin" style={{ animationDuration: '3s' }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <g key={i} transform={`rotate(${angle} 40 40)`}>
          <ellipse cx="40" cy="20" rx="6" ry="10" fill="#C8D4B0" opacity={0.4 + i * 0.07} />
        </g>
      ))}
      <circle cx="40" cy="40" r="10" fill="#6B8E5A" />
      <circle cx="40" cy="40" r="5" fill="#8BB870" />
    </svg>
  );
}
