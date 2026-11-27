/* ============================================================================
   TC-032 LEVEL 3 · KB 1 · LU 1 — MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS
   AUTHENTIC TC002_L3_KB1_LU3 CHARACTER-DRIVEN NARRATIVE STORYTELLING ("SHOW, DON'T TELL")
   PART 1: SCENES SC01 .. SC05 (00:00.00 – 01:33.60)
   - 100% TC002_L3_KB1_LU3 Character Proportions (mkKurzChar + mkKurzSeatedActor + animateCharWalkSegment)
   - Grounded Real-World Workplace Dioramas on the Room Floor (0% Giant Slide-Board Containers!)
============================================================================ */

const CUSTOM_TRANS_MODES = {
  1: 'focusDepthDissolve',
  2: 'cameraTiltDownDesk',
  3: 'rackFocusDepthPush',
  4: 'cameraCraneDownCommand',
  5: 'cameraCraneUpAtrium',
  6: 'parchmentChartDive',
  7: 'focusDepthDissolve',
  8: 'cameraTiltDownDesk',
  9: 'rackFocusDepthPush'
};

// Helper: Clean Grounded Architectural Podium / Pedestal Card rising from the floor (Modeled on S12 of TC002_L3_KB1_LU3)
function drawFloorPodiumCard(parent, cx, floorY, w, h, badgeStr, titleStr, subStr, accentCol, t0, opts = {}) {
  const cardCY = opts.cardCY || (floorY - h / 2 - 126);
  const g = G({ opacity: '0', 'data-self-tf': '1' }, parent);

  // Pedestal base & vertical column anchored to floorY
  const colH = Math.max(36, (floorY - (cardCY + h / 2)));
  EL(0, h / 2 + colH, w * 0.42, 10, 'rgba(5, 10, 25, 0.36)', g);
  R(-36, h / 2, 72, colH, '#122652', 6, g);
  R(-10, h / 2, 20, colH, accentCol, 4, g, { opacity: '0.38' });
  R(-62, h / 2 + colH - 16, 124, 16, '#1B3770', 6, g);
  R(-50, h / 2 + colH - 22, 100, 8, accentCol, 4, g);

  // Upper plaque card
  R(-w / 2, -h / 2, w, h, opts.bgCol || KK.NAVY_CARD, 20, g, { filter: 'url(#propRimShadow)' });
  R(-w / 2, -h / 2, w, 44, accentCol, 18, g);
  TX(0, -h / 2 + 29, badgeStr, opts.badgeSize || 15.5, opts.badgeInk || KK.INK_DARK, g, {
    weight: 700, 'letter-spacing': '0.045em'
  });

  TX(0, 6, titleStr, opts.titleSize || 18.5, KK.WHITE_PURE, g, { weight: 600 });
  if (subStr) {
    TX(0, 38, subStr, opts.subSize || 14.5, opts.subCol || '#B8E9F2', g, { weight: 500 });
  }
  if (opts.pillStr) {
    R(-(w - 36) / 2, h / 2 - 44, w - 36, 30, '#0D1C3E', 15, g);
    TX(0, h / 2 - 24, opts.pillStr, 13.5, accentCol, g, { weight: 600 });
  }
  if (opts.icon === 'check') {
    drawAnimCheck(g, w / 2 - 26, h / 2 - 28, t0 + 0.25, 13, KK.WHITE_PURE, KK.MINT_VIVID);
  } else if (opts.icon === 'cross') {
    drawAnimCross(g, w / 2 - 26, h / 2 - 28, t0 + 0.25, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  }

  animateEasyProp(g, cx, cardCY, t0, { dy: 24, dur: opts.dur || 0.54 });
  return { g, cx, cy: cardCY };
}

// Helper: Floating Structured Dossier / Info Card above a Workstation (Modeled on S05 & S17 of TC002_L3_KB1_LU3)
function drawWorkstationPlaque(parent, cx, cy, w, h, headerStr, line1Str, line2Str, accentCol, t0, opts = {}) {
  const g = G({ opacity: '0', 'data-self-tf': '1' }, parent);
  R(-w / 2, -h / 2, w, h, opts.bgCol || KK.NAVY_CARD, 18, g, { filter: 'url(#propRimShadow)' });
  R(-w / 2, -h / 2, w, 40, accentCol, 16, g);
  TX(0, -h / 2 + 26, headerStr, opts.headerSize || 15.0, opts.headerInk || KK.INK_DARK, g, {
    weight: 700, 'letter-spacing': '0.042em'
  });
  TX(0, 6, line1Str, opts.line1Size || 17.5, KK.WHITE_PURE, g, { weight: 600 });
  if (line2Str) {
    TX(0, 34, line2Str, opts.line2Size || 14.5, opts.line2Col || KK.GOLD_WARM, g, { weight: 600 });
  }
  if (opts.icon === 'check') {
    drawAnimCheck(g, w / 2 - 26, 16, t0 + 0.22, 13, KK.WHITE_PURE, KK.MINT_VIVID);
  } else if (opts.icon === 'cross') {
    drawAnimCross(g, w / 2 - 26, 16, t0 + 0.22, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  }
  animateEasyProp(g, cx, cy, t0, { dy: 20, dur: opts.dur || 0.50 });
  return g;
}

/* ============================================================================
   SCENE 01 (00:00.00 – 00:16.55 · Shots 01A, 02A, 02B, 02C)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S01 & S05 of TC002_L3_KB1_LU3):
   - Act 1a (0.00..8.20s): Open Account Management Office (floorY = 845).
     Rani walks smoothly with Easy-Ease (x: 215 -> 430) toward her oak side table
     (steaming coffee mug + PT Mitra Logistik client folders) beside seated Nadia
     (mkKurzSeatedActor typing at her workstation). On the right, 3 floating schedule
     plaques pop in one by one ("Minggu ke-2 · PT Mitra Logistik", "14 Panggilan & 8 Rapat",
     "Belum Mengarah ke Keputusan Tepat?").
   - Act 1b (8.20..16.55s): 2-Zone Real Workplace Diorama at PT Mitra Logistik (floorY = 845):
     Left: Frosted glass executive office where Pak Darma (Kepala Operasional, Penentu Keputusan)
     sits at his workstation ignoring 3 unopened messages ("Belum Pernah Membalas Pesan ✗").
     Right: Warehouse dispatch floor where Mas Joko (Koordinator Gudang) sits at his desk
     calling Rani on his smartphone ("Menelpon Hampir Setiap Hari · 5x/Minggu ✓").
============================================================================ */
(function buildScene01() {
  const B = 0.00, E = 16.55;
  const s = createStage('sc01_kasus_mitra_logistik', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tJudul   = B + wordLt('01A', 'merencanakan', 0.20);
  const tDuaMgg  = B + wordLt('02A', 'dua', 2.40);
  const tMitra   = B + wordLt('02A', 'mitra', 4.30);
  const tKalend  = B + wordLt('02B', 'kalender', 5.40);
  const tRapat   = B + wordLt('02B', 'rapat', 6.95);
  const tYakin   = B + wordLt('02B', 'yakin', 8.05);
  const tAct1b   = 8.35;
  const tKaOps   = B + wordLt('02C', 'operasional', 9.95);
  const tBalas   = B + wordLt('02C', 'membalas', 11.75);
  const tGudang  = B + wordLt('02C', 'gudang', 13.45);
  const tHari    = B + wordLt('02C', 'hari', 15.10);

  // ---------------- ACT 1A (0.00..8.35s): RANI'S ACCOUNT WORKSPACE ----------------
  const act1a = G({}, s.hero);
  drawPracticalSourceGlow(act1a, B, [
    { lt: 0.0, x: 440, y: 540, rx: 340, ry: 220, grad: 'url(#kkHaloCyan)', op: 0.34 },
    { lt: 5.2, x: 1180, y: 460, rx: 460, ry: 260, grad: 'url(#kkHaloGold)', op: 0.38 }
  ]);

  // Top Title Pill
  drawSolidPill(act1a, 960, 74, 'MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS', KK.NAVY_CARD, KK.GOLD_WARM, tJudul, {
    size: 21, allCaps: true
  });

  // Oak side table with steaming coffee mug & PT Mitra Logistik client folders (present from 0.00s!)
  drawEnvTable(act1a, 635, 845, 220, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  drawStackOfFolders(act1a, 590, 717, 4, KK.TEAL_BRIGHT, KK.GOLD_WARM);
  drawCoffeeMugProp(act1a, 690, 717, KK.AMBER_HOT, B + 0.10, B + 8.60);

  // Seated Team Lead Nadia actively working at her workstation desk (x = 920, y = 845)
  const nadia1a = mkKurzSeatedActor(act1a, 920, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_SOFT,
    deskW: 215
  });

  // Protagonist Rani walking smoothly into her office (x: 215 -> 425, 100% TC002_L3_KB1_LU3 proportions & Easy-Ease!)
  const rani1a = mkKurzChar(act1a, 215, 845, 0.80, 'rani', 1, { withClipboard: true });

  // Rani's comic speech bubble above her head (0% overlap!)
  const bubRani1a = drawKokBisaBubbleChat(
    act1a, 425, 365,
    'Kalender penuh panggilan & rapat...',
    'Tapi apakah mengarah ke keputusan tepat?',
    'downCenter',
    { col2: KK.CORAL_CRISIS }
  );
  animateEasyProp(bubRani1a.el, 425, 365, tYakin - 0.35, { dy: 16, dur: 0.46 });

  // 3 Grounded Floating Schedule Plaques on the Right (x = 1495, y = 240, 415, 590 — 100% clear of Nadia's monitor!)
  drawWorkstationPlaque(
    act1a, 1495, 240, 560, 128,
    'MINGGU KE-2 · AKUN PELANGGAN BISNIS BESAR',
    'PT Mitra Logistik (Akun Strategis B2B)',
    'Target: Pembaruan Kontrak Layanan Logistik',
    KK.CYAN_SOFT, tDuaMgg
  );
  drawWorkstationPlaque(
    act1a, 1495, 415, 560, 128,
    'KALENDER KERJA PENUH AKTIVITAS',
    '14 Panggilan Masuk & 8 Rapat Mingguan',
    'Seluruh Slot Jadwal Terisi Penuh',
    KK.GOLD_WARM, tKalend
  );
  drawWorkstationPlaque(
    act1a, 1495, 590, 560, 128,
    'MASALAH UTAMA PENGELOLA AKUN',
    'Belum Yakin Mengarah ke Keputusan Tepat',
    'Sibuk Beraktivitas Tanpa Arah Strategis ✗',
    KK.CORAL_CRISIS, tRapat,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  drawSolidPill(act1a, 960, 778, 'Minggu ke-2 Menangani PT Mitra Logistik: Kalender Penuh, Arah Keputusan Belum Jelas', KK.NAVY_CARD, KK.WHITE_PURE, tMitra, {
    size: 18.5
  });

  // ---------------- ACT 1B (8.35..16.55s): 2-ZONE WORKPLACE DIORAMA (PAK DARMA vs MAS JOKO) ----------------
  const act1b = G({ opacity: '0' }, s.hero);
  act1b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act1b, 960, 72, 'KONTRAS RESPONS DUA PIHAK DI PT MITRA LOGISTIK', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct1b + 0.12, {
    size: 20, allCaps: true
  });

  // Center Architectural Partition Pillar separating Executive Suite (Left) and Warehouse Floor (Right)
  R(944, 145, 32, 700, '#10234A', 8, act1b);
  R(956, 165, 8, 660, KK.GOLD_WARM, 4, act1b, { opacity: '0.55' });

  // LEFT ZONE (x = 120..910): Ruang Kepala Operasional (Pak Darma — Penentu Keputusan)
  const leftRoomG = G({}, act1b);
  // Frosted glass executive office booth on floor (y = 845)
  R(170, 355, 220, 490, '#132852', 14, leftRoomG);
  R(186, 375, 188, 250, 'rgba(255, 77, 109, 0.14)', 10, leftRoomG);
  R(186, 475, 188, 36, KK.CORAL_CRISIS, 8, leftRoomG);
  TX(280, 499, '0 BALASAN PESAN ✗', 13.5, KK.WHITE_PURE, leftRoomG, { weight: 700 });

  // Unopened message envelopes stacked on Pak Darma's side table
  drawEnvTable(leftRoomG, 365, 845, 140, 118, KK.WOOD_DARK, '#14244B');
  drawStackOfFolders(leftRoomG, 365, 727, 3, KK.CORAL_CRISIS, KK.GOLD_WARM);

  // Seated Pak Darma at his executive workstation (x = 555, y = 845)
  const darma1b = mkKurzSeatedActor(leftRoomG, 555, 845, 0.78, 'darma', 1, {
    monCol: KK.CORAL_CRISIS,
    deskW: 230
  });
  setCharMoodFace(darma1b.ch, 'sad');

  drawWorkstationPlaque(
    leftRoomG, 535, 225, 680, 134,
    'KEPALA OPERASIONAL · PENENTU KEPUTUSAN UTAMA',
    'Pak Darma · Belum Pernah Membalas Pesanmu',
    'Pintu Akses Tertutup · 0 Respons Strategis ✗',
    KK.CORAL_CRISIS, tKaOps,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // RIGHT ZONE (x = 1010..1800): Area Gudang (Mas Joko — Koordinator Gudang)
  const rightRoomG = G({}, act1b);
  // Warehouse pallet rack on floor (x = 1155, y = 845)
  R(1070, 390, 175, 455, '#133059', 10, rightRoomG);
  [465, 595, 725].forEach((sy) => {
    R(1082, sy, 151, 10, KK.AMBER_HOT, 4, rightRoomG);
    R(1098, sy - 54, 54, 54, '#C98A55', 6, rightRoomG);
    R(1162, sy - 54, 54, 54, '#228B99', 6, rightRoomG);
  });

  // Seated Mas Joko at his warehouse desk actively calling on his smartphone (x = 1445, y = 845)
  const joko1b = mkKurzSeatedActor(rightRoomG, 1445, 845, 0.78, 'joko', 1, {
    withPhone: true,
    monCol: KK.MINT_VIVID,
    deskW: 230
  });

  const bubJoko1b = drawKokBisaBubbleChat(
    rightRoomG, 1465, 390,
    'Halo Mbak Rani! Menelpon tiap hari nih,',
    'bantu cek kendala teknis di gudang ya!',
    'downCenter',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubJoko1b.el, 1465, 390, tGudang + 0.25, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    rightRoomG, 1435, 225, 680, 134,
    'KOORDINATOR GUDANG · PENGGUNA HARIAN',
    'Mas Joko · Menelpon Hampir Setiap Hari (5x/Minggu)',
    'Meminta Bantuan Teknis Operasional Gudang ✓',
    KK.MINT_VIVID, tGudang,
    { icon: 'check' }
  );

  drawSolidPill(act1b, 960, 778, 'Penentu Keputusan Belum Terjangkau (0 Balasan), Sementara Gudang Menelpon Setiap Hari', KK.NAVY_CARD, KK.WHITE_PURE, tBalas, {
    size: 18.5
  });

  const KFS_1A = [
    [0.00, 960, 540, 1.00],
    [4.20, 975, 536, 1.03],
    [8.35, 985, 534, 1.04]
  ];
  const KFS_1B = [
    [8.35, 960, 540, 1.00],
    [12.50, 975, 536, 1.03],
    [16.55, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u1b = subEnv(lt, tAct1b, null, 0.60, 0.55);
    const u1a = smoothUnderOp(u1b);

    showAct(act1a, u1a);
    showAct(act1b, u1b);
    applyActCam(act1a, KFS_1A, lt);
    applyActCam(act1b, KFS_1B, lt);

    if (u1a > 0.01) {
      animateCharWalkSegment(rani1a, t, 215, 425, 845, 0.80, B + 0.00, 2.55, 'presentRight', 'presentRight', true, B);
      animateSceneActor(nadia1a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 4.40, dur: 0.90, pose: 'inspectMonitorSeated' },
        { t: B + 6.40, dur: 0.90, pose: 'typingSeated' }
      ], false, B);
    }
    if (u1b > 0.01) {
      animateSceneActor(darma1b.ch, t, [
        { t: B + tAct1b, dur: 0.00, pose: 'idleWaitSeated' },
        { t: tBalas,     dur: 0.85, pose: 'inspectMonitorSeated' }
      ], false, B);
      animateSceneActor(joko1b.ch, t, [
        { t: B + tAct1b, dur: 0.00, pose: 'usePhone' },
        { t: tHari,      dur: 0.85, pose: 'presentRight' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 02 (00:16.55 – 00:28.60 · Shots 02D, 02E)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S02 & S12 of TC002_L3_KB1_LU3):
   - Act 2a (0.00..5.55s local): Modeled directly on S02 of TC002_L3_KB1_LU3 (floorY = 845).
     Rani walks (x: 215 -> 365) beside her oak table stacked with chaotic red call logs
     ("Sebelum: Interaksi Tanpa Rencana ✗") while seated Nadia types at her workstation,
     transforming raw logs into the structured 1-Page Interaction Charter on the right
     ("Sesudah: Rencana Interaksi Terarah ✓").
   - Act 2b (5.55..12.05s local): Modeled directly on S12 of TC002_L3_KB1_LU3 (floorY = 855).
     Rani (left) and Nadia (right) flank 3 Grounded Architectural Compass Podiums rising
     from the room floor:
       1. Siapa yang Perlu Dihubungi
       2. Menilai Kekuatan Hubungan Saat Ini
       3. Menjaga Hubungan Sesuai Etika
============================================================================ */
(function buildScene02() {
  const B = 16.55, E = 28.60;
  const s = createStage('sc02_tiga_pilar_rencana', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tTanpa    = B + wordLt('02D', 'tanpa', 1.85);
  const tTerarah  = B + wordLt('02E', 'terarah', 3.90);
  const tAct2b    = 5.45;
  const tSiapa    = B + wordLt('02E', 'siapa', 6.10);
  const tKekuatan = B + wordLt('02E', 'kekuatan', 8.35);
  const tEtika    = B + wordLt('02E', 'etika', 10.65);

  // ---------------- ACT 2A (0.00..5.45s local): RAW LOGS -> 1-PAGE INTERACTION CHARTER ----------------
  const act2a = G({}, s.hero);
  drawSolidPill(act2a, 960, 72, 'TRANSFORMASI: DARI AKTIVITAS ACAK KE RENCANA INTERAKSI TERARAH', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19.5, allCaps: true
  });

  // Oak table with chaotic call folders + coffee mug
  drawEnvTable(act2a, 605, 845, 225, 130, KK.WOOD_WARM, KK.SLATE_DESK);
  drawStackOfFolders(act2a, 575, 715, 5, KK.CORAL_CRISIS, KK.GOLD_WARM);
  drawCoffeeMugProp(act2a, 665, 715, KK.TEAL_BRIGHT, B + 0.10, B + 5.60);

  drawWorkstationPlaque(
    act2a, 585, 255, 470, 122,
    'SEBELUM: TANPA RENCANA INTERAKSI',
    'Panggilan & Rapat Berjalan Acak',
    'Sibuk Tanpa Sasaran Keputusan ✗',
    KK.CORAL_CRISIS, B + 0.25,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // Seated Nadia at her workstation (x = 915, y = 845)
  const nadia2a = mkKurzSeatedActor(act2a, 915, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_NEON,
    deskW: 215
  });

  // Protagonist Rani walking in on the left (x: 210 -> 360)
  const rani2a = mkKurzChar(act2a, 210, 845, 0.80, 'rani', 1);

  // Structured 1-Page Interaction Charter on the Right (x = 1510, y = 450, sc = 0.72 — modeled on S02 of TC002_L3_KB1_LU3!)
  const charter2a = buildOnePageCharter(act2a, 1510, 450, 0.72, {
    title: 'RENCANA INTERAKSI · 1 HALAMAN'
  });
  animateEasyProp(charter2a.wrap, 1510, 450, tTerarah - 0.55, { dx: 24, dy: 0, scale: 0.72, dur: 0.56 });

  drawSolidPill(act2a, 1510, 685, 'Sesudah: Rencana Interaksi Terarah ✓', KK.MINT_DEEP, KK.WHITE_PURE, tTerarah, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 2B (5.45..12.05s local): 3 GROUNDED ARCHITECTURAL COMPASS PODIUMS ----------------
  const act2b = G({ opacity: '0' }, s.hero);
  act2b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act2b, 960, 72, 'TIGA PILAR PERENCANAAN INTERAKSI PELANGGAN BISNIS', KK.NAVY_CARD, KK.CYAN_SOFT, B + tAct2b + 0.12, {
    size: 20, allCaps: true
  });

  // Rani (Left) & Nadia (Right) flanking the 3 floor podiums (Modeled directly on S12 of TC002_L3_KB1_LU3!)
  const rani2b  = mkKurzChar(act2b, 215, 845, 0.80, 'rani', 1);
  const nadia2b = mkKurzChar(act2b, 1715, 845, 0.78, 'nadia', -1);

  drawFloorPodiumCard(
    act2b, 595, 845, 325, 255,
    'PILAR 1 · PEMETAAN PIHAK',
    'Siapa yang Dihubungi',
    '5 Peran Buying Center & Champion',
    KK.CYAN_SOFT, tSiapa,
    { cardCY: 455, pillStr: 'Kenali Pengambil Keputusan ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act2b, 960, 845, 325, 255,
    'PILAR 2 · DIAGNOSA SKOR',
    'Kekuatan Hubungan',
    'Skala -3 s.d. +3 & Bukti Perilaku',
    KK.GOLD_WARM, tKekuatan,
    { cardCY: 425, pillStr: 'Ukur Fakta, Bukan Asumsi ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act2b, 1325, 845, 325, 255,
    'PILAR 3 · TATA KELOLA',
    'Dijaga Sesuai Etika',
    'Sistem Resmi CRM & Patuh UU PDP',
    KK.MINT_VIVID, tEtika,
    { cardCY: 395, pillStr: 'Anti-Gratifikasi & Audit ✓', icon: 'check' }
  );

  drawSolidPill(act2b, 960, 778, '1. Siapa yang Dihubungi → 2. Kekuatan Hubungan → 3. Dijaga Sesuai Etika', KK.NAVY_CARD, KK.WHITE_PURE, tKekuatan + 0.35, {
    size: 18.5, icon: 'check'
  });

  const KFS_2A = [
    [0.00, 960, 540, 1.00],
    [2.80, 975, 536, 1.03],
    [5.45, 985, 534, 1.04]
  ];
  const KFS_2B = [
    [5.45, 960, 540, 1.00],
    [8.80, 960, 535, 1.03],
    [12.05, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u2b = subEnv(lt, tAct2b, null, 0.58, 0.55);
    const u2a = smoothUnderOp(u2b);

    showAct(act2a, u2a);
    showAct(act2b, u2b);
    applyActCam(act2a, KFS_2A, lt);
    applyActCam(act2b, KFS_2B, lt);

    if (u2a > 0.01) {
      animateCharWalkSegment(rani2a, t, 210, 360, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
      animateSceneActor(nadia2a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: tTanpa,   dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tTerarah, dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u2b > 0.01) {
      animateSceneActor(rani2b, t, [
        { t: B + tAct2b, dur: 0.00, pose: 'presentRight' },
        { t: tKekuatan,  dur: 0.85, pose: 'pointRight' },
        { t: tEtika,     dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(nadia2b, t, [
        { t: B + tAct2b, dur: 0.00, pose: 'presentLeft' },
        { t: tEtika,     dur: 0.85, pose: 'pointLeft' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 03 (00:28.60 – 00:40.25 · Shots 03A, 03B)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S04 & S11 of TC002_L3_KB1_LU3):
   - All 3 stakeholders of PT Mitra Logistik sit in their ergonomic swivel chairs at their
     open-knee-well workstations on the office floor (floorY = 845):
       * Left (x = 405): Pak Darma (Kepala Operasional)
       * Center (x = 955): Bu Wulan (Manajer Pengadaan)
       * Right (x = 1505): Mas Joko (Koordinator Gudang)
   - An overhead Golden-Cyan Trust Relay Conduit links all 3 workstations ("Kepercayaan
     Dibangun dari Rangkaian Interaksi Konsisten di Banyak Pihak ✓"), contrasted with
     "Bukan dari Satu Pertemuan Sesaat yang Terputus ✗".
============================================================================ */
(function buildScene03() {
  const B = 28.60, E = 40.25;
  const s = createStage('sc03_estafet_kepercayaan_b2b', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 845 });

  const tPenting    = B + wordLt('03A', 'penting', 1.40);
  const tPercaya    = B + wordLt('03B', 'kepercayaan', 3.40);
  const tRangkaian  = B + wordLt('03B', 'rangkaian', 4.85);
  const tKonsisten  = B + wordLt('03B', 'konsisten', 6.35);
  const tBanyak     = B + wordLt('03B', 'banyak', 7.35);
  const tSesaat     = B + wordLt('03B', 'sesaat', 9.95);

  const act3 = G({}, s.hero);
  drawPracticalSourceGlow(act3, B, [
    { lt: 0.0, x: 405,  y: 520, rx: 340, ry: 220, grad: 'url(#kkHaloCyan)', op: 0.34 },
    { lt: 4.5, x: 955,  y: 500, rx: 480, ry: 250, grad: 'url(#kkHaloGold)', op: 0.40 },
    { lt: 7.5, x: 1505, y: 520, rx: 380, ry: 220, grad: 'url(#kkHaloMint)', op: 0.38 }
  ]);

  drawSolidPill(act3, 960, 72, 'MENGAPA RENCANA INTERAKSI PENTING BAGI PELANGGAN BISNIS?', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 20, allCaps: true
  });

  // Overhead Trust Relay Conduit connecting all 3 stakeholder workstations (x = 405 -> 955 -> 1505, y = 395)
  const relayLine1 = LN('M 405 395 L 955 395', KK.CYAN_NEON, 8, act3, { opacity: '0', 'data-keep-facial-detail': '1' });
  const relayLine2 = LN('M 955 395 L 1505 395', KK.GOLD_WARM, 8, act3, { opacity: '0', 'data-keep-facial-detail': '1' });

  // 3 Stakeholder Workstations on the Floor (y = 845)
  const darma3 = mkKurzSeatedActor(act3, 405, 845, 0.76, 'darma', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 225
  });
  const wulan3 = mkKurzSeatedActor(act3, 955, 845, 0.76, 'wulan', 1, {
    monCol: KK.CYAN_SOFT,
    deskW: 225
  });
  const joko3  = mkKurzSeatedActor(act3, 1505, 845, 0.76, 'joko', -1, {
    monCol: KK.MINT_VIVID,
    deskW: 225
  });

  // 3 Plaques above each workstation
  drawWorkstationPlaque(
    act3, 405, 290, 460, 122,
    'PIHAK 1 · OPERASIONAL & SLA',
    'Pak Darma · Kepala Operasional',
    'Bukti Keandalan Layanan & Operasi ✓',
    KK.GOLD_WARM, tPenting,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act3, 955, 290, 460, 122,
    'PIHAK 2 · PENGADAAN & KONTRAK',
    'Bu Wulan · Manajer Pengadaan',
    'Kepatuhan Dokumen & Nilai Komersial ✓',
    KK.CYAN_SOFT, tPercaya,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act3, 1505, 290, 460, 122,
    'PIHAK 3 · PENGGUNA LAPANGAN',
    'Mas Joko · Koordinator Gudang',
    'Kelancaran Pemakaian Harian di Gudang ✓',
    KK.MINT_VIVID, tRangkaian,
    { icon: 'check' }
  );

  // Contrast Pills (Top warning vs Bottom takeaway)
  drawSolidPill(act3, 960, 155, 'Bukan dari Satu Pertemuan Sesaat yang Terputus ✗', KK.CRIMSON_DEEP, KK.WHITE_PURE, tSesaat - 0.35, {
    size: 18, icon: 'cross'
  });
  drawSolidPill(act3, 960, 778, 'Kepercayaan B2B Dibangun dari Rangkaian Interaksi Konsisten di Banyak Pihak ✓', KK.MINT_DEEP, KK.WHITE_PURE, tKonsisten, {
    size: 19, icon: 'check'
  });

  const KFS_3 = [
    [0.00,  945, 540, 1.00],
    [5.80,  960, 535, 1.03],
    [11.65, 975, 538, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    applyActCam(act3, KFS_3, lt);

    drawStrokeProgress(relayLine1, 550, t, tRangkaian, 0.70);
    drawStrokeProgress(relayLine2, 550, t, tBanyak - 0.30, 0.70);

    animateSceneActor(darma3.ch, t, [
      { t: B + 0.00,   dur: 0.00, pose: 'typingSeated' },
      { t: tPenting,   dur: 0.85, pose: 'inspectMonitorSeated' },
      { t: tKonsisten, dur: 0.85, pose: 'nodApproveSeated' }
    ], false, B);
    animateSceneActor(wulan3.ch, t, [
      { t: B + 0.00,   dur: 0.00, pose: 'inspectMonitorSeated' },
      { t: tPercaya,   dur: 0.85, pose: 'typingSeated' },
      { t: tBanyak,    dur: 0.85, pose: 'nodApproveSeated' }
    ], false, B);
    animateSceneActor(joko3.ch, t, [
      { t: B + 0.00,   dur: 0.00, pose: 'typingSeated' },
      { t: tRangkaian, dur: 0.85, pose: 'presentLeft' },
      { t: tKonsisten, dur: 0.85, pose: 'nodApproveSeated' }
    ], false, B);
  });
})();

/* ============================================================================
   SCENE 04 (00:40.25 – 01:01.95 · Shots 03C, 03D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S07 & S08 of TC002_L3_KB1_LU3):
   - Act 4a (0.00..9.50s local): Two Real Workplace Traps on the Floor (floorY = 845):
     Left: Jebakan 1 — Seated rep waiting passively beside a silent red telephone
     ("Hanya Menunggu Pelanggan Menghubungi Lebih Dulu ✗").
     Right: Jebakan 2 — Locked executive booth ("PENENTU KEPUTUSAN TERABAIKAN · 0 KONTAK")
     next to Mas Joko's busy warehouse desk ("Terlalu Sering ke Pihak Mudah Dijangkau ✗").
   - Act 4b (9.50..21.70s local): Modeled on S08 of TC002_L3_KB1_LU3 (floorY = 855).
     Framed by two gold Pilar Batas Kewenangan Perusahaan, Rani walks in with Easy-Ease
     and locks 4 Grounded Decision Podiums:
       1. SIAPA yang Dihubungi
       2. KAPAN Waktunya
       3. SALURAN Komunikasi Apa
       4. TUJUAN Setiap Interaksi
============================================================================ */
(function buildScene04() {
  const B = 40.25, E = 61.95;
  const s = createStage('sc04_jebakan_dan_kewenangan', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'crisis_alert', { horizonY: 845 });

  const tJebakan  = B + wordLt('03C', 'jebakan', 2.05);
  const tMenunggu = B + wordLt('03C', 'menunggu', 3.75);
  const tMudah    = B + wordLt('03C', 'mudah', 6.70);
  const tAbai     = B + wordLt('03C', 'terabaikan', 10.10);
  const tAct4b    = 10.65;
  const tWenang   = B + wordLt('03D', 'kewenangan', 11.40);
  const tSiapa    = B + 14.30;
  const tKapan    = B + 15.65;
  const tSaluran  = B + 16.95;
  const tTujuan   = B + 18.20;

  // ---------------- ACT 4A (0.00..10.65s local): TWO WORKPLACE TRAPS ----------------
  const act4a = G({}, s.hero);
  drawSolidPill(act4a, 960, 72, 'DUA JEBAKAN INTERAKSI TANPA RENCANA', KK.CRIMSON_DEEP, KK.GOLD_WARM, B + 0.12, {
    size: 20, allCaps: true
  });

  // Center Divider Pillar
  R(944, 145, 32, 700, '#2A1233', 8, act4a);
  R(956, 165, 8, 660, KK.CORAL_CRISIS, 4, act4a, { opacity: '0.65' });

  // LEFT ZONE: Jebakan 1 — Menunggu Pelanggan Menghubungi Lebih Dulu
  const trap1G = G({}, act4a);
  const repWait = mkKurzSeatedActor(trap1G, 415, 845, 0.78, 'staff_manual', 1, {
    monCol: KK.CORAL_CRISIS,
    deskW: 225
  });
  setCharMoodFace(repWait.ch, 'sad');

  // Side table with silent red rotary/desk phone ("0 Panggilan Masuk")
  drawEnvTable(trap1G, 725, 845, 165, 122, KK.WOOD_DARK, '#24122E');
  R(695, 695, 60, 28, KK.CORAL_CRISIS, 8, trap1G);
  R(685, 683, 80, 14, '#FF6B8B', 7, trap1G);

  const bubTrap1 = drawKokBisaBubbleChat(
    trap1G, 415, 390,
    'Tunggu pelanggan menelpon duluan saja...',
    'Kok belum ada kabar sama sekali ya?',
    'downCenter',
    { col2: KK.CORAL_CRISIS }
  );
  animateEasyProp(bubTrap1.el, 415, 390, tMenunggu, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    trap1G, 520, 225, 690, 132,
    'JEBAKAN 1 · PASIF & REAKTIF',
    'Hanya Menunggu Pelanggan Menghubungi Lebih Dulu',
    'Tidak Ada Inisiatif Strategis dari Pengelola Akun ✗',
    KK.CORAL_CRISIS, tJebakan,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // RIGHT ZONE: Jebakan 2 — Terlalu Sering ke Pihak Mudah, Penentu Keputusan Terabaikan
  const trap2G = G({}, act4a);
  // Locked glass booth for Pengambil Keputusan Utama (x = 1155, y = 845)
  R(1055, 365, 220, 480, '#1C102B', 14, trap2G);
  R(1073, 385, 184, 235, 'rgba(255, 77, 109, 0.14)', 10, trap2G);
  R(1073, 470, 184, 38, KK.CRIMSON_DEEP, 8, trap2G);
  TX(1165, 494, 'PENENTU: 0 KONTAK ✗', 13.5, KK.WHITE_PURE, trap2G, { weight: 700 });

  // Mas Joko seated at warehouse desk on far right (x = 1525, y = 845)
  const joko4a = mkKurzSeatedActor(trap2G, 1525, 845, 0.76, 'joko', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 215
  });

  drawWorkstationPlaque(
    trap2G, 1430, 225, 690, 132,
    'JEBAKAN 2 · SALAH SASARAN PRIORITAS',
    'Terlalu Sering ke Pihak yang Mudah Dijangkau',
    'Pengambil Keputusan Utama Justru Terabaikan ✗',
    KK.AMBER_HOT, tMudah,
    { icon: 'cross' }
  );

  drawSolidPill(act4a, 960, 778, 'Tanpa Rencana: Reaktif Menunggu ATAU Sibuk di Pihak Mudah Sementara Penentu Terabaikan ✗', KK.NAVY_CARD, KK.WHITE_PURE, tAbai - 0.35, {
    size: 18, icon: 'cross'
  });

  // ---------------- ACT 4B (10.65..21.70s local): 4 DECISIONS WITHIN AUTHORITY CORRIDOR ----------------
  const act4b = G({ opacity: '0' }, s.hero);
  act4b.__subTransMode = 'dollyPanRight';

  // Calm Command Backdrop for Act 4b so authority corridor feels empowering & clear
  R(-400, -240, 2720, 1085, 'url(#kkSkyCyan)', 0, act4b, { 'data-bg-fixed': '1' });
  R(-400, 845, 2720, 420, 'url(#kkFloorCyan)', 0, act4b, { 'data-bg-fixed': '1' });
  R(-400, 843, 2720, 5, KK.GOLD_WARM, 0, act4b, { opacity: '0.65', 'data-bg-fixed': '1' });

  drawSolidPill(act4b, 960, 72, 'EMPAT KEPUTUSAN MANDIRI DALAM BATAS KEWENANGAN PERUSAHAAN', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct4b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Left & Right Architectural Authority Pillars ("BATAS KEWENANGAN PERUSAHAAN" — Modeled on S08 of TC002_L3_KB1_LU3)
  [445, 1815].forEach((px) => {
    R(px - 18, 155, 36, 690, '#142B5E', 8, act4b);
    R(px - 5, 175, 10, 650, KK.GOLD_WARM, 4, act4b, { opacity: '0.75' });
  });

  // Rani walking smoothly into the authority zone on the left (x: 175 -> 295, y = 845)
  const rani4b = mkKurzChar(act4b, 175, 845, 0.80, 'rani', 1);

  // 4 Grounded Decision Podiums inside the Authority Corridor (x = 615, 925, 1235, 1545)
  drawFloorPodiumCard(
    act4b, 615, 845, 278, 250,
    'KEPUTUSAN 1 · SASARAN',
    'SIAPA Dihubungi',
    'Prioritas Peran & Penentu',
    KK.CYAN_SOFT, tSiapa,
    { cardCY: 455, titleSize: 18, subSize: 13.5, pillStr: 'Pak Darma · Bu Wulan ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act4b, 925, 845, 278, 250,
    'KEPUTUSAN 2 · WAKTU',
    'KAPAN Waktunya',
    'Momentum & Siklus Tinjauan',
    KK.GOLD_WARM, tKapan,
    { cardCY: 435, titleSize: 18, subSize: 13.5, pillStr: 'Jadwal Terencana ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act4b, 1235, 845, 278, 250,
    'KEPUTUSAN 3 · MEDIA',
    'SALURAN Apa',
    'Rapat Resmi · Dokumen · Telp',
    KK.TEAL_BRIGHT, tSaluran,
    { cardCY: 415, titleSize: 18, subSize: 13.5, badgeInk: KK.WHITE_PURE, pillStr: 'Saluran Efektif ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act4b, 1545, 845, 278, 250,
    'KEPUTUSAN 4 · TARGET',
    'TUJUAN Interaksi',
    'Hasil Spesifik Tiap Kontak',
    KK.MINT_VIVID, tTujuan,
    { cardCY: 395, titleSize: 18, subSize: 13.5, pillStr: 'Target Keputusan Jelas ✓', icon: 'check' }
  );

  drawSolidPill(act4b, 1130, 778, 'Diputuskan Sendiri oleh Pengelola Akun dalam Batas Kewenangan Perusahaan ✓', KK.MINT_DEEP, KK.WHITE_PURE, tWenang + 0.35, {
    size: 18.5, icon: 'check'
  });

  const KFS_4A = [
    [0.00,  950, 540, 1.00],
    [5.20,  965, 536, 1.03],
    [10.65, 975, 536, 1.03]
  ];
  const KFS_4B = [
    [10.65, 960, 540, 1.00],
    [16.20, 975, 536, 1.03],
    [21.70, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u4b = subEnv(lt, tAct4b, null, 0.60, 0.55);
    const u4a = smoothUnderOp(u4b);

    showAct(act4a, u4a);
    showAct(act4b, u4b);
    applyActCam(act4a, KFS_4A, lt);
    applyActCam(act4b, KFS_4B, lt);

    if (u4a > 0.01) {
      animateSceneActor(repWait.ch, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'idleWaitSeated' },
        { t: tMenunggu, dur: 0.85, pose: 'checkWatch' }
      ], false, B);
      animateSceneActor(joko4a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: tMudah,   dur: 0.85, pose: 'presentRight' }
      ], false, B);
    }
    if (u4b > 0.01) {
      animateCharWalkSegment(rani4b, t, 175, 295, 845, 0.80, B + tAct4b, 1.75, 'presentRight', 'pointRight', true, B);
    }
  });
})();

/* ============================================================================
   SCENE 05 (01:01.95 – 01:33.60 · Shots 04A, 04B, 04C, 04D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S05 & S16 of TC002_L3_KB1_LU3):
   - Act 5a (0.00..13.85s local): 5 Grounded Buying Center Podiums across the Office Floor (floorY = 845):
     Rani & Nadia map the 5 decision roles in a business customer organization:
       1. Pengguna Sehari-hari
       2. Pemberi Pengaruh Teknis
       3. Pembeli (Pengadaan)
       4. Pengambil Keputusan Akhir
       5. Penjaga Akses Informasi
   - Act 5b (13.85..22.75s local): Inside PT Mitra Logistik's Internal Conference Room (without Rani!):
     Mas Joko (Champion Internal) walks up to the presentation screen ("WAKTU TUNGGU GUDANG -28%")
     and actively advocates Rani's solution in front of seated Pak Darma and Bu Wulan!
   - Act 5c (22.75..31.65s local): Real 3-Workstation Mapping at PT Mitra Logistik (floorY = 845):
     Pak Darma (Pengambil Keputusan), Bu Wulan (Pembeli / Pengadaan), Mas Joko (Pengguna & Champion Internal).
============================================================================ */
(function buildScene05() {
  const B = 61.95, E = 93.60;
  const s = createStage('sc05_lima_peran_dan_champion', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tLima      = B + wordLt('04B', 'lima', 4.65);
  const tPengguna  = B + wordLt('04B', 'pengguna', 6.15);
  const tPengaruh  = B + wordLt('04B', 'pengaruh', 7.45);
  const tPembeli   = B + wordLt('04B', 'pembeli', 9.05);
  const tKeputusan = B + wordLt('04B', 'keputusan', 10.80);
  const tPenjaga   = B + wordLt('04B', 'penjaga', 12.15);

  const tAct5b     = 13.85;
  const tChampion  = B + wordLt('04C', 'champion', 16.95);
  const tManfaat   = B + wordLt('04C', 'manfaat', 18.85);
  const tRapatInt  = B + wordLt('04C', 'rapat', 21.85);

  const tAct5c     = 22.85;
  const tDarma     = B + wordLt('04D', 'darma', 24.30);
  const tWulan     = B + wordLt('04D', 'wulan', 26.25);
  const tJoko      = B + wordLt('04D', 'joko', 28.45);

  // ---------------- ACT 5A (0.00..13.85s local): 5 BUYING CENTER PODIUMS ON THE FLOOR ----------------
  const act5a = G({}, s.hero);
  drawFiveSteppingStones(act5a, 1, 0);
  drawSolidPill(act5a, 1020, 72, 'LANGKAH 1 · MENGENALI 5 PERAN DI SISI PELANGGAN BISNIS', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19.5, allCaps: true
  });

  // Nadia & Rani on the left floor (x = 125 & x = 235 -> 325)
  const nadia5a = mkKurzChar(act5a, 125, 845, 0.76, 'nadia', 1);
  const rani5a  = mkKurzChar(act5a, 225, 845, 0.80, 'rani', 1);

  const ROLE_PODIUMS = [
    { cx: 560,  cy: 470, badge: 'PERAN 1', title: 'Pengguna Harian',   sub: 'Operasional Lapangan', pill: 'Pemakai Langsung', col: KK.CYAN_SOFT,   t0: tPengguna },
    { cx: 830,  cy: 450, badge: 'PERAN 2', title: 'Pemberi Pengaruh',  sub: 'Kajian Spesifikasi',   pill: 'Penilai Teknis',   col: KK.TEAL_BRIGHT, t0: tPengaruh, badgeInk: KK.WHITE_PURE },
    { cx: 1100, cy: 430, badge: 'PERAN 3', title: 'Pembeli Resmi',     sub: 'Bagian Pengadaan',     pill: 'Kontrak & Harga',  col: KK.GOLD_WARM,   t0: tPembeli },
    { cx: 1370, cy: 410, badge: 'PERAN 4', title: 'Penentu Keputusan', sub: 'Otoritas Akhir',       pill: 'Persetujuan Final',col: KK.MINT_VIVID,  t0: tKeputusan },
    { cx: 1640, cy: 390, badge: 'PERAN 5', title: 'Penjaga Akses',     sub: 'Pengatur Informasi',   pill: 'Gerbang Komunikasi',col: KK.AMBER_HOT,  t0: tPenjaga }
  ];

  ROLE_PODIUMS.forEach((rp) => {
    drawFloorPodiumCard(
      act5a, rp.cx, 845, 246, 238,
      rp.badge, rp.title, rp.sub, rp.col, rp.t0,
      { cardCY: rp.cy, titleSize: 17.5, subSize: 13.5, badgeInk: rp.badgeInk || KK.INK_DARK, pillStr: rp.pill, icon: 'check' }
    );
  });

  drawSolidPill(act5a, 1060, 778, 'Keputusan Bisnis Melibatkan 5 Peran: Pengguna, Pengaruh, Pembeli, Penentu, & Penjaga Akses', KK.NAVY_CARD, KK.WHITE_PURE, tLima, {
    size: 18
  });

  // ---------------- ACT 5B (13.85..22.85s local): CHAMPION INTERNAL IN INTERNAL MEETING (SHOW, DON'T TELL!) ----------------
  const act5b = G({ opacity: '0' }, s.hero);
  act5b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act5b, 960, 72, 'PERAN PENDUKUNG INTERNAL (CHAMPION) DI RUANG RAPAT PELANGGAN', KK.NAVY_CARD, KK.MINT_VIVID, B + tAct5b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Floor-standing Presentation Easel / Monitor on Left of PT Mitra Logistik's Conference Room (x = 420, y = 845)
  const screenG = G({}, act5b);
  R(395, 560, 26, 285, '#132852', 6, screenG);
  R(330, 828, 156, 17, '#1B3770', 6, screenG);
  R(150, 225, 535, 345, KK.NAVY_CARD, 20, screenG, { filter: 'url(#propRimShadow)' });
  R(150, 225, 535, 48, KK.MINT_VIVID, 18, screenG);
  TX(417, 256, 'SIMULASI MANFAAT SOLUSI · DATA GUDANG', 15.5, KK.INK_DARK, screenG, { weight: 700, 'letter-spacing': '0.04em' });
  TX(417, 325, 'Waktu Tunggu Bongkar-Muat Turun -28%', 20, KK.WHITE_PURE, screenG, { weight: 600 });
  // Before vs After bar visual inside screen
  R(210, 365, 380, 34, '#3B1C38', 8, screenG);
  TX(400, 388, 'Sebelum: Antrean Gudang 4,2 Jam ✗', 14.5, '#FFD1DC', screenG, { weight: 600 });
  R(210, 415, 270, 34, KK.MINT_DEEP, 8, screenG);
  TX(345, 438, 'Sesudah Solusi: 3,0 Jam (-28%) ✓', 14.5, KK.WHITE_PURE, screenG, { weight: 600 });
  R(190, 480, 455, 56, '#0E1F46', 14, screenG);
  TX(417, 514, 'Merasakan Langsung Manfaat Solusi Kita ✓', 16, KK.GOLD_WARM, screenG, { weight: 600 });

  // Mas Joko (Champion Internal) walking up in the center (x: 785 -> 915, y = 845) presenting to Pak Darma & Bu Wulan!
  const joko5b = mkKurzChar(act5b, 785, 845, 0.80, 'joko', 1);

  const bubJoko5b = drawKokBisaBubbleChat(
    act5b, 915, 370,
    'Pak Darma, Bu Wulan, solusi ini terbukti',
    'memangkas waktu tunggu gudang kami 28%!',
    'downCenter',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubJoko5b.el, 915, 370, tChampion, { dy: 16, dur: 0.48 });

  // Seated Pak Darma (x = 1315) & Seated Bu Wulan (x = 1655) listening & nodding in their internal meeting
  const darma5b = mkKurzSeatedActor(act5b, 1315, 845, 0.76, 'darma', -1, {
    monCol: KK.GOLD_WARM,
    deskW: 215
  });
  const wulan5b = mkKurzSeatedActor(act5b, 1655, 845, 0.76, 'wulan', -1, {
    monCol: KK.CYAN_SOFT,
    deskW: 215
  });

  drawWorkstationPlaque(
    act5b, 1485, 235, 620, 128,
    'CHAMPION INTERNAL (PENDUKUNG DI DALAM PELANGGAN)',
    'Ikut Memperjuangkan Solusimu di Rapat Internal Mereka',
    'Mendorong Persetujuan Saat Kamu Tidak di Ruangan ✓',
    KK.GOLD_WARM, tManfaat,
    { icon: 'check' }
  );

  drawSolidPill(act5b, 960, 778, 'Champion Internal: Merasakan Manfaat Solusi & Memperjuangkannya di Rapat Internal ✓', KK.MINT_DEEP, KK.WHITE_PURE, tRapatInt - 0.35, {
    size: 18.5, icon: 'check'
  });

  // ---------------- ACT 5C (22.85..31.65s local): PT MITRA LOGISTIK 3-ROLE MAPPING ----------------
  const act5c = G({ opacity: '0' }, s.hero);
  act5c.__subTransMode = 'dollyPanRight';

  drawSolidPill(act5c, 960, 72, 'PEMETAAN PERAN NYATA DI PT MITRA LOGISTIK', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct5c + 0.12, {
    size: 20, allCaps: true
  });

  const darma5c = mkKurzSeatedActor(act5c, 405, 845, 0.78, 'darma', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 230
  });
  const wulan5c = mkKurzSeatedActor(act5c, 955, 845, 0.78, 'wulan', 1, {
    monCol: KK.CYAN_SOFT,
    deskW: 230
  });
  const joko5c  = mkKurzSeatedActor(act5c, 1505, 845, 0.78, 'joko', -1, {
    monCol: KK.MINT_VIVID,
    deskW: 230
  });

  drawWorkstationPlaque(
    act5c, 405, 255, 510, 148,
    '1. PAK DARMA · KEPALA OPERASIONAL',
    'Peran: PENGAMBIL KEPUTUSAN',
    'Otoritas Penentu Persetujuan Akhir ✓',
    KK.GOLD_WARM, tDarma,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act5c, 955, 255, 510, 148,
    '2. BU WULAN · BAGIAN PENGADAAN',
    'Peran: PEMBELI RESMI',
    'Mengurus Proses Pengadaan & Kontrak ✓',
    KK.CYAN_SOFT, tWulan,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act5c, 1505, 255, 510, 148,
    '3. MAS JOKO · KOORDINATOR GUDANG',
    'Peran: PENGGUNA & CHAMPION',
    'Pendukung Internal di Lapangan ✓',
    KK.MINT_VIVID, tJoko,
    { icon: 'check' }
  );

  drawSolidPill(act5c, 960, 778, 'PT Mitra Logistik: Pak Darma (Penentu) · Bu Wulan (Pembeli) · Mas Joko (Champion) ✓', KK.NAVY_CARD, KK.WHITE_PURE, tJoko + 0.35, {
    size: 18.5, icon: 'check'
  });

  const KFS_5A = [
    [0.00,  945, 540, 1.00],
    [7.20,  970, 536, 1.03],
    [13.85, 980, 536, 1.03]
  ];
  const KFS_5B = [
    [13.85, 950, 540, 1.00],
    [18.50, 970, 536, 1.03],
    [22.85, 975, 536, 1.03]
  ];
  const KFS_5C = [
    [22.85, 950, 540, 1.00],
    [27.20, 965, 536, 1.03],
    [31.65, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u5bRaw = subEnv(lt, tAct5b, tAct5c, 0.58, 0.58);
    const u5c    = subEnv(lt, tAct5c, null, 0.58, 0.55);
    const u5b    = clamp01(u5bRaw * smoothUnderOp(u5c));
    const u5a    = clamp01(smoothUnderOp(subEnv(lt, tAct5b, null, 0.58, 0.55)));

    showAct(act5a, u5a);
    showAct(act5b, u5b);
    showAct(act5c, u5c);
    applyActCam(act5a, KFS_5A, lt);
    applyActCam(act5b, KFS_5B, lt);
    applyActCam(act5c, KFS_5C, lt);

    if (u5a > 0.01) {
      animateCharWalkSegment(rani5a, t, 225, 325, 845, 0.80, B + 0.00, 1.75, 'presentRight', 'pointRight', true, B);
      animateSceneActor(nadia5a, t, [
        { t: B + 0.00,   dur: 0.00, pose: 'presentRight' },
        { t: tPembeli,   dur: 0.85, pose: 'pointRight' }
      ], false, B);
    }
    if (u5b > 0.01) {
      animateCharWalkSegment(joko5b, t, 785, 915, 845, 0.80, B + tAct5b, 1.65, 'presentRight', 'presentBoth', false, B);
      animateSceneActor(darma5b.ch, t, [
        { t: B + tAct5b, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tManfaat,   dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(wulan5b.ch, t, [
        { t: B + tAct5b, dur: 0.00, pose: 'typingSeated' },
        { t: tRapatInt,  dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u5c > 0.01) {
      animateSceneActor(darma5c.ch, t, [
        { t: B + tAct5c, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tDarma,     dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(wulan5c.ch, t, [
        { t: B + tAct5c, dur: 0.00, pose: 'typingSeated' },
        { t: tWulan,     dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(joko5c.ch, t, [
        { t: B + tAct5c, dur: 0.00, pose: 'presentLeft' },
        { t: tJoko,      dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
  });
})();
