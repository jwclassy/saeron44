// 《해리엇》 독후 체험 웹앱 데이터 및 인터랙션 로직

const STORAGE_KEY = 'harriet_student_experience_v1';

const MAP_CHECKPOINTS = [
  { x: 9, y: 72, icon: '🌋' },
  { x: 31, y: 46, icon: '⛵' },
  { x: 52, y: 60, icon: '🌳' },
  { x: 73, y: 36, icon: '🐒' },
  { x: 91, y: 65, icon: '🌊' }
];

const ERA_DATA = [
  {
    year: '1830년대',
    shortLabel: '갈라파고스의 봄',
    title: '화산섬과 푸른 파도 속에서 태어나다',
    emoji: '🌋🐢🌊',
    caption: '거친 바람과 따뜻한 햇살이 감싸던 갈라파고스 섬',
    desc: '해리엇은 태평양의 외딴 섬 갈라파고스에서 태어났습니다. 넓고 끝없는 바다 냄새를 맡으며 모래 위를 천천히 기어다니던 시절, 해리엇에게 세상은 그 자체로 자유였습니다.',
    question: '자유롭게 섬을 거닐던 어린 해리엇에게 갈라파고스는 어떤 곳이었을까요?',
    options: [
      {
        text: '눈을 뜨면 파도 소리가 들리는, 가장 나답게 숨 쉴 수 있는 고향',
        feedback: '맞아요! 갈라파고스는 해리엇이 태어나고 자란 생명의 출발점이자 평생 그리워한 마음의 고향입니다.'
      },
      {
        text: '아무것도 없어서 빨리 떠나고 싶었던 심심한 섬',
        feedback: '어쩌면 낯선 세상도 궁금했을지 모르지만, 해리엇은 평생 그 푸른 바다와 파도 냄새를 잊지 못했답니다.'
      }
    ]
  },
  {
    year: '1835년',
    shortLabel: '다윈과의 만남',
    title: '비글호를 타고 인간 세상으로 떠나다',
    emoji: '⛵🔭🐢',
    caption: '찰스 다윈의 배에 실려 낯선 세상으로 향하던 순간',
    desc: '어느 날, 찰스 다윈을 비롯한 사람들이 갈라파고스에 찾아왔습니다. 어린 거북이었던 해리엇은 배에 실려 고향을 떠나게 되었고, 그때부터 인간의 시간 속에서 살아가게 됩니다.',
    question: '갑자기 고향을 떠나 흔들리는 배에 탔을 때 해리엇의 기분은 어땠을까요?',
    options: [
      {
        text: '낯설고 두렵지만, 언젠가 다시 돌아갈 날을 조용히 기다렸을 것 같아요.',
        feedback: '기다림과 그리움이 긴 세월의 시작이었어요. 거북이의 느린 시간은 그 그리움을 더욱 깊게 만들었지요.'
      },
      {
        text: '사람들이 잘 돌봐줄 테니 고향 생각은 금방 잊었을 것 같아요.',
        feedback: '사람들의 돌봄 속에서도 해리엇의 마음 깊은 곳에는 늘 바다와 바람을 향한 본능이 남아 있었어요.'
      }
    ]
  },
  {
    year: '1835 ~ 2000년대',
    shortLabel: '동물원의 긴 세월',
    title: '175년, 수많은 계절을 지켜보다',
    emoji: '🌳⏳👀',
    caption: '울타리 안에서 수많은 사람들의 얼굴을 바라보던 시간',
    desc: '인간들의 세계에서 백 년이 훌쩍 넘는 시간이 흘렀습니다. 수많은 동물 친구들이 오고 갔고, 울타리 밖의 아이들은 어른이 되어 다시 찾아왔습니다. 해리엇은 묵묵히 그 모든 시간을 지켜보았습니다.',
    question: '175년이라는 긴 세월을 동물원에서 보낸 해리엇은 우리에게 무엇을 말해주고 싶을까요?',
    options: [
      {
        text: '동물은 구경거리가 아니라, 각자의 삶과 시간을 가진 소중한 생명이라는 점',
        feedback: '정말 깊은 생각이에요! 해리엇의 긴 삶은 우리가 동물을 어떻게 바라보아야 하는지 질문을 던집니다.'
      },
      {
        text: '오래 살았으니 동물원 생활에 완전히 만족했다는 점',
        feedback: '해리엇은 친구들과의 시간을 소중히 여겼지만, 마음속에는 여전히 야생과 바다를 향한 꿈이 살아 있었어요.'
      }
    ]
  },
  {
    year: '어느 날',
    shortLabel: '찰리와의 우정',
    title: '엄마를 잃은 아기 원숭이 찰리를 만나다',
    emoji: '🐒💛🐢',
    caption: '두려움에 떨던 찰리에게 건넨 따뜻한 위로',
    desc: '인간의 마취총에 맞아 엄마와 숲을 잃은 아기 원숭이 찰리가 동물원에 들어옵니다. 낯선 우리 속에서 떨고 있던 찰리에게 175살 할머니 거북 해리엇은 가장 든든한 어른이자 친구가 되어 줍니다.',
    question: '해리엇이 찰리에게 건넨 가장 큰 선물은 무엇이었을까요?',
    options: [
      {
        text: '혼자가 아니라는 위로와, 진짜 자유가 무엇인지 일깨워 준 지혜',
        feedback: '맞아요. 서로 다른 종이지만 같은 아픔을 나눈 둘의 우정이 이야기의 가장 따뜻한 중심이지요.'
      },
      {
        text: '동물원에서 맛있는 간식을 몰래 숨겨 먹는 방법',
        feedback: '작은 즐거움도 소중하지만, 해리엇이 찰리에게 준 진짜 선물은 마음을 나누는 위로와 자유의 의미였어요.'
      }
    ]
  },
  {
    year: '마지막 여정',
    shortLabel: '바다를 향한 꿈',
    title: '진정한 자유를 찾아 떠나는 비밀 계획',
    emoji: '🌌🌊✨',
    caption: '친구들의 마음이 모여 완성된 마지막 인사',
    desc: '삶의 마지막이 다가온 것을 느낀 해리엇은 자신이 태어난 갈라파고스의 바다를 그리워합니다. 찰리와 동물원 친구들은 해리엇이 진정한 자유를 느낄 수 있도록 조용하고도 용기 있는 계획을 세웁니다.',
    question: '친구들이 위험을 무릅쓰고 해리엇을 도운 이유는 무엇일까요?',
    options: [
      {
        text: '사랑하는 친구가 마지막 순간만은 온전한 자유 속에서 행복하길 바랐기 때문',
        feedback: '진정한 우정은 상대방이 가장 바라는 자유와 존엄을 지켜주는 것이라는 걸 보여줍니다.'
      },
      {
        text: '동물원 사육사 선생님들을 놀라게 해주기 위해서',
        feedback: '장난이 아니라, 해리엇의 오랜 소원을 진심으로 응원하고 존중한 친구들의 사랑 때문이었어요.'
      }
    ]
  }
];

const EMPATHY_SCENARIOS = [
  {
    id: 'charlie',
    name: '아기 원숭이 찰리',
    avatar: '🐒',
    title: '엄마와 숲을 떠나 낯선 우리에 갇힌 첫날',
    situation: '인간들의 손에 잡혀 차가운 철창 너머를 보게 된 찰리. 사방이 막혀 있고 엄마 냄새도 나지 않습니다. 그때 옆 우리에서 아주 늙은 거북이 해리엇이 천천히 말을 걸어옵니다.',
    choices: [
      {
        text: '“무섭고 엄마가 보고 싶어요. 여긴 숲처럼 바람도 안 불어요.”라고 솔직히 털어놓는다.',
        reflection: '찰리의 솔직한 슬픔에 해리엇은 조용히 고개를 끄덕여 줍니다. 슬픔을 말로 꺼내는 순간, 찰리와 해리엇 사이의 마음의 벽이 허물어지고 진정한 우정이 시작됩니다.'
      },
      {
        text: '센 척하며 철창을 흔들고 “난 금방 탈출할 거야!”라고 소리친다.',
        reflection: '겉으로는 씩씩해 보이지만, 밤이 되면 찰리도 결국 엄마 품을 그리워하며 눈물을 흘립니다. 해리엇은 그 떨리는 마음을 알아차리고 묵묵히 곁을 지켜줍니다.'
      }
    ]
  },
  {
    id: 'harriet',
    name: '175살 거북 해리엇',
    avatar: '🐢',
    title: '바람 끝에서 문득 바다 냄새를 맡은 오후',
    situation: '175년째 동물원에 살고 있는 해리엇. 이제 몸도 무겁고 눈도 침침하지만, 어느 날 불어온 바람에서 아주 오래전 갈라파고스의 짠 바다 냄새를 느낍니다.',
    choices: [
      {
        text: '찰리에게 “내가 태어난 곳은 끝없는 바다가 있는 갈라파고스란다.”라며 꿈을 들려준다.',
        reflection: '해리엇이 꺼낸 오래된 기억은 찰리의 마음속에도 ‘자유’라는 씨앗을 심어줍니다. 기억을 나누는 것만으로도 해리엇의 눈빛은 다시 반짝입니다.'
      },
      {
        text: '“이미 너무 늦었어. 여기서 조용히 눈을 감는 게 낫겠지.”라며 마음을 접는다.',
        reflection: '오랜 세월 체념할 법도 하지만, 해리엇의 마음속 자유를 향한 불씨는 쉽게 꺼지지 않습니다. 결국 친구들의 마음이 해리엇을 다시 움직이게 합니다.'
      }
    ]
  },
  {
    id: 'keeper',
    name: '동물원 사육사',
    avatar: '🧑‍🌾',
    title: '기력이 쇠약해진 해리엇을 돌보며 고민하는 밤',
    situation: '오랫동안 해리엇을 정성껏 돌보아 온 사육사. 해리엇에게 맛있는 채소와 따뜻한 잠자리를 주었지만, 요즘 들어 해리엇이 자꾸만 먼 하늘과 바다 쪽을 바라보는 모습을 봅니다.',
    choices: [
      {
        text: '“우리가 주는 안전함이 해리엇에게 진짜 행복일까?” 스스로에게 질문을 던진다.',
        reflection: '돌보는 사람의 애정만으로는 채울 수 없는 것이 ‘야생의 자유’일지도 모릅니다. 이 고민은 우리가 동물을 대하는 태도를 한 걸음 더 성숙하게 만듭니다.'
      },
      {
        text: '“건강이 제일 중요해. 밖은 위험하니까 더 튼튼한 울타리 안에서 지켜야지.”라고 다짐한다.',
        reflection: '보호하려는 마음은 따뜻하지만, 때로는 그 ‘안전’이 동물에게는 벗어나고 싶은 울타리가 될 수도 있음을 책은 조용히 비추어 줍니다.'
      }
    ]
  }
];

const DEBATE_CARDS = [
  { id: 'd1', text: '멸종 위기에 처한 동물을 안전하게 보호하고 번식시킬 수 있어요.' },
  { id: 'd2', text: '좁은 우리에 갇혀 야생의 본능과 자유를 잃고 스트레스를 받아요.' },
  { id: 'd3', text: '아이들이 동물을 가까이에서 보고 생태와 생명의 소중함을 배워요.' },
  { id: 'd4', text: '엄마와 가족에게서 강제로 떨어져 인간의 구경거리가 될 수 있어요.' },
  { id: 'd5', text: '다친 야생동물을 치료하고 돌볼 수 있는 전문 시설이 있어요.' },
  { id: 'd6', text: '넓은 바다나 숲이 아닌 인공 환경에서는 온전히 행복하기 어려워요.' }
];

const ISLAND_THEMES = [
  { id: 'ocean', label: '🌊 푸른 바다', art: '🌊🐢🌴' },
  { id: 'forest', label: '🌿 고요한 숲', art: '🌿🐢🍃' },
  { id: 'sunset', label: '🌅 노을 해변', art: '🌅🐢🐚' },
  { id: 'starlight', label: '🌌 별빛 언덕', art: '🌌🐢✨' }
];

const FREEDOM_OPTIONS = [
  '끝없는 바다 헤엄치기',
  '따뜻한 모래 위 낮잠',
  '친구들과 마음껏 수다',
  '별빛 보며 산책하기',
  '눈치 보지 않고 쉬기',
  '좋아하는 책 실컷 읽기'
];

// 기본 상태
const defaultState = {
  studentName: '',
  currentEra: 0,
  eraAnswers: {}, // { 0: 0, ... }
  minigameClears: {}, // { 0: true, ... }
  currentScenario: 0,
  empathyAnswers: {}, // { charlie: 0, ... }
  debatePlacements: {}, // { d1: 'pro' | 'con' }
  debateOpinion: '',
  debateSaved: false,
  galapagos: {
    theme: 'ocean',
    islandName: '',
    freedoms: [],
    letter: '',
    saved: false
  }
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      galapagos: { ...structuredClone(defaultState.galapagos), ...(parsed.galapagos || {}) }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
  updateProgressUI();
  renderReport();
}

// 초기화
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initStudentName();
  initChromebookControls();
  initWorldMap();
  initMinigames();
  renderTimeline();
  renderEmpathy();
  renderDebate();
  renderGalapagos();
  renderReport();
  updateProgressUI();
});

function initChromebookControls() {
  const fsBtn = document.getElementById('fullscreenToggleBtn');
  if (fsBtn) {
    fsBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
    document.addEventListener('fullscreenchange', () => {
      fsBtn.textContent = document.fullscreenElement ? '✕ 창모드' : '⛶ 전체화면';
    });
  }

  // 속마음 체험(탭 2) 크롬북 방향키/숫자키 지원
  window.addEventListener('keydown', (e) => {
    const el = document.activeElement;
    if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;
    if (isMinigameOpen()) return;

    const empathyActive = document.getElementById('tab-empathy')?.classList.contains('active');
    if (empathyActive) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        state.currentScenario =
          (state.currentScenario - 1 + EMPATHY_SCENARIOS.length) % EMPATHY_SCENARIOS.length;
        renderEmpathy();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        state.currentScenario = (state.currentScenario + 1) % EMPATHY_SCENARIOS.length;
        renderEmpathy();
      } else if (e.key === '1' || e.key === '2') {
        const sc = EMPATHY_SCENARIOS[state.currentScenario];
        const idx = Number(e.key) - 1;
        if (sc?.choices[idx]) {
          state.empathyAnswers[sc.id] = idx;
          saveState();
          renderEmpathy();
        }
      }
    }
  });
}

function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      buttons.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${target}`).classList.add('active');
      if (target === 'report') renderReport();
    });
  });
}

function initStudentName() {
  const input = document.getElementById('studentNameInput');
  input.value = state.studentName;
  input.addEventListener('input', (e) => {
    state.studentName = e.target.value;
    saveState();
    updatePostcardPreview();
  });
}

// 진도 계산
function getCompletionStatus() {
  const timelineDone = Object.keys(state.eraAnswers).length >= ERA_DATA.length;
  const empathyDone = Object.keys(state.empathyAnswers).length >= EMPATHY_SCENARIOS.length;
  const debateDone =
    Object.keys(state.debatePlacements).length >= 2 && state.debateOpinion.trim().length > 0;
  const galapagosDone =
    state.galapagos.saved &&
    (state.galapagos.islandName.trim().length > 0 || state.galapagos.letter.trim().length > 0);

  return { timelineDone, empathyDone, debateDone, galapagosDone };
}

function updateProgressUI() {
  const { timelineDone, empathyDone, debateDone, galapagosDone } = getCompletionStatus();
  const completedCount = [timelineDone, empathyDone, debateDone, galapagosDone].filter(Boolean).length;

  document.getElementById('progressCount').textContent = `${completedCount}/4`;
  document.getElementById('progressBarFill').style.width = `${(completedCount / 4) * 100}%`;

  document.getElementById('badge-timeline').textContent = timelineDone ? '완료' : '';
  document.getElementById('badge-empathy').textContent = empathyDone ? '완료' : '';
  document.getElementById('badge-debate').textContent = debateDone ? '완료' : '';
  document.getElementById('badge-galapagos').textContent = galapagosDone ? '완료' : '';
}

// TAB 1: 크롬북 방향키 탐험 맵 + 175년의 여정
const harrietPos = {
  x: MAP_CHECKPOINTS[0].x,
  y: MAP_CHECKPOINTS[0].y,
  facingRight: true
};
const activeKeys = new Set();

function initWorldMap() {
  const initialCp = MAP_CHECKPOINTS[state.currentEra] || MAP_CHECKPOINTS[0];
  harrietPos.x = initialCp.x;
  harrietPos.y = initialCp.y;

  const isTyping = (el) =>
    el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);

  const isTimelineActive = () =>
    document.getElementById('tab-timeline')?.classList.contains('active');

  window.addEventListener('keydown', (e) => {
    if (isTyping(document.activeElement) || !isTimelineActive() || isMinigameOpen()) return;

    if (e.code === 'Space') {
      e.preventDefault();
      openSectorMinigame(state.currentEra);
      return;
    }

    const moveMap = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
      a: 'left',
      A: 'left',
      d: 'right',
      D: 'right',
      w: 'up',
      W: 'up',
      s: 'down',
      S: 'down'
    };

    if (moveMap[e.key]) {
      e.preventDefault();
      activeKeys.add(moveMap[e.key]);
      return;
    }

    if (e.key === '1' || e.key === '2') {
      const idx = Number(e.key) - 1;
      if (ERA_DATA[state.currentEra]?.options[idx]) {
        state.eraAnswers[state.currentEra] = idx;
        saveState();
        renderTimeline();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    const keyMap = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
      a: 'left',
      A: 'left',
      d: 'right',
      D: 'right',
      w: 'up',
      W: 'up',
      s: 'down',
      S: 'down'
    };
    if (keyMap[e.key]) activeKeys.delete(keyMap[e.key]);
  });

  window.addEventListener('blur', () => activeKeys.clear());

  document.querySelectorAll('.dpad-btn[data-dir]').forEach((btn) => {
    const dir = btn.dataset.dir;
    const startMove = (ev) => {
      ev.preventDefault();
      activeKeys.add(dir);
    };
    const stopMove = () => activeKeys.delete(dir);

    btn.addEventListener('mousedown', startMove);
    btn.addEventListener('touchstart', startMove, { passive: false });
    btn.addEventListener('mouseup', stopMove);
    btn.addEventListener('mouseleave', stopMove);
    btn.addEventListener('touchend', stopMove);
  });

  let lastTime = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (isTimelineActive() && !isMinigameOpen() && activeKeys.size > 0) {
      let dx = 0;
      let dy = 0;
      if (activeKeys.has('left')) dx -= 1;
      if (activeKeys.has('right')) dx += 1;
      if (activeKeys.has('up')) dy -= 1;
      if (activeKeys.has('down')) dy += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        const speedX = 34; // % per second
        const speedY = 48; // % per second
        harrietPos.x = Math.max(5, Math.min(95, harrietPos.x + (dx / len) * speedX * dt));
        harrietPos.y = Math.max(14, Math.min(86, harrietPos.y + (dy / len) * speedY * dt));
        if (dx > 0) harrietPos.facingRight = true;
        if (dx < 0) harrietPos.facingRight = false;

        updateHarrietSprite(true);
        checkCheckpointProximity();
      }
    } else {
      updateHarrietSprite(false);
    }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function updateHarrietSprite(isWalking) {
  const player = document.getElementById('harrietPlayer');
  if (!player) return;
  player.style.left = `${harrietPos.x}%`;
  player.style.top = `${harrietPos.y}%`;
  player.classList.toggle('facing-right', harrietPos.facingRight);
  player.classList.toggle('walking', isWalking);
}

function checkCheckpointProximity() {
  for (let i = 0; i < MAP_CHECKPOINTS.length; i += 1) {
    const cp = MAP_CHECKPOINTS[i];
    const dist = Math.hypot(harrietPos.x - cp.x, (harrietPos.y - cp.y) * 0.7);
    if (dist < 9.2 && state.currentEra !== i) {
      state.currentEra = i;
      renderTimeline();
      const pill = document.getElementById('mapPromptPill');
      if (pill) {
        pill.textContent = `📍 '${ERA_DATA[i].shortLabel}' 도착! 아래 생각 질문에 답해보세요.`;
      }
      break;
    }
  }
}

function moveHarrietToCheckpoint(idx) {
  const cp = MAP_CHECKPOINTS[idx];
  if (!cp) return;
  harrietPos.facingRight = cp.x >= harrietPos.x;
  harrietPos.x = cp.x;
  harrietPos.y = cp.y;
  updateHarrietSprite(false);
}

function renderMapCheckpoints() {
  const wrap = document.getElementById('mapCheckpoints');
  if (!wrap) return;
  wrap.innerHTML = '';

  MAP_CHECKPOINTS.forEach((cp, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'map-checkpoint';
    if (idx === state.currentEra) btn.classList.add('active');
    if (state.eraAnswers[idx] !== undefined) btn.classList.add('done');
    btn.style.left = `${cp.x}%`;
    btn.style.top = `${cp.y}%`;
    const mgCleared = state.minigameClears?.[idx] ? ' 🏅' : '';
    btn.innerHTML = `
      <span class="cp-orb">${cp.icon}</span>
      <span class="cp-label">${idx + 1}. ${ERA_DATA[idx].shortLabel}${mgCleared}</span>
    `;
    btn.addEventListener('click', () => {
      state.currentEra = idx;
      moveHarrietToCheckpoint(idx);
      renderTimeline();
    });
    wrap.appendChild(btn);
  });

  updateHarrietSprite(false);
}

function renderTimeline() {
  renderMapCheckpoints();
  const stepper = document.getElementById('timelineStepper');
  stepper.innerHTML = '';

  ERA_DATA.forEach((era, idx) => {
    const btn = document.createElement('button');
    btn.className = 'era-step-btn';
    if (idx === state.currentEra) btn.classList.add('active');
    if (state.eraAnswers[idx] !== undefined) btn.classList.add('done');
    btn.innerHTML = `<span class="era-step-year">${era.year}</span><span class="era-step-label">${era.shortLabel}</span>`;
    btn.addEventListener('click', () => {
      state.currentEra = idx;
      moveHarrietToCheckpoint(idx);
      renderTimeline();
    });
    stepper.appendChild(btn);
  });

  const era = ERA_DATA[state.currentEra];
  document.getElementById('eraCounter').textContent = `${state.currentEra + 1} / ${ERA_DATA.length} 장면`;
  document.getElementById('storyVisual').innerHTML = `
    <div class="story-emoji-scene">${era.emoji}</div>
    <div class="story-visual-caption">${era.caption}</div>
  `;
  document.getElementById('storyYear').textContent = era.year;
  document.getElementById('storyTitle').textContent = era.title;
  document.getElementById('storyDesc').textContent = era.desc;
  document.getElementById('storyQuestion').textContent = era.question;

  // 섹터 미니게임 카드 업데이트
  const mgMeta = SECTOR_MINIGAMES[state.currentEra];
  if (mgMeta) {
    document.getElementById('mgCardTitle').textContent = mgMeta.title;
    document.getElementById('mgCardDesc').textContent = mgMeta.shortDesc;
    const cleared = Boolean(state.minigameClears?.[state.currentEra]);
    document.getElementById('mgClearBadge').classList.toggle('hidden', !cleared);
    const openBtn = document.getElementById('openMinigameBtn');
    openBtn.textContent = cleared ? '다시 플레이 (Space)' : '게임 시작 (Space)';
    openBtn.onclick = () => openSectorMinigame(state.currentEra);
  }

  const optionsWrap = document.getElementById('storyOptions');
  const feedbackEl = document.getElementById('storyFeedback');
  optionsWrap.innerHTML = '';

  const selectedIdx = state.eraAnswers[state.currentEra];
  era.options.forEach((opt, optIdx) => {
    const optBtn = document.createElement('button');
    optBtn.className = 'option-btn';
    if (selectedIdx === optIdx) optBtn.classList.add('selected');
    optBtn.textContent = `[${optIdx + 1}] ${opt.text}`;
    optBtn.addEventListener('click', () => {
      state.eraAnswers[state.currentEra] = optIdx;
      saveState();
      renderTimeline();
    });
    optionsWrap.appendChild(optBtn);
  });

  if (selectedIdx !== undefined) {
    feedbackEl.textContent = era.options[selectedIdx].feedback;
    feedbackEl.classList.remove('hidden');
  } else {
    feedbackEl.classList.add('hidden');
  }

  const prevBtn = document.getElementById('prevEraBtn');
  const nextBtn = document.getElementById('nextEraBtn');
  prevBtn.disabled = state.currentEra === 0;
  nextBtn.disabled = state.currentEra === ERA_DATA.length - 1;

  prevBtn.onclick = () => {
    if (state.currentEra > 0) {
      state.currentEra -= 1;
      moveHarrietToCheckpoint(state.currentEra);
      renderTimeline();
    }
  };
  nextBtn.onclick = () => {
    if (state.currentEra < ERA_DATA.length - 1) {
      state.currentEra += 1;
      moveHarrietToCheckpoint(state.currentEra);
      renderTimeline();
    }
  };
}

// TAB 2: 속마음 체험
function renderEmpathy() {
  const pillsWrap = document.getElementById('scenarioPills');
  pillsWrap.innerHTML = '';

  EMPATHY_SCENARIOS.forEach((sc, idx) => {
    const btn = document.createElement('button');
    btn.className = 'scenario-pill-btn';
    if (idx === state.currentScenario) btn.classList.add('active');
    const doneMark = state.empathyAnswers[sc.id] !== undefined ? ' ✓' : '';
    btn.textContent = `${sc.avatar} ${sc.name}${doneMark}`;
    btn.addEventListener('click', () => {
      state.currentScenario = idx;
      renderEmpathy();
    });
    pillsWrap.appendChild(btn);
  });

  const sc = EMPATHY_SCENARIOS[state.currentScenario];
  document.getElementById('characterBanner').innerHTML = `
    <div class="character-avatar">${sc.avatar}</div>
    <div>
      <strong style="font-size:1.05rem;">${sc.name}</strong>
      <div style="font-size:0.84rem;color:var(--ink-muted);">등장인물의 시선으로 생각해보기</div>
    </div>
  `;
  document.getElementById('empathyTitle').textContent = sc.title;
  document.getElementById('empathySituation').textContent = sc.situation;

  const choicesWrap = document.getElementById('empathyChoices');
  const reflectionEl = document.getElementById('empathyReflection');
  const reflectionText = document.getElementById('empathyFeedbackText');
  choicesWrap.innerHTML = '';

  const chosenIdx = state.empathyAnswers[sc.id];
  sc.choices.forEach((ch, cIdx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (chosenIdx === cIdx) btn.classList.add('selected');
    btn.textContent = `[${cIdx + 1}] ${ch.text}`;
    btn.addEventListener('click', () => {
      state.empathyAnswers[sc.id] = cIdx;
      saveState();
      renderEmpathy();
    });
    choicesWrap.appendChild(btn);
  });

  if (chosenIdx !== undefined) {
    reflectionText.textContent = sc.choices[chosenIdx].reflection;
    reflectionEl.classList.remove('hidden');
  } else {
    reflectionEl.classList.add('hidden');
  }
}

// TAB 3: 동물원 생각 저울
function renderDebate() {
  const grid = document.getElementById('debateCardsGrid');
  grid.innerHTML = '';

  DEBATE_CARDS.forEach((card) => {
    const placement = state.debatePlacements[card.id];
    const el = document.createElement('div');
    el.className = 'debate-card';
    el.innerHTML = `
      <div class="debate-card-text">${card.text}</div>
      <div class="debate-card-actions">
        <button class="mini-chip-btn ${placement === 'pro' ? 'active-pro' : ''}" data-side="pro">보호</button>
        <button class="mini-chip-btn ${placement === 'con' ? 'active-con' : ''}" data-side="con">자유</button>
      </div>
    `;
    el.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const side = btn.dataset.side;
        if (state.debatePlacements[card.id] === side) {
          delete state.debatePlacements[card.id];
        } else {
          state.debatePlacements[card.id] = side;
        }
        saveState();
        renderDebate();
      });
    });
    grid.appendChild(el);
  });

  updateScaleVisual();

  const opinionInput = document.getElementById('debateOpinionInput');
  opinionInput.value = state.debateOpinion;
  opinionInput.oninput = (e) => {
    state.debateOpinion = e.target.value;
    state.debateSaved = false;
    document.getElementById('debateSaveHint').textContent = '';
    saveState();
  };

  document.getElementById('saveDebateBtn').onclick = () => {
    state.debateOpinion = opinionInput.value;
    state.debateSaved = true;
    document.getElementById('debateSaveHint').textContent = '나의 생각이 활동지에 저장되었어요!';
    saveState();
  };
}

function updateScaleVisual() {
  const values = Object.values(state.debatePlacements);
  const proCount = values.filter((v) => v === 'pro').length;
  const conCount = values.filter((v) => v === 'con').length;

  document.getElementById('proScore').textContent = `${proCount}개`;
  document.getElementById('conScore').textContent = `${conCount}개`;

  const diff = conCount - proCount; // 양수면 오른쪽(자유)으로 기울임
  const angle = Math.max(-10, Math.min(10, diff * 3.2));
  document.getElementById('scaleBeam').style.transform = `rotate(${angle}deg)`;

  const statusEl = document.getElementById('scaleStatus');
  if (proCount === 0 && conCount === 0) {
    statusEl.textContent = '카드를 선택해 양쪽 접시에 올려보세요.';
  } else if (proCount > conCount) {
    statusEl.textContent = '현재는 동물을 보호하고 배우는 역할에 더 무게가 실렸어요.';
  } else if (conCount > proCount) {
    statusEl.textContent = '현재는 동물의 야생성과 자유에 더 무게가 실렸어요.';
  } else {
    statusEl.textContent = '보호와 자유 두 가치가 팽팽하게 균형을 이루고 있어요!';
  }
}

// TAB 4: 나만의 갈라파고스
function renderGalapagos() {
  const themeWrap = document.getElementById('islandThemeChips');
  themeWrap.innerHTML = '';
  ISLAND_THEMES.forEach((t) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `choice-chip ${state.galapagos.theme === t.id ? 'active' : ''}`;
    btn.textContent = t.label;
    btn.addEventListener('click', () => {
      state.galapagos.theme = t.id;
      saveState();
      renderGalapagos();
    });
    themeWrap.appendChild(btn);
  });

  const freedomWrap = document.getElementById('freedomChips');
  freedomWrap.innerHTML = '';
  FREEDOM_OPTIONS.forEach((item) => {
    const selected = state.galapagos.freedoms.includes(item);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `choice-chip ${selected ? 'active' : ''}`;
    btn.textContent = item;
    btn.addEventListener('click', () => {
      if (selected) {
        state.galapagos.freedoms = state.galapagos.freedoms.filter((f) => f !== item);
      } else if (state.galapagos.freedoms.length < 3) {
        state.galapagos.freedoms.push(item);
      }
      saveState();
      renderGalapagos();
    });
    freedomWrap.appendChild(btn);
  });

  const islandNameInput = document.getElementById('islandNameInput');
  const letterInput = document.getElementById('letterToHarrietInput');
  islandNameInput.value = state.galapagos.islandName;
  letterInput.value = state.galapagos.letter;

  islandNameInput.oninput = (e) => {
    state.galapagos.islandName = e.target.value;
    saveState();
    updatePostcardPreview();
  };

  letterInput.oninput = (e) => {
    state.galapagos.letter = e.target.value;
    saveState();
    updatePostcardPreview();
  };

  document.getElementById('saveGalapagosBtn').onclick = () => {
    state.galapagos.saved = true;
    saveState();
    alert('나만의 갈라파고스 엽서가 완성되었어요! [나의 활동지] 탭에서 확인해 보세요.');
  };

  updatePostcardPreview();
}

function updatePostcardPreview() {
  const postcard = document.getElementById('postcardPreview');
  const themeObj = ISLAND_THEMES.find((t) => t.id === state.galapagos.theme) || ISLAND_THEMES[0];

  postcard.className = `postcard theme-${themeObj.id}`;
  document.getElementById('postcardArt').textContent = themeObj.art;
  document.getElementById('previewIslandName').textContent =
    state.galapagos.islandName.trim() || '나만의 갈라파고스';

  const freedomsWrap = document.getElementById('previewFreedoms');
  if (state.galapagos.freedoms.length > 0) {
    freedomsWrap.innerHTML = state.galapagos.freedoms.map((f) => `<span># ${f}</span>`).join('');
  } else {
    freedomsWrap.innerHTML = '<span>자유를 선택해 주세요</span>';
  }

  document.getElementById('previewLetter').textContent =
    state.galapagos.letter.trim() || '해리엇에게 전하고 싶은 따뜻한 마음을 왼쪽에 적어 보세요.';

  const author = state.studentName.trim() ? `${state.studentName.trim()} 드림` : '탐험가 드림';
  document.getElementById('previewAuthor').textContent = author;
}

// TAB 5: 나의 독후 활동지
function renderReport() {
  const name = state.studentName.trim() || '이름 미입력';
  document.getElementById('certStudentName').textContent = name;
  document.getElementById('certDate').textContent = new Date().toLocaleDateString('ko-KR');

  const { timelineDone, empathyDone, debateDone, galapagosDone } = getCompletionStatus();

  const stamps = [
    { label: '1. 175년의 여정', done: timelineDone },
    { label: '2. 속마음 체험', done: empathyDone },
    { label: '3. 동물원 생각 저울', done: debateDone },
    { label: '4. 나만의 갈라파고스', done: galapagosDone }
  ];
  document.getElementById('certStampsRow').innerHTML = stamps
    .map((s) => `<span class="stamp-pill ${s.done ? 'earned' : ''}">${s.done ? '🏅 ' : '○ '}${s.label}</span>`)
    .join('');

  // 1. Timeline summary
  const answeredEras = Object.keys(state.eraAnswers).length;
  const clearedGames = Object.keys(state.minigameClears || {}).length;
  document.getElementById('certTimelineSummary').textContent =
    answeredEras > 0 || clearedGames > 0
      ? `총 ${ERA_DATA.length}개 장면 중 ${answeredEras}개 생각 질문 완료 · 섹터 미니게임 ${clearedGames}/${ERA_DATA.length}개 클리어!`
      : '아직 타임라인 활동을 완료하지 않았습니다.';

  // 2. Empathy summary
  const empathyCount = Object.keys(state.empathyAnswers).length;
  document.getElementById('certEmpathySummary').textContent =
    empathyCount > 0
      ? `${EMPATHY_SCENARIOS.length}명의 인물 중 ${empathyCount}명의 입장이 되어 그들의 아픔과 선택에 공감해 보았습니다.`
      : '아직 속마음 체험을 완료하지 않았습니다.';

  // 3. Debate summary
  const values = Object.values(state.debatePlacements);
  const proCount = values.filter((v) => v === 'pro').length;
  const conCount = values.filter((v) => v === 'con').length;
  const debateBox = document.getElementById('certDebateSummary');
  if (proCount + conCount > 0 || state.debateOpinion.trim()) {
    debateBox.innerHTML = `
      <p style="margin-bottom:6px;"><strong>저울 결과:</strong> 보호(찬성) ${proCount}개 vs 야생과 자유(반대) ${conCount}개</p>
      <p><strong>나의 생각:</strong> ${escapeHtml(state.debateOpinion.trim() || '아직 작성되지 않았습니다.')}</p>
    `;
  } else {
    debateBox.textContent = '아직 생각 저울 활동을 완료하지 않았습니다.';
  }

  // 4. Galapagos summary
  const galBox = document.getElementById('certGalapagosSummary');
  if (state.galapagos.islandName.trim() || state.galapagos.letter.trim() || state.galapagos.freedoms.length > 0) {
    const islandTitle = state.galapagos.islandName.trim() || '나만의 갈라파고스';
    const freedomsText = state.galapagos.freedoms.join(', ') || '선택 안 함';
    galBox.innerHTML = `
      <p style="margin-bottom:6px;"><strong>내 섬의 이름:</strong> ${escapeHtml(islandTitle)} (${escapeHtml(freedomsText)})</p>
      <p><strong>해리엇에게 보내는 편지:</strong> ${escapeHtml(state.galapagos.letter.trim() || '작성 중')}</p>
    `;
  } else {
    galBox.textContent = '아직 나만의 갈라파고스를 완성하지 않았습니다.';
  }

  document.getElementById('printReportBtn').onclick = () => window.print();
  document.getElementById('copyReportBtn').onclick = copyReportText;
}

function copyReportText() {
  const name = state.studentName.trim() || '탐험가';
  const values = Object.values(state.debatePlacements);
  const proCount = values.filter((v) => v === 'pro').length;
  const conCount = values.filter((v) => v === 'con').length;

  const text = [
    `[《해리엇》 독후 체험 활동지 - ${name}]`,
    `1. 175년의 여정: ${Object.keys(state.eraAnswers).length}/${ERA_DATA.length} 장면 완료`,
    `2. 속마음 체험: ${Object.keys(state.empathyAnswers).length}/${EMPATHY_SCENARIOS.length} 인물 완료`,
    `3. 동물원 생각 저울: 보호 ${proCount}개 / 자유 ${conCount}개`,
    `   - 나의 생각: ${state.debateOpinion.trim() || '(미작성)'}`,
    `4. 나만의 갈라파고스: ${state.galapagos.islandName.trim() || '나만의 갈라파고스'}`,
    `   - 자유: ${state.galapagos.freedoms.join(', ') || '(미선택)'}`,
    `   - 해리엇에게: ${state.galapagos.letter.trim() || '(미작성)'}`
  ].join('\n');

  navigator.clipboard?.writeText(text).then(
    () => alert('활동지 내용이 클립보드에 복사되었어요!'),
    () => alert('복사에 실패했어요. 인쇄 / PDF 저장 버튼을 이용해 주세요.')
  );
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// ============================================================
// 섹터별 미니게임 5종 엔진 (크롬북 방향키 + 터치 D-pad 지원)
// ============================================================

const SECTOR_MINIGAMES = [
  {
    title: '선인장 열매 모으기 🍐',
    shortDesc: '방향키(↑↓←→)로 바위를 피해 달콤한 선인장 열매 5개를 모아보세요!',
    rule: '화산 바위(🪨)를 피해 어린 해리엇(🐢)을 움직여 선인장 열매(🍐) 5개를 먹으면 성공입니다.',
    winMsg: '어린 해리엇은 따스한 갈라파고스 햇살 아래에서 마음껏 열매를 먹으며 자유롭게 자랐어요!'
  },
  {
    title: '비글호 파도 균형 잡기 ⛵',
    shortDesc: '거친 파도에 배가 흔들려요! 좌우 방향키(← →)로 10초 동안 중심을 잡아보세요.',
    rule: '파도가 해리엇을 왼쪽·오른쪽으로 밀어냅니다. ← → 키로 갑판 밖(파란 바다)으로 밀려나지 않게 10초 버티세요!',
    winMsg: '거친 바다와 흔들리는 비글호 위에서도 해리엇은 묵묵히 버텨내며 긴 여정을 시작했어요.'
  },
  {
    title: '175년의 사계절 나뭇잎 받기 🍃',
    shortDesc: '좌우 방향키(← →)로 떨어지는 싱싱한 잎과 꽃 6개를 받고 돌멩이는 피하세요!',
    rule: '하늘에서 떨어지는 나뭇잎(🍃)과 꽃(🌼)은 받고, 돌멩이(🪨)는 피해서 6점을 모으면 성공입니다.',
    winMsg: '수많은 봄·여름·가을·겨울이 지나가는 동안 해리엇은 생명의 지혜를 차곡차곡 쌓았어요.'
  },
  {
    title: '찰리에게 바나나 전해주기 🍌',
    shortDesc: '순찰 불빛(🔦)을 피해 방향키(↑↓←→)로 아기 원숭이 찰리에게 바나나 3개를 전해주세요!',
    rule: '위아래로 움직이는 순찰 불빛에 닿지 않게 조심하며 오른쪽의 찰리(🐒)에게 3번 도착하세요!',
    winMsg: '해리엇이 건넨 따뜻한 위로 덕분에 겁에 질렸던 찰리도 다시 용기와 웃음을 되찾았어요!'
  },
  {
    title: '달빛 아래 바다로 가는 길 🌊',
    shortDesc: '울타리나 야간 순찰에 닿으면 출발점으로 되돌아갑니다! 별빛 열쇠 2개를 모아 바다로 탈출하세요.',
    rule: '⚠️ 주의: 울타리 벽이나 움직이는 순찰 불빛(🚨)에 조금이라도 부딪히면 처음 위치로 되돌아갑니다! 별빛 열쇠(✨) 2개를 모두 모아 열린 바다 문(🌊)으로 골인하세요.',
    winMsg: '수많은 장애물을 뚫고 드디어 넓고 푸른 바다 앞에 섰어요! 친구들의 응원 속에 해리엇의 오랜 꿈이 이루어집니다.'
  }
];

const mgKeys = new Set();
let mgAnimId = null;
let mgCurrentSector = 0;
let mgSession = null;

function isMinigameOpen() {
  const modal = document.getElementById('minigameModal');
  return modal && !modal.classList.contains('hidden');
}

function initMinigames() {
  const closeBtn = document.getElementById('closeMinigameBtn');
  const retryBtn = document.getElementById('retryMinigameBtn');
  const finishBtn = document.getElementById('finishMinigameBtn');

  closeBtn?.addEventListener('click', closeSectorMinigame);
  finishBtn?.addEventListener('click', closeSectorMinigame);
  retryBtn?.addEventListener('click', () => startMinigameLoop(mgCurrentSector));

  window.addEventListener('keydown', (e) => {
    if (!isMinigameOpen()) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeSectorMinigame();
      return;
    }

    if ((e.key === 'r' || e.key === 'R') && mgSession?.ended) {
      e.preventDefault();
      startMinigameLoop(mgCurrentSector);
      return;
    }

    const map = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
      a: 'left',
      A: 'left',
      d: 'right',
      D: 'right',
      w: 'up',
      W: 'up',
      s: 'down',
      S: 'down'
    };
    if (map[e.key]) {
      e.preventDefault();
      mgKeys.add(map[e.key]);
    }
  });

  window.addEventListener('keyup', (e) => {
    const map = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      ArrowUp: 'up',
      ArrowDown: 'down',
      a: 'left',
      A: 'left',
      d: 'right',
      D: 'right',
      w: 'up',
      W: 'up',
      s: 'down',
      S: 'down'
    };
    if (map[e.key]) mgKeys.delete(map[e.key]);
  });

  document.querySelectorAll('.mg-dpad-btn').forEach((btn) => {
    const dir = btn.dataset.mgdir;
    const start = (ev) => {
      ev.preventDefault();
      mgKeys.add(dir);
    };
    const stop = () => mgKeys.delete(dir);
    btn.addEventListener('mousedown', start);
    btn.addEventListener('touchstart', start, { passive: false });
    btn.addEventListener('mouseup', stop);
    btn.addEventListener('mouseleave', stop);
    btn.addEventListener('touchend', stop);
  });
}

function openSectorMinigame(sectorIdx) {
  mgCurrentSector = sectorIdx;
  activeKeys.clear();
  mgKeys.clear();

  const meta = SECTOR_MINIGAMES[sectorIdx];
  document.getElementById('mgModalSectorTag').textContent = `섹터 ${sectorIdx + 1} · ${ERA_DATA[sectorIdx].shortLabel}`;
  document.getElementById('mgModalTitle').textContent = meta.title;
  document.getElementById('mgModalRule').textContent = meta.rule;
  document.getElementById('minigameModal').classList.remove('hidden');

  startMinigameLoop(sectorIdx);
}

function closeSectorMinigame() {
  if (mgAnimId) cancelAnimationFrame(mgAnimId);
  mgAnimId = null;
  mgKeys.clear();
  document.getElementById('minigameModal').classList.add('hidden');
  renderTimeline();
}

function finishMinigame(won, customFailMsg) {
  if (!mgSession || mgSession.ended) return;
  mgSession.ended = true;
  const meta = SECTOR_MINIGAMES[mgCurrentSector];

  if (won) {
    if (!state.minigameClears) state.minigameClears = {};
    state.minigameClears[mgCurrentSector] = true;
    saveState();
  }

  document.getElementById('mgResultEmoji').textContent = won ? '🏅' : '🐢';
  document.getElementById('mgResultTitle').textContent = won ? '미니게임 클리어!' : '아쉬워요! 다시 해볼까요?';
  document.getElementById('mgResultMessage').textContent = won
    ? meta.winMsg
    : customFailMsg || '조금만 더 침착하게 방향키를 움직이면 성공할 수 있어요!';
  document.getElementById('mgResultOverlay').classList.remove('hidden');
}

function startMinigameLoop(sectorIdx) {
  if (mgAnimId) cancelAnimationFrame(mgAnimId);
  mgKeys.clear();
  document.getElementById('mgResultOverlay').classList.add('hidden');

  const canvas = document.getElementById('minigameCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  mgSession = createSectorGameState(sectorIdx, W, H);
  let last = performance.now();

  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    if (!mgSession.ended) {
      updateSectorGame(sectorIdx, mgSession, dt, W, H);
    }
    drawSectorGame(ctx, sectorIdx, mgSession, W, H);

    if (isMinigameOpen()) {
      mgAnimId = requestAnimationFrame(loop);
    }
  }
  mgAnimId = requestAnimationFrame(loop);
}

function createSectorGameState(idx, W, H) {
  if (idx === 0) {
    // 선인장 열매 모으기
    const rocks = [
      { x: 180, y: 105, r: 22 },
      { x: 350, y: 195, r: 24 },
      { x: 290, y: 85, r: 20 }
    ];
    const fruits = [
      { x: 110, y: 70, taken: false },
      { x: 460, y: 75, taken: false },
      { x: 245, y: 165, taken: false },
      { x: 130, y: 235, taken: false },
      { x: 475, y: 235, taken: false }
    ];
    return { p: { x: 60, y: 150 }, rocks, fruits, score: 0, time: 25, ended: false };
  }
  if (idx === 1) {
    // 비글호 파도 균형 잡기
    return { x: W / 2, vx: 0, wavePhase: 0, survived: 0, targetTime: 10, ended: false };
  }
  if (idx === 2) {
    // 사계절 나뭇잎 받기
    return { px: W / 2, items: [], spawnTimer: 0, score: 0, target: 6, ended: false };
  }
  if (idx === 3) {
    // 찰리에게 바나나 전해주기
    return {
      p: { x: 60, y: H / 2 },
      lights: [
        { x: 210, y: 70, vy: 135, r: 36 },
        { x: 360, y: 220, vy: -155, r: 36 }
      ],
      delivered: 0,
      target: 3,
      ended: false
    };
  }
  // idx === 4: 달빛 아래 바다로 가는 길 (고난도 미로 + 순찰 + 충돌 시 초기화)
  return {
    p: { x: 42, y: H / 2 },
    walls: [
      { x: 102, y: 0, w: 18, h: 214 },
      { x: 212, y: 86, w: 18, h: 214 },
      { x: 322, y: 0, w: 18, h: 214 },
      { x: 430, y: 86, w: 18, h: 214 }
    ],
    patrols: [
      { x: 166, y: 75, vy: 120, r: 17 },
      { x: 385, y: 225, vy: -135, r: 17 }
    ],
    stars: [
      { x: 166, y: 48, taken: false },
      { x: 385, y: 252, taken: false }
    ],
    bumps: 0,
    flashTimer: 0,
    noticeText: '',
    ended: false
  };
}

function updateSectorGame(idx, s, dt, W, H) {
  const hudScore = document.getElementById('mgHudScore');
  const hudTimer = document.getElementById('mgHudTimer');

  let dx = 0;
  let dy = 0;
  if (mgKeys.has('left')) dx -= 1;
  if (mgKeys.has('right')) dx += 1;
  if (mgKeys.has('up')) dy -= 1;
  if (mgKeys.has('down')) dy += 1;

  if (idx === 0) {
    const speed = 175;
    const len = Math.hypot(dx, dy) || 1;
    const nx = Math.max(24, Math.min(W - 24, s.p.x + (dx / len) * speed * dt));
    const ny = Math.max(24, Math.min(H - 24, s.p.y + (dy / len) * speed * dt));

    const hitRock = s.rocks.some((rk) => Math.hypot(nx - rk.x, ny - rk.y) < rk.r + 16);
    if (!hitRock) {
      s.p.x = nx;
      s.p.y = ny;
    }

    s.fruits.forEach((f) => {
      if (!f.taken && Math.hypot(s.p.x - f.x, s.p.y - f.y) < 28) {
        f.taken = true;
        s.score += 1;
      }
    });

    s.time = Math.max(0, s.time - dt);
    hudScore.textContent = `${s.score} / 5 열매`;
    hudTimer.textContent = `${s.time.toFixed(1)}초`;

    if (s.score >= 5) finishMinigame(true);
    else if (s.time <= 0) finishMinigame(false, '시간이 다 되었어요! 바위를 돌아 열매 5개를 모아보세요.');
  } else if (idx === 1) {
    s.wavePhase += dt * 2.3;
    const wavePush = Math.sin(s.wavePhase) * 155 + Math.cos(s.wavePhase * 1.7) * 65;
    s.vx = wavePush + dx * 220;
    s.x += s.vx * dt;
    s.survived += dt;

    hudScore.textContent = '갑판 위 유지 중';
    hudTimer.textContent = `${Math.min(s.targetTime, s.survived).toFixed(1)} / 10.0초`;

    if (s.x < 105 || s.x > W - 105) {
      finishMinigame(false, '앗, 거친 파도에 갑판 가장자리로 밀려났어요! 반대 방향키로 균형을 잡아보세요.');
    } else if (s.survived >= s.targetTime) {
      finishMinigame(true);
    }
  } else if (idx === 2) {
    s.px = Math.max(36, Math.min(W - 36, s.px + dx * 240 * dt));
    s.spawnTimer -= dt;
    if (s.spawnTimer <= 0) {
      s.spawnTimer = 0.55;
      const bad = Math.random() < 0.28;
      s.items.push({
        x: 40 + Math.random() * (W - 80),
        y: -15,
        vy: 115 + Math.random() * 65,
        bad,
        icon: bad ? '🪨' : Math.random() < 0.5 ? '🍃' : '🌼'
      });
    }

    s.items.forEach((it) => {
      it.y += it.vy * dt;
      if (!it.done && Math.hypot(it.x - s.px, it.y - (H - 38)) < 30) {
        it.done = true;
        s.score = it.bad ? Math.max(0, s.score - 1) : s.score + 1;
      }
    });
    s.items = s.items.filter((it) => !it.done && it.y < H + 30);

    hudScore.textContent = `${s.score} / ${s.target}개`;
    hudTimer.textContent = '돌멩이 주의!';

    if (s.score >= s.target) finishMinigame(true);
  } else if (idx === 3) {
    const speed = 175;
    const len = Math.hypot(dx, dy) || 1;
    s.p.x = Math.max(30, Math.min(W - 30, s.p.x + (dx / len) * speed * dt));
    s.p.y = Math.max(30, Math.min(H - 30, s.p.y + (dy / len) * speed * dt));

    s.lights.forEach((l) => {
      l.y += l.vy * dt;
      if (l.y < 48 || l.y > H - 48) l.vy *= -1;
      if (Math.hypot(s.p.x - l.x, s.p.y - l.y) < l.r + 14) {
        s.p.x = 55;
        s.p.y = H / 2;
      }
    });

    if (Math.hypot(s.p.x - (W - 58), s.p.y - H / 2) < 34) {
      s.delivered += 1;
      s.p.x = 55;
      s.p.y = H / 2;
    }

    hudScore.textContent = `바나나 ${s.delivered} / ${s.target}개 전달`;
    hudTimer.textContent = '불빛을 피하세요!';
    if (s.delivered >= s.target) finishMinigame(true);
  } else if (idx === 4) {
    const speed = 165;
    const len = Math.hypot(dx, dy) || 1;
    s.p.x = Math.max(22, Math.min(W - 22, s.p.x + (dx / len) * speed * dt));
    s.p.y = Math.max(22, Math.min(H - 22, s.p.y + (dy / len) * speed * dt));

    if (s.flashTimer > 0) s.flashTimer = Math.max(0, s.flashTimer - dt);

    // 순찰 장애물 이동
    s.patrols.forEach((pt) => {
      pt.y += pt.vy * dt;
      if (pt.y < 42 || pt.y > H - 42) pt.vy *= -1;
    });

    const resetToStart = (reason) => {
      s.p.x = 42;
      s.p.y = H / 2;
      s.stars.forEach((st) => {
        st.taken = false;
      });
      s.bumps += 1;
      s.flashTimer = 0.65;
      s.noticeText = reason;
    };

    // 울타리 벽 충돌 검사 (닿으면 출발점 복귀!)
    const hitWall = s.walls.some(
      (w) => s.p.x + 12 > w.x && s.p.x - 12 < w.x + w.w && s.p.y + 12 > w.y && s.p.y - 12 < w.y + w.h
    );
    if (hitWall) {
      resetToStart('앗! 울타리에 부딪혀 처음으로 되돌아갔어요!');
    }

    // 야간 순찰 충돌 검사
    const hitPatrol = s.patrols.some((pt) => Math.hypot(s.p.x - pt.x, s.p.y - pt.y) < pt.r + 11);
    if (hitPatrol) {
      resetToStart('순찰 불빛에 들켜 출발점으로 되돌아갔어요!');
    }

    // 별빛 열쇠 획득
    s.stars.forEach((st) => {
      if (!st.taken && Math.hypot(s.p.x - st.x, s.p.y - st.y) < 24) {
        st.taken = true;
      }
    });

    const starCount = s.stars.filter((st) => st.taken).length;
    const allStars = starCount === s.stars.length;

    hudScore.textContent = `별빛 열쇠 ${starCount} / ${s.stars.length}`;
    hudTimer.textContent = allStars ? `바다 문 열림! (충돌 ${s.bumps}회)` : `울타리·순찰 주의 (충돌 ${s.bumps}회)`;

    // 오른쪽 바다 문 도달 검사
    if (s.p.x >= W - 62) {
      if (allStars) {
        finishMinigame(true);
      } else {
        s.p.x = W - 70;
        s.noticeText = '별빛 열쇠(✨) 2개를 먼저 모두 모아야 바다 문이 열려요!';
        s.flashTimer = 0.45;
      }
    }
  }
}

function drawSectorGame(ctx, idx, s, W, H) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (idx === 0) {
    ctx.fillStyle = '#f4ead2';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#cfe8e0';
    ctx.fillRect(0, 0, W, 32);

    s.rocks.forEach((rk) => {
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, rk.r, 0, Math.PI * 2);
      ctx.fillStyle = '#c8bca6';
      ctx.fill();
      ctx.font = '26px sans-serif';
      ctx.fillText('🪨', rk.x, rk.y);
    });

    s.fruits.forEach((f) => {
      if (!f.taken) {
        ctx.font = '26px sans-serif';
        ctx.fillText('🍐', f.x, f.y);
      }
    });

    ctx.font = '32px sans-serif';
    ctx.fillText('🐢', s.p.x, s.p.y);
  } else if (idx === 1) {
    ctx.fillStyle = '#1d5b79';
    ctx.fillRect(0, 0, W, H);

    // 갑판 영역
    ctx.fillStyle = '#c89b6e';
    ctx.fillRect(105, 55, W - 210, H - 110);
    ctx.strokeStyle = '#7d5634';
    ctx.lineWidth = 4;
    ctx.strokeRect(105, 55, W - 210, H - 110);

    ctx.font = '24px sans-serif';
    ctx.fillText('🌊', 52, H / 2);
    ctx.fillText('🌊', W - 52, H / 2);
    ctx.fillText('⛵', W / 2, 30);

    ctx.font = '36px sans-serif';
    ctx.fillText('🐢', s.x, H / 2);
  } else if (idx === 2) {
    ctx.fillStyle = '#eaf4ef';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#cbe0d4';
    ctx.fillRect(0, H - 22, W, 22);

    s.items.forEach((it) => {
      ctx.font = '26px sans-serif';
      ctx.fillText(it.icon, it.x, it.y);
    });

    ctx.font = '34px sans-serif';
    ctx.fillText('🐢', s.px, H - 38);
  } else if (idx === 3) {
    ctx.fillStyle = '#263545';
    ctx.fillRect(0, 0, W, H);

    s.lights.forEach((l) => {
      ctx.beginPath();
      ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 232, 133, 0.35)';
      ctx.fill();
      ctx.font = '22px sans-serif';
      ctx.fillText('🔦', l.x, l.y);
    });

    ctx.font = '34px sans-serif';
    ctx.fillText('🐒', W - 52, H / 2);
    ctx.fillText('🐢', s.p.x, s.p.y);
    ctx.font = '18px sans-serif';
    ctx.fillText('🍌', s.p.x + 16, s.p.y - 16);
  } else if (idx === 4) {
    const grad = ctx.createLinearGradient(0, 0, W, 0);
    grad.addColorStop(0, '#1a2639');
    grad.addColorStop(0.82, '#22455d');
    grad.addColorStop(1, '#2687a3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const allStars = s.stars.every((st) => st.taken);

    // 오른쪽 바다 골인 영역 (열쇠 다 모으면 푸르게 열림, 아니면 잠금 표시)
    ctx.fillStyle = allStars ? 'rgba(110, 232, 255, 0.36)' : 'rgba(255, 120, 100, 0.18)';
    ctx.fillRect(W - 62, 0, 62, H);
    ctx.strokeStyle = allStars ? '#7be3ff' : '#e07a5f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W - 62, 0);
    ctx.lineTo(W - 62, H);
    ctx.stroke();

    ctx.font = '26px sans-serif';
    ctx.fillText(allStars ? '🌊' : '🔒', W - 31, 75);
    ctx.fillText('🌊', W - 31, H / 2);
    ctx.fillText(allStars ? '🌊' : '🔒', W - 31, H - 75);

    // 울타리 미로 (닿으면 초기화되므로 테두리 강조)
    s.walls.forEach((w) => {
      ctx.fillStyle = '#9c6644';
      ctx.fillRect(w.x, w.y, w.w, w.h);
      ctx.strokeStyle = '#f4a261';
      ctx.lineWidth = 2;
      ctx.strokeRect(w.x, w.y, w.w, w.h);
    });

    // 별빛 열쇠
    s.stars.forEach((st) => {
      if (!st.taken) {
        ctx.beginPath();
        ctx.arc(st.x, st.y, 18, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 230, 109, 0.25)';
        ctx.fill();
        ctx.font = '24px sans-serif';
        ctx.fillText('✨', st.x, st.y);
      }
    });

    // 움직이는 야간 순찰 장애물
    s.patrols.forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 95, 95, 0.32)';
      ctx.fill();
      ctx.font = '20px sans-serif';
      ctx.fillText('🚨', pt.x, pt.y);
    });

    // 출발점 응원 친구
    ctx.font = '20px sans-serif';
    ctx.fillText('🐒', 28, 32);

    // 플레이어 해리엇
    ctx.font = '28px sans-serif';
    ctx.fillText('🐢', s.p.x, s.p.y);

    // 충돌 시 붉은 플래시 & 안내 문구
    if (s.flashTimer > 0) {
      ctx.fillStyle = `rgba(220, 60, 50, ${(s.flashTimer * 0.38).toFixed(2)})`;
      ctx.fillRect(0, 0, W, H);
      if (s.noticeText) {
        ctx.fillStyle = 'rgba(20, 28, 36, 0.88)';
        ctx.fillRect(W / 2 - 205, 12, 410, 32);
        ctx.fillStyle = '#ffd166';
        ctx.font = 'bold 13px "Noto Sans KR", sans-serif';
        ctx.fillText(s.noticeText, W / 2, 28);
      }
    }
  }
}
