/* ==========================================================================
   My Town — Handcrafted Storybook SVG Illustrations
   Crisp, warm picture-book vector art for all buildings, vehicles, workers,
   phonics objects, shapes, and UI icons. Zero external image dependencies.
   ========================================================================== */

window.TOWN_ART = (function () {
  'use strict';

  const VOCAB_SVGS = {
    fire_station: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Ground shadow -->
        <ellipse cx="90" cy="140" rx="74" ry="8" fill="#1C3144" opacity="0.12"/>
        <!-- Main brick building -->
        <rect x="24" y="46" width="132" height="92" rx="10" fill="#E5534B" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Upper cream trim -->
        <rect x="20" y="38" width="140" height="14" rx="6" fill="#FFF3CC" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Bell tower -->
        <rect x="65" y="12" width="50" height="30" rx="8" fill="#C93A32" stroke="#1C3144" stroke-width="3.5"/>
        <path d="M58 18 L90 4 L122 18 Z" fill="#F4B41A" stroke="#1C3144" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Golden Fire Bell -->
        <path d="M82 28 C82 22 98 22 98 28 L100 35 L80 35 Z" fill="#FFD166" stroke="#1C3144" stroke-width="2.5"/>
        <circle cx="90" cy="36" r="3" fill="#1C3144"/>
        <!-- Large arched garage door -->
        <path d="M46 138 V86 C46 72 60 66 78 66 C96 66 110 72 110 86 V138 Z" fill="#3B4D61" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Mini fire truck peeking inside -->
        <rect x="54" y="96" width="48" height="34" rx="7" fill="#FF6B5B" stroke="#1C3144" stroke-width="3"/>
        <rect x="61" y="102" width="34" height="13" rx="3" fill="#BCE3F7" stroke="#1C3144" stroke-width="2.5"/>
        <circle cx="64" cy="122" r="4.5" fill="#FFF3CC" stroke="#1C3144" stroke-width="2"/>
        <circle cx="92" cy="122" r="4.5" fill="#FFF3CC" stroke="#1C3144" stroke-width="2"/>
        <rect x="72" y="90" width="12" height="7" rx="3" fill="#2589D8" stroke="#1C3144" stroke-width="2"/>
        <!-- Side window & ladder -->
        <rect x="120" y="68" width="24" height="24" rx="5" fill="#BCE3F7" stroke="#1C3144" stroke-width="3"/>
        <line x1="132" y1="68" x2="132" y2="92" stroke="#1C3144" stroke-width="2"/>
        <line x1="120" y1="80" x2="144" y2="80" stroke="#1C3144" stroke-width="2"/>
        <!-- Fire emblem badge -->
        <circle cx="132" cy="115" r="12" fill="#F4B41A" stroke="#1C3144" stroke-width="2.5"/>
        <path d="M132 106 C136 111 138 115 135 120 C133 122 129 122 128 118 C127 115 129 111 132 106 Z" fill="#E5534B"/>
      </svg>
    `,

    hospital: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="140" rx="74" ry="8" fill="#1C3144" opacity="0.12"/>
        <!-- Side wings -->
        <rect x="18" y="62" width="144" height="76" rx="10" fill="#E2F2FE" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Center tall tower -->
        <rect x="48" y="28" width="84" height="110" rx="10" fill="#FFFFFF" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Roof bar -->
        <rect x="42" y="22" width="96" height="12" rx="6" fill="#2589D8" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Bold Red Cross Badge -->
        <circle cx="90" cy="54" r="18" fill="#FDE8E7" stroke="#1C3144" stroke-width="3"/>
        <rect x="85" y="42" width="10" height="24" rx="2.5" fill="#E5534B"/>
        <rect x="78" y="49" width="24" height="10" rx="2.5" fill="#E5534B"/>
        <!-- Windows left & right -->
        <rect x="26" y="78" width="16" height="20" rx="4" fill="#8DD0F8" stroke="#1C3144" stroke-width="2.5"/>
        <rect x="26" y="106" width="16" height="20" rx="4" fill="#8DD0F8" stroke="#1C3144" stroke-width="2.5"/>
        <rect x="138" y="78" width="16" height="20" rx="4" fill="#8DD0F8" stroke="#1C3144" stroke-width="2.5"/>
        <rect x="138" y="106" width="16" height="20" rx="4" fill="#8DD0F8" stroke="#1C3144" stroke-width="2.5"/>
        <!-- Center windows -->
        <rect x="58" y="78" width="16" height="16" rx="4" fill="#BCE3F7" stroke="#1C3144" stroke-width="2.5"/>
        <rect x="106" y="78" width="16" height="16" rx="4" fill="#BCE3F7" stroke="#1C3144" stroke-width="2.5"/>
        <!-- Welcoming glass entrance -->
        <rect x="70" y="102" width="40" height="36" rx="6" fill="#2589D8" stroke="#1C3144" stroke-width="3"/>
        <rect x="75" y="107" width="13" height="29" rx="2" fill="#E2F2FE"/>
        <rect x="92" y="107" width="13" height="29" rx="2" fill="#E2F2FE"/>
        <!-- Canopy -->
        <path d="M64 102 H116 L112 94 H68 Z" fill="#E5534B" stroke="#1C3144" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
    `,

    police_station: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="140" rx="74" ry="8" fill="#1C3144" opacity="0.12"/>
        <!-- Main stone-blue building -->
        <rect x="24" y="44" width="132" height="94" rx="10" fill="#DCE8F8" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Navy roof -->
        <rect x="18" y="34" width="144" height="18" rx="7" fill="#2D5A9E" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Flashing blue beacon on top -->
        <path d="M78 34 V22 C78 15 102 15 102 22 V34 Z" fill="#3BA4F6" stroke="#1C3144" stroke-width="3"/>
        <line x1="90" y1="6" x2="90" y2="12" stroke="#F4B41A" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="69" y1="14" x2="74" y2="18" stroke="#F4B41A" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="111" y1="14" x2="106" y2="18" stroke="#F4B41A" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Police Gold Badge Shield -->
        <path d="M90 47 L107 53 V67 C107 76 98 82 90 86 C82 82 73 76 73 67 V53 Z" fill="#F4B41A" stroke="#1C3144" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="90,56 93,63 100,63 94,68 96,75 90,71 84,75 86,68 80,63 87,63" fill="#FFFBF2" stroke="#1C3144" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- Side windows -->
        <rect x="34" y="64" width="26" height="24" rx="5" fill="#8AC4F4" stroke="#1C3144" stroke-width="3"/>
        <rect x="120" y="64" width="26" height="24" rx="5" fill="#8AC4F4" stroke="#1C3144" stroke-width="3"/>
        <!-- Double wooden-navy doors -->
        <rect x="68" y="96" width="44" height="42" rx="6" fill="#2D5A9E" stroke="#1C3144" stroke-width="3"/>
        <line x1="90" y1="96" x2="90" y2="138" stroke="#1C3144" stroke-width="3"/>
        <circle cx="84" cy="118" r="2.8" fill="#FFD166"/>
        <circle cx="96" cy="118" r="2.8" fill="#FFD166"/>
        <!-- Steps -->
        <rect x="60" y="132" width="60" height="8" rx="3" fill="#B5CBE6" stroke="#1C3144" stroke-width="2.5"/>
      </svg>
    `,

    post_office: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="140" rx="74" ry="8" fill="#1C3144" opacity="0.12"/>
        <!-- Building body -->
        <rect x="22" y="54" width="122" height="84" rx="10" fill="#FFF4DE" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Teal pitched roof -->
        <path d="M14 58 L83 18 L152 58 Z" fill="#1D9A94" stroke="#1C3144" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Giant Letter Envelope Sign on Roof -->
        <rect x="59" y="34" width="48" height="32" rx="5" fill="#FFFFFF" stroke="#1C3144" stroke-width="3"/>
        <path d="M61 36 L83 53 L105 36" fill="none" stroke="#E5534B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Windows -->
        <rect x="34" y="78" width="28" height="24" rx="5" fill="#A6E3DF" stroke="#1C3144" stroke-width="3"/>
        <rect x="104" y="78" width="28" height="24" rx="5" fill="#A6E3DF" stroke="#1C3144" stroke-width="3"/>
        <!-- Door -->
        <rect x="69" y="84" width="28" height="54" rx="5" fill="#E5534B" stroke="#1C3144" stroke-width="3"/>
        <rect x="74" y="90" width="18" height="18" rx="3" fill="#FFFBF2" stroke="#1C3144" stroke-width="2"/>
        <circle cx="91" cy="116" r="2.5" fill="#FFD166"/>
        <!-- Cute Blue Mailbox beside Post Office -->
        <rect x="150" y="94" width="20" height="32" rx="9" fill="#2589D8" stroke="#1C3144" stroke-width="3"/>
        <rect x="154" y="104" width="12" height="4" rx="2" fill="#FFFBF2"/>
        <rect x="157" y="126" width="6" height="12" fill="#1C3144"/>
      </svg>
    `,

    school: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="140" rx="76" ry="8" fill="#1C3144" opacity="0.12"/>
        <!-- Left & right classrooms -->
        <rect x="16" y="64" width="148" height="74" rx="10" fill="#F9C772" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Center entrance gable -->
        <rect x="54" y="44" width="72" height="94" rx="8" fill="#FFF5DF" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Terracotta roof -->
        <path d="M46 48 L90 16 L134 48 Z" fill="#EC7D2C" stroke="#1C3144" stroke-width="3.5" stroke-linejoin="round"/>
        <!-- Flag on roof -->
        <line x1="90" y1="6" x2="90" y2="18" stroke="#1C3144" stroke-width="3" stroke-linecap="round"/>
        <path d="M90 6 L108 11 L90 16 Z" fill="#2E9D5B" stroke="#1C3144" stroke-width="2" stroke-linejoin="round"/>
        <!-- School Clock -->
        <circle cx="90" cy="64" r="15" fill="#FFFFFF" stroke="#1C3144" stroke-width="3"/>
        <line x1="90" y1="64" x2="90" y2="54" stroke="#E5534B" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="90" y1="64" x2="98" y2="64" stroke="#1C3144" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="90" cy="64" r="2.2" fill="#1C3144"/>
        <!-- Classroom windows -->
        <rect x="25" y="80" width="22" height="24" rx="4" fill="#BCE3F7" stroke="#1C3144" stroke-width="2.8"/>
        <rect x="133" y="80" width="22" height="24" rx="4" fill="#BCE3F7" stroke="#1C3144" stroke-width="2.8"/>
        <!-- School doors -->
        <rect x="70" y="92" width="40" height="46" rx="6" fill="#2589D8" stroke="#1C3144" stroke-width="3"/>
        <line x1="90" y1="92" x2="90" y2="138" stroke="#1C3144" stroke-width="3"/>
        <circle cx="84" cy="116" r="2.5" fill="#FFD166"/>
        <circle cx="96" cy="116" r="2.5" fill="#FFD166"/>
        <!-- Cute A B C pennant dots -->
        <circle cx="36" cy="120" r="6" fill="#E5534B"/>
        <circle cx="144" cy="120" r="6" fill="#2E9D5B"/>
      </svg>
    `,

    store: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="140" rx="74" ry="8" fill="#1C3144" opacity="0.12"/>
        <!-- Shop building -->
        <rect x="22" y="42" width="136" height="96" rx="10" fill="#FFF9EC" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Top sign board -->
        <rect x="38" y="20" width="104" height="26" rx="8" fill="#2E9D5B" stroke="#1C3144" stroke-width="3.5"/>
        <text x="90" y="38" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="16" fill="#FFFFFF">STORE</text>
        <!-- Striped Awning -->
        <path d="M16 52 H164 L158 72 C152 78 142 78 136 72 C130 78 120 78 114 72 C108 78 98 78 92 72 C86 78 76 78 70 72 C64 78 54 78 48 72 C42 78 32 78 26 72 L16 52 Z" fill="#FFFFFF" stroke="#1C3144" stroke-width="3" stroke-linejoin="round"/>
        <path d="M26 52 H48 V72 C42 77 32 77 26 72 Z" fill="#2E9D5B"/>
        <path d="M70 52 H92 V72 C86 77 76 77 70 72 Z" fill="#2E9D5B"/>
        <path d="M114 52 H136 V72 C130 77 120 77 114 72 Z" fill="#2E9D5B"/>
        <!-- Display window with colorful fruits -->
        <rect x="34" y="84" width="66" height="40" rx="6" fill="#DDF3FF" stroke="#1C3144" stroke-width="3"/>
        <circle cx="50" cy="110" r="8" fill="#E5534B" stroke="#1C3144" stroke-width="2"/>
        <circle cx="67" cy="110" r="8" fill="#F4B41A" stroke="#1C3144" stroke-width="2"/>
        <circle cx="84" cy="110" r="8" fill="#5EB058" stroke="#1C3144" stroke-width="2"/>
        <rect x="40" y="116" width="54" height="8" rx="2" fill="#C68642" stroke="#1C3144" stroke-width="2"/>
        <!-- Shop door -->
        <rect x="112" y="84" width="34" height="54" rx="5" fill="#EC7D2C" stroke="#1C3144" stroke-width="3"/>
        <rect x="118" y="90" width="22" height="22" rx="3" fill="#FFFBF2" stroke="#1C3144" stroke-width="2"/>
        <circle cx="118" cy="122" r="2.8" fill="#FFD166"/>
      </svg>
    `,

    bus: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="134" rx="74" ry="8" fill="#1C3144" opacity="0.14"/>
        <!-- Bus body -->
        <rect x="18" y="42" width="144" height="74" rx="16" fill="#F4B41A" stroke="#1C3144" stroke-width="3.8"/>
        <!-- Roof light -->
        <rect x="74" y="34" width="32" height="10" rx="5" fill="#E5534B" stroke="#1C3144" stroke-width="3"/>
        <!-- Windows row -->
        <rect x="28" y="54" width="26" height="26" rx="6" fill="#D5F1FF" stroke="#1C3144" stroke-width="3"/>
        <rect x="60" y="54" width="26" height="26" rx="6" fill="#D5F1FF" stroke="#1C3144" stroke-width="3"/>
        <rect x="92" y="54" width="26" height="26" rx="6" fill="#D5F1FF" stroke="#1C3144" stroke-width="3"/>
        <!-- Front windshield -->
        <path d="M124 54 H146 C151 54 154 58 154 63 V80 H124 Z" fill="#D5F1FF" stroke="#1C3144" stroke-width="3"/>
        <!-- Cute smiling driver silhouette -->
        <circle cx="137" cy="69" r="7" fill="#FFD5A5" stroke="#1C3144" stroke-width="2"/>
        <!-- Side stripe -->
        <rect x="18" y="88" width="144" height="10" fill="#EC7D2C" stroke="#1C3144" stroke-width="2.5"/>
        <!-- Headlight & tail light -->
        <circle cx="154" cy="104" r="5" fill="#FFF6BF" stroke="#1C3144" stroke-width="2.2"/>
        <rect x="18" y="99" width="7" height="10" rx="2" fill="#E5534B" stroke="#1C3144" stroke-width="2"/>
        <!-- Wheels -->
        <circle cx="52" cy="118" r="16" fill="#2C3E50" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="52" cy="118" r="7" fill="#E2E8F0" stroke="#1C3144" stroke-width="2.5"/>
        <circle cx="130" cy="118" r="16" fill="#2C3E50" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="130" cy="118" r="7" fill="#E2E8F0" stroke="#1C3144" stroke-width="2.5"/>
      </svg>
    `,

    taxi: `
      <svg viewBox="0 0 180 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="134" rx="70" ry="8" fill="#1C3144" opacity="0.14"/>
        <!-- TAXI roof sign -->
        <rect x="70" y="34" width="40" height="16" rx="5" fill="#FFF3CC" stroke="#1C3144" stroke-width="3"/>
        <text x="90" y="46" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="11" fill="#1C3144">TAXI</text>
        <!-- Upper cabin -->
        <path d="M46 78 L60 48 H120 L136 78 Z" fill="#FFD147" stroke="#1C3144" stroke-width="3.8" stroke-linejoin="round"/>
        <!-- Cabin windows -->
        <path d="M56 76 L66 54 H87 V76 Z" fill="#D5F1FF" stroke="#1C3144" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M93 54 H114 L126 76 H93 Z" fill="#D5F1FF" stroke="#1C3144" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Car body -->
        <rect x="20" y="76" width="140" height="40" rx="14" fill="#F4B41A" stroke="#1C3144" stroke-width="3.8"/>
        <!-- Classic Black & White Checkered Taxi Stripe -->
        <rect x="34" y="92" width="112" height="10" fill="#FFFFFF" stroke="#1C3144" stroke-width="2"/>
        <rect x="34" y="92" width="14" height="5" fill="#1C3144"/>
        <rect x="62" y="92" width="14" height="5" fill="#1C3144"/>
        <rect x="90" y="92" width="14" height="5" fill="#1C3144"/>
        <rect x="118" y="92" width="14" height="5" fill="#1C3144"/>
        <rect x="48" y="97" width="14" height="5" fill="#1C3144"/>
        <rect x="76" y="97" width="14" height="5" fill="#1C3144"/>
        <rect x="104" y="97" width="14" height="5" fill="#1C3144"/>
        <rect x="132" y="97" width="14" height="5" fill="#1C3144"/>
        <!-- Headlight -->
        <circle cx="152" cy="90" r="6" fill="#FFF9D6" stroke="#1C3144" stroke-width="2.2"/>
        <!-- Wheels -->
        <circle cx="54" cy="116" r="16" fill="#2C3E50" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="54" cy="116" r="7" fill="#E2E8F0" stroke="#1C3144" stroke-width="2.5"/>
        <circle cx="128" cy="116" r="16" fill="#2C3E50" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="128" cy="116" r="7" fill="#E2E8F0" stroke="#1C3144" stroke-width="2.5"/>
      </svg>
    `
  };

  const WORKER_SVGS = {
    firefighter: `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#FDE8E7" stroke="#E5534B" stroke-width="3"/>
        <!-- Jacket -->
        <path d="M32 126 C36 96 104 96 108 126 Z" fill="#C93A32" stroke="#1C3144" stroke-width="3.5"/>
        <rect x="46" y="106" width="48" height="7" rx="3" fill="#FFD166"/>
        <!-- Face -->
        <circle cx="70" cy="68" r="24" fill="#FFD6A8" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="62" cy="66" r="3" fill="#1C3144"/>
        <circle cx="78" cy="66" r="3" fill="#1C3144"/>
        <path d="M62 76 Q70 83 78 76" stroke="#1C3144" stroke-width="3" stroke-linecap="round" fill="none"/>
        <!-- Fire Helmet -->
        <path d="M38 54 C42 30 98 30 102 54 Z" fill="#E5534B" stroke="#1C3144" stroke-width="3.5"/>
        <rect x="32" y="50" width="76" height="9" rx="4.5" fill="#C93A32" stroke="#1C3144" stroke-width="3"/>
        <path d="M70 32 L79 38 L76 48 H64 L61 38 Z" fill="#F4B41A" stroke="#1C3144" stroke-width="2.2"/>
      </svg>
    `,

    doctor: `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#E2F2FE" stroke="#2589D8" stroke-width="3"/>
        <!-- White coat -->
        <path d="M32 126 C36 96 104 96 108 126 Z" fill="#FFFFFF" stroke="#1C3144" stroke-width="3.5"/>
        <path d="M58 98 L70 116 L82 98" fill="#8AC4F4" stroke="#1C3144" stroke-width="2.5"/>
        <!-- Stethoscope -->
        <path d="M52 98 C50 112 62 118 68 118" stroke="#1C3144" stroke-width="3" fill="none"/>
        <circle cx="70" cy="118" r="5" fill="#2589D8" stroke="#1C3144" stroke-width="2"/>
        <!-- Hair & Face -->
        <circle cx="70" cy="62" r="28" fill="#5D4037" stroke="#1C3144" stroke-width="3"/>
        <circle cx="70" cy="68" r="23" fill="#FFD6A8" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="62" cy="66" r="3" fill="#1C3144"/>
        <circle cx="78" cy="66" r="3" fill="#1C3144"/>
        <path d="M62 76 Q70 83 78 76" stroke="#1C3144" stroke-width="3" stroke-linecap="round" fill="none"/>
        <!-- Doctor Headband Mirror -->
        <path d="M48 52 Q70 42 92 52" stroke="#1C3144" stroke-width="3" fill="none"/>
        <circle cx="70" cy="46" r="9" fill="#FFFFFF" stroke="#1C3144" stroke-width="2.5"/>
        <rect x="68" y="41" width="4" height="10" fill="#E5534B"/>
        <rect x="65" y="44" width="10" height="4" fill="#E5534B"/>
      </svg>
    `,

    police_officer: `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#E4ECF8" stroke="#2D5A9E" stroke-width="3"/>
        <!-- Navy uniform -->
        <path d="M32 126 C36 96 104 96 108 126 Z" fill="#2D5A9E" stroke="#1C3144" stroke-width="3.5"/>
        <polygon points="84,104 86,109 91,109 87,112 89,117 84,114 79,117 81,112 77,109 82,109" fill="#F4B41A"/>
        <!-- Face -->
        <circle cx="70" cy="70" r="23" fill="#FFD6A8" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="62" cy="68" r="3" fill="#1C3144"/>
        <circle cx="78" cy="68" r="3" fill="#1C3144"/>
        <path d="M62 78 Q70 85 78 78" stroke="#1C3144" stroke-width="3" stroke-linecap="round" fill="none"/>
        <!-- Police Cap -->
        <path d="M40 50 L48 32 H92 L100 50 Z" fill="#2D5A9E" stroke="#1C3144" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="44" y="48" width="52" height="8" rx="4" fill="#1C3144"/>
        <circle cx="70" cy="41" r="5" fill="#F4B41A"/>
      </svg>
    `,

    mail_carrier: `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#DFF5F4" stroke="#1D9A94" stroke-width="3"/>
        <!-- Teal uniform -->
        <path d="M32 126 C36 96 104 96 108 126 Z" fill="#1D9A94" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Satchel strap + envelope -->
        <line x1="48" y1="98" x2="90" y2="124" stroke="#C68642" stroke-width="6"/>
        <rect x="76" y="102" width="24" height="17" rx="3" fill="#FFFFFF" stroke="#1C3144" stroke-width="2.5"/>
        <path d="M77 104 L88 112 L99 104" stroke="#E5534B" stroke-width="2.2" fill="none"/>
        <!-- Face -->
        <circle cx="70" cy="70" r="23" fill="#FFD6A8" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="62" cy="68" r="3" fill="#1C3144"/>
        <circle cx="78" cy="68" r="3" fill="#1C3144"/>
        <path d="M62 78 Q70 85 78 78" stroke="#1C3144" stroke-width="3" stroke-linecap="round" fill="none"/>
        <!-- Postal Cap -->
        <path d="M44 52 C48 34 92 34 96 52 Z" fill="#1D9A94" stroke="#1C3144" stroke-width="3.5"/>
        <path d="M44 52 H104 C104 56 96 58 88 58 H44 Z" fill="#13736E" stroke="#1C3144" stroke-width="2.5"/>
      </svg>
    `,

    teacher: `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#FEEFE2" stroke="#EC7D2C" stroke-width="3"/>
        <!-- Warm cardigan -->
        <path d="M32 126 C36 96 104 96 108 126 Z" fill="#EC7D2C" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Open book -->
        <rect x="52" y="104" width="36" height="22" rx="4" fill="#FFFBF2" stroke="#1C3144" stroke-width="2.5"/>
        <line x1="70" y1="104" x2="70" y2="126" stroke="#1C3144" stroke-width="2.5"/>
        <!-- Hair & Face -->
        <circle cx="70" cy="60" r="28" fill="#4A3222" stroke="#1C3144" stroke-width="3"/>
        <circle cx="70" cy="66" r="23" fill="#FFD6A8" stroke="#1C3144" stroke-width="3.5"/>
        <!-- Friendly Glasses -->
        <circle cx="61" cy="65" r="7" fill="#FFFFFF" fill-opacity="0.4" stroke="#1C3144" stroke-width="2.5"/>
        <circle cx="79" cy="65" r="7" fill="#FFFFFF" fill-opacity="0.4" stroke="#1C3144" stroke-width="2.5"/>
        <line x1="68" y1="65" x2="72" y2="65" stroke="#1C3144" stroke-width="2.5"/>
        <circle cx="61" cy="65" r="2.5" fill="#1C3144"/>
        <circle cx="79" cy="65" r="2.5" fill="#1C3144"/>
        <path d="M62 76 Q70 83 78 76" stroke="#1C3144" stroke-width="3" stroke-linecap="round" fill="none"/>
      </svg>
    `,

    shopkeeper: `
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#E3F7EB" stroke="#2E9D5B" stroke-width="3"/>
        <!-- Green Apron -->
        <path d="M32 126 C36 96 104 96 108 126 Z" fill="#FFFFFF" stroke="#1C3144" stroke-width="3.5"/>
        <rect x="48" y="98" width="44" height="28" rx="4" fill="#2E9D5B" stroke="#1C3144" stroke-width="3"/>
        <!-- Apple emblem -->
        <circle cx="70" cy="112" r="7" fill="#E5534B" stroke="#1C3144" stroke-width="2"/>
        <!-- Hair & Face -->
        <path d="M46 58 C46 36 94 36 94 58 Z" fill="#6D4C41" stroke="#1C3144" stroke-width="3"/>
        <circle cx="70" cy="66" r="23" fill="#FFD6A8" stroke="#1C3144" stroke-width="3.5"/>
        <circle cx="62" cy="65" r="3" fill="#1C3144"/>
        <circle cx="78" cy="65" r="3" fill="#1C3144"/>
        <path d="M62 75 Q70 82 78 75" stroke="#1C3144" stroke-width="3" stroke-linecap="round" fill="none"/>
      </svg>
    `
  };

  const PHONICS_SVGS = {
    window: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="18" width="80" height="84" rx="10" fill="#BCE3F7" stroke="#1C3144" stroke-width="4"/>
        <circle cx="42" cy="40" r="10" fill="#F4B41A"/>
        <line x1="60" y1="18" x2="60" y2="102" stroke="#1C3144" stroke-width="4"/>
        <line x1="20" y1="60" x2="100" y2="60" stroke="#1C3144" stroke-width="4"/>
        <rect x="14" y="98" width="92" height="10" rx="5" fill="#EC7D2C" stroke="#1C3144" stroke-width="3"/>
      </svg>
    `,
    windy: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M18 46 H74 C84 46 88 32 76 28 C68 26 64 34 68 38" stroke="#2589D8" stroke-width="6" stroke-linecap="round"/>
        <path d="M14 66 H90 C102 66 104 82 90 84 C82 85 78 78 82 74" stroke="#1D9A94" stroke-width="6" stroke-linecap="round"/>
        <path d="M26 88 H64" stroke="#5EB058" stroke-width="6" stroke-linecap="round"/>
        <path d="M88 38 Q98 30 104 42 Q94 48 88 38 Z" fill="#5EB058" stroke="#1C3144" stroke-width="2.5"/>
      </svg>
    `,
    water: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M60 16 C60 16 24 58 24 78 C24 98 40 108 60 108 C80 108 96 98 96 78 C96 58 60 16 60 16 Z" fill="#3BA4F6" stroke="#1C3144" stroke-width="4"/>
        <path d="M44 74 C44 84 50 92 58 94" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
      </svg>
    `,
    yellow: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="60" cy="60" r="30" fill="#F4B41A" stroke="#1C3144" stroke-width="4"/>
        <line x1="60" y1="12" x2="60" y2="22" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <line x1="60" y1="98" x2="60" y2="108" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <line x1="12" y1="60" x2="22" y2="60" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <line x1="98" y1="60" x2="108" y2="60" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <line x1="26" y1="26" x2="34" y2="34" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <line x1="86" y1="86" x2="94" y2="94" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <line x1="94" y1="26" x2="86" y2="34" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <line x1="34" y1="86" x2="26" y2="94" stroke="#F4B41A" stroke-width="6" stroke-linecap="round"/>
        <circle cx="51" cy="56" r="3" fill="#1C3144"/>
        <circle cx="69" cy="56" r="3" fill="#1C3144"/>
        <path d="M51 67 Q60 75 69 67" stroke="#1C3144" stroke-width="3" stroke-linecap="round" fill="none"/>
      </svg>
    `,
    yoyo: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M60 14 Q76 34 60 52" stroke="#1C3144" stroke-width="3.5" fill="none"/>
        <circle cx="60" cy="76" r="30" fill="#E5534B" stroke="#1C3144" stroke-width="4"/>
        <circle cx="60" cy="76" r="18" fill="#F4B41A" stroke="#1C3144" stroke-width="3"/>
        <circle cx="60" cy="76" r="6" fill="#FFFFFF" stroke="#1C3144" stroke-width="2.5"/>
      </svg>
    `,
    yarn: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="58" cy="60" r="36" fill="#F4B41A" stroke="#1C3144" stroke-width="4"/>
        <path d="M32 44 Q60 60 88 46" stroke="#C98A00" stroke-width="3.5" fill="none"/>
        <path d="M26 64 Q60 80 92 64" stroke="#C98A00" stroke-width="3.5" fill="none"/>
        <path d="M40 28 Q58 60 44 92" stroke="#C98A00" stroke-width="3.5" fill="none"/>
        <path d="M88 80 Q106 86 102 104" stroke="#E5534B" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      </svg>
    `,
    taxi_ph: VOCAB_SVGS.taxi,
    box: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <polygon points="60,20 102,40 60,60 18,40" fill="#F2C17D" stroke="#1C3144" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="18,40 60,60 60,104 18,84" fill="#D99B52" stroke="#1C3144" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="102,40 60,60 60,104 102,84" fill="#C4833B" stroke="#1C3144" stroke-width="3.5" stroke-linejoin="round"/>
        <line x1="38" y1="30" x2="80" y2="50" stroke="#FFF3CC" stroke-width="5"/>
      </svg>
    `,
    six: `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="16" y="16" width="88" height="88" rx="22" fill="#E3F7EB" stroke="#2E9D5B" stroke-width="4"/>
        <text x="60" y="82" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-weight="700" font-size="68" fill="#1C3144">6</text>
      </svg>
    `
  };

  const UI_ICONS = {
    map: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M6 12 L18 8 L30 14 L42 10 V36 L30 40 L18 34 L6 38 Z" fill="#84CF7C" stroke="#1C3144" stroke-width="3" stroke-linejoin="round"/><line x1="18" y1="8" x2="18" y2="34" stroke="#1C3144" stroke-width="2.5"/><line x1="30" y1="14" x2="30" y2="40" stroke="#1C3144" stroke-width="2.5"/><circle cx="24" cy="21" r="4" fill="#E5534B" stroke="#1C3144" stroke-width="2"/></svg>`,
    ear: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><polygon points="8,18 18,18 30,9 30,39 18,30 8,30" fill="#F4B41A" stroke="#1C3144" stroke-width="3" stroke-linejoin="round"/><path d="M35 16 C40 20 40 28 35 32" stroke="#E5534B" stroke-width="3.5" stroke-linecap="round"/><path d="M40 11 C47 18 47 30 40 37" stroke="#2589D8" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    worker: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="18" r="9" fill="#FFD6A8" stroke="#1C3144" stroke-width="3"/><path d="M14 14 C16 7 32 7 34 14 Z" fill="#E5534B" stroke="#1C3144" stroke-width="2.8"/><path d="M10 40 C12 29 36 29 38 40 Z" fill="#2E9D5B" stroke="#1C3144" stroke-width="3"/></svg>`,
    wheel: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="#F4B41A" stroke="#1C3144" stroke-width="3.5"/><circle cx="24" cy="24" r="10" fill="#FFFBF2" stroke="#1C3144" stroke-width="3"/><circle cx="24" cy="24" r="4" fill="#E5534B"/><line x1="14" y1="24" x2="20" y2="24" stroke="#1C3144" stroke-width="3"/><line x1="28" y1="24" x2="34" y2="24" stroke="#1C3144" stroke-width="3"/><line x1="24" y1="28" x2="24" y2="34" stroke="#1C3144" stroke-width="3"/></svg>`,
    blocks: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><polygon points="24,6 38,22 10,22" fill="#E5534B" stroke="#1C3144" stroke-width="3" stroke-linejoin="round"/><rect x="8" y="24" width="16" height="16" rx="3" fill="#2589D8" stroke="#1C3144" stroke-width="3"/><circle cx="33" cy="32" r="8" fill="#F4B41A" stroke="#1C3144" stroke-width="3"/></svg>`,
    speaker: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><polygon points="5,12 11,12 19,6 19,26 11,20 5,20" fill="currentColor"/><path d="M23 11 C26 13.5 26 18.5 23 21" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M26.5 7.5 C31 12 31 20 26.5 24.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>`,
    star: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><polygon points="16,3 20,11.5 29,12.5 22.5,18.8 24.2,28 16,23.5 7.8,28 9.5,18.8 3,12.5 12,11.5" fill="#F4B41A" stroke="#1C3144" stroke-width="2.2" stroke-linejoin="round"/></svg>`
  };

  function getShapeSvg(shapeId, color) {
    const fill = color || '#2589D8';
    if (shapeId === 'triangle') {
      return `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><polygon points="40,10 72,68 8,68" fill="${fill}" stroke="#1C3144" stroke-width="4" stroke-linejoin="round"/></svg>`;
    }
    if (shapeId === 'square') {
      return `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><rect x="14" y="14" width="52" height="52" rx="6" fill="${fill}" stroke="#1C3144" stroke-width="4"/></svg>`;
    }
    if (shapeId === 'rectangle') {
      return `<svg viewBox="0 0 96 64" fill="none" aria-hidden="true"><rect x="8" y="12" width="80" height="40" rx="6" fill="${fill}" stroke="#1C3144" stroke-width="4"/></svg>`;
    }
    return `<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><circle cx="40" cy="40" r="28" fill="${fill}" stroke="#1C3144" stroke-width="4"/></svg>`;
  }

  function getVocabSvg(id) {
    return VOCAB_SVGS[id] || VOCAB_SVGS.school;
  }

  function getWorkerSvg(id) {
    return WORKER_SVGS[id] || WORKER_SVGS.teacher;
  }

  function getPhonicsSvg(id) {
    return PHONICS_SVGS[id] || PHONICS_SVGS.window;
  }

  function getIcon(name) {
    return UI_ICONS[name] || UI_ICONS.star;
  }

  return {
    getVocabSvg: getVocabSvg,
    getWorkerSvg: getWorkerSvg,
    getPhonicsSvg: getPhonicsSvg,
    getShapeSvg: getShapeSvg,
    getIcon: getIcon
  };
})();
