'use client';

import { useRef, useState } from 'react';

const PROBLEM_COUNTS = [3, 5, 7, 10];

interface ImageUploaderProps {
  problemCount: number;
  onCountChange: (count: number) => void;
  onImageSelect: (file: File, preview: string) => void;
  imagePreview: string | null;
  onGenerate: () => void;
  isLoading: boolean;
}

export function ImageUploader({
  problemCount,
  onCountChange,
  onImageSelect,
  imagePreview,
  onGenerate,
  isLoading,
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelect(file, e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full space-y-6">
      <h2 className="text-center text-2xl font-bold text-gray-700">문제 사진을 업로드해주세요</h2>

      {/* 이미지 업로드 영역 */}
      <div
        className={`relative border-3 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragging ? 'border-green-400 bg-green-50' : 'border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50'
        }`}
        style={{ borderWidth: '3px' }}
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
        />
        {imagePreview ? (
          <div className="space-y-3">
            <img
              src={imagePreview}
              alt="업로드된 문제"
              className="max-h-72 mx-auto rounded-xl shadow-md object-contain"
            />
            <p className="text-sm text-gray-500">클릭하여 다른 사진으로 변경</p>
          </div>
        ) : (
          <div className="space-y-4 py-8">
            <div className="text-6xl">📸</div>
            <div>
              <p className="text-lg font-semibold text-gray-600">사진을 드래그하거나 클릭하여 업로드</p>
              <p className="text-sm text-gray-400 mt-1">JPG, PNG, WEBP 지원</p>
            </div>
          </div>
        )}
      </div>

      {/* 문제 개수 선택 */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <p className="text-center font-semibold text-gray-600 mb-4">생성할 문제 개수를 선택해주세요</p>
        <div className="flex justify-center gap-3">
          {PROBLEM_COUNTS.map((count) => (
            <button
              key={count}
              onClick={() => onCountChange(count)}
              className="w-16 h-16 rounded-2xl font-bold text-xl transition-all duration-200 hover:scale-105"
              style={{
                backgroundColor: problemCount === count ? '#6B8E5A' : '#F3F4F6',
                color: problemCount === count ? 'white' : '#6B7280',
                boxShadow: problemCount === count ? '0 4px 12px rgba(107, 142, 90, 0.4)' : undefined,
              }}
            >
              {count}
            </button>
          ))}
        </div>
        <p className="text-center text-sm text-gray-400 mt-3">선택한 개수: {problemCount}문제</p>
      </div>

      {/* 생성 버튼 */}
      <button
        onClick={onGenerate}
        disabled={!imagePreview || isLoading}
        className="w-full py-5 rounded-2xl text-xl font-bold text-white transition-all duration-200 hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        style={{
          background: imagePreview
            ? 'linear-gradient(135deg, #6B8E5A 0%, #4A7040 100%)'
            : '#9CA3AF',
          boxShadow: imagePreview ? '0 6px 20px rgba(107, 142, 90, 0.4)' : undefined,
        }}
      >
        {isLoading ? '🔍 분석 중...' : '🌿 문제 생성하기'}
      </button>
    </div>
  );
}
