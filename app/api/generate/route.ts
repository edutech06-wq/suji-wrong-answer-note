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
  const { analysis, subject, problemCount } = await req.json();

  const subjectName = SUBJECT_MAP[subject] || subject;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'user',
        content: `중학교 ${subjectName} 과목에서 다음 분석 결과를 바탕으로 문제를 생성해주세요.

분석 결과:
- 주제: ${analysis.topic}
- 관련 개념: ${analysis.concepts.join(', ')}
- 문제 유형: ${analysis.problemType}
- 원본 문제 내용: ${analysis.rawText}

다음 JSON 형식으로 정확히 반환해주세요:
{
  "unitSummary": "해당 단원의 핵심 개념 요약 (3~5문장, 학생이 이해하기 쉽게 작성)",
  "problems": [
    {
      "question": "문제 내용",
      "options": ["보기1", "보기2", "보기3", "보기4", "보기5"],
      "answer": "정답",
      "explanation": "해설 (1~2문장)"
    }
  ],
  "fillInBlanks": [
    {
      "sentence": "빈칸이 포함된 문장 (___로 표시)",
      "answer": "정답",
      "hint": "힌트 (선택사항)"
    }
  ]
}

규칙:
- problems는 정확히 ${problemCount}개 생성 (원본 문제와 유사한 유형)
- fillInBlanks는 정확히 10개 생성 (해당 단원 핵심 개념 관련)
- 객관식이 아닌 경우 options는 빈 배열 []로
- JSON만 반환하세요`,
      },
    ],
    max_tokens: 4000,
  });

  const content = response.choices[0].message.content || '{}';
  const cleaned = content.replace(/```json\n?|\n?```/g, '').trim();

  try {
    const parsed = JSON.parse(cleaned);
    return NextResponse.json(parsed);
  } catch {
    return NextResponse.json({
      unitSummary: '핵심 개념을 불러오는 중 오류가 발생했습니다.',
      problems: [],
      fillInBlanks: [],
    });
  }
}
