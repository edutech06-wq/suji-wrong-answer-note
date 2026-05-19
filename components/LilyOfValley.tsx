'use client';

export function LilyOfValleyDecor() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* 왼쪽 상단 꽃다발 */}
      <div className="absolute -top-4 -left-4 opacity-25">
        <LilyCluster rotate={0} />
      </div>
      {/* 오른쪽 상단 꽃다발 */}
      <div className="absolute -top-4 -right-4 opacity-25" style={{ transform: 'scaleX(-1)' }}>
        <LilyCluster rotate={0} />
      </div>
      {/* 왼쪽 하단 꽃다발 */}
      <div className="absolute -bottom-4 -left-4 opacity-20" style={{ transform: 'scaleY(-1)' }}>
        <LilyCluster rotate={0} />
      </div>
      {/* 오른쪽 하단 꽃다발 */}
      <div className="absolute -bottom-4 -right-4 opacity-20" style={{ transform: 'scale(-1, -1)' }}>
        <LilyCluster rotate={0} />
      </div>
      {/* 상단 중앙 소형 꽃 */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 opacity-15">
        <SmallLily />
      </div>
    </div>
  );
}

function LilyCluster({ rotate }: { rotate: number }) {
  return (
    <svg width="220" height="260" viewBox="0 0 220 260" style={{ transform: `rotate(${rotate}deg)` }}>
      {/* 줄기 */}
      <path d="M60 260 Q65 180 70 140" stroke="#6B8E5A" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M80 260 Q82 200 85 160" stroke="#6B8E5A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M45 260 Q50 210 55 170" stroke="#6B8E5A" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* 잎 */}
      <path d="M60 200 Q20 160 10 110 Q40 130 60 200Z" fill="#7AAD65" opacity="0.8" />
      <path d="M75 220 Q120 180 140 130 Q100 150 75 220Z" fill="#7AAD65" opacity="0.7" />
      <path d="M50 240 Q5 220 0 180 Q30 195 50 240Z" fill="#8BB870" opacity="0.6" />

      {/* 꽃 줄기들 */}
      <line x1="70" y1="140" x2="95" y2="120" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="70" y1="140" x2="85" y2="100" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="70" y1="140" x2="75" y2="80" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="70" y1="140" x2="60" y2="90" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="70" y1="140" x2="50" y2="110" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="85" y1="160" x2="110" y2="145" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="85" y1="160" x2="105" y2="130" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="55" y1="170" x2="35" y2="155" stroke="#6B8E5A" strokeWidth="1.5" />
      <line x1="55" y1="170" x2="30" y2="140" stroke="#6B8E5A" strokeWidth="1.5" />

      {/* 은방울꽃 (작은 종 모양) */}
      <BellFlower cx={95} cy={120} />
      <BellFlower cx={85} cy={100} />
      <BellFlower cx={75} cy={80} />
      <BellFlower cx={60} cy={90} />
      <BellFlower cx={50} cy={110} />
      <BellFlower cx={110} cy={145} />
      <BellFlower cx={105} cy={130} />
      <BellFlower cx={35} cy={155} />
      <BellFlower cx={30} cy={140} />
    </svg>
  );
}

function BellFlower({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <ellipse cx="0" cy="5" rx="7" ry="10" fill="white" stroke="#D0D8C0" strokeWidth="0.8" />
      <path d="M-5 12 Q0 18 5 12" fill="white" stroke="#C8D4B0" strokeWidth="0.8" />
      {/* 꽃잎 끝 장식 */}
      <path d="M-7 8 Q-9 12 -6 14" fill="none" stroke="#E8EED8" strokeWidth="0.7" />
      <path d="M7 8 Q9 12 6 14" fill="none" stroke="#E8EED8" strokeWidth="0.7" />
      <path d="M0 15 Q0 18 0 20" fill="none" stroke="#E8EED8" strokeWidth="0.7" />
    </g>
  );
}

function SmallLily() {
  return (
    <svg width="120" height="60" viewBox="0 0 120 60">
      <line x1="60" y1="60" x2="60" y2="10" stroke="#6B8E5A" strokeWidth="2" />
      {[20, 35, 50, 70, 85, 100].map((x, i) => (
        <g key={i}>
          <line x1="60" y1={10 + i * 8} x2={x} y2={5 + i * 7} stroke="#6B8E5A" strokeWidth="1.2" />
          <BellFlower cx={x} cy={5 + i * 7} />
        </g>
      ))}
    </svg>
  );
}
