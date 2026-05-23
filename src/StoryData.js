export const STORY_DATA = {
  // --- Day 1: 인트로 및 캐릭터 소개 ---
  'day1_start': {
    bg: 'office',
    text: "드디어 지옥 같았던 월요일 업무가 끝났다...",
    speaker: "주인공",
    next: 'day1_2'
  },
  'day1_2': {
    bg: 'office',
    text: "오늘 하루도 정신없이 지나갔네. 얼른 짐 챙겨서 집에나 가야지.",
    speaker: "주인공",
    next: 'day1_3'
  },
  'day1_3': {
    bg: 'office',
    sprites: [{ name: '유나', emotion: 'smile', pos: 'center' }],
    text: "선배님! 오늘 퇴근 안 하세요? 벌써 6시 넘었는데!",
    speaker: "유나",
    next: 'day1_4'
  },
  'day1_4': {
    bg: 'office',
    sprites: [{ name: '유나', emotion: 'normal', pos: 'left' }],
    text: "어, 유나 씨. 지금 막 가려고. 유나 씨도 칼퇴?",
    speaker: "주인공",
    next: 'day1_5'
  },
  'day1_5': {
    bg: 'office',
    sprites: [
      { name: '유나', emotion: 'normal', pos: 'left' },
      { name: '서연', emotion: 'sad', pos: 'right' }
    ],
    text: "두 분 다 부럽네요... 전 기획안 수정 때문에 오늘 야근 확정이에요.",
    speaker: "서연",
    next: 'day1_6'
  },
  'day1_6': {
    bg: 'office',
    sprites: [
      { name: '유나', emotion: 'normal', pos: 'left' },
      { name: '서연', emotion: 'sad', pos: 'right' },
      { name: '민지', emotion: 'smile', pos: 'center' }
    ],
    text: "어머, 서연 대리님 또 야근이세요? 제가 아래층에서 캔커피라도 하나 사다 드릴까요?",
    speaker: "민지",
    next: 'day1_choice'
  },
  'day1_choice': {
    bg: 'office',
    text: "(어떻게 할까...?)",
    speaker: "",
    sprites: [
      { name: '유나', emotion: 'normal', pos: 'left' },
      { name: '서연', emotion: 'normal', pos: 'right' },
      { name: '민지', emotion: 'normal', pos: 'center' }
    ],
    choices: [
      { text: "유나와 함께 지하철역으로 걸어간다. (퇴근)", next: 'day1_yuna_route', effect: { yuna: 1 } },
      { text: "서연의 기획안 수정을 조금 도와주고 간다. (야근)", next: 'day1_seoyeon_route', effect: { seoyeon: 1 } },
      { text: "민지와 함께 편의점에 커피를 사러 간다. (휴식)", next: 'day1_minji_route', effect: { minji: 1 } }
    ]
  },
  'day1_yuna_route': {
    bg: 'street_night',
    sprites: [{ name: '유나', emotion: 'smile', pos: 'center' }],
    text: "선배님이랑 같이 퇴근하니까 좋네요! 아까 회의 때 선배님 커버 쳐주신 거 진짜 멋있었어요.",
    speaker: "유나",
    next: 'day_end'
  },
  'day1_seoyeon_route': {
    bg: 'office_night',
    sprites: [{ name: '서연', emotion: 'blush', pos: 'center' }],
    text: "...도와주셔서 감사합니다. 덕분에 일찍 끝났네요. 나중에 제가 밥 한번 살게요.",
    speaker: "서연",
    next: 'day_end'
  },
  'day1_minji_route': {
    bg: 'street_night',
    sprites: [{ name: '민지', emotion: 'smile', pos: 'center' }],
    text: "저기... 사실 저도 오늘 팀장님한테 엄청 깨졌거든요. 덕분에 바람 좀 쐤네요. 고마워요.",
    speaker: "민지",
    next: 'day_end'
  },
  
  // --- Day 2 (예시) ---
  'day2_start': {
    bg: 'office',
    text: "다음 날 아침. 책상에 서류가 산더미처럼 쌓여있다.",
    speaker: "주인공",
    next: 'day2_1'
  },
  'day2_1': {
    bg: 'office',
    text: "오늘도 평범한 직장인의 하루가 시작된다... (템플릿: 여기서부터 날짜 반복 및 스토리 전개)",
    speaker: "",
    next: 'day_end'
  },

  // --- Endings (31일차 도달 시 자동 분기) ---
  'ending_yuna': {
    bg: 'street_night',
    sprites: [{ name: '유나', emotion: 'blush', pos: 'center' }],
    text: "선배님... 저 사실 처음 입사했을 때부터 선배님 계속 지켜보고 있었어요. 저랑... 만나주실래요?",
    speaker: "유나",
    next: 'title'
  },
  'ending_seoyeon': {
    bg: 'office_night',
    sprites: [{ name: '서연', emotion: 'blush', pos: 'center' }],
    text: "항상 늦게까지 남아서 도와주고... 의지할 수 있게 해줘서 고마워요. 이제는 제가 당신에게 기대고 싶어요.",
    speaker: "서연",
    next: 'title'
  },
  'ending_minji': {
    bg: 'street_night',
    sprites: [{ name: '민지', emotion: 'smile', pos: 'center' }],
    text: "회사 생활이 이렇게 즐거워질 줄은 몰랐어요. 이번 주말에... 데이트, 할까요?",
    speaker: "민지",
    next: 'title'
  },
  'ending_bad': {
    bg: 'office',
    sprites: [],
    text: "결국 누구와도 특별한 인연을 맺지 못한 채, 당신은 회사의 노예로 전락하여 영원히 야근을 하게 되었습니다... (Bad Ending)",
    speaker: "시스템",
    next: 'title'
  }
};
