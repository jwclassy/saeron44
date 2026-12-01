(function () {
  'use strict';

  var RANKING_KEY = 'enjoy_bakery_ranking_v1';
  var TOTAL_ROUNDS = 4;
  var GOAL_SCORE = 50;

  var MENUS = [
    {
      id: 'oreo_latte',
      name: '오레오 라떼',
      art: 'oreo_latte',
      orderLine: '"오레오가 듬뿍 들어간 오레오 라떼 주세요!"',
      goodIngs: [
        { name: '오레오 쿠키 5개', emoji: '🍪' },
        { name: '우유', emoji: '🥛' },
        { name: '커스터드 크림', emoji: '🍮' },
        { name: '휘핑크림', emoji: '🍦' }
      ],
      badIngs: [
        { name: '고추장', emoji: '🌶️' },
        { name: '김치', emoji: '🥬' }
      ],
      prepEmoji: '🔨',
      prepBtn: '🍪 오레오 잘게 부수고 섞기!',
      prepDesc: '오레오 쿠키를 컵 바닥에 깔 수 있게 부수고 우유와 섞어요!',
      heatDesc: '노란색 커스터드 크림은 많이 익히지 않고 살짝만 따뜻하게 데워 멈추세요!',
      heatBtnStart: '🔥 약불 켜기 (커스터드 데우기)',
      steps: ['재료 꺼내기 (오레오·우유·커스터드·휘핑크림)', '오레오 5개 부수고 우유와 섞기', '노란 커스터드 살짝만 데우기', '휘핑크림 얹어 손님주기'],
      explanation: '오레오 라떼에는 바삭한 <strong>오레오가 정확히 5개</strong> 들어가요. 가운데 노란색 <strong>커스터드 크림은 많이 익히지 않아야</strong> 부드럽고 달콤한 맛이 살아요! 맨 아래에는 <strong>잘게 부순 오레오 가루</strong>를 깔고, 맨 위에는 차가운 <strong>휘핑크림</strong>을 소복이 올려 마무리합니다.',
      quizzes: [
        { q: '1. 오레오 라떼에 오레오는 몇 개가 들어가나요?', choices: ['3개', '4개', '5개', '7개'], answer: 2 },
        { q: '2. 가운데 노란색 커스터드 크림은 어떻게 해야 맛있을까요?', choices: ['바싹 태워야 한다', '많이 익히지 않는다', '얼음과 함께 끓인다', '소금을 한 컵 넣는다'], answer: 1 },
        { q: '3. 컵의 맨 위에 올라가는 토핑은 무엇인가요?', choices: ['휘핑크림', '청포도 젤리', '치즈 스틱', '카라멜 시럽만'], answer: 0 }
      ]
    },
    {
      id: 'baguette',
      name: '크림치즈 바게트',
      art: 'baguette',
      orderLine: '"겉바속촉 고소한 크림치즈 바게트 하나 주세요!"',
      goodIngs: [
        { name: '바게트 빵', emoji: '🥖' },
        { name: '크림치즈', emoji: '🧀' },
        { name: '꿀 한 스푼', emoji: '🍯' },
        { name: '버터', emoji: '🧈' }
      ],
      badIngs: [
        { name: '콜라', emoji: '🥤' },
        { name: '단무지', emoji: '💛' }
      ],
      prepEmoji: '🔪',
      prepBtn: '🔪 칼로 사선 칼집 내고 크림치즈 짜 넣기!',
      prepDesc: '빵칼로 바게트 가운데를 가르고 부드러운 크림치즈를 짜 넣어요!',
      heatDesc: '200°C 오븐에서 바게트 겉면이 노릇노릇 바삭해질 때 멈추세요!',
      heatBtnStart: '🔥 오븐 켜기 (200°C 굽기)',
      steps: ['재료 꺼내기 (바게트·크림치즈·꿀·버터)', '칼집 내고 크림치즈 채우기', '오븐에서 노릇하게 굽기', '완성해서 손님주기'],
      explanation: '크림치즈 바게트는 칼로 <strong>가운데에 길게 칼집</strong>을 내고, 부드러운 크림치즈에 <strong>꿀을 섞어</strong> 짜 넣어요. 오븐 온도는 약 <strong>200°C</strong>에서 노릇하게 구워야 겉은 바삭하고 속은 촉촉한 빵이 됩니다!',
      quizzes: [
        { q: '1. 크림치즈 바게트의 부드러운 맛을 위해 크림치즈에 무엇을 섞었나요?', choices: ['레몬즙', '꿀', '초코칩', '딸기잼'], answer: 1 },
        { q: '2. 크림치즈를 채우기 전에 바게트 어디에 칼집을 내나요?', choices: ['맨 아래 바닥', '가운데 길게', '빵 양쪽 끝만', '칼집을 내지 않는다'], answer: 1 },
        { q: '3. 겉바속촉 바게트를 굽는 알맞은 오븐 온도는?', choices: ['50°C', '100°C', '200°C', '500°C'], answer: 2 }
      ]
    },
    {
      id: 'heart_muffin',
      name: '하트 딸기 머핀',
      art: 'heart_muffin',
      orderLine: '"하트 장식이 예쁜 하트 딸기 머핀 먹고 싶어요!"',
      goodIngs: [
        { name: '밀가루 반죽', emoji: '🥣' },
        { name: '신선한 딸기', emoji: '🍓' },
        { name: '딸기 크림', emoji: '🍨' },
        { name: '하트 초코볼', emoji: '💖' }
      ],
      badIngs: [
        { name: '오이', emoji: '🥒' },
        { name: '겨자 소스', emoji: '🌭' }
      ],
      prepEmoji: '🥣',
      prepBtn: '🍓 딸기 썰고 머핀 반죽 저어주기!',
      prepDesc: '딸기를 잘게 자르고 분홍 머핀 반죽을 매끈하게 섞어요!',
      heatDesc: '180°C 오븐에서 폭신폭신 부풀어 오를 때 딱 멈추세요!',
      heatBtnStart: '🔥 오븐 굽기 시작!',
      steps: ['재료 꺼내기 (반죽·딸기·크림·하트볼)', '딸기 썰고 머핀 반죽 섞기', '180°C 오븐에 굽기', '하트 띠 둘러 손님주기'],
      explanation: '하트 딸기 머핀은 분홍색 <strong>줄무늬 머핀 컵</strong>에 담아 구워요. 오븐 온도는 <strong>180°C</strong>가 딱 알맞고, 위에는 <strong>하트 모양 딸기 구슬 띠</strong>와 <strong>하트 젤리 1개</strong>로 사랑스럽게 꾸며 줍니다!',
      quizzes: [
        { q: '1. 하트 딸기 머핀은 어떤 무늬 컵에 담아 굽나요?', choices: ['검정 체크 컵', '분홍 줄무늬 컵', '초록 물방울 컵', '투명 유리컵'], answer: 1 },
        { q: '2. 하트 딸기 머핀의 알맞은 오븐 온도는 몇 도인가요?', choices: ['90°C', '180°C', '300°C', '영하 5°C'], answer: 1 },
        { q: '3. 머핀 위에는 딸기 구슬로 어떤 모양 장식을 올리나요?', choices: ['별 모양', '세모 모양', '하트 모양', '네모 모양'], answer: 2 }
      ]
    },
    {
      id: 'grape_ade',
      name: '청포도 에이드',
      art: 'grape_ade',
      orderLine: '"톡 쏘는 시원한 청포도 에이드 한 잔 주세요!"',
      goodIngs: [
        { name: '싱싱한 청포도', emoji: '🍇' },
        { name: '탄산수', emoji: '🫧' },
        { name: '얼음 조각', emoji: '🧊' },
        { name: '라임 시럽', emoji: '💚' }
      ],
      badIngs: [
        { name: '뜨거운 팥죽', emoji: '🥣' },
        { name: '마늘', emoji: '🧄' }
      ],
      prepEmoji: '🟢',
      prepBtn: '🍇 청포도 알맹이 으깨고 즙 짜기!',
      prepDesc: '씨 없는 청포도 알맹이를 톡톡 터뜨려 상큼한 과즙을 내요!',
      heatDesc: '차가운 얼음 쉐이킹! 톡 쏘는 탄산 온도가 황금 구간에 오면 멈추세요!',
      heatBtnStart: '🧊 시원하게 쉐이킹 시작!',
      steps: ['재료 꺼내기 (청포도·탄산수·얼음·시럽)', '청포도 과즙 짜내기', '시원한 쉐이킹 온도 맞추기', '미니 우산 꽂아 손님주기'],
      explanation: '청포도 에이드는 <strong>씨 없는 연두색 청포도</strong>를 으깨어 과즙을 낸 뒤, <strong>네모난 투명 얼음</strong>과 탄산수를 부어 만들어요. 마지막에는 컵 위에 작은 <strong>초록 우산과 줄무늬 빨대</strong>를 꽂아 줍니다!',
      quizzes: [
        { q: '1. 청포도 에이드에 사용하는 청포도는 어떤 청포도인가요?', choices: ['씨가 아주 큰 포도', '씨 없는 연두색 청포도', '말린 건포도', '삶은 포도'], answer: 1 },
        { q: '2. 얼음과 탄산수와 함께 컵 위를 장식하는 소품 2가지는?', choices: ['초코 과자와 촛불', '초록 우산과 줄무늬 빨대', '깃발과 숟가락', '사과 껍질'], answer: 1 },
        { q: '3. 에이드 안에 들어가는 얼음 모양은 어떻게 생겼나요?', choices: ['별 모양 얼음', '네모난 투명 얼음', '세모난 빨간 얼음', '얼음이 안 들어간다'], answer: 1 }
      ]
    },
    {
      id: 'choco_latte',
      name: '초코 듬뿍 라떼',
      art: 'choco_latte',
      orderLine: '"이름 그대로 달달한 초코 듬뿍 라떼 주세요!"',
      goodIngs: [
        { name: '다크 초콜릿', emoji: '🍫' },
        { name: '부드러운 우유', emoji: '🥛' },
        { name: '코코아 파우더', emoji: '🤎' },
        { name: '생크림 거품', emoji: '🍦' }
      ],
      badIngs: [
        { name: '식초', emoji: '🍶' },
        { name: '소금 3큰술', emoji: '🧂' }
      ],
      prepEmoji: '🍫',
      prepBtn: '🔪 다크 초콜릿 잘게 다지고 저어주기!',
      prepDesc: '판 초콜릿을 잘게 썰어 우유에 잘 녹을 수 있게 준비해요!',
      heatDesc: '초콜릿이 타지 않게 65°C 중약불에서 부드럽게 녹이며 멈추세요!',
      heatBtnStart: '🔥 초콜릿 중탕 녹이기!',
      steps: ['재료 꺼내기 (다크 초콜릿·우유·코코아·크림)', '초콜릿 잘게 다지기', '65°C로 타지 않게 녹이기', '초코 시럽 뿌려 손님주기'],
      explanation: '초코 듬뿍 라떼는 다크 초콜릿을 <strong>65°C의 중약불</strong>에서 타지 않게 천천히 녹여 만들어요. 흰 거품 위에는 <strong>초코 시럽을 지그재그 줄무늬</strong>로 뿌리고, 왼쪽에는 갈색 줄무늬 빨대를 꽂아 줍니다!',
      quizzes: [
        { q: '1. 다크 초콜릿이 타지 않게 녹이는 알맞은 온도는?', choices: ['65°C 중약불', '300°C 센 불', '냉동실 영하 18°C', '불을 쓰지 않는다'], answer: 0 },
        { q: '2. 하얀 크림 위에 초코 시럽을 어떤 모양으로 뿌리나요?', choices: ['동그라미 1개', '지그재그 줄무늬', '아무것도 안 뿌린다', '네모 상자'], answer: 1 },
        { q: '3. 이 음료의 핵심 단맛 재료는 무엇인가요?', choices: ['녹차 가루', '다크 초콜릿', '레몬 껍질', '고구마'], answer: 1 }
      ]
    },
    {
      id: 'croissant',
      name: '초코 크루아상',
      art: 'croissant',
      orderLine: '"바삭하게 겹겹이 구운 초코 크루아상 주세요!"',
      goodIngs: [
        { name: '페이스트리 반죽', emoji: '🥐' },
        { name: '발효 버터', emoji: '🧈' },
        { name: '초콜릿 코팅', emoji: '🍫' },
        { name: '달걀물', emoji: '🥚' }
      ],
      badIngs: [
        { name: '당근 주스', emoji: '🥕' },
        { name: '토마토 케첩', emoji: '🍅' }
      ],
      prepEmoji: '🥐',
      prepBtn: '🌀 반죽 돌돌 말고 반달 모양 만들기!',
      prepDesc: '세모 반죽에 버터를 겹겹이 접어 예쁜 반달 크루아상을 말아요!',
      heatDesc: '반죽이 타지 않고 황금빛 겹이 살아날 때 오븐 불을 끄세요!',
      heatBtnStart: '🔥 크루아상 굽기 시작!',
      steps: ['재료 꺼내기 (반죽·버터·초코·달걀물)', '삼각형 반죽 돌돌 말기', '황금빛으로 바삭하게 굽기', '초코 입혀 손님주기'],
      explanation: '초코 크루아상은 <strong>세모 모양의 페이스트리 반죽</strong>을 끝부터 돌돌 말아 만들어요. 구운 뒤에는 빵의 <strong>가운데 볼록한 부분에만 진한 초콜릿 코팅</strong>을 발라 바삭하고 달콤하게 완성합니다!',
      quizzes: [
        { q: '1. 크루아상은 처음에 어떤 모양 반죽을 돌돌 말아 만드나요?', choices: ['별 모양 반죽', '세모 모양 반죽', '길쭉한 막대 반죽', '원뿔 모양'], answer: 1 },
        { q: '2. 구운 뒤 초콜릿 코팅은 빵의 어느 부분에 발라주나요?', choices: ['빵 바닥 전체', '가운데 볼록한 부분', '초콜릿을 넣지 않는다', '왼쪽 귀퉁이만'], answer: 1 },
        { q: '3. 크루아상 반죽을 겹겹이 바삭하게 만드는 핵심 재료는?', choices: ['발효 버터', '참기름', '간장', '딸기 우유'], answer: 0 }
      ]
    },
    {
      id: 'strawberry_cake',
      name: '사각 딸기 케익',
      art: 'strawberry_cake',
      orderLine: '"하트가 콕콕 박힌 사각 딸기 케익 주세요!"',
      goodIngs: [
        { name: '촉촉한 케익 시트', emoji: '🍰' },
        { name: '딸기 크림', emoji: '🍓' },
        { name: '반쪽 큰 딸기', emoji: '❤️' },
        { name: '초코 크림 층', emoji: '🍫' }
      ],
      badIngs: [
        { name: '감자튀김', emoji: '🍟' },
        { name: '와사비', emoji: '🟢' }
      ],
      prepEmoji: '🍰',
      prepBtn: '🍓 딸기 썰고 사각 케익 층층이 쌓기!',
      prepDesc: '사각 케익 시트 사이에 초코 크림과 딸기 크림을 고르게 발라요!',
      heatDesc: '스펀지 시트가 촉촉하고 폭신해지도록 부드러운 온도에서 굽고 식혀요!',
      heatBtnStart: '🔥 카스텔라 시트 굽기!',
      steps: ['재료 꺼내기 (시트·딸기크림·딸기·초코층)', '시트 자르고 크림 층층이 쌓기', '촉촉하게 시트 구워 식히기', '하트 무늬 그려 손님주기'],
      explanation: '사각 딸기 케익은 아래쪽에 <strong>진한 갈색 초코 층이 1단</strong> 깔려 있고, 위쪽 분홍 크림에는 <strong>작은 하트 5개와 가운데 반달 모양 큰 딸기 1개</strong>가 올라가 있는 특별한 사각형 케이크예요!',
      quizzes: [
        { q: '1. 사각 딸기 케익 아래쪽에 깔린 갈색 층은 무엇인가요?', choices: ['초코 층 1단', '치즈 층 3단', '단팥 층 2단', '녹차 층'], answer: 0 },
        { q: '2. 분홍색 케익 앞면 가운데에 가장 크게 올라간 과일은?', choices: ['큰 반달 딸기 1개', '바나나 2개', '블루베리 10알', '오렌지 껍질'], answer: 0 },
        { q: '3. 분홍 면을 둘러싸고 있는 귀여운 무늬는 무엇인가요?', choices: ['음표 무늬', '작은 하트 무늬', '번개 무늬', '줄무늬만'], answer: 1 }
      ]
    },
    {
      id: 'boba',
      name: '흑당 버블티',
      art: 'boba',
      orderLine: '"쫀득쫀득 타피오카 펄 가득 흑당 버블티 주세요!"',
      goodIngs: [
        { name: '타피오카 펄', emoji: '🧋' },
        { name: '흑당 시럽', emoji: '🍯' },
        { name: '신선한 우유', emoji: '🥛' },
        { name: '시원한 얼음', emoji: '🧊' }
      ],
      badIngs: [
        { name: '멸치', emoji: '🐟' },
        { name: '치즈 떡볶이', emoji: '🥘' }
      ],
      prepEmoji: '🧋',
      prepBtn: '🥄 흑당 시럽과 타피오카 펄 골고루 젓기!',
      prepDesc: '달콤한 흑당 시럽에 펄이 눌어붙지 않게 정성껏 저어줘요!',
      heatDesc: '흑당 시럽이 걸쭉하고 진하게 졸여질 때 불을 딱 끄세요!',
      heatBtnStart: '🔥 흑당 시럽 졸이기!',
      steps: ['재료 꺼내기 (펄·흑당·우유·얼음)', '타피오카 펄 섞고 저어주기', '흑당 시럽 걸쭉하게 졸이기', '굵은 빨대 꽂아 손님주기'],
      explanation: '흑당 버블티의 쫀득한 검은 알갱이는 <strong>타피오카 펄</strong>이라고 불러요. 흑당 시럽을 <strong>약한 불에서 걸쭉하게 졸여</strong> 펄에 달콤한 맛을 입힌 뒤, 펄을 빨아먹을 수 있게 <strong>굵고 튼튼한 빨대</strong>를 꽂아 줍니다!',
      quizzes: [
        { q: '1. 흑당 버블티 안에 들어 있는 쫀득한 검은 알갱이 이름은?', choices: ['타피오카 펄', '강낭콩', '초코볼', '검은깨'], answer: 0 },
        { q: '2. 펄을 먹기 위해 컵 가운데에 어떤 빨대를 꽂나요?', choices: ['구멍이 막힌 빨대', '굵고 튼튼한 빨대', '아주 가는 커피 스틱', '빨대를 꽂지 않는다'], answer: 1 },
        { q: '3. 흑당 시럽은 어떻게 조리해야 펄에 잘 배어들까요?', choices: ['걸쭉하게 졸인다', '얼려서 부순다', '찬물에 씻어 버린다', '전자레인지에 말린다'], answer: 0 }
      ]
    },
    {
      id: 'hot_matcha',
      name: '따뜻한 말차 라떼',
      art: 'hot_matcha',
      orderLine: '"몸이 사르르 녹는 따뜻한 말차 라떼 주세요!"',
      goodIngs: [
        { name: '제주 말차 가루', emoji: '🍵' },
        { name: '따뜻한 우유', emoji: '🥛' },
        { name: '초코 시럽 띠', emoji: '🤎' },
        { name: '초록 우유 거품', emoji: '🫧' }
      ],
      badIngs: [
        { name: '얼음 산더미', emoji: '🧊' },
        { name: '피클', emoji: '🥒' }
      ],
      prepEmoji: '🍵',
      prepBtn: '🥣 차선으로 말차 가루 곱게 풀기!',
      prepDesc: '말차 가루가 뭉치지 않게 따뜻한 물로 곱게 저어 풀어줘요!',
      heatDesc: '우유가 끓어 넘치지 않고 따뜻한 65°C가 되었을 때 멈추세요!',
      heatBtnStart: '🔥 따뜻한 우유 스팀 데우기!',
      steps: ['재료 꺼내기 (말차·우유·초코띠·거품)', '말차 가루 곱게 젓기', '65°C로 따뜻하게 데우기', '초록 거품 올려 손님주기'],
      explanation: '따뜻한 말차 라떼는 얼음을 넣지 않고 <strong>65°C로 따뜻하게 데운 우유</strong>를 사용해요. 가운데에는 <strong>갈색 초코 띠가 1줄</strong> 두르고 있고, 맨 위에는 보송보송한 <strong>초록색 크림 거품과 초록·빨강 줄무늬 빨대</strong>가 올라가요!',
      quizzes: [
        { q: '1. 따뜻한 말차 라떼의 알맞은 우유 온도와 얼음 여부는?', choices: ['얼음 듬뿍 0°C', '얼음 없이 따뜻한 65°C', '팔팔 끓는 100°C', '냉동실에 얼린 상태'], answer: 1 },
        { q: '2. 초록색 음료 가운데 부분을 둘러싼 줄은 무슨 색인가요?', choices: ['갈색 띠', '파란색 띠', '보라색 띠', '무지개 7줄'], answer: 0 },
        { q: '3. 말차 가루가 뭉치지 않게 어떻게 준비하나요?', choices: ['망치로 깨뜨린다', '곱게 저어 푼다', '통째로 위에 뿌리고 안 젓는다', '기름에 튀긴다'], answer: 1 }
      ]
    },
    {
      id: 'bear_cookie',
      name: '곰돌이 초코 쿠키',
      art: 'bear_cookie',
      orderLine: '"귀여워서 못 먹겠는 곰돌이 초코 쿠키 주세요!"',
      goodIngs: [
        { name: '초코 쿠키 반죽', emoji: '🍪' },
        { name: '버터', emoji: '🧈' },
        { name: '초코 펜', emoji: '🖊️' },
        { name: '코코아', emoji: '🤎' }
      ],
      badIngs: [
        { name: '파인애플 주스', emoji: '🍍' },
        { name: '후추 한 통', emoji: '🧂' }
      ],
      prepEmoji: '🐻',
      prepBtn: '👐 반죽 주물러 동그란 곰돌이 귀 빚기!',
      prepDesc: '쿠키 반죽으로 얼굴과 양쪽 동그란 곰돌이 귀를 빚어요!',
      heatDesc: '175°C 오븐에서 가장자리가 노릇바삭하게 익었을 때 꺼내세요!',
      heatBtnStart: '🔥 175°C 오븐에 굽기!',
      steps: ['재료 꺼내기 (쿠키반죽·버터·초코펜·코코아)', '곰돌이 얼굴·귀 모양 빚기', '175°C 오븐에서 바삭하게 굽기', '표정 그려 손님주기'],
      explanation: '곰돌이 초코 쿠키는 반죽에 <strong>둥근 곰돌이 귀 2개</strong>를 붙여 <strong>175°C 오븐</strong>에서 노릇하게 구워요. 구운 뒤 식으면 진한 <strong>초코 펜</strong>으로 반달 눈웃음, 앙증맞은 코, 그리고 <strong>양 볼의 발그레한 무늬</strong>를 그려 줍니다!',
      quizzes: [
        { q: '1. 곰돌이 초코 쿠키를 구울 때 알맞은 오븐 온도는?', choices: ['75°C', '175°C', '400°C', '굽지 않는다'], answer: 1 },
        { q: '2. 구운 뒤 곰돌이 얼굴의 눈과 볼은 무엇으로 그리나요?', choices: ['딸기 시럽', '초코 펜', '레몬 껍질', '소금'], answer: 1 },
        { q: '3. 이 곰돌이 쿠키의 양 볼에는 어떤 모양이 그려져 있나요?', choices: ['초코 빗금 볼 터치', '파란 별', '하트 10개', '아무것도 없다'], answer: 0 }
      ]
    },
    {
      id: 'pudding',
      name: '얼굴 있는 카라멜 푸딩',
      art: 'pudding',
      orderLine: '"탱글탱글 표정이 살아있는 카라멜 푸딩 주세요!"',
      goodIngs: [
        { name: '달걀 노른자', emoji: '🥚' },
        { name: '설탕 시럽', emoji: '🍯' },
        { name: '따뜻한 우유', emoji: '🥛' },
        { name: '바닐라 향', emoji: '🌼' }
      ],
      badIngs: [
        { name: '간장', emoji: '🥢' },
        { name: '고춧가루', emoji: '🌶️' }
      ],
      prepEmoji: '🍮',
      prepBtn: '🥣 달걀과 우유 살살 젓고 체에 거르기!',
      prepDesc: '거품이 생기지 않게 살살 저어야 탱글 매끈한 푸딩이 돼요!',
      heatDesc: '설탕이 갈색 카라멜 색으로 변할 때 딱 불을 끄고 중탕하세요!',
      heatBtnStart: '🔥 달콤 카라멜 시럽 끓이기!',
      steps: ['재료 꺼내기 (달걀·설탕·우유·바닐라)', '거품 없이 살살 저어 체에 거르기', '갈색 카라멜 시럽 끓이기', '얼굴 꾸며 손님주기'],
      explanation: '얼굴 있는 카라멜 푸딩은 달걀 노른자와 우유를 <strong>거품 나지 않게 살살 저어 체에 걸러야</strong> 매끈해져요. 하얀 접시에 올린 뒤에는 갈색 시럽 머리 아래에 <strong>윙크 눈과 노란 볼·빨간 볼터치</strong>를 귀여운 표정으로 그려 줍니다!',
      quizzes: [
        { q: '1. 푸딩이 매끈하고 탱글하게 되려면 반죽을 어떻게 저어야 하나요?', choices: ['전동 믹서로 거품 가득 낸다', '거품 없이 살살 저어 체에 거른다', '손으로 으깨기만 한다', '젓지 않는다'], answer: 1 },
        { q: '2. 카라멜 푸딩의 노란 몸통에 그려진 귀여운 표정 특징은?', choices: ['우는 얼굴', '빨간 볼터치와 표정', '아무 표정이 없다', '수염 난 할아버지'], answer: 1 },
        { q: '3. 카라멜 푸딩은 어떤 접시에 받쳐 내주나요?', choices: ['하얀·하늘빛 접시', '검정 냄비', '종이봉투', '나무 도마'], answer: 0 }
      ]
    },
    {
      id: 'blue_lemonade',
      name: '블루 레몬 에이드',
      art: 'blue_lemonade',
      orderLine: '"바다처럼 파랗고 상큼한 블루 레몬 에이드 주세요!"',
      goodIngs: [
        { name: '노란 레몬', emoji: '🍋' },
        { name: '블루 레몬 시럽', emoji: '💙' },
        { name: '탄산수', emoji: '🫧' },
        { name: '네모 얼음', emoji: '🧊' }
      ],
      badIngs: [
        { name: '초코 케첩', emoji: '🍫' },
        { name: '양파', emoji: '🧅' }
      ],
      prepEmoji: '🍋',
      prepBtn: '🔪 동글동글 레몬 슬라이스 썰기!',
      prepDesc: '새콤한 레몬을 얇고 동그랗게 썰어 컵 안팎에 넣어요!',
      heatDesc: '얼음과 블루 시럽이 시원하게 섞이는 골든 쉐이킹 타이밍을 맞추세요!',
      heatBtnStart: '🧊 시원한 블루 쉐이킹!',
      steps: ['재료 꺼내기 (레몬·블루시럽·탄산수·얼음)', '동글동글 레몬 슬라이스 썰기', '차가운 쉐이킹으로 색 내기', '레몬 꽂아 손님주기'],
      explanation: '블루 레몬 에이드는 시원한 바다색을 내기 위해 <strong>블루 레몬 시럽</strong>과 탄산수를 섞어요. 컵 안에는 <strong>동그란 레몬 조각 3개와 얼음</strong>이 들어가고, 컵 <strong>왼쪽 가장자리에도 큰 레몬 1조각</strong>, 오른쪽에는 파란 줄무늬 빨대가 꽂혀 있답니다!',
      quizzes: [
        { q: '1. 블루 레몬 에이드에서 시원한 파란색을 내는 재료는?', choices: ['블루베리 잼', '블루 레몬 시럽', '파란 물감', '소다 아이스크림'], answer: 1 },
        { q: '2. 컵 바깥쪽 왼쪽 가장자리에 꽂혀 있는 장식은 무엇인가요?', choices: ['큰 동그란 레몬 1조각', '미니 우산', '딸기 2알', '쿠키'], answer: 0 },
        { q: '3. 컵 안쪽에 들어 있는 동그란 레몬 조각은 모두 몇 개인가요?', choices: ['1개', '3개 (밖 포함 총 4개)', '10개', '없다'], answer: 1 }
      ]
    }
  ];

  function $(id) {
    return document.getElementById(id);
  }

  // ==================== WEB AUDIO ====================
  var audioCtx = null;
  var soundEnabled = true;
  var bgmTimer = null;
  var bgmStep = 0;

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, dur, type, vol, slideTo) {
    var ctx = ensureAudio();
    if (!ctx) return;
    var now = ctx.currentTime;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol || 0.07, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function sfxGood() {
    playTone(659.25, 0.1, 'sine', 0.08);
    setTimeout(function () { playTone(880, 0.14, 'sine', 0.08); }, 65);
  }

  function sfxBad() {
    playTone(250, 0.15, 'sawtooth', 0.06, 150);
  }

  function sfxChop() {
    playTone(360, 0.06, 'triangle', 0.08, 520);
  }

  function sfxServeBell() {
    playTone(1046.5, 0.14, 'sine', 0.08);
    setTimeout(function () { playTone(1318.5, 0.24, 'sine', 0.08); }, 90);
  }

  function sfxWinFanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (n, idx) {
      setTimeout(function () { playTone(n, 0.22, 'triangle', 0.09); }, idx * 100);
    });
  }

  function startBgm() {
    if (bgmTimer) return;
    var waltz = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880, 698.46];
    bgmTimer = setInterval(function () {
      if (!soundEnabled || state.screen !== 'bakery' || state.finished) return;
      playTone(waltz[bgmStep % waltz.length], 0.22, 'sine', 0.02);
      bgmStep++;
    }, 480);
  }

  function syncSoundButtons() {
    var icon = soundEnabled ? '🔊' : '🔇';
    $('btn-sound-start').textContent = icon;
    $('btn-sound').textContent = icon;
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    syncSoundButtons();
    if (soundEnabled) {
      ensureAudio();
      playTone(660, 0.1, 'sine', 0.06);
    }
  }

  // ==================== STATE ====================
  var state = {
    screen: 'start',
    score: 0,
    round: 0,
    finished: false,
    savedRank: false,

    orderQueue: [],
    customerQueue: [],
    madeDishes: [],

    currentMenu: null,
    currentCustomerIdx: 0,
    cookStep: 0, // 0: ingredients, 1: prep, 2: heat, 3: serve
    pickedIngCount: 0,
    prepCount: 0,
    heatRunning: false,
    heatVal: 0,
    heatDir: 1,
    heatAnimId: null,
    gaveService: false,

    quizIdx: 0,
    quizAnswered: false,
    roundEarnedPoints: 0
  };

  var toastTimeout = null;

  function showToast(msg) {
    var el = $('game-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      el.classList.add('hidden');
    }, 2000);
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function updateScoreHud() {
    $('hud-score').textContent = state.score + '점';
    $('hud-round').textContent = Math.min(TOTAL_ROUNDS, state.round + 1) + ' / ' + TOTAL_ROUNDS;
  }

  function addScore(delta) {
    state.score = Math.max(0, state.score + delta);
    updateScoreHud();
  }

  // ==================== KITCHEN FLOW ====================
  function renderRecipeList() {
    var list = $('recipe-steps-list');
    list.innerHTML = '';
    state.currentMenu.steps.forEach(function (stepText, idx) {
      var li = document.createElement('li');
      li.textContent = stepText;
      if (idx < state.cookStep) li.className = 'done';
      else if (idx === state.cookStep) li.className = 'current';
      list.appendChild(li);
    });
  }

  function showKitchenStep(step) {
    state.cookStep = step;
    renderRecipeList();

    $('kitchen-ingredients').classList.add('hidden');
    $('kitchen-prep').classList.add('hidden');
    $('kitchen-heat').classList.add('hidden');
    $('kitchen-serve').classList.add('hidden');

    var m = state.currentMenu;

    if (step === 0) {
      $('cook-step-title').textContent = '1단계: 재료 꺼내기';
      $('cook-step-desc').textContent = '진짜 재료 4가지를 모두 꺼내세요! (틀린 재료를 넣으면 -2점!)';
      $('kitchen-ingredients').classList.remove('hidden');
      renderIngredientButtons();
    } else if (step === 1) {
      $('cook-step-title').textContent = '2단계: 자르고 섞고 손질하기';
      $('cook-step-desc').textContent = m.prepDesc;
      $('prep-visual').textContent = m.prepEmoji;
      $('btn-prep-action').textContent = m.prepBtn;
      $('prep-fill').style.width = '0%';
      state.prepCount = 0;
      $('kitchen-prep').classList.remove('hidden');
    } else if (step === 2) {
      $('cook-step-title').textContent = '3단계: 알맞게 달구기 / 온도 맞추기';
      $('cook-step-desc').textContent = m.heatDesc;
      $('heat-fill').style.width = '0%';
      state.heatVal = 0;
      state.heatDir = 1;
      state.heatRunning = false;
      $('btn-heat-toggle').textContent = m.heatBtnStart;
      $('kitchen-heat').classList.remove('hidden');
    } else {
      $('cook-step-title').textContent = '4단계: 손님에게 내주기!';
      $('cook-step-desc').textContent = '원하면 서비스도 주고, [손님주기]를 눌러 의자에 앉은 손님께 대접하세요!';
      $('finished-dish-art').innerHTML = window.BakeryArt.getImageHtml(m.art, m.name);
      $('btn-give-service').disabled = state.gaveService;
      $('btn-give-service').textContent = state.gaveService ? '✅ 서비스 전달 완료 (+2점)' : '🎁 서비스 주기 (+2점)';
      $('kitchen-serve').classList.remove('hidden');
      sfxGood();
    }
  }

  function renderIngredientButtons() {
    var grid = $('kitchen-ingredients');
    grid.innerHTML = '';
    var m = state.currentMenu;
    var items = [];
    m.goodIngs.forEach(function (g) { items.push({ name: g.name, emoji: g.emoji, good: true }); });
    m.badIngs.forEach(function (b) { items.push({ name: b.name, emoji: b.emoji, good: false }); });
    items = shuffle(items);

    state.pickedIngCount = 0;
    items.forEach(function (item) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ing-btn';
      btn.innerHTML = '<span class="ing-emoji">' + item.emoji + '</span><strong>' + item.name + '</strong>';
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        ensureAudio();
        if (item.good) {
          btn.classList.add('picked');
          btn.disabled = true;
          state.pickedIngCount++;
          sfxChop();
          showToast('✅ ' + item.name + ' 넣기 성공!');
          if (state.pickedIngCount >= m.goodIngs.length) {
            setTimeout(function () { showKitchenStep(1); }, 350);
          }
        } else {
          addScore(-2);
          sfxBad();
          showToast('❌ 앗! ' + item.name + '는(은) 레시피에 없어요! (-2점)');
        }
      });
      grid.appendChild(btn);
    });
  }

  function handlePrepClick() {
    if (state.cookStep !== 1) return;
    ensureAudio();
    state.prepCount++;
    sfxChop();
    var pct = Math.min(100, Math.round((state.prepCount / 5) * 100));
    $('prep-fill').style.width = pct + '%';

    var vis = $('prep-visual');
    vis.style.transform = 'scale(1.22) rotate(' + (state.prepCount % 2 === 0 ? '-12deg' : '12deg') + ')';
    setTimeout(function () { vis.style.transform = 'scale(1) rotate(0deg)'; }, 90);

    if (state.prepCount >= 5) {
      showToast('✨ 손질 완료! 이제 온도를 맞출까요?');
      setTimeout(function () { showKitchenStep(2); }, 360);
    }
  }

  function stopHeatLoop() {
    if (state.heatAnimId) {
      cancelAnimationFrame(state.heatAnimId);
      state.heatAnimId = null;
    }
    state.heatRunning = false;
  }

  function handleHeatToggle() {
    if (state.cookStep !== 2) return;
    ensureAudio();

    if (!state.heatRunning) {
      state.heatRunning = true;
      $('btn-heat-toggle').textContent = '✋ 황금 구간에서 딱 멈추기!';
      var prevTs = null;
      function stepHeat(ts) {
        if (!state.heatRunning) return;
        if (!prevTs) prevTs = ts;
        var dt = Math.min(0.05, (ts - prevTs) / 1000);
        prevTs = ts;

        state.heatVal += state.heatDir * dt * 78;
        if (state.heatVal >= 100) {
          state.heatVal = 100;
          state.heatDir = -1;
        } else if (state.heatVal <= 0) {
          state.heatVal = 0;
          state.heatDir = 1;
        }
        $('heat-fill').style.width = state.heatVal.toFixed(1) + '%';
        state.heatAnimId = requestAnimationFrame(stepHeat);
      }
      state.heatAnimId = requestAnimationFrame(stepHeat);
    } else {
      stopHeatLoop();
      if (state.heatVal >= 55 && state.heatVal <= 85) {
        sfxGood();
        showToast('🔥 완벽한 온도예요! 메뉴 완성!');
        setTimeout(function () { showKitchenStep(3); }, 360);
      } else {
        addScore(-2);
        sfxBad();
        var msg = state.heatVal < 55 ? '앗, 덜 익었어요! 다시 알맞게 맞춰 보세요 (-2점)' : '앗, 너무 뜨겁게 익었어요! 다시 맞춰 보세요 (-2점)';
        showToast(msg);
        $('btn-heat-toggle').textContent = state.currentMenu.heatBtnStart;
      }
    }
  }

  function giveService() {
    if (state.cookStep !== 3 || state.gaveService) return;
    state.gaveService = true;
    addScore(2);
    state.roundEarnedPoints += 2;
    sfxGood();
    $('btn-give-service').disabled = true;
    $('btn-give-service').textContent = '✅ 서비스 전달 완료 (+2점)';
    showToast('🎁 달콤한 서비스 쿠키도 챙겨서 +2점 올랐어요!');
  }

  function serveDishToCustomer() {
    if (state.cookStep !== 3) return;
    sfxServeBell();
    addScore(10);
    state.roundEarnedPoints += 10;
    state.madeDishes.push(state.currentMenu);

    // Move to Phase 2: Sitting in chair eating!
    $('phase-kitchen').classList.add('hidden');
    $('phase-dining').classList.remove('hidden');

    $('dining-customer-art').innerHTML = window.BakeryArt.getCustomerSvg(state.currentCustomerIdx, 'happy');
    $('dining-dish-art').innerHTML = window.BakeryArt.getImageHtml(state.currentMenu.art, state.currentMenu.name);
    $('dining-points-msg').textContent = '+' + state.roundEarnedPoints + '점 획득! ("음~ 정말 맛있어요!")';
  }

  // ==================== PHASE 3: EXPLANATION FIRST -> 3 QUIZZES ====================
  function showExplanationPhase() {
    var m = state.currentMenu;
    $('phase-dining').classList.add('hidden');
    $('phase-quiz').classList.remove('hidden');
    $('explain-card').classList.remove('hidden');
    $('quiz-card').classList.add('hidden');

    $('explain-dish-art').innerHTML = window.BakeryArt.getImageHtml(m.art, m.name);
    $('explain-title').textContent = m.name + ' 비법 노트';
    $('explain-body').innerHTML = m.explanation;
  }

  function startQuizSet() {
    state.quizIdx = 0;
    $('explain-card').classList.add('hidden');
    $('quiz-card').classList.remove('hidden');
    renderCurrentQuiz();
  }

  function renderCurrentQuiz() {
    var m = state.currentMenu;
    var qObj = m.quizzes[state.quizIdx];
    state.quizAnswered = false;

    $('quiz-progress').textContent = m.name + ' 퀴즈 ' + (state.quizIdx + 1) + ' / 3 (+5점 · 오답 시 -3점)';
    $('quiz-question').textContent = qObj.q;
    $('quiz-feedback').classList.add('hidden');
    $('btn-quiz-next').classList.add('hidden');

    var container = $('quiz-choices');
    container.innerHTML = '';

    qObj.choices.forEach(function (label, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.textContent = (idx + 1) + '. ' + label;
      btn.addEventListener('click', function () {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        ensureAudio();

        var allBtns = container.querySelectorAll('.choice-btn');
        allBtns.forEach(function (b, bIdx) {
          if (bIdx === qObj.answer) b.classList.add('correct');
        });

        var fb = $('quiz-feedback');
        fb.classList.remove('hidden');
        if (idx === qObj.answer) {
          addScore(5);
          sfxGood();
          fb.textContent = '⭕ 정답이에요! (+5점 획득!)';
        } else {
          btn.classList.add('wrong');
          addScore(-3);
          sfxBad();
          fb.textContent = '❌ 아쉬워요! 정답은 "' + qObj.choices[qObj.answer] + '"입니다! (-3점)';
        }

        var nextBtn = $('btn-quiz-next');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = state.quizIdx < 2
          ? '다음 문제 →'
          : (state.round + 1 < TOTAL_ROUNDS ? '다음 손님 맞이하기 →' : '📱 인스타 인기 결과 보기!');
      });
      container.appendChild(btn);
    });
  }

  function handleQuizNext() {
    if (state.quizIdx < 2) {
      state.quizIdx++;
      renderCurrentQuiz();
    } else if (state.round + 1 < TOTAL_ROUNDS) {
      state.round++;
      loadRound();
    } else {
      showInstagramEnding();
    }
  }

  // ==================== ROUND & ENDING ====================
  function loadRound() {
    stopHeatLoop();
    state.currentMenu = state.orderQueue[state.round];
    state.currentCustomerIdx = state.customerQueue[state.round];
    state.gaveService = false;
    state.roundEarnedPoints = 0;

    $('phase-dining').classList.add('hidden');
    $('phase-quiz').classList.add('hidden');
    $('phase-kitchen').classList.remove('hidden');

    var custMeta = window.BakeryArt.getCustomerMeta(state.currentCustomerIdx);
    $('customer-art').innerHTML = window.BakeryArt.getCustomerSvg(state.currentCustomerIdx, 'waiting');
    $('customer-name').textContent = custMeta.name;
    $('customer-bubble').textContent = state.currentMenu.orderLine;
    $('order-preview').innerHTML =
      window.BakeryArt.getImageHtml(state.currentMenu.art, state.currentMenu.name) +
      '<div><strong>주문 메뉴: ' + state.currentMenu.name + '</strong><br><small>현실 레시피로 만들어 주세요!</small></div>';

    updateScoreHud();
    showKitchenStep(0);
  }

  function showInstagramEnding() {
    state.finished = true;
    var isPopular = state.score >= GOAL_SCORE;

    if (isPopular) sfxWinFanfare();
    else sfxBad();

    $('insta-status-badge').textContent = isPopular ? '🌟 인기 카페 등극!' : '🥐 영업 연습 중';
    $('insta-likes').textContent = isPopular
      ? '❤️ 좋아요 ' + (4200 + state.score * 97).toLocaleString('ko-KR') + '개'
      : '❤️ 좋아요 ' + (120 + state.score * 8).toLocaleString('ko-KR') + '개';

    var photos = $('insta-photos');
    photos.innerHTML = '';
    state.madeDishes.forEach(function (dish) {
      var img = document.createElement('img');
      img.src = window.BakeryArt.getAssetPath(dish.art);
      img.alt = dish.name;
      photos.appendChild(img);
    });

    var dishNames = state.madeDishes.map(function (d) { return '#' + d.name.replace(/\s+/g, ''); }).join(' ');
    if (isPopular) {
      $('insta-caption').innerHTML =
        '<strong>enjoy_bakery_official</strong> 오늘 오픈한 즐거운 빵집이 대박 났어요! 손님들이 줄 서서 먹는 인기 카페 인증 ✨ ' + dishNames + ' #인기카페';
      $('insta-comments').innerHTML =
        '<div>💬 <strong>나비</strong>: 오레오 5개랑 커스터드가 미쳤어요 또 갈래요!!</div>' +
        '<div>💬 <strong>토순이</strong>: 사장님이 설명해 주신 비법 덕분에 더 맛있었어요 💛</div>';
      $('insta-verdict').textContent = '🎉 ' + state.score + '점! 인기 카페 등극 성공!';
    } else {
      $('insta-caption').innerHTML =
        '<strong>enjoy_bakery_official</strong> 열심히 빵과 음료를 만들었지만 아쉽게 목표 점수(50점)에 살짝 모자랐어요! 다시 한 번 도전해 봐요 💪 ' + dishNames;
      $('insta-comments').innerHTML =
        '<div>💬 <strong>곰돌이</strong>: 설명을 조금만 더 자세히 읽고 퀴즈를 풀면 50점 금방 넘을 거예요!</div>';
      $('insta-verdict').textContent = '😢 ' + state.score + '점 (50점 아래로 실패 · 다시 도전!)';
    }

    $('insta-score').textContent = state.score + '점';
    $('btn-save-rank').disabled = false;
    $('btn-save-rank').textContent = '🏆 랭킹 저장';
    $('modal-instagram').classList.remove('hidden');
  }

  // ==================== CATALOG & RANKING ====================
  function renderCatalogModal() {
    var grid = $('catalog-grid');
    grid.innerHTML = '';
    MENUS.forEach(function (m) {
      var div = document.createElement('div');
      div.className = 'cat-item';
      div.innerHTML =
        window.BakeryArt.getImageHtml(m.art, m.name) +
        '<strong>' + m.name + '</strong>';
      grid.appendChild(div);
    });
  }

  function loadRankings() {
    try {
      var raw = localStorage.getItem(RANKING_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveRankings(list) {
    try {
      localStorage.setItem(RANKING_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function renderRankingModal() {
    var list = loadRankings();
    var container = $('ranking-list');
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = '<div class="rank-empty">아직 저장된 기록이 없어요! 50점 이상 인기 카페에 도전해 보세요 🥐</div>';
      return;
    }
    list.forEach(function (entry, idx) {
      var medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : (idx + 1) + '위'));
      var row = document.createElement('div');
      row.className = 'rank-row';
      row.innerHTML =
        '<div><strong>' + medal + ' ' + escapeHtml(entry.name) + '</strong> <small>(' + (entry.popular ? '🌟 인기 카페' : '🥐 도전') + ')</small></div>' +
        '<div><strong>' + entry.score + '점</strong></div>';
      container.appendChild(row);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function saveCurrentRank() {
    if (state.savedRank) return;
    var name = ($('input-rank-name').value || '').trim() || '한윤아';
    var list = loadRankings();
    list.push({
      name: name,
      score: state.score,
      popular: state.score >= GOAL_SCORE,
      date: new Date().toISOString().slice(0, 10)
    });
    list.sort(function (a, b) { return b.score - a.score; });
    saveRankings(list.slice(0, 10));
    state.savedRank = true;
    $('btn-save-rank').disabled = true;
    $('btn-save-rank').textContent = '✅ 저장 완료';
    showToast('🏆 즐거운 빵집 랭킹에 기록되었어요!');
  }

  // ==================== START & INPUTS ====================
  function startNewGame() {
    ensureAudio();
    stopHeatLoop();

    state.screen = 'bakery';
    state.score = 0;
    state.round = 0;
    state.finished = false;
    state.savedRank = false;
    state.madeDishes = [];

    // Always include oreo_latte in Round 0 or randomly in first 4 so 한윤아 sees her favorite custom Page 1 menu right away!
    var others = shuffle(MENUS.slice(1));
    state.orderQueue = [MENUS[0], others[0], others[1], others[2]];
    state.customerQueue = shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, TOTAL_ROUNDS);

    $('screen-start').classList.add('hidden');
    $('screen-start').classList.remove('active');
    $('screen-bakery').classList.remove('hidden');
    $('screen-bakery').classList.add('active');
    $('modal-instagram').classList.add('hidden');

    loadRound();
    startBgm();
  }

  function initInputs() {
    $('btn-start').addEventListener('click', startNewGame);
    $('btn-restart-top').addEventListener('click', startNewGame);
    $('btn-insta-restart').addEventListener('click', startNewGame);

    $('btn-sound-start').addEventListener('click', toggleSound);
    $('btn-sound').addEventListener('click', toggleSound);

    $('btn-open-catalog').addEventListener('click', function () {
      renderCatalogModal();
      $('modal-catalog').classList.remove('hidden');
    });
    $('btn-catalog-close').addEventListener('click', function () {
      $('modal-catalog').classList.add('hidden');
    });

    $('btn-open-hint').addEventListener('click', function () {
      $('modal-hint').classList.remove('hidden');
    });
    $('btn-hint-close').addEventListener('click', function () {
      $('modal-hint').classList.add('hidden');
    });

    $('btn-ranking-start').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-open-ranking').addEventListener('click', function () {
      renderRankingModal();
      $('modal-ranking').classList.remove('hidden');
    });
    $('btn-ranking-close').addEventListener('click', function () {
      $('modal-ranking').classList.add('hidden');
    });

    $('btn-prep-action').addEventListener('click', handlePrepClick);
    $('btn-heat-toggle').addEventListener('click', handleHeatToggle);
    $('btn-give-service').addEventListener('click', giveService);
    $('btn-serve-dish').addEventListener('click', serveDishToCustomer);
    $('btn-go-explain').addEventListener('click', showExplanationPhase);
    $('btn-start-quiz').addEventListener('click', startQuizSet);
    $('btn-quiz-next').addEventListener('click', handleQuizNext);
    $('btn-save-rank').addEventListener('click', saveCurrentRank);

    window.addEventListener('keydown', function (e) {
      if (e.code === 'Escape') {
        $('modal-catalog').classList.add('hidden');
        $('modal-ranking').classList.add('hidden');
        $('modal-hint').classList.add('hidden');
      }
    });
  }

  function init() {
    $('start-mascot-art').innerHTML = window.BakeryArt.getImageHtml('mascot_baker', '즐거운 빵집 마스코트');
    var strip = $('start-menu-strip');
    MENUS.forEach(function (m) {
      var img = document.createElement('img');
      img.src = window.BakeryArt.getAssetPath(m.art);
      img.alt = m.name;
      img.title = m.name;
      strip.appendChild(img);
    });
    syncSoundButtons();
    initInputs();
  }

  init();
})();
