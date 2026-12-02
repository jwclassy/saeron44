(function () {
  'use strict';

  var STORAGE_KEY = 'math_tower_v1';
  var TOTAL_FLOORS = 10;
  var TIME_LIMIT_MS = 10000;

  var DEFAULT_LEADERBOARD = [
    { name: '김주원', score: 1580, elapsedSec: 38.4, cleared: true },
    { name: '타워 기사', score: 1340, elapsedSec: 49.2, cleared: true },
    { name: '번개 암산왕', score: 1120, elapsedSec: 58.0, cleared: true }
  ];

  // ==================== WEB AUDIO ====================
  var TowerSfx = {
    ctx: null,
    muted: false,
    ensure: function () {
      if (this.muted) return null;
      try {
        if (!this.ctx) {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return null;
          this.ctx = new Ctx();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return this.ctx;
      } catch (e) { return null; }
    },
    tone: function (freq, dur, type, delay, vol) {
      var ctx = this.ensure();
      if (!ctx) return;
      try {
        var now = ctx.currentTime + (delay || 0);
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol || 0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + dur);
      } catch (e) {}
    },
    start: function () {
      this.tone(330, 0.14, 'triangle', 0, 0.1);
      this.tone(440, 0.16, 'triangle', 0.08, 0.1);
      this.tone(659.25, 0.26, 'triangle', 0.16, 0.11);
    },
    correct: function () {
      this.tone(587.33, 0.12, 'triangle', 0, 0.11);
      this.tone(880, 0.22, 'sine', 0.08, 0.11);
    },
    wrong: function () {
      this.tone(210, 0.15, 'sawtooth', 0, 0.07);
      this.tone(175, 0.18, 'sawtooth', 0.09, 0.06);
    },
    tick: function () {
      this.tone(920, 0.045, 'square', 0, 0.04);
    },
    step: function () {
      this.tone(440, 0.1, 'triangle', 0, 0.09);
      this.tone(554.37, 0.14, 'triangle', 0.09, 0.09);
    },
    timeout: function () {
      this.tone(320, 0.18, 'sawtooth', 0, 0.08);
      this.tone(220, 0.22, 'sawtooth', 0.14, 0.08);
      this.tone(150, 0.35, 'sawtooth', 0.28, 0.08);
    },
    victory: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      for (var i = 0; i < notes.length; i++) {
        this.tone(notes[i], 0.28, 'triangle', i * 0.09, 0.11);
      }
    }
  };

  // ==================== 4TH-GRADE RANDOM QUESTION GENERATOR ====================
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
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

  function buildChoices(correctStr, candList) {
    var seen = {};
    seen[String(correctStr)] = true;
    var wrongs = [];
    for (var i = 0; i < candList.length; i++) {
      var s = String(candList[i]);
      if (!seen[s]) {
        seen[s] = true;
        wrongs.push(s);
        if (wrongs.length === 3) break;
      }
    }
    var step = 1;
    while (wrongs.length < 3) {
      var fallback = String((Number(correctStr) || 10) + step);
      if (!seen[fallback]) {
        seen[fallback] = true;
        wrongs.push(fallback);
      }
      step++;
    }
    var combined = shuffle([String(correctStr)].concat(wrongs));
    return {
      choices: combined,
      ans: combined.indexOf(String(correctStr))
    };
  }

  function qLargeNumbers() {
    var mode = randInt(0, 1);
    if (mode === 0) {
      var a = randInt(2, 9);
      var b = randInt(1, 9);
      var ans = a * 10000 + b * 1000;
      var c = buildChoices(ans.toLocaleString(), [
        (a * 10000 + b * 100).toLocaleString(),
        (a * 1000 + b * 100).toLocaleString(),
        ((a + b) * 10000).toLocaleString()
      ]);
      return {
        category: '4학년 · 큰 수',
        text: '10000이 ' + a + '개, 1000이 ' + b + '개인 수는 얼마일까요?',
        choices: c.choices,
        ans: c.ans,
        hint: '만의 자리에 ' + a + ', 천의 자리에 ' + b + '을(를) 넣어 보세요!'
      };
    }
    var man = randInt(3, 8);
    var ch = randInt(2, 9);
    var numStr = man + '' + ch + '0000';
    var ans2 = (ch * 10000).toLocaleString();
    var c2 = buildChoices(ans2, [
      (ch * 1000).toLocaleString(),
      (ch * 100000).toLocaleString(),
      (man * 10000).toLocaleString()
    ]);
    return {
      category: '4학년 · 큰 수',
      text: numStr + '에서 숫자 ' + ch + '이(가) 나타내는 값은 얼마일까요?',
      choices: c2.choices,
      ans: c2.ans,
      hint: '일, 십, 백, 천, 만 자리를 오른쪽부터 세어 보세요!'
    };
  }

  function qMultiplication() {
    var pairs = [
      [24, 3], [15, 6], [18, 4], [25, 4], [32, 3],
      [14, 5], [16, 5], [120, 4], [150, 3], [30, 40],
      [20, 50], [40, 30], [13, 4], [21, 5]
    ];
    var p = pairs[randInt(0, pairs.length - 1)];
    var ans = p[0] * p[1];
    var c = buildChoices(ans, [ans + 10, ans - 10, ans + p[0], ans + 20]);
    return {
      category: '4학년 · 곱셈',
      text: p[0] + ' × ' + p[1] + ' = ?',
      choices: c.choices,
      ans: c.ans,
      hint: '일의 자리와 십의 자리를 나누어 곱한 뒤 더해 보세요!'
    };
  }

  function qDivision() {
    var divisors = [3, 4, 5, 6, 7, 8, 9];
    var d = divisors[randInt(0, divisors.length - 1)];
    var q = randInt(11, 25);
    if (randInt(0, 1) === 1) q = randInt(2, 8) * 10;
    var dividend = d * q;
    var c = buildChoices(q, [q + 2, q - 2, q + 10, q + 1]);
    return {
      category: '4학년 · 나눗셈',
      text: dividend + ' ÷ ' + d + ' = ?',
      choices: c.choices,
      ans: c.ans,
      hint: d + '에 무엇을 곱하면 ' + dividend + '이(가) 되는지 생각해 보세요!'
    };
  }

  function qAngles() {
    var kind = randInt(0, 2);
    if (kind === 0) {
      var a = randInt(30, 75);
      var b = randInt(35, 70);
      var ans = 180 - a - b;
      var c = buildChoices(ans + '°', [(ans + 10) + '°', (ans - 10) + '°', (360 - a - b) + '°']);
      return {
        category: '4학년 · 각도',
        text: '삼각형의 두 각이 ' + a + '°, ' + b + '°일 때 나머지 한 각은?',
        choices: c.choices,
        ans: c.ans,
        hint: '삼각형의 세 각의 합은 항상 180°입니다!'
      };
    }
    if (kind === 1) {
      var a2 = 90;
      var b2 = 90;
      var c2Val = randInt(60, 115);
      var ans2 = 360 - a2 - b2 - c2Val;
      var c2 = buildChoices(ans2 + '°', [(180 - c2Val + 20) + '°', (ans2 + 15) + '°', (ans2 - 10) + '°']);
      return {
        category: '4학년 · 각도',
        text: '사각형의 세 각이 90°, 90°, ' + c2Val + '°일 때 나머지 한 각은?',
        choices: c2.choices,
        ans: c2.ans,
        hint: '사각형 네 각의 합은 항상 360°입니다!'
      };
    }
    var pool = [
      { q: '직각보다 작고 0°보다 큰 각을 무엇이라고 할까요?', a: '예각', w: ['둔각', '평각', '직각'], h: '뾰족하고 예리한 각이에요!' },
      { q: '직각보다 크고 180°보다 작은 각을 무엇이라고 할까요?', a: '둔각', w: ['예각', '직각', '평각'], h: '90°보다 넓게 벌어진 각이에요!' },
      { q: '정삼각형의 한 각의 크기는 몇 도일까요?', a: '60°', w: ['45°', '90°', '120°'], h: '180°를 똑같이 3으로 나누어 보세요!' }
    ];
    var pick = pool[randInt(0, pool.length - 1)];
    var c3 = buildChoices(pick.a, pick.w);
    return {
      category: '4학년 · 각도',
      text: pick.q,
      choices: c3.choices,
      ans: c3.ans,
      hint: pick.h
    };
  }

  function qFractions() {
    var denomPool = [5, 6, 7, 8, 9];
    var d = denomPool[randInt(0, denomPool.length - 1)];
    if (randInt(0, 1) === 0) {
      var n1 = randInt(1, d - 2);
      var n2 = randInt(1, d - n1);
      var sum = n1 + n2;
      var ans = sum === d ? '1 (또는 ' + d + '/' + d + ')' : (sum + '/' + d);
      var c = buildChoices(ans, [
        ((sum + 1) + '/' + d),
        ((sum - 1 || 1) + '/' + d),
        (sum + '/' + (d * 2))
      ]);
      return {
        category: '4학년 · 분수',
        text: n1 + '/' + d + ' + ' + n2 + '/' + d + ' = ?',
        choices: c.choices,
        ans: c.ans,
        hint: '분모는 그대로 ' + d + '을 쓰고, 분자끼리만 더하세요!'
      };
    }
    var sub = randInt(1, d - 1);
    var rem = d - sub;
    var c2 = buildChoices(rem + '/' + d, [
      ((rem + 1) + '/' + d),
      ((Math.max(1, rem - 1)) + '/' + d),
      (sub + '/' + d)
    ]);
    return {
      category: '4학년 · 분수',
      text: '1 − ' + sub + '/' + d + ' = ?',
      choices: c2.choices,
      ans: c2.ans,
      hint: '1은 ' + d + '/' + d + '과 같습니다!'
    };
  }

  function qDecimals() {
    if (randInt(0, 1) === 0) {
      var a = randInt(3, 18);
      var b = randInt(2, 16);
      var ans = ((a + b) / 10).toFixed(1);
      var c = buildChoices(ans, [
        ((a + b + 2) / 10).toFixed(1),
        ((Math.max(1, a + b - 2)) / 10).toFixed(1),
        ((a + b + 10) / 10).toFixed(1)
      ]);
      return {
        category: '4학년 · 소수',
        text: (a / 10).toFixed(1) + ' + ' + (b / 10).toFixed(1) + ' = ?',
        choices: c.choices,
        ans: c.ans,
        hint: '소수점을 맞춰 세로로 더해보세요!'
      };
    }
    var big = randInt(14, 32);
    var small = randInt(4, big - 2);
    var diff = ((big - small) / 10).toFixed(1);
    var c2 = buildChoices(diff, [
      ((big - small + 2) / 10).toFixed(1),
      ((Math.max(1, big - small - 2)) / 10).toFixed(1),
      ((big - small + 10) / 10).toFixed(1)
    ]);
    return {
      category: '4학년 · 소수',
      text: (big / 10).toFixed(1) + ' − ' + (small / 10).toFixed(1) + ' = ?',
      choices: c2.choices,
      ans: c2.ans,
      hint: '0.1이 몇 개인지 생각하며 빼보세요!'
    };
  }

  function qPatterns() {
    if (randInt(0, 1) === 0) {
      var start = randInt(2, 9);
      var diff = randInt(3, 7);
      var seq = [start, start + diff, start + diff * 2, start + diff * 3];
      var ans = start + diff * 4;
      var c = buildChoices(ans, [ans + diff, ans - 1, ans + 2]);
      return {
        category: '4학년 · 규칙 찾기',
        text: seq.join(', ') + ', ( ? ) — 알맞은 수는?',
        choices: c.choices,
        ans: c.ans,
        hint: '앞 수에서 얼마씩 계속 커지고 있나요?'
      };
    }
    var base = randInt(2, 3);
    var mul = randInt(2, 3);
    var seq2 = [base, base * mul, base * mul * mul];
    var ans2 = base * mul * mul * mul;
    var c2 = buildChoices(ans2, [ans2 + mul, seq2[2] + mul, ans2 - 2]);
    return {
      category: '4학년 · 규칙 찾기',
      text: seq2.join(', ') + ', ( ? ) — 알맞은 수는?',
      choices: c2.choices,
      ans: c2.ans,
      hint: '몇 배씩 커지는지 살펴보세요!'
    };
  }

  function qShapes() {
    var bank = [
      { q: '네 변의 길이가 모두 같은 사각형은 무엇일까요?', a: '마름모', w: ['사다리꼴', '평행사변형', '삼각형'], h: '네 변의 길이가 똑같이 마주 보는 도형이에요!' },
      { q: '두 변의 길이가 같은 삼각형의 이름은 무엇일까요?', a: '이등변삼각형', w: ['정삼각형', '직각삼각형', '둔각삼각형'], h: '두 개의 변이 같다는 뜻이에요!' },
      { q: '마주 보는 두 쌍의 변이 서로 평행한 사각형은?', a: '평행사변형', w: ['사다리꼴', '이등변삼각형', '오각형'], h: '평행이 두 쌍 들어가는 이름이에요!' }
    ];
    var p = bank[randInt(0, bank.length - 1)];
    var c = buildChoices(p.a, p.w);
    return {
      category: '4학년 · 다각형',
      text: p.q,
      choices: c.choices,
      ans: c.ans,
      hint: p.h
    };
  }

  function generate10Questions() {
    var builders = [
      qLargeNumbers,
      qMultiplication,
      qDivision,
      qAngles,
      qFractions,
      qDecimals,
      qPatterns,
      qShapes,
      qMultiplication,
      qDivision
    ];
    var chosen = shuffle(builders);
    var list = [];
    var seenTexts = {};
    for (var i = 0; i < TOTAL_FLOORS; i++) {
      var q = chosen[i]();
      var guard = 0;
      while (seenTexts[q.text] && guard < 8) {
        q = chosen[i]();
        guard++;
      }
      seenTexts[q.text] = true;
      list.push(q);
    }
    return list;
  }

  // ==================== APP STATE ====================
  var state = {
    floor: 1,
    score: 0,
    wrongCount: 0,
    totalElapsedMs: 0,
    questions: [],
    timerInterval: null,
    questionStartTime: 0,
    lastUrgentSec: -1,
    lockedFloor: false,
    leaderboard: DEFAULT_LEADERBOARD.slice()
  };

  function $(id) {
    return document.getElementById(id);
  }

  function loadStorage() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var p = JSON.parse(raw);
      if (Array.isArray(p.leaderboard) && p.leaderboard.length) {
        state.leaderboard = p.leaderboard;
      }
    } catch (e) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        leaderboard: state.leaderboard
      }));
    } catch (e) {}
  }

  function showScreen(screenId) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.add('hidden');
      screens[i].classList.remove('active');
    }
    var target = $(screenId);
    target.classList.remove('hidden');
    target.classList.add('active');

    $('tower-hud').classList.toggle('hidden', screenId === 'screen-start');
    updateHud();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateHud() {
    $('hud-floor').textContent = state.floor > TOTAL_FLOORS
      ? '🌕 옥상 도착!'
      : (state.floor + '층 / ' + TOTAL_FLOORS + '층');
    $('hud-score').textContent = '⭐ ' + state.score + '점';
    $('hud-elapsed').textContent = '⏱️ 총 ' + (state.totalElapsedMs / 1000).toFixed(1) + '초';
  }

  function renderFloorTrack() {
    var track = $('floor-track');
    track.innerHTML = '';
    for (var f = 1; f <= TOTAL_FLOORS; f++) {
      var div = document.createElement('div');
      div.className = 'floor-step' + (f < state.floor ? ' done' : (f === state.floor ? ' current' : ''));
      div.textContent = f < state.floor ? f + 'F ✓' : f + '층';
      track.appendChild(div);
    }
    var topDiv = document.createElement('div');
    topDiv.className = 'floor-step' + (state.floor > TOTAL_FLOORS ? ' current' : '');
    topDiv.textContent = '🌕 옥상';
    track.appendChild(topDiv);
  }

  function stopQuestionTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    $('timer-panel').classList.remove('urgent');
  }

  function startNewGame() {
    stopQuestionTimer();
    TowerSfx.start();
    state.floor = 1;
    state.score = 0;
    state.wrongCount = 0;
    state.totalElapsedMs = 0;
    state.questions = generate10Questions();
    startFloorQuestion();
  }

  function startFloorQuestion() {
    stopQuestionTimer();
    state.lockedFloor = false;
    state.lastUrgentSec = -1;

    var q = state.questions[state.floor - 1];
    showScreen('screen-quiz');
    renderFloorTrack();

    $('quiz-knight-art').innerHTML = MathTowerArt.getImageHtml('knight', '도전자 기사');
    $('question-floor-badge').textContent = state.floor + '층 도전';
    $('question-category').textContent = q.category;
    $('question-text').textContent = q.text;
    $('hint-box').textContent = '💡 힌트: ' + q.hint;
    $('hint-box').classList.add('hidden');

    var fb = $('quiz-feedback');
    fb.textContent = '10초 안에 정답 버튼을 눌러 타워를 돌파하세요!';
    fb.classList.remove('err');

    var grid = $('answer-grid');
    grid.innerHTML = '';
    q.choices.forEach(function (choiceLabel, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ans-btn';
      btn.innerHTML =
        '<span class="ans-tag">답 ' + (idx + 1) + '</span>' +
        '<span>' + escapeHtml(choiceLabel) + '</span>';
      btn.addEventListener('click', function () {
        handleAnswer(idx, btn);
      });
      grid.appendChild(btn);
    });

    state.questionStartTime = Date.now();
    $('timer-fill').style.width = '100%';
    $('timer-text').textContent = '10.0초';

    state.timerInterval = setInterval(function () {
      var spent = Date.now() - state.questionStartTime;
      var leftMs = Math.max(0, TIME_LIMIT_MS - spent);
      var pct = Math.max(0, Math.min(100, (leftMs / TIME_LIMIT_MS) * 100));

      $('timer-fill').style.width = pct.toFixed(1) + '%';
      $('timer-text').textContent = (leftMs / 1000).toFixed(1) + '초';

      if (leftMs <= 3000 && leftMs > 0) {
        $('timer-panel').classList.add('urgent');
        var sec = Math.ceil(leftMs / 1000);
        if (sec !== state.lastUrgentSec) {
          state.lastUrgentSec = sec;
          TowerSfx.tick();
        }
      }

      if (leftMs <= 0) {
        handleTimeout();
      }
    }, 60);
  }

  function handleAnswer(idx, btn) {
    if (state.lockedFloor) return;
    var q = state.questions[state.floor - 1];

    if (idx === q.ans) {
      state.lockedFloor = true;
      var spent = Math.min(TIME_LIMIT_MS, Date.now() - state.questionStartTime);
      stopQuestionTimer();
      state.totalElapsedMs += spent;

      var timeLeftSec = Math.max(0, (TIME_LIMIT_MS - spent) / 1000);
      var earned = 100 + Math.round(timeLeftSec * 10);
      state.score += earned;
      btn.classList.add('correct');
      TowerSfx.correct();
      updateHud();

      setTimeout(function () {
        openClimbScreen(earned);
      }, 260);
    } else {
      state.wrongCount += 1;
      state.score = Math.max(0, state.score - 15);
      btn.classList.remove('wrong');
      void btn.offsetWidth;
      btn.classList.add('wrong');
      TowerSfx.wrong();

      var fb = $('quiz-feedback');
      fb.textContent = '❌ 틀렸어요! 맞출 때까지 넘어갈 수 없어요! (서두르세요!)';
      fb.classList.add('err');
      updateHud();
    }
  }

  function handleTimeout() {
    if (state.lockedFloor) return;
    state.lockedFloor = true;
    stopQuestionTimer();
    TowerSfx.timeout();
    $('timeout-desc').textContent =
      state.floor + '층에서 10초를 넘겼어요! 규칙에 따라 타워 1층 처음으로 돌아갑니다.';
    $('modal-timeout').classList.remove('hidden');
  }

  function openClimbScreen(earned) {
    showScreen('screen-climb');
    $('climb-title').textContent = state.floor + '층 돌파 성공! (+' + earned + '점)';
    $('climb-sub').textContent = state.floor >= TOTAL_FLOORS
      ? '드디어 마지막 10층까지 돌파했어요! [올라가기]를 눌러 옥상으로 가세요!'
      : '빨간 계단을 올라 ' + (state.floor + 1) + '층으로 이동하세요! (' + (TOTAL_FLOORS - state.floor) + '층 남음)';

    $('climb-stairs-art').innerHTML = MathTowerArt.getImageHtml('stairs', '타워 계단');
    var runner = $('climb-knight-runner');
    runner.innerHTML = MathTowerArt.getImageHtml('knight', '계단 오르는 기사');
    runner.classList.remove('stepping');

    var btn = $('btn-climb');
    btn.disabled = false;
    btn.textContent = state.floor >= TOTAL_FLOORS ? '🌕 옥상으로 올라가기!' : '올라가기 ⬆️';
  }

  function handleClimbNext() {
    var btn = $('btn-climb');
    if (btn.disabled) return;
    btn.disabled = true;
    TowerSfx.step();
    $('climb-knight-runner').classList.add('stepping');

    setTimeout(function () {
      state.floor += 1;
      if (state.floor > TOTAL_FLOORS) {
        openRooftopScreen();
      } else {
        startFloorQuestion();
      }
    }, 460);
  }

  function openRooftopScreen() {
    stopQuestionTimer();
    TowerSfx.victory();
    showScreen('screen-rooftop');

    $('rooftop-art').innerHTML = MathTowerArt.getImageHtml('rooftop', '옥상과 보름달');
    $('rooftop-score').textContent = state.score + '점';
    $('rooftop-time').textContent = (state.totalElapsedMs / 1000).toFixed(1) + '초';
    $('rooftop-wrong').textContent = state.wrongCount + '번';

    var grade = '🌟 타워 도전자';
    if (state.score >= 1650 && state.wrongCount === 0) grade = '👑 수학 타워 전설';
    else if (state.score >= 1400) grade = '⚔️ 황금 암산 기사';
    else if (state.score >= 1100) grade = '🛡️ 달빛 수호자';
    $('rooftop-grade').textContent = grade;
  }

  function openRankingModal() {
    var summary = state.floor > TOTAL_FLOORS
      ? '방금 기록: ⭐ ' + state.score + '점 · ⏱️ ' + (state.totalElapsedMs / 1000).toFixed(1) + '초 (옥상 클리어!)'
      : '10층을 모두 깨고 옥상에 오르면 기록을 저장할 수 있어요!';
    $('ranking-summary').textContent = summary;

    var list = $('ranking-list');
    list.innerHTML = '';
    var sorted = state.leaderboard.slice().sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.elapsedSec - b.elapsedSec;
    });
    var medals = ['🥇', '🥈', '🥉'];
    sorted.forEach(function (entry, idx) {
      var li = document.createElement('li');
      li.className = 'rank-row';
      li.innerHTML =
        '<span><strong>' + (medals[idx] || (idx + 1) + '위') + ' ' + escapeHtml(entry.name) + '</strong></span>' +
        '<span>⭐ ' + entry.score + '점 · ⏱️ ' + Number(entry.elapsedSec).toFixed(1) + '초</span>';
      list.appendChild(li);
    });
    $('modal-ranking').classList.remove('hidden');
  }

  function saveRanking() {
    var name = ($('rank-name-input').value || '').trim() || '김주원';
    if (state.score <= 0) {
      openRankingModal();
      return;
    }
    var rec = {
      name: name,
      score: state.score,
      elapsedSec: Number((state.totalElapsedMs / 1000).toFixed(1)),
      cleared: state.floor > TOTAL_FLOORS
    };
    var idx = -1;
    for (var i = 0; i < state.leaderboard.length; i++) {
      if (state.leaderboard[i].name === name) { idx = i; break; }
    }
    if (idx >= 0) {
      if (rec.score >= state.leaderboard[idx].score) state.leaderboard[idx] = rec;
    } else {
      state.leaderboard.push(rec);
    }
    saveStorage();
    TowerSfx.correct();
    openRankingModal();
  }

  function toggleSound() {
    TowerSfx.muted = !TowerSfx.muted;
    var ic = TowerSfx.muted ? '🔇' : '🔊';
    $('btn-sound').textContent = ic;
    $('btn-sound-start').textContent = ic;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function init() {
    loadStorage();
    $('start-tower-art').innerHTML = MathTowerArt.getImageHtml('tower', '수학 타워 그림');

    $('btn-start').addEventListener('click', startNewGame);
    $('btn-climb').addEventListener('click', handleClimbNext);

    $('btn-hint').addEventListener('click', function () {
      TowerSfx.step();
      $('hint-box').classList.toggle('hidden');
    });

    $('btn-exit').addEventListener('click', function () {
      stopQuestionTimer();
      showScreen('screen-start');
    });

    $('btn-timeout-retry').addEventListener('click', function () {
      $('modal-timeout').classList.add('hidden');
      startNewGame();
    });
    $('btn-timeout-home').addEventListener('click', function () {
      $('modal-timeout').classList.add('hidden');
      showScreen('screen-start');
    });

    $('btn-rooftop-retry').addEventListener('click', startNewGame);
    $('btn-rooftop-save').addEventListener('click', openRankingModal);
    $('btn-rooftop-end').addEventListener('click', function () {
      $('modal-finish').classList.remove('hidden');
    });

    $('btn-finish-ranking').addEventListener('click', function () {
      $('modal-finish').classList.add('hidden');
      openRankingModal();
    });
    $('btn-finish-home').addEventListener('click', function () {
      $('modal-finish').classList.add('hidden');
      showScreen('screen-start');
    });

    $('btn-open-ranking').addEventListener('click', openRankingModal);
    $('btn-open-ranking-start').addEventListener('click', openRankingModal);
    $('btn-close-ranking').addEventListener('click', function () {
      $('modal-ranking').classList.add('hidden');
    });
    $('btn-save-rank').addEventListener('click', saveRanking);
    $('btn-reset-data').addEventListener('click', function () {
      localStorage.removeItem(STORAGE_KEY);
      state.leaderboard = DEFAULT_LEADERBOARD.slice();
      openRankingModal();
    });

    $('btn-sound').addEventListener('click', toggleSound);
    $('btn-sound-start').addEventListener('click', toggleSound);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
