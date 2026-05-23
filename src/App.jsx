import React, { useState, useEffect, useRef } from 'react';
import CharacterSprite from './CharacterSprite';
import { STORY_DATA } from './StoryData';

export default function App() {
  const [currentSceneId, setCurrentSceneId] = useState('day1_start');
  const [day, setDay] = useState(1);
  const [affection, setAffection] = useState({ yuna: 0, seoyeon: 0, minji: 0 });
  const [showLog, setShowLog] = useState(false);
  const [log, setLog] = useState([]);
  
  const scene = STORY_DATA[currentSceneId];

  // 배경 이미지 매핑 (실제 게임에서는 고화질 에셋 사용)
  const getBackground = (bgType) => {
    switch(bgType) {
      case 'office': return 'linear-gradient(to bottom, #d7e1ec, #ffffff)';
      case 'office_night': return 'linear-gradient(to bottom, #2c3e50, #3498db)';
      case 'street_night': return 'linear-gradient(to bottom, #141e30, #243b55)';
      default: return '#000';
    }
  };

  const handleNext = (nextId) => {
    if (!nextId) return;

    // 로그 기록
    setLog(prev => [...prev, { speaker: scene.speaker, text: scene.text }]);

    if (nextId === 'day_end') {
      const nextDay = day + 1;
      setDay(nextDay);
      
      // 31일차 엔딩 판별 로직
      if (nextDay >= 31) {
        const maxAffection = Math.max(affection.yuna, affection.seoyeon, affection.minji);
        if (maxAffection === 0) {
          setCurrentSceneId('ending_bad');
        } else if (affection.yuna === maxAffection) {
          setCurrentSceneId('ending_yuna');
        } else if (affection.seoyeon === maxAffection) {
          setCurrentSceneId('ending_seoyeon');
        } else {
          setCurrentSceneId('ending_minji');
        }
      } else {
        // 다음 날짜의 스토리 ID 매핑 (없으면 임시로 day2_start 반복)
        const nextDayScene = STORY_DATA[`day${nextDay}_start`] ? `day${nextDay}_start` : 'day2_start';
        setCurrentSceneId(nextDayScene);
      }
    } else if (nextId === 'title') {
      // 리셋
      setDay(1);
      setAffection({ yuna: 0, seoyeon: 0, minji: 0 });
      setLog([]);
      setCurrentSceneId('day1_start');
    } else {
      setCurrentSceneId(nextId);
    }
  };

  const handleChoice = (choice) => {
    if (choice.effect) {
      setAffection(prev => ({
        yuna: prev.yuna + (choice.effect.yuna || 0),
        seoyeon: prev.seoyeon + (choice.effect.seoyeon || 0),
        minji: prev.minji + (choice.effect.minji || 0),
      }));
    }
    handleNext(choice.next);
  };

  // 타임스킵 (테스트용)
  const debugTimeSkip = () => {
    setDay(30);
    handleNext('day_end');
  };

  if (!scene) return <div className="text-white p-4">스토리 데이터를 찾을 수 없습니다.</div>;

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-900 font-sans overflow-hidden select-none">
      
      {/* 게임 화면 컨테이너 */}
      <div 
        className="relative w-full max-w-5xl h-[720px] shadow-2xl overflow-hidden rounded-lg transition-colors duration-1000"
        style={{ background: getBackground(scene.bg) }}
      >
        
        {/* 상단 날짜 및 UI 정보 */}
        <div className="absolute top-4 left-4 bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm z-50">
          Day {day} / 31
        </div>
        
        {/* 디버그용 버튼 (실제 출시 시 제거) */}
        <button 
          onClick={debugTimeSkip}
          className="absolute top-4 right-4 bg-red-500/80 text-white px-4 py-2 rounded-full text-sm z-50 hover:bg-red-600 cursor-pointer"
        >
          31일차로 스킵 (엔딩 테스트)
        </button>

        {/* 스프라이트 영역 */}
        <div className="absolute inset-0 flex justify-center items-end px-20">
          {scene.sprites && scene.sprites.map((sprite, idx) => {
            // 위치 계산 (좌, 중, 우)
            let leftPos = '50%';
            if (sprite.pos === 'left') leftPos = '25%';
            if (sprite.pos === 'right') leftPos = '75%';

            return (
              <div 
                key={idx} 
                className="absolute transition-all duration-500 bottom-0"
                style={{ 
                  left: leftPos, 
                  transform: 'translateX(-50%)',
                  zIndex: sprite.name === scene.speaker ? 20 : 10
                }}
              >
                <CharacterSprite 
                  name={sprite.name} 
                  emotion={sprite.emotion} 
                  isActive={sprite.name === scene.speaker || scene.speaker === ''} 
                />
              </div>
            );
          })}
        </div>

        {/* 선택지 UI */}
        {scene.choices && (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/20 backdrop-blur-sm z-40">
            {scene.choices.map((choice, idx) => (
              <button
                key={idx}
                onClick={() => handleChoice(choice)}
                className="w-2/3 py-4 mb-4 bg-white/90 border-2 border-pink-300 text-gray-800 text-lg rounded-xl shadow-lg hover:bg-pink-50 hover:border-pink-500 hover:scale-[1.02] transition-all cursor-pointer"
              >
                {choice.text}
              </button>
            ))}
          </div>
        )}

        {/* 대화창 UI */}
        {!scene.choices && (
          <div 
            className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] h-44 z-30 cursor-pointer"
            onClick={() => handleNext(scene.next)}
          >
            {/* 이름표 */}
            {scene.speaker && (
              <div className="absolute -top-6 left-8 bg-[#ffb6c1] text-white px-8 py-2 text-xl font-bold rounded-t-lg shadow-md tracking-wider">
                {scene.speaker}
              </div>
            )}
            
            {/* 텍스트 박스 */}
            <div className="w-full h-full bg-white/85 border-[3px] border-[#ffb6c1] rounded-2xl rounded-tl-none shadow-xl relative overflow-hidden flex flex-col">
              {/* 폴카닷 배경 패턴 효과 */}
              <div 
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#ffb6c1 20%, transparent 20%)',
                  backgroundSize: '20px 20px',
                  backgroundPosition: '0 0, 10px 10px'
                }}
              ></div>

              {/* 텍스트 내용 */}
              <div className="flex-grow p-6 pt-8 text-2xl text-gray-800 leading-relaxed font-medium relative z-10">
                {scene.text}
              </div>

              {/* 하단 메뉴바 */}
              <div className="h-10 w-full flex justify-center items-center gap-6 text-sm text-gray-500 relative z-10 pb-2">
                <button className="hover:text-[#ffb6c1] transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); setShowLog(true); }}>기록</button>
                <button className="hover:text-[#ffb6c1] transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); }}>넘기기</button>
                <button className="hover:text-[#ffb6c1] transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); }}>자동 진행</button>
                <button className="hover:text-[#ffb6c1] transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); }}>저장</button>
                <button className="hover:text-[#ffb6c1] transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); }}>불러오기</button>
                <button className="hover:text-[#ffb6c1] transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); }}>설정</button>
                
                {/* 진행 화살표 */}
                <div className="absolute right-6 bottom-4 animate-bounce text-[#ffb6c1]">
                  ▶
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 대화 로그 오버레이 */}
        {showLog && (
          <div className="absolute inset-0 bg-black/80 z-50 flex flex-col p-8 text-white">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">대화 기록</h2>
              <button onClick={() => setShowLog(false)} className="text-xl px-4 py-2 bg-gray-700 rounded hover:bg-gray-600 cursor-pointer">닫기</button>
            </div>
            <div className="flex-grow overflow-y-auto pr-4 flex flex-col gap-4">
              {log.map((entry, idx) => (
                <div key={idx} className="border-b border-gray-700 pb-2">
                  <span className="font-bold text-[#ffb6c1] mr-4">{entry.speaker || '???'}</span>
                  <span>{entry.text}</span>
                </div>
              ))}
              {log.length === 0 && <div className="text-gray-400">기록이 없습니다.</div>}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
