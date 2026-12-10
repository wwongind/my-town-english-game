/* ==========================================================================
   My Town — Curriculum Data (Pearson My Little Island 3, Unit 4: My Town)
   ========================================================================== */

window.TOWN_DATA = (function () {
  'use strict';

  /**
   * 8 Core Vocabulary Words from My Little Island 3 - Unit 4: My Town
   */
  const VOCAB = [
    {
      id: 'fire_station',
      word: 'fire station',
      display: 'Fire Station',
      vi: 'Trạm cứu hỏa',
      category: 'place',
      soundType: 'siren',
      sentence: 'He works at the fire station.',
      sentenceVi: 'Chú ấy làm việc ở trạm cứu hỏa.',
      funFact: 'Firefighters keep our town safe!',
      color: '#e5534b',
      softBg: '#fde8e7',
      mapPos: { x: 14, y: 24 },
      roadStop: { x: 16, y: 66 },
      stickerName: 'Fire Helmet'
    },
    {
      id: 'hospital',
      word: 'hospital',
      display: 'Hospital',
      vi: 'Bệnh viện',
      category: 'place',
      soundType: 'chime',
      sentence: 'She works at the hospital.',
      sentenceVi: 'Cô ấy làm việc ở bệnh viện.',
      funFact: 'Doctors help us feel better!',
      color: '#2589d8',
      softBg: '#e2f2fe',
      mapPos: { x: 48, y: 18 },
      roadStop: { x: 48, y: 66 },
      stickerName: 'Doctor Kit'
    },
    {
      id: 'police_station',
      word: 'police station',
      display: 'Police Station',
      vi: 'Đồn cảnh sát',
      category: 'place',
      soundType: 'whistle',
      sentence: 'He works at the police station.',
      sentenceVi: 'Chú ấy làm việc ở đồn cảnh sát.',
      funFact: 'Police officers help us when we ask for help!',
      color: '#2d5a9e',
      softBg: '#e4ecf8',
      mapPos: { x: 82, y: 24 },
      roadStop: { x: 82, y: 66 },
      stickerName: 'Police Star'
    },
    {
      id: 'post_office',
      word: 'post office',
      display: 'Post Office',
      vi: 'Bưu điện',
      category: 'place',
      soundType: 'mail',
      sentence: 'She works at the post office.',
      sentenceVi: 'Cô ấy làm việc ở bưu điện.',
      funFact: 'Letters and boxes go through the post office!',
      color: '#1d9a94',
      softBg: '#dff5f4',
      mapPos: { x: 20, y: 78 },
      roadStop: { x: 22, y: 66 },
      stickerName: 'Happy Letter'
    },
    {
      id: 'school',
      word: 'school',
      display: 'School',
      vi: 'Trường học',
      category: 'place',
      soundType: 'bell',
      sentence: 'My teacher works at the school.',
      sentenceVi: 'Cô giáo làm việc ở trường học.',
      funFact: 'We sing, play, and learn at school!',
      color: '#ec7d2c',
      softBg: '#feefe2',
      mapPos: { x: 52, y: 78 },
      roadStop: { x: 52, y: 66 },
      stickerName: 'School Bell'
    },
    {
      id: 'store',
      word: 'store',
      display: 'Store',
      vi: 'Cửa hàng',
      category: 'place',
      soundType: 'cash',
      sentence: 'He works at the store.',
      sentenceVi: 'Chú ấy làm việc ở cửa hàng.',
      funFact: 'We buy apples and milk at the store!',
      color: '#2e9d5b',
      softBg: '#e3f7eb',
      mapPos: { x: 84, y: 78 },
      roadStop: { x: 82, y: 66 },
      stickerName: 'Apple Basket'
    },
    {
      id: 'bus',
      word: 'bus',
      display: 'Bus',
      vi: 'Xe buýt',
      category: 'vehicle',
      soundType: 'busHorn',
      sentence: 'This is a bus. Beep, beep!',
      sentenceVi: 'Đây là xe buýt. Bíp, bíp!',
      funFact: 'The yellow bus takes kids to school!',
      color: '#f4b41a',
      softBg: '#fff3cc',
      mapPos: { x: 32, y: 52 },
      roadStop: { x: 32, y: 66 },
      stickerName: 'Sunny Bus'
    },
    {
      id: 'taxi',
      word: 'taxi',
      display: 'Taxi',
      vi: 'Xe taxi',
      category: 'vehicle',
      soundType: 'taxiHorn',
      sentence: 'This is a taxi. Let us drive!',
      sentenceVi: 'Đây là xe taxi. Cùng lái xe nào!',
      funFact: 'A taxi drives people all around town!',
      color: '#d99500',
      softBg: '#fff3cc',
      mapPos: { x: 68, y: 52 },
      roadStop: { x: 68, y: 66 },
      stickerName: 'Zoom Taxi'
    }
  ];

  /**
   * Activity 3: "Where does [he/she/your dad/mom...] work?"
   * Directly targets Pearson Unit 4 Language Structures
   */
  const WORKERS = [
    {
      id: 'firefighter',
      name: 'Firefighter',
      familyLabel: 'Dad',
      vi: 'Bố (Lính cứu hỏa)',
      placeId: 'fire_station',
      question: 'Where does your dad work?',
      answer: 'He works at the fire station.',
      answerParts: ['He', 'works at the', 'fire station.'],
      helpPrompt: 'Can you help me put out the fire?'
    },
    {
      id: 'doctor',
      name: 'Doctor',
      familyLabel: 'Mom',
      vi: 'Mẹ (Bác sĩ)',
      placeId: 'hospital',
      question: 'Where does your mom work?',
      answer: 'She works at the hospital.',
      answerParts: ['She', 'works at the', 'hospital.'],
      helpPrompt: 'Can you help me feel better?'
    },
    {
      id: 'police_officer',
      name: 'Police Officer',
      familyLabel: 'Uncle',
      vi: 'Chú (Cảnh sát)',
      placeId: 'police_station',
      question: 'Where does your uncle work?',
      answer: 'He works at the police station.',
      answerParts: ['He', 'works at the', 'police station.'],
      helpPrompt: 'Can you help me find my way?'
    },
    {
      id: 'mail_carrier',
      name: 'Mail Carrier',
      familyLabel: 'Aunt',
      vi: 'Cô (Nhân viên bưu điện)',
      placeId: 'post_office',
      question: 'Where does your aunt work?',
      answer: 'She works at the post office.',
      answerParts: ['She', 'works at the', 'post office.'],
      helpPrompt: 'Can you help me send this letter?'
    },
    {
      id: 'teacher',
      name: 'Teacher',
      familyLabel: 'Teacher',
      vi: 'Cô giáo',
      placeId: 'school',
      question: 'Where does your teacher work?',
      answer: 'She works at the school.',
      answerParts: ['She', 'works at the', 'school.'],
      helpPrompt: 'Let us learn together!'
    },
    {
      id: 'shopkeeper',
      name: 'Shopkeeper',
      familyLabel: 'Dad',
      vi: 'Người bán hàng',
      placeId: 'store',
      question: 'Where does he work?',
      answer: 'He works at the store.',
      answerParts: ['He', 'works at the', 'store.'],
      helpPrompt: 'Can you help me find apples?'
    }
  ];

  /**
   * Activity 5A: Unit 4 Phonics — Initial w, Initial y, Medial/Final x
   */
  const PHONICS = [
    { id: 'window', word: 'window', letter: 'w', displayWord: 'Window', position: 'start', vi: 'Cửa sổ', speech: 'Wuh, wuh, window!' },
    { id: 'windy', word: 'windy', letter: 'w', displayWord: 'Windy', position: 'start', vi: 'Có gió', speech: 'Wuh, wuh, windy!' },
    { id: 'water', word: 'water', letter: 'w', displayWord: 'Water', position: 'start', vi: 'Nước', speech: 'Wuh, wuh, water!' },
    { id: 'yellow', word: 'yellow', letter: 'y', displayWord: 'Yellow', position: 'start', vi: 'Màu vàng', speech: 'Yuh, yuh, yellow!' },
    { id: 'yoyo', word: 'yo-yo', letter: 'y', displayWord: 'Yo-yo', position: 'start', vi: 'Đồ chơi yo-yo', speech: 'Yuh, yuh, yo-yo!' },
    { id: 'yarn', word: 'yarn', letter: 'y', displayWord: 'Yarn', position: 'start', vi: 'Cuộn len', speech: 'Yuh, yuh, yarn!' },
    { id: 'taxi_ph', word: 'taxi', letter: 'x', displayWord: 'Taxi', position: 'middle', vi: 'Xe taxi', speech: 'Ks, ks, taxi!' },
    { id: 'box', word: 'box', letter: 'x', displayWord: 'Box', position: 'end', vi: 'Cái hộp', speech: 'Ks, ks, box!' },
    { id: 'six', word: 'six', letter: 'x', displayWord: 'Six', position: 'end', vi: 'Số 6', speech: 'Ks, ks, six!' }
  ];

  const PHONICS_GROUPS = [
    { letter: 'w', label: 'W w', soundHint: '/w/', color: '#2589d8', softBg: '#e2f2fe', prompt: 'Find the picture with the W sound!' },
    { letter: 'y', label: 'Y y', soundHint: '/y/', color: '#f4b41a', softBg: '#fff3cc', prompt: 'Find the picture with the Y sound!' },
    { letter: 'x', label: 'X x', soundHint: '/ks/', color: '#e5534b', softBg: '#fde8e7', prompt: 'Find the picture with the X sound!' }
  ];

  /**
   * Activity 5B: Cross-Curricular Math — Building Made Out of Shapes + Counting
   */
  const SHAPE_PUZZLES = [
    {
      id: 'build_school',
      title: 'Build the School!',
      vi: 'Xây Trường Học bằng Hình Khối',
      buildingColor: '#ec7d2c',
      steps: [
        { slot: 'roof', shape: 'triangle', color: '#e5534b', label: 'Triangle Roof', speech: 'Put the triangle on top for the roof!' },
        { slot: 'wall', shape: 'rectangle', color: '#f7c873', label: 'Rectangle Wall', speech: 'Put the rectangle for the wall!' },
        { slot: 'window', shape: 'square', color: '#7cc6f5', label: 'Square Window', speech: 'Put the square for the window!' },
        { slot: 'clock', shape: 'circle', color: '#ffffff', label: 'Circle Clock', speech: 'Put the circle for the school clock!' }
      ]
    },
    {
      id: 'build_bus',
      title: 'Build the Bus!',
      vi: 'Lắp Xe Buýt bằng Hình Khối',
      buildingColor: '#f4b41a',
      steps: [
        { slot: 'body', shape: 'rectangle', color: '#f4b41a', label: 'Rectangle Body', speech: 'Put the big rectangle for the bus!' },
        { slot: 'window', shape: 'square', color: '#bce3f7', label: 'Square Window', speech: 'Put the square for the bus window!' },
        { slot: 'wheel', shape: 'circle', color: '#334454', label: 'Circle Wheels', speech: 'Put the circles for the wheels!' },
        { slot: 'flag', shape: 'triangle', color: '#e5534b', label: 'Triangle Flag', speech: 'Put the triangle flag on top!' }
      ]
    }
  ];

  const SHAPES_INFO = [
    { id: 'triangle', name: 'Triangle', vi: 'Hình tam giác', color: '#e5534b' },
    { id: 'square', name: 'Square', vi: 'Hình vuông', color: '#2589d8' },
    { id: 'rectangle', name: 'Rectangle', vi: 'Hình chữ nhật', color: '#f4b41a' },
    { id: 'circle', name: 'Circle', vi: 'Hình tròn', color: '#2e9d5b' }
  ];

  const ACTIVITIES = [
    {
      id: 'explore',
      title: 'Town Map',
      subtitleVi: 'Khám phá 8 từ vựng',
      badge: '1',
      accent: 'sky',
      icon: 'map'
    },
    {
      id: 'listen',
      title: 'Listen & Find',
      subtitleVi: 'Nghe và chọn hình',
      badge: '2',
      accent: 'coral',
      icon: 'ear'
    },
    {
      id: 'workers',
      title: 'Who Works Here?',
      subtitleVi: 'Where does ... work?',
      badge: '3',
      accent: 'leaf',
      icon: 'worker'
    },
    {
      id: 'drive',
      title: 'Drive the Town',
      subtitleVi: 'Lái xe Bus & Taxi',
      badge: '4',
      accent: 'sun',
      icon: 'wheel'
    },
    {
      id: 'bonus',
      title: 'Phonics & Shapes',
      subtitleVi: 'Âm W-Y-X & Hình khối',
      badge: '5',
      accent: 'teal',
      icon: 'blocks'
    }
  ];

  function getVocabById(id) {
    return VOCAB.find(function (v) { return v.id === id; }) || VOCAB[0];
  }

  return {
    VOCAB: VOCAB,
    WORKERS: WORKERS,
    PHONICS: PHONICS,
    PHONICS_GROUPS: PHONICS_GROUPS,
    SHAPE_PUZZLES: SHAPE_PUZZLES,
    SHAPES_INFO: SHAPES_INFO,
    ACTIVITIES: ACTIVITIES,
    getVocabById: getVocabById
  };
})();
