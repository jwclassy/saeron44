(function (global) {
  'use strict';

  var INK = '#4A3321';

  // Helper: cute little fluffy puppy head (used on mascot, lemonade ice cream, rainbow tteok)
  function puppyFaceSvg(cx, cy, scale, furColor) {
    var s = scale || 1;
    var fur = furColor || '#FFFFFF';
    return (
      '<g transform="translate(' + cx + ',' + cy + ') scale(' + s + ')">' +
        // Fluffy ears
        '<circle cx="-16" cy="-10" r="8" fill="' + fur + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="16" cy="-10" r="8" fill="' + fur + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        // Fluffy cloud-like head
        '<path d="M-18,-2 C-21,-13 -11,-20 0,-18 C11,-20 21,-13 18,-2 C21,8 13,16 0,15 C-13,16 -21,8 -18,-2 Z" fill="' + fur + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        // Blush
        '<ellipse cx="-10" cy="4" rx="3.5" ry="2" fill="#FFA8A8" opacity="0.75"/>' +
        '<ellipse cx="10" cy="4" rx="3.5" ry="2" fill="#FFA8A8" opacity="0.75"/>' +
        // Cute eyes & nose
        '<circle cx="-6.5" cy="-1.5" r="2.2" fill="' + INK + '"/>' +
        '<circle cx="6.5" cy="-1.5" r="2.2" fill="' + INK + '"/>' +
        '<ellipse cx="0" cy="2.5" rx="2.8" ry="2" fill="' + INK + '"/>' +
        '<path d="M-2.5,5.5 Q0,8 2.5,5.5" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>'
    );
  }

  // 1. Page 1 Mascot: Pozzi the fluffy puppy-snowman
  function getMascotSvg() {
    return (
      '<svg viewBox="0 0 220 200" width="100%" height="100%" aria-label="포찌 캐릭터">' +
        // Stick arms with cute twigs (matching Page 1 drawing)
        '<path d="M62,126 L26,110 M26,110 L18,100 M26,110 L16,114 M26,110 L23,121" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M158,126 L194,110 M194,110 L202,100 M194,110 L204,114 M194,110 L197,121" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        // Fluffy snowman body
        '<path d="M64,125 C54,132 52,155 62,168 C74,182 146,182 158,168 C168,155 166,132 156,125 C144,116 76,116 64,125 Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3.5"/>' +
        // Little scarf / mystical ribbon
        '<path d="M74,116 Q110,128 146,116" fill="none" stroke="#FFD43B" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M74,116 Q110,128 146,116" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>' +
        // Fluffy ears
        '<path d="M70,46 C56,42 54,62 67,67" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<path d="M150,46 C164,42 166,62 153,67" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
        // Fluffy cloud head
        '<path d="M68,72 C62,55 76,38 94,40 C104,32 116,32 126,40 C144,38 158,55 152,72 C158,92 144,114 110,114 C76,114 62,92 68,72 Z" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3.5"/>' +
        // Expressive eyes (little cute brow + dot eyes like drawing)
        '<path d="M84,68 L96,72" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M136,68 L124,72" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="91" cy="77" r="3.6" fill="' + INK + '"/>' +
        '<circle cx="129" cy="77" r="3.6" fill="' + INK + '"/>' +
        // Rosy cheeks
        '<ellipse cx="81" cy="87" rx="6" ry="3.5" fill="#FFA8A8" opacity="0.7"/>' +
        '<ellipse cx="139" cy="87" rx="6" ry="3.5" fill="#FFA8A8" opacity="0.7"/>' +
        // Nose & mouth
        '<ellipse cx="110" cy="83" rx="4.5" ry="3.2" fill="' + INK + '"/>' +
        '<path d="M104,90 Q110,95 116,90" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>' +
        // Floating magic star above
        '<text x="160" y="34" font-size="20">✨</text>' +
      '</svg>'
    );
  }

  // 2. Cute Whimsical Customers
  function getCustomerSvg(index, mood) {
    var palette = [
      { ear: 'rabbit', fill: '#FFF0F6', inner: '#FFADD2', cheek: '#FF85C0' },
      { ear: 'cat', fill: '#F3F0FF', inner: '#D0BFFF', cheek: '#B197FC' },
      { ear: 'bear', fill: '#FFF4E6', inner: '#FFD8A8', cheek: '#FFA94D' },
      { ear: 'squirrel', fill: '#E6FCF5', inner: '#96F2D7', cheek: '#63E6BE' },
      { ear: 'dog', fill: '#FFF9DB', inner: '#FFE066', cheek: '#FFA8A8' }
    ];
    var c = palette[Math.abs(index || 0) % palette.length];
    var isHappy = mood === 'happy';

    var ears = '';
    if (c.ear === 'rabbit') {
      ears =
        '<ellipse cx="38" cy="24" rx="9" ry="20" transform="rotate(-10 38 24)" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="38" cy="24" rx="4.5" ry="13" transform="rotate(-10 38 24)" fill="' + c.inner + '"/>' +
        '<ellipse cx="82" cy="24" rx="9" ry="20" transform="rotate(10 82 24)" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="82" cy="24" rx="4.5" ry="13" transform="rotate(10 82 24)" fill="' + c.inner + '"/>';
    } else if (c.ear === 'cat') {
      ears =
        '<polygon points="28,48 34,18 52,36" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<polygon points="92,48 86,18 68,36" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
    } else if (c.ear === 'dog') {
      ears =
        '<ellipse cx="26" cy="58" rx="10" ry="18" transform="rotate(18 26 58)" fill="' + c.inner + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="94" cy="58" rx="10" ry="18" transform="rotate(-18 94 58)" fill="' + c.inner + '" stroke="' + INK + '" stroke-width="3"/>';
    } else {
      ears =
        '<circle cx="34" cy="34" r="12" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="34" cy="34" r="6" fill="' + c.inner + '"/>' +
        '<circle cx="86" cy="34" r="12" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="86" cy="34" r="6" fill="' + c.inner + '"/>';
    }

    var eyes = isHappy
      ? '<path d="M40,60 Q45,53 50,60" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M70,60 Q75,53 80,60" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'
      : '<circle cx="45" cy="59" r="3.8" fill="' + INK + '"/><circle cx="44" cy="57.5" r="1.2" fill="#FFF"/>' +
        '<circle cx="75" cy="59" r="3.8" fill="' + INK + '"/><circle cx="74" cy="57.5" r="1.2" fill="#FFF"/>';

    var mouth = isHappy
      ? '<path d="M52,70 Q60,80 68,70 Z" fill="#FF6B6B" stroke="' + INK + '" stroke-width="2.2"/>'
      : '<path d="M54,71 Q60,76 66,71" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';

    var sparkles = isHappy
      ? '<text x="6" y="34" font-size="16">💖</text><text x="95" y="32" font-size="16">✨</text>'
      : '';

    return (
      '<svg viewBox="0 0 120 120" width="100%" height="100%" aria-label="손님 캐릭터">' +
        ears +
        // Cute shoulders
        '<path d="M32,114 C34,92 86,92 88,114 Z" fill="' + c.inner + '" stroke="' + INK + '" stroke-width="3"/>' +
        // Head
        '<circle cx="60" cy="62" r="31" fill="' + c.fill + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="39" cy="68" rx="5.5" ry="3.2" fill="' + c.cheek + '" opacity="0.7"/>' +
        '<ellipse cx="81" cy="68" rx="5.5" ry="3.2" fill="' + c.cheek + '" opacity="0.7"/>' +
        eyes +
        '<ellipse cx="60" cy="65" rx="3.2" ry="2.2" fill="' + INK + '"/>' +
        mouth +
        sparkles +
      '</svg>'
    );
  }

  // 3. Progressive Dessert SVGs (Matching Page 3 #1 ~ #6)
  function getDessertSvg(menuId, stepCount) {
    var s = stepCount === 'full' ? 99 : (Number(stepCount) || 0);

    // #1 강아지 레몬 에이드
    if (menuId === 'lemonade') {
      return (
        '<svg viewBox="0 0 200 200" width="100%" height="100%">' +
          // Umbrella (Step 4)
          (s >= 4
            ? '<g class="layer-pop">' +
                '<line x1="126" y1="82" x2="146" y2="32" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
                '<path d="M122,26 Q150,12 170,38 Z" fill="#FF6B6B" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
                '<path d="M132,23 L146,32 L156,28" fill="none" stroke="#FFF0F6" stroke-width="2.5"/>' +
              '</g>'
            : '') +
          // Glass body
          '<path d="M56,64 L144,64 L132,174 C131,180 69,180 68,174 Z" fill="rgba(255,255,255,0.65)" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          // Lemonade liquid + ice cubes (Step 2)
          (s >= 2
            ? '<g class="layer-pop">' +
                '<path d="M60,82 L140,82 L130,171 C129,175 71,175 70,171 Z" fill="#FFF176"/>' +
                '<rect x="74" y="88" width="16" height="16" rx="3" transform="rotate(-12 82 96)" fill="#A5D8FF" stroke="' + INK + '" stroke-width="2"/>' +
                '<rect x="108" y="92" width="16" height="16" rx="3" transform="rotate(14 116 100)" fill="#A5D8FF" stroke="' + INK + '" stroke-width="2"/>' +
                '<circle cx="95" cy="122" r="3" fill="#FFF"/>' +
                '<circle cx="116" cy="138" r="2.5" fill="#FFF"/>' +
              '</g>'
            : '') +
          // Lemon slices (Step 1)
          (s >= 1
            ? '<g class="layer-pop">' +
                '<circle cx="84" cy="138" r="17" fill="#FFE066" stroke="' + INK + '" stroke-width="2.5"/>' +
                '<circle cx="84" cy="138" r="12" fill="#FFD43B"/>' +
                '<path d="M84,126 L84,150 M72,138 L96,138 M76,130 L92,146 M92,130 L76,146" stroke="#FFF9DB" stroke-width="1.8"/>' +
                '<circle cx="114" cy="148" r="16" fill="#FFE066" stroke="' + INK + '" stroke-width="2.5"/>' +
                '<circle cx="114" cy="148" r="11" fill="#FFD43B"/>' +
                '<path d="M114,137 L114,159 M103,148 L125,148 M106,140 L122,156 M122,140 L106,156" stroke="#FFF9DB" stroke-width="1.8"/>' +
              '</g>'
            : '') +
          // Shake fizz sparkles (Step 3)
          (s >= 3
            ? '<g class="layer-pop">' +
                '<circle cx="75" cy="108" r="3.5" fill="#FFF"/>' +
                '<circle cx="102" cy="112" r="4" fill="#FFF"/>' +
                '<circle cx="123" cy="116" r="3" fill="#FFF"/>' +
                '<text x="86" y="76" font-size="14">✨</text>' +
              '</g>'
            : '') +
          // Glass rim
          '<ellipse cx="100" cy="64" rx="44" ry="8" fill="rgba(255,255,255,0.45)" stroke="' + INK + '" stroke-width="3"/>' +
          // Puppy Ice Cream Scoop (Step 5)
          (s >= 5
            ? '<g class="layer-pop">' + puppyFaceSvg(82, 54, 1.05, '#FFFFFF') + '</g>'
            : '') +
        '</svg>'
      );
    }

    // #2 초코 케이크
    if (menuId === 'choco_cake') {
      return (
        '<svg viewBox="0 0 200 200" width="100%" height="100%">' +
          // Plate
          '<ellipse cx="100" cy="164" rx="76" ry="16" fill="#FFF0F6" stroke="' + INK + '" stroke-width="3"/>' +
          // Sponge layers (Step 1)
          (s >= 1
            ? '<g class="layer-pop">' +
                '<polygon points="36,154 100,48 164,154" fill="#8D5524" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
                '<rect x="46" y="130" width="108" height="10" rx="3" fill="#C68642" stroke="' + INK + '" stroke-width="2"/>' +
              '</g>'
            : '') +
          // Chocolate frosting coat (Step 2)
          (s >= 2
            ? '<g class="layer-pop">' +
                '<polygon points="40,148 100,48 160,148" fill="#A6633C" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
                '<path d="M44,132 L156,132" stroke="#6F3E22" stroke-width="6"/>' +
              '</g>'
            : '') +
          // Chocochips (Step 3)
          (s >= 3
            ? '<g class="layer-pop">' +
                '<circle cx="90" cy="84" r="4.5" fill="#4A2C18"/>' +
                '<circle cx="72" cy="112" r="5" fill="#4A2C18"/>' +
                '<circle cx="122" cy="116" r="4.8" fill="#4A2C18"/>' +
                '<circle cx="96" cy="122" r="4" fill="#4A2C18"/>' +
              '</g>'
            : '') +
          // Mini chocolate bar square (Step 4)
          (s >= 4
            ? '<g class="layer-pop" transform="translate(106,82) rotate(12)">' +
                '<rect x="0" y="0" width="26" height="24" rx="3" fill="#5C3317" stroke="' + INK + '" stroke-width="2.5"/>' +
                '<line x1="13" y1="0" x2="13" y2="24" stroke="#3D1F0D" stroke-width="2"/>' +
                '<line x1="0" y1="12" x2="26" y2="12" stroke="#3D1F0D" stroke-width="2"/>' +
              '</g>'
            : '') +
        '</svg>'
      );
    }

    // #3 말차 라떼
    if (menuId === 'matcha_latte') {
      return (
        '<svg viewBox="0 0 200 200" width="100%" height="100%">' +
          // Green leaf sprig (Step 4)
          (s >= 4
            ? '<g class="layer-pop">' +
                '<path d="M126,64 Q148,38 168,26" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
                '<ellipse cx="144" cy="44" rx="10" ry="4" transform="rotate(-38 144 44)" fill="#40C057" stroke="' + INK + '" stroke-width="2"/>' +
                '<ellipse cx="156" cy="36" rx="10" ry="4" transform="rotate(-25 156 36)" fill="#40C057" stroke="' + INK + '" stroke-width="2"/>' +
                '<ellipse cx="152" cy="48" rx="9" ry="3.5" transform="rotate(10 152 48)" fill="#2F9E44" stroke="' + INK + '" stroke-width="2"/>' +
              '</g>'
            : '') +
          // Tumbler glass
          '<path d="M56,62 L144,62 L134,174 C133,180 67,180 66,174 Z" fill="rgba(255,255,255,0.65)" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          // Matcha & milk + ice (Step 1)
          (s >= 1
            ? '<g class="layer-pop">' +
                '<path d="M59,80 L141,80 L132,171 C131,175 69,175 68,171 Z" fill="#94B823"/>' +
                '<rect x="74" y="102" width="16" height="16" rx="3" transform="rotate(-10 82 110)" fill="#FFF" stroke="' + INK + '" stroke-width="2"/>' +
                '<rect x="110" y="118" width="16" height="16" rx="3" transform="rotate(16 118 126)" fill="#FFF" stroke="' + INK + '" stroke-width="2"/>' +
                '<rect x="86" y="138" width="14" height="14" rx="3" transform="rotate(8 93 145)" fill="#FFF" stroke="' + INK + '" stroke-width="2"/>' +
              '</g>'
            : '') +
          // Swirl shake sheen (Step 2)
          (s >= 2
            ? '<g class="layer-pop">' +
                '<path d="M68,105 Q100,122 132,105" fill="none" stroke="#D8F5A2" stroke-width="4" stroke-linecap="round" opacity="0.8"/>' +
                '<circle cx="96" cy="92" r="3.5" fill="#FFF"/>' +
              '</g>'
            : '') +
          // Fluffy white milk foam (Step 3)
          (s >= 3
            ? '<g class="layer-pop">' +
                '<path d="M58,64 C56,50 74,46 84,52 C94,43 108,43 118,52 C128,46 144,50 142,64 C142,78 128,82 100,82 C72,82 58,78 58,64 Z" fill="#FFFDF9" stroke="' + INK + '" stroke-width="3"/>' +
              '</g>'
            : '') +
        '</svg>'
      );
    }

    // #4 야구공 모양 케이크
    if (menuId === 'baseball_cake') {
      return (
        '<svg viewBox="0 0 200 200" width="100%" height="100%">' +
          '<ellipse cx="100" cy="166" rx="72" ry="15" fill="#E7F5FF" stroke="' + INK + '" stroke-width="3"/>' +
          // Round cake sponge (Step 1)
          (s >= 1
            ? '<circle class="layer-pop" cx="100" cy="112" r="52" fill="#FFE066" stroke="' + INK + '" stroke-width="3.5"/>'
            : '') +
          // White cream sphere (Step 2)
          (s >= 2
            ? '<circle class="layer-pop" cx="100" cy="112" r="52" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3.5"/>'
            : '') +
          // Red baseball seams & horizontal stitches (Step 3 - matching Page 3 #4!)
          (s >= 3
            ? '<g class="layer-pop">' +
                '<path d="M72,68 Q84,112 72,156" fill="none" stroke="#E03131" stroke-width="4.5" stroke-linecap="round"/>' +
                '<path d="M128,68 Q116,112 128,156" fill="none" stroke="#E03131" stroke-width="4.5" stroke-linecap="round"/>' +
                '<rect x="86" y="75" width="28" height="7" rx="3" fill="#E03131"/>' +
                '<rect x="84" y="92" width="32" height="7" rx="3" fill="#E03131"/>' +
                '<rect x="84" y="109" width="32" height="7" rx="3" fill="#E03131"/>' +
                '<rect x="84" y="126" width="32" height="7" rx="3" fill="#E03131"/>' +
                '<rect x="86" y="143" width="28" height="7" rx="3" fill="#E03131"/>' +
              '</g>'
            : '') +
          // Strawberry crown (Step 4)
          (s >= 4
            ? '<g class="layer-pop">' +
                '<path d="M84,60 C84,42 100,34 100,34 C100,34 116,42 116,60 C116,66 84,66 84,60 Z" fill="#FF4D4F" stroke="' + INK + '" stroke-width="3"/>' +
                '<circle cx="95" cy="50" r="1.5" fill="#FFF"/>' +
                '<circle cx="105" cy="52" r="1.5" fill="#FFF"/>' +
                '<circle cx="100" cy="58" r="1.5" fill="#FFF"/>' +
                '<path d="M90,38 L100,30 L110,38 L100,36 Z" fill="#40C057" stroke="' + INK + '" stroke-width="2"/>' +
              '</g>'
            : '') +
        '</svg>'
      );
    }

    // #5 인절미 망고 빙수
    if (menuId === 'mango_bingsu') {
      return (
        '<svg viewBox="0 0 200 200" width="100%" height="100%">' +
          // Mini umbrella (Step 4)
          (s >= 4
            ? '<g class="layer-pop">' +
                '<line x1="112" y1="80" x2="122" y2="42" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
                '<path d="M100,38 Q126,22 146,44 Z" fill="#FF6B6B" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
              '</g>'
            : '') +
          // Shaved ice mound (Step 1)
          (s >= 1
            ? '<path class="layer-pop" d="M36,118 C40,74 160,74 164,118 Z" fill="#FFF9DB" stroke="' + INK + '" stroke-width="3"/>'
            : '') +
          // Mango chunks (Step 2)
          (s >= 2
            ? '<g class="layer-pop">' +
                '<ellipse cx="70" cy="96" rx="11" ry="15" transform="rotate(-18 70 96)" fill="#FCC419" stroke="' + INK + '" stroke-width="2.5"/>' +
                '<ellipse cx="100" cy="90" rx="10" ry="14" fill="#FFD43B" stroke="' + INK + '" stroke-width="2.5"/>' +
                '<ellipse cx="130" cy="96" rx="11" ry="15" transform="rotate(20 130 96)" fill="#FCC419" stroke="' + INK + '" stroke-width="2.5"/>' +
              '</g>'
            : '') +
          // Injeolmi rice cakes (Step 3)
          (s >= 3
            ? '<g class="layer-pop">' +
                '<rect x="50" y="102" width="13" height="12" rx="3" fill="#FFC9C9" stroke="' + INK + '" stroke-width="2"/>' +
                '<rect x="82" y="104" width="13" height="12" rx="3" fill="#FFD8A8" stroke="' + INK + '" stroke-width="2"/>' +
                '<rect x="108" y="103" width="13" height="12" rx="3" fill="#FFC9C9" stroke="' + INK + '" stroke-width="2"/>' +
                '<rect x="138" y="104" width="12" height="12" rx="3" fill="#FFD8A8" stroke="' + INK + '" stroke-width="2"/>' +
              '</g>'
            : '') +
          // Lime-green bowl (base)
          '<path d="M28,116 L172,116 L154,166 C150,172 50,172 46,166 Z" fill="#D8F5A2" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
          '<path d="M40,132 L162,132" stroke="#94D82D" stroke-width="3"/>' +
        '</svg>'
      );
    }

    // #6 무지무지무지개 떡
    return (
      '<svg viewBox="0 0 200 200" width="100%" height="100%">' +
        // Wooden/pastel serving board
        '<rect x="20" y="38" width="160" height="124" rx="14" fill="#FFF3BF" stroke="' + INK + '" stroke-width="3"/>' +
        // Step 1: Swirled dough
        (s === 1
          ? '<g class="layer-pop">' +
              '<ellipse cx="100" cy="100" rx="52" ry="38" fill="#FFDEEB" stroke="' + INK + '" stroke-width="3"/>' +
              '<path d="M72,96 Q100,72 128,96 Q100,124 72,96" fill="none" stroke="#9775FA" stroke-width="5" stroke-linecap="round"/>' +
            '</g>'
          : '') +
        // Step 2+: Vibrant rainbow striped rice cake!
        (s >= 2
          ? '<g class="layer-pop">' +
              '<rect x="30" y="48" width="140" height="104" rx="8" fill="#FFF" stroke="' + INK + '" stroke-width="3"/>' +
              '<rect x="32" y="50" width="19" height="100" fill="#FF6B6B"/>' +
              '<rect x="51" y="50" width="19" height="100" fill="#FFA94D"/>' +
              '<rect x="70" y="50" width="20" height="100" fill="#FFD43B"/>' +
              '<rect x="90" y="50" width="20" height="100" fill="#69DB7C"/>' +
              '<rect x="110" y="50" width="20" height="100" fill="#4DABF7"/>' +
              '<rect x="130" y="50" width="19" height="100" fill="#9775FA"/>' +
              '<rect x="149" y="50" width="19" height="100" fill="#F783AC"/>' +
              '<rect x="30" y="48" width="140" height="104" rx="8" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
            '</g>'
          : '') +
        // Step 3: Starlight sparkles
        (s >= 3
          ? '<g class="layer-pop">' +
              '<text x="42" y="76" font-size="16">✨</text>' +
              '<text x="142" y="74" font-size="16">✨</text>' +
              '<text x="46" y="138" font-size="14">⭐</text>' +
              '<text x="140" y="138" font-size="14">⭐</text>' +
            '</g>'
          : '') +
        // Step 4: Cute pink fluffy puppy sitting in the center! (matching Page 3 #6)
        (s >= 4
          ? '<g class="layer-pop">' +
              '<ellipse cx="100" cy="118" rx="18" ry="13" fill="#FFC9DE" stroke="' + INK + '" stroke-width="2.5"/>' +
              puppyFaceSvg(100, 96, 1.05, '#FFC9DE') +
            '</g>'
          : '') +
      '</svg>'
    );
  }

  // 4. Service Cookie Kneading & Baked SVGs
  function getCookieDoughSvg(progress) {
    var p = Number(progress) || 0;
    if (p < 40) {
      return (
        '<svg viewBox="0 0 180 160" width="100%" height="100%">' +
          '<path d="M26,78 L154,78 L138,136 C135,144 45,144 42,136 Z" fill="#FFE066" stroke="' + INK + '" stroke-width="3.5"/>' +
          '<ellipse cx="90" cy="76" rx="46" ry="24" fill="#FFF3BF" stroke="' + INK + '" stroke-width="3"/>' +
          '<circle cx="74" cy="72" r="3" fill="#8D5524"/><circle cx="104" cy="78" r="3" fill="#8D5524"/>' +
        '</svg>'
      );
    }
    if (p < 85) {
      return (
        '<svg viewBox="0 0 180 160" width="100%" height="100%">' +
          '<rect x="20" y="42" width="140" height="92" rx="14" fill="#FFF9DB" stroke="' + INK + '" stroke-width="3"/>' +
          '<ellipse cx="90" cy="88" rx="44" ry="30" fill="#F6D58E" stroke="' + INK + '" stroke-width="3"/>' +
          '<circle cx="74" cy="82" r="4" fill="#5C3317"/><circle cx="106" cy="92" r="4" fill="#5C3317"/><circle cx="92" cy="76" r="3.5" fill="#5C3317"/>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 180 160" width="100%" height="100%">' +
        '<rect x="20" y="38" width="140" height="96" rx="14" fill="#E9ECEF" stroke="' + INK + '" stroke-width="3"/>' +
        puppyFaceSvg(62, 86, 0.9, '#F6D58E') +
        puppyFaceSvg(118, 86, 0.9, '#F6D58E') +
      '</svg>'
    );
  }

  function getBakedCookiesSvg(isGolden) {
    var cookieColor = isGolden ? '#F0A830' : '#D99B52';
    return (
      '<svg viewBox="0 0 180 160" width="100%" height="100%">' +
        '<ellipse cx="90" cy="118" rx="74" ry="26" fill="#FFF0F6" stroke="' + INK + '" stroke-width="3.5"/>' +
        puppyFaceSvg(62, 92, 0.95, cookieColor) +
        puppyFaceSvg(114, 96, 0.95, cookieColor) +
        puppyFaceSvg(88, 66, 0.95, cookieColor) +
        (isGolden ? '<text x="16" y="44" font-size="22">✨</text><text x="142" y="42" font-size="22">🌟</text>' : '') +
      '</svg>'
    );
  }

  global.PozziArt = {
    getMascotSvg: getMascotSvg,
    getCustomerSvg: getCustomerSvg,
    getDessertSvg: getDessertSvg,
    getCookieDoughSvg: getCookieDoughSvg,
    getBakedCookiesSvg: getBakedCookiesSvg
  };
})(window);
