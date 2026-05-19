import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SUBJECT_MAP: Record<string, string> = {
  korean: '국어',
  english: '영어',
  math: '수학',
  science: '과학',
  history: '역사',
};

export async function POST(req: NextRequest) {
  const { imageBase64, subject } = await req.json();

  const subjectName = SUBJECT_MAP[subject] || subject;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: { url: imageBase64, detail: 'high' },
          },
          {
            type: 'text',
            text: `이 이미지는 중학교 ${subjectName} 문제입니다. 다음 형식의 JSON으로 분석해주세요:
{
  "topic": "문제의 핵심 주제 (예: 품사의 종류, 일차방정식, 세포의 구조 등)",
  "concepts": ["관련 개념1", "관련 개념2", "관련 개념3"],
  "problemType": "문제 유형 (예: 객관식, 서술형, 빈칸채우기 등)",
  "difficulty": "난이도 (상/중/하)",
  "rawText": "문제에서 읽힌 텍스트 (전체 내용)"
}
JSON만 반환하세요.`,
          },
        ],
      },
    ],
    max_tokens: 1000,
  });

  const content = response.choices[0].message.content || '{}';
  const cleaned = content.replace(/```json\n?|\n?```/g, '').trim();

  try {
    const parsed = JSON.parse(cleaned);
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json({
      topic: '분석 완료',
      concepts: [],
      problemType: '일반 문제',
      difficulty: '중',
      rawText: cleaned,
    });
  }
}
