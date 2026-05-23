import React from 'react';

const CharacterSprite = ({ name, emotion, isActive }) => {
  const baseStyle = {
    transition: 'all 0.3s ease',
    filter: isActive ? 'drop-shadow(0px 0px 10px rgba(255,255,255,0.3))' : 'brightness(0.6)',
    transform: isActive ? 'scale(1.02)' : 'scale(0.98)',
  };

  const Hair = () => {
    switch (name) {
      case '유나': // 단발 (주황/핑크빛)
        return (
          <g>
            <path d="M50 80 C 40 100, 30 140, 45 160 C 50 140, 60 130, 70 120 Z" fill="#e27b68" />
            <path d="M150 80 C 160 100, 170 140, 155 160 C 150 140, 140 130, 130 120 Z" fill="#e27b68" />
            <path d="M40 90 C 40 40, 160 40, 160 90 C 160 120, 180 140, 140 130 C 120 100, 80 100, 60 130 C 20 140, 40 120, 40 90 Z" fill="#f08a77" />
            {/* 리본 */}
            <path d="M130 50 C 140 40, 160 50, 150 70 C 140 60, 130 60, 130 50 Z" fill="#d92534" />
          </g>
        );
      case '서연': // 장발 (검정/갈색빛)
        return (
          <g>
            <path d="M40 90 C 40 40, 160 40, 160 90 C 170 200, 180 300, 140 380 C 130 250, 140 150, 150 120 C 120 100, 80 100, 50 120 C 60 150, 70 250, 60 380 C 20 300, 30 200, 40 90 Z" fill="#3b353d" />
            <path d="M50 90 C 50 50, 150 50, 150 90 C 150 110, 120 100, 100 90 C 80 100, 50 110, 50 90 Z" fill="#4a424d" />
          </g>
        );
      case '민지': // 웨이브 (밝은 갈색)
        return (
          <g>
            <path d="M30 100 C 10 150, 70 180, 20 230 C -10 280, 60 310, 30 360 C 50 320, 70 200, 60 120 Z" fill="#b08d6a" />
            <path d="M170 100 C 190 150, 130 180, 180 230 C 210 280, 140 310, 170 360 C 150 320, 130 200, 140 120 Z" fill="#b08d6a" />
            <path d="M40 90 C 40 30, 160 30, 160 90 C 160 120, 130 110, 100 110 C 70 110, 40 120, 40 90 Z" fill="#c49e7a" />
          </g>
        );
      default:
        return null;
    }
  };

  const Clothes = () => {
    // 오피스룩 컨셉
    if (name === '유나') {
      return (
        <g>
          <path d="M60 200 L140 200 L170 400 L30 400 Z" fill="#a89f9e" /> {/* 자켓 */}
          <path d="M80 200 L120 200 L100 250 Z" fill="#ffffff" /> {/* 셔츠 */}
          <path d="M100 250 L110 300 L90 300 Z" fill="#c05c3d" /> {/* 넥타이/리본 */}
        </g>
      );
    } else if (name === '서연') {
      return (
        <g>
          <path d="M50 200 L150 200 L180 400 L20 400 Z" fill="#2c3e50" /> {/* 정장 마이 */}
          <path d="M80 200 L120 200 L100 280 Z" fill="#ecf0f1" /> {/* 블라우스 */}
        </g>
      );
    } else { // 민지
      return (
        <g>
          <path d="M60 200 L140 200 L160 400 L40 400 Z" fill="#f1c40f" /> {/* 가디건 */}
          <path d="M70 200 L130 200 L130 250 L70 250 Z" fill="#ffffff" />
        </g>
      );
    }
  };

  return (
    <div style={baseStyle} className="w-64 h-96 absolute bottom-0 flex flex-col items-center drop-shadow-2xl">
      <svg viewBox="0 0 200 400" className="w-full h-full">
        {/* 머리 뒤쪽 (장발용) */}
        {name === '서연' && <path d="M50 90 C 50 20, 150 20, 150 90 C 160 250, 180 350, 140 400 C 100 400, 60 400, 60 400 C 20 350, 40 250, 50 90 Z" fill="#3b353d" />}
        
        {/* 옷 */}
        <Clothes />
        
        {/* 목 */}
        <rect x="90" y="150" width="20" height="60" fill="#fce4d6" />
        
        {/* 얼굴 */}
        <circle cx="100" cy="110" r="45" fill="#fce4d6" />
        
        {/* 눈 */}
        {emotion === 'smile' ? (
          <g>
            <path d="M75 105 Q 85 95 90 105" stroke="#333" strokeWidth="3" fill="none" />
            <path d="M110 105 Q 115 95 125 105" stroke="#333" strokeWidth="3" fill="none" />
          </g>
        ) : emotion === 'sad' ? (
          <g>
            <path d="M75 100 Q 85 95 90 100" stroke="#333" strokeWidth="2" fill="none" />
            <path d="M110 100 Q 115 95 125 100" stroke="#333" strokeWidth="2" fill="none" />
            <circle cx="82" cy="110" r="4" fill="#333" />
            <circle cx="118" cy="110" r="4" fill="#333" />
          </g>
        ) : ( // normal
          <g>
            <circle cx="82" cy="110" r="5" fill="#333" />
            <circle cx="118" cy="110" r="5" fill="#333" />
            {/* 눈동자 하이라이트 */}
            <circle cx="80" cy="108" r="1.5" fill="#fff" />
            <circle cx="116" cy="108" r="1.5" fill="#fff" />
          </g>
        )}

        {/* 볼터치 */}
        {(emotion === 'blush' || emotion === 'smile') && (
          <g>
            <ellipse cx="70" cy="120" rx="8" ry="4" fill="rgba(255, 100, 100, 0.4)" />
            <ellipse cx="130" cy="120" rx="8" ry="4" fill="rgba(255, 100, 100, 0.4)" />
          </g>
        )}

        {/* 입 */}
        {emotion === 'smile' || emotion === 'blush' ? (
          <path d="M90 130 Q 100 145 110 130" stroke="#333" strokeWidth="2" fill="none" />
        ) : emotion === 'sad' ? (
          <path d="M90 135 Q 100 125 110 135" stroke="#333" strokeWidth="2" fill="none" />
        ) : (
          <line x1="95" y1="135" x2="105" y2="135" stroke="#333" strokeWidth="2" />
        )}

        {/* 앞머리 */}
        <Hair />
      </svg>
    </div>
  );
};

export default CharacterSprite;
