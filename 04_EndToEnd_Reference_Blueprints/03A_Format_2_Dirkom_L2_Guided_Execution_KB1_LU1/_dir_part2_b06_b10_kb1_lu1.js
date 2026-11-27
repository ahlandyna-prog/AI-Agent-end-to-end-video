/* ============================================================================
   TC-002 LEVEL 2 · KB 1 · LU 1 — MERUMUSKAN KEBUTUHAN SPESIFIK SUATU FUNGSI
   VISUAL DIRECTOR'S "SHOW, DON'T TELL" CUT (TC-002 LEVEL 3 GOLDEN STANDARD)
   PART 2: BLOCKS B06 .. B10 + CUSTOM_TRANS_MODES + SMOOTH 2-KEYFRAME STAGE KEYS
============================================================================ */

/* ============================================================================
   SLOT 5 · B06 (13.733s) — TEMUAN LAPANGAN: PETUGAS MENYALIN DATA MANUAL DI ANTARA 2 SISTEM (6a)
   vs MENAMBAH PETUGAS HANYA SEMENTARA • LIBATKAN TEKNOLOGI INFORMASI (6b)!
============================================================================ */
(function buildB06() {
  const S = 5 * SLOT_STRIDE;
  const st = createStage('b06_salin_manual_dua_sistem_ti', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 2, 1, 'Langkah 2 • Temuan Akar Masalah & Fungsi Terkait', S, 0.55, 4.00);
  buildKokBisaWorld(st, 'command_cyan', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 6A (0.00..7.43s): PETUGAS MENYALIN DATA MANUAL DI ANTARA DUA SISTEM BELUM TERHUBUNG
  // =========================================================================
  const act6a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 102, {
    align: 'center', variant: 'riseBlur',
    title: 'Akar Isu: Petugas Menyalin Manual di Antara Dua Sistem',
    titleSize: 27, highlights: ['Akar', 'Isu:', 'Menyalin', 'Manual', 'Dua', 'Sistem'],
    tIn: 1.45, tOut: 6.45
  }, S);

  const dualDeskStage = G({ transform: 'translate(960, 514)', opacity: '0', 'data-self-tf': '1' }, act6a);
  R(-510, -242, 1020, 488, '#0D2044', 26, dualDeskStage, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(-470, -218, 940, 46, '#15254E', 14, dualDeskStage);
  TX(0, -189, 'OBSERVASI MEJA PETUGAS • DUA SISTEM BELUM TERHUBUNG', 15.5, '#FFD166', dualDeskStage, { weight: 700 });

  // Left Monitor A: Sistem Tiket Keluhan (x = -295, y = -36) — 100% clear of seated officer head at x = 0!
  const monAG = G({ transform: 'translate(-295, -36)' }, dualDeskStage);
  R(-172, -108, 344, 186, '#102952', 16, monAG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.5' });
  R(-156, -92, 312, 32, '#091834', 8, monAG);
  TX(0, -71, 'SISTEM A • TIKET KELUHAN', 13.5, '#5CE1E6', monAG, { weight: 700 });
  R(-152, -46, 304, 24, '#163868', 6, monAG);
  TX(-14, -29, 'ID Pelanggan: PLG-88412', 12.5, '#FFFFFF', monAG, { weight: 600 });
  R(-152, -12, 304, 24, '#163868', 6, monAG);
  TX(-18, 5, 'Status: Salin Data (Ctrl+C)', 12.5, '#FFD166', monAG, { weight: 700 });
  R(-36, 78, 72, 22, '#6E87A2', 4, monAG);

  // Right Monitor B: Sistem Data Pelanggan (x = +295, y = -36) — 100% clear of seated officer head at x = 0!
  const monBG = G({ transform: 'translate(295, -36)' }, dualDeskStage);
  R(-172, -108, 344, 186, '#261332', 16, monBG, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2.5' });
  R(-156, -92, 312, 32, '#14091E', 8, monBG);
  TX(0, -71, 'SISTEM B • DATA JARINGAN', 13.5, '#FF9EBB', monBG, { weight: 700 });
  R(-152, -46, 304, 24, '#3B1836', 6, monBG);
  TX(-14, -29, 'Tempel Manual: PLG-88412', 12.5, '#FFFFFF', monBG, { weight: 600 });
  R(-152, -12, 304, 24, '#3B1836', 6, monBG);
  TX(-18, 5, 'Input Ulang (Ctrl+V) !', 12.5, '#FFD166', monBG, { weight: 700 });
  R(-36, 78, 72, 22, '#6E87A2', 4, monBG);

  // Top Disconnected Cable Badge Between Monitor A & Monitor B (y = -132, well above officer head!)
  const gapBadge6a = G({ transform: 'translate(0, -132)', opacity: '0', 'data-self-tf': '1' }, dualDeskStage);
  LN('M -122 0 L -74 0 M 74 0 L 122 0', '#FF4D6D', 4, gapBadge6a, { 'stroke-dasharray': '8 6' });
  R(-78, -18, 156, 36, '#6E1433', 18, gapBadge6a, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2' });
  TX(0, 5, 'BELUM TERHUBUNG ✕', 11.5, '#FFD166', gapBadge6a, { weight: 700 });

  // Seated Frontline Officer in the Center Turning Left <-> Right Between Monitor A & Monitor B
  const underOfficerDesk6a = G({}, dualDeskStage);
  const officer6a = mkDirActor(underOfficerDesk6a, 0, 206, 0.64, 'teknisi', 1, {
    seated: true,
    noHelmet: true,
    officeLanyard: true
  });
  drawFullFrontDesk(dualDeskStage, 0, 244, 920, 110, KK.WOOD_WARM, '#0A1733');

  // Bottom Status Pill on the Desk Front
  const manualBanner6a = G({ transform: 'translate(0, 188)', opacity: '0', 'data-self-tf': '1' }, dualDeskStage);
  R(-295, -24, 590, 48, '#6E1433', 24, manualBanner6a);
  TX(0, 6, 'PETUGAS MENYALIN DATA MANUAL ANTAR-SISTEM (CTRL+C ⇄ CTRL+V) !', 14.5, '#FFD166', manualBanner6a, { weight: 700 });

  const bgRaka6aG = G({ filter: 'url(#lu1BgCharDof18)' }, act6a);
  const raka6a  = mkDirActor(bgRaka6aG, 1765, 788, 0.72, 'raka',  -1, { architect: true });
  // 2.5D Foreground Protagonist: Nadia in Foreground Left (y = 862, sc = 0.86, 100% sharp)
  const nadia6a = mkDirActor(act6a, 152,  862, 0.86, 'nadia', 1,  { architect: true });

  // =========================================================================
  // ACT 6B (7.43..13.733s): CENTER PROTAGONIST ANCHOR STAGE (Nadia at x = 960!) —
  // TAMBAH PETUGAS (LEFT cx = 415) vs LIBATKAN TI (RIGHT cx = 1505) FLANKING NADIA IN THE CENTER!
  // =========================================================================
  const act6b = G({ opacity: '0' }, st.hero);
  drawAppleKeynoteText(st.ui, 960, 100, {
    align: 'center', variant: 'riseBlur',
    title: 'Solusi Akar Masalah: Libatkan Fungsi Teknologi Informasi',
    titleSize: 27, highlights: ['Solusi', 'Akar', 'Masalah:', 'Teknologi', 'Informasi'],
    tIn: 7.95, tOut: 12.60
  }, S);

  // Left Workstation Card: Menambah Jumlah Petugas (Meredakan Gejala Sementara, cx = 415)
  const cardTemp6b = G({ transform: 'translate(415, 504)', opacity: '0', 'data-self-tf': '1' }, act6b);
  R(-255, -216, 510, 424, '#241230', 24, cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2.5' });
  R(-255, -216, 510, 12, '#FF4D6D', 6, cardTemp6b);
  TX(0, -168, '✗ MENAMBAH PETUGAS • HANYA SEMENTARA', 15, '#FF9EBB', cardTemp6b, { weight: 700 });
  // Mini Dual-Screen Unlinked Desk Diagram inside Left Card
  R(-215, -134, 430, 118, '#14091E', 14, cardTemp6b);
  R(-188, -112, 134, 68, '#163868', 8, cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(-121, -82, 'SISTEM A', 12, '#5CE1E6', cardTemp6b, { weight: 700 });
  TX(-121, -60, 'Salin Manual', 11, '#FFFFFF', cardTemp6b, { weight: 500 });
  CI(0, -78, 22, '#6E1433', cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '2' });
  TX(0, -72, '✕', 16, '#FFD166', cardTemp6b, { weight: 700 });
  R(54, -112, 134, 68, '#3B1836', 8, cardTemp6b, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '1.8' });
  TX(121, -82, 'SISTEM B', 12, '#FF9EBB', cardTemp6b, { weight: 700 });
  TX(121, -60, 'Input Ulang !', 11, '#FFD166', cardTemp6b, { weight: 600 });
  TX(0, 22, 'Menambah Jumlah Petugas Baru', 19, '#FFFFFF', cardTemp6b, { weight: 700 });
  TX(0, 54, 'Petugas baru tetap terjebak salin manual 2 sistem', 14, '#FFD6E0', cardTemp6b, { weight: 500 });
  R(-212, 118, 424, 50, '#6E1433', 25, cardTemp6b);
  TX(0, 149, 'HANYA MEREDAKAN GEJALA SEMENTARA ✕', 14.5, '#FFD166', cardTemp6b, { weight: 700 });

  // Right Workstation Card: Hubungkan Kedua Sistem -> Libatkan Fungsi TI (cx = 1505)
  const cardTi6b = G({ transform: 'translate(1505, 504)', opacity: '0', 'data-self-tf': '1' }, act6b);
  R(-255, -216, 510, 424, '#0E3339', 24, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.5' });
  R(-255, -216, 510, 12, '#2ED598', 6, cardTi6b);
  TX(0, -168, '✓ HUBUNGKAN 2 SISTEM • SOLUSI AKAR ISU', 15, '#2ED598', cardTi6b, { weight: 700 });
  // Mini Dual-Screen Connected Automated Bridge Diagram inside Right Card
  R(-215, -134, 430, 118, '#081D24', 14, cardTi6b);
  R(-192, -112, 126, 68, '#103642', 8, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(-129, -82, 'SISTEM A', 12, '#5CE1E6', cardTi6b, { weight: 700 });
  TX(-129, -60, 'Tiket Masuk', 11, '#FFFFFF', cardTi6b, { weight: 500 });
  R(-54, -96, 108, 36, '#178F68', 18, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  TX(0, -73, '⇄ OTOMATIS ✓', 11.5, '#FFD166', cardTi6b, { weight: 700 });
  R(66, -112, 126, 68, '#103642', 8, cardTi6b, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '1.8' });
  TX(129, -82, 'SISTEM B', 12, '#2ED598', cardTi6b, { weight: 700 });
  TX(129, -60, 'Sinkron Langsung', 11, '#BCEEFF', cardTi6b, { weight: 600 });
  TX(0, 22, 'Hubungkan Kedua Sistem Layanan', 19, '#FFFFFF', cardTi6b, { weight: 700 });
  TX(0, 54, 'Hapus beban salin manual di meja pusat bantuan', 14, '#BCEEFF', cardTi6b, { weight: 500 });
  R(-212, 118, 424, 50, '#178F68', 25, cardTi6b);
  TX(0, 149, 'LIBATKAN FUNGSI TEKNOLOGI INFORMASI (TI) ✓', 14.5, '#FFD166', cardTi6b, { weight: 700 });

  // Center Protagonist Anchor: Nadia stands in the CENTER of the frame (x = 960) between the two contrasting options!
  const nadia6b = mkDirActor(act6b, 960, 808, 0.82, 'nadia', 1, { architect: true });
  addCalmThreeLayerDepth(act6b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo6b = easeInOutCubic(clamp01((lt - 7.30) / 0.52));
    const opA = smoothUnderOp(uTo6b);
    const opB = uTo6b;
    showAct(act6a, opA);
    showAct(act6b, opB);

    if (opA > 0.004) {
      // Contextual Highlight Camera Zoom / Track-In to Center Workstation (Gambar 5 Request: zoom in to center as VO explains manual copy-paste!)
      const camKfs6a = [
        [0.0,  960, 524, 1.00],
        [2.4,  960, 518, 1.02],
        [4.2,  960, 510, 1.32],
        [7.25, 960, 510, 1.34]
      ];
      applyActCam(act6a, camKfs6a, lt);
      const curCam6a = evalActCam(camKfs6a, lt);
      const zoomOutShift6a = clamp01((curCam6a.z - 1.04) / 0.24) * 260;
      const charEdgeOp6a = clamp01(1.0 - (curCam6a.z - 1.06) / 0.16);

      popCardUniform(dualDeskStage, 960, 514, lt, 0.45, 0.44, 0.0);
      // Exact VO Order: "menyalin@3.63 data secara manual di antara dua sistem yang belum@6.07 terhubung"
      popCardUniform(manualBanner6a, 0, 188, lt, 3.63, 0.40, 0.0);
      popCardUniform(gapBadge6a, 0, -132, lt, 5.84, 0.38, 0.0);

      // Seated officer turns head & torso left <-> right between Monitor A and Monitor B while typing manually
      const sw6a = clamp01((lt - 1.5) / 0.5) * 0.76;
      actDirChar(officer6a, t, S, 'typingSeated', 'stressed', { sweat: sw6a });
      if (officer6a.head && officer6a.torso) {
        const turnOsc = Math.sin(lt * 3.2);
        officer6a.head.r = turnOsc * 11.0;
        officer6a.head.tx = turnOsc * 8.5;
        officer6a.torso.r = turnOsc * 4.5;
        officer6a.head.apply();
        officer6a.torso.apply();
      }

      nadia6a.place.setAttribute('transform', `translate(${(152 - zoomOutShift6a).toFixed(2)}, 862) scale(0.86)`);
      nadia6a.place.setAttribute('opacity', charEdgeOp6a.toFixed(3));
      nadia6a.place.style.display = charEdgeOp6a <= 0.01 ? 'none' : 'block';
      if (nadia6a.floorShadow) {
        nadia6a.floorShadow.setAttribute('cx', (152 - zoomOutShift6a).toFixed(2));
        nadia6a.floorShadow.setAttribute('cy', '863');
        nadia6a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp6a).toFixed(3));
      }

      raka6a.place.setAttribute('transform', `translate(${(1765 + zoomOutShift6a).toFixed(2)}, 788) scale(-0.72, 0.72)`);
      raka6a.place.setAttribute('opacity', charEdgeOp6a.toFixed(3));
      raka6a.place.style.display = charEdgeOp6a <= 0.01 ? 'none' : 'block';
      if (raka6a.floorShadow) {
        raka6a.floorShadow.setAttribute('cx', (1765 + zoomOutShift6a).toFixed(2));
        raka6a.floorShadow.setAttribute('cy', '789');
        raka6a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp6a).toFixed(3));
      }

      if (charEdgeOp6a > 0.01) {
        actDirChar(nadia6a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'presentRight' },
          { t: S + 2.8, dur: 0.95, pose: 'pointR' }
        ], [
          { t: S + 0.4, expr: 'focused' },
          { t: S + 2.8, dur: 0.70, expr: 'serious' }
        ], { isSpeaking: lt >= 1.40 && lt <= 7.05, posture: 'leanIn' });

        actDirChar(raka6a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
          { t: S + 3.0, dur: 0.95, pose: 'pointL' }
        ], 'worried', { posture: 'nod' });
      }
    }

    if (opB > 0.004) {
      // Subject-Led Camera: starts framed closer on Nadia in the Center (z=1.10), then pulls back to reveal both cards
      applyActCam(act6b, [
        [7.30,  960, 548, 1.10],
        [8.20,  960, 516, 1.00],
        [13.73, 960, 512, 1.02]
      ], lt);

      popCardUniform(cardTemp6b, 415, 504, lt, 8.00, 0.42, 0.0);
      popCardUniform(cardTi6b, 1505, 504, lt, 10.54, 0.44, 0.0);

      actDirChar(nadia6b, t, S, [
        { t: S + 7.5,  dur: 0,    pose: 'pointL' },
        { t: S + 8.8,  dur: 0.95, pose: 'shrugQuestion' },
        { t: S + 10.5, dur: 0.95, pose: 'pointR' },
        { t: S + 11.8, dur: 0.95, pose: 'presentBoth' }
      ], [
        { t: S + 7.5,  expr: 'skeptical' },
        { t: S + 10.5, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 7.85 && lt <= 13.05, posture: 'leanIn' });
    }
  });
})();

/* ============================================================================
   SLOT 6 · B07 (25.867s) — LANGKAH 3: MEJA ARSITEK TOP-DOWN KERANGKA BAKU & TARGET ≥ 80% (7a)
   + LUP KATA NETRAL TANPA MENYALAHKAN & UJI KEJELASAN FUNGSI LAIN (7b)!
============================================================================ */
(function buildB07() {
  const S = 6 * SLOT_STRIDE;
  const st = createStage('b07_langkah3_kerangka_baku_80persen', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 3, 2, 'Langkah 3 • Tulis Kerangka Baku & Ukuran 80%', S, 0.65, 4.10);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 7A (0.00..16.34s): 90° TOP-DOWN ARCHITECT DESK — KERANGKA BAKU & TARGET ≥ 80%
  // =========================================================================
  const actDesk7a = G({}, st.hero);
  R(-320, -220, 2560, 1520, '#6B4224', 0, actDesk7a);
  for (let i = 0; i < 10; i++) R(-320, i * 132, 2560, 4, 'rgba(35, 18, 6, 0.24)', 0, actDesk7a);
  PA('M 220 -120 L 1540 -120 L 1900 1140 L 580 1140 Z', 'rgba(255, 232, 175, 0.16)', actDesk7a);
  PA('M -80 -120 L 110 -120 L 420 1140 L 230 1140 Z', 'rgba(255, 232, 175, 0.08)', actDesk7a);

  const tSquare = G({ transform: 'translate(148, 455)', opacity: '0', 'data-self-tf': '1' }, actDesk7a);
  R(-22, -225, 44, 450, '#C98A55', 10, tSquare);
  R(22, -16, 108, 32, '#FFD166', 6, tSquare);

  const mug7 = G({ transform: 'translate(1735, 335)', opacity: '0', 'data-self-tf': '1' }, actDesk7a);
  CI(8, 12, 56, 'rgba(20, 10, 4, 0.30)', mug7);
  CI(0, 0, 52, '#FAF5EC', mug7);
  CI(0, 0, 34, '#B86824', mug7);
  fxSteamWisps(mug7, 0, -10, S + 0.5, S + 16.2, 'rgba(255,250,235,0.72)', 0.68);

  const masterPage = G({ transform: 'translate(960, 446)', opacity: '0', 'data-self-tf': '1' }, actDesk7a);
  R(-546, -306, 1092, 612, 'rgba(15, 25, 48, 0.32)', 26, masterPage);
  R(-538, -314, 1076, 608, 'url(#lu3VellumGlow)', 24, masterPage);

  const pageHeader = G({ opacity: '0' }, masterPage);
  R(-510, -288, 1020, 52, '#122248', 14, pageHeader);
  CI(-474, -262, 9, '#FFD166', pageHeader);
  CI(-448, -262, 9, '#2ED598', pageHeader);
  TX(16, -255, 'LANGKAH 3 • PERNYATAAN KEBUTUHAN DENGAN KERANGKA BAKU & UKURAN 80%', 17, '#FFFFFF', pageHeader, { weight: 700 });

  const tileSpecs7a = [
    { colIdx: 0, rowIdx: 0, n: '01', t0: 4.81,  col: '#22A6B3', ic: 'workflow_3step', lbl: 'Membutuhkan Apa',   sub: 'Penghubung otomatis 2 sistem' },
    { colIdx: 1, rowIdx: 0, n: '02', t0: 6.39,  col: '#178F68', ic: 'target_flag',    lbl: 'Agar Tujuan Apa',   sub: 'Penyelesaian tiket 3H → 1H' },
    { colIdx: 2, rowIdx: 0, n: '03', t0: 7.32,  col: '#1B6CA8', ic: 'stopwatch',      lbl: 'Paling Lambat Kapan', sub: 'Target akhir Kuartal 2 (Q2)' },
    { colIdx: 0, rowIdx: 1, n: '04', t0: 8.55,  col: '#D98A26', ic: 'split_docs',     lbl: 'Karena Isu Apa',    sub: 'Salin manual di 2 sistem' },
    { colIdx: 1, rowIdx: 1, n: '05', t0: 10.67, col: '#22A6B3', ic: 'doc_evidence',   lbl: 'Ukuran Berhasil',   sub: 'Indikator objektif & terukur' },
    { colIdx: 2, rowIdx: 1, n: '06', t0: 13.26, col: '#178F68', ic: 'scope_shield',   lbl: 'Target ≥ 80% Tiket', sub: 'Tercatat tanpa salin manual ✓' }
  ].map((ts) => {
    const tx = -336 + ts.colIdx * 336;
    const ty = -104 + ts.rowIdx * 228;
    const startX = tx + (ts.colIdx < 1 ? -65 : 65);
    const startY = ty + (ts.rowIdx === 0 ? -44 : 44);
    const tg = G({ transform: `translate(${startX},${startY})`, opacity: '0' }, masterPage);
    R(-152, -94, 304, 188, '#EEF4FA', 16, tg, { 'data-bg-fixed': '1' });

    const innerSeq = G({}, tg);
    const badgeG = G({ opacity: '0' }, innerSeq);
    R(-134, -74, 42, 25, ts.col, 8, badgeG);
    TX(-113, -56, ts.n, 13.5, '#FFFFFF', badgeG, { weight: 700 });
    const iconG = G({ opacity: '0' }, innerSeq);
    CI(0, -22, 32, '#122248', iconG);
    drawClearIcon(iconG, ts.ic, 0, -22, 0.86, '#FFD166');
    const titleG = G({ opacity: '0' }, innerSeq);
    TX(0, 40, ts.lbl, 17.5, '#122248', titleG, { weight: 700 });
    const subG = G({ opacity: '0' }, innerSeq);
    TX(0, 68, ts.sub, 13.5, '#4A6285', subG, { weight: 600 });

    return { ts, tg, innerSeq, tx, ty, startX, startY };
  });

  const tdNadia7 = drawTopDownActor(actDesk7a, 960, 856, 0.96, 'nadia', 0);
  const tdRaka7  = drawTopDownActor(actDesk7a, 1735, 625, 0.86, 'raka', -90);

  // =========================================================================
  // ACT 7B (16.34..25.867s): KALIMAT NETRAL TANPA MENYALAHKAN + LUP UJI KEJELASAN FUNGSI LAIN
  // =========================================================================
  const actLoupe7b = G({ opacity: '0' }, st.hero);

  drawAppleKeynoteText(st.ui, 960, 104, {
    align: 'center', variant: 'riseBlur',
    title: 'Gunakan Kata Netral & Uji Kejelasan dengan Fungsi Lain',
    titleSize: 27, highlights: ['Kata', 'Netral', 'Uji', 'Kejelasan', 'Spesifik'],
    tIn: 16.85, tOut: 24.40
  }, S);

  const doc7b = G({ transform: 'translate(960, 468)', opacity: '0', 'data-self-tf': '1' }, actLoupe7b);
  R(-510, -246, 1020, 492, 'url(#lu3VellumGlow)', 26, doc7b);

  const loupeFocus = G({ transform: 'translate(0, -60)', opacity: '0', 'data-self-tf': '1' }, doc7b);
  R(-476, -142, 952, 224, '#0E3D3E', 22, loupeFocus);

  const lineHdr7b = G({ opacity: '0' }, loupeFocus);
  TX(-65, -96, 'RUMUSAN NETRAL & SPESIFIK • KERANGKA BAKU + TARGET 80% ✓', 14.5, '#FFD166', lineHdr7b, { weight: 700 });

  const str7bLine1Full = '"Pusat Bantuan membutuhkan integrasi otomatis 2 sistem layanan';
  const str7bLine2Full = 'pada Q2 agar ≥ 80% tiket tercatat tanpa salinan manual."';
  const line1_7b = G({ opacity: '0' }, loupeFocus);
  const tx1_7b = TX(-65, -44, str7bLine1Full, 17.2, '#FFFFFF', line1_7b, { weight: 700 });
  const line2_7b = G({ opacity: '0' }, loupeFocus);
  const tx2_7b = TX(-65, -10, str7bLine2Full, 17.2, '#5CE1E6', line2_7b, { weight: 700 });

  const okPill7b = G({ transform: 'translate(-65, 42)', opacity: '0', 'data-self-tf': '1' }, loupeFocus);
  R(-235, -20, 470, 40, '#178F68', 20, okPill7b);
  TX(0, 6, 'Lolos Uji: Fungsi Lain Langsung Paham ✓', 14.5, '#FFFFFF', okPill7b, { weight: 700 });

  const seal7b = G({ opacity: '0' }, loupeFocus);
  CI(364, -28, 56, '#178F68', seal7b);
  drawClearIcon(seal7b, 'scope_shield', 364, -40, 0.92, '#FFD166');
  TX(364, 16, '80% TERUKUR', 11.5, '#FFD166', seal7b, { weight: 700 });

  const badNote7b = G({ transform: 'translate(0, 146)', opacity: '0', 'data-self-tf': '1' }, doc7b);
  R(-465, -42, 930, 84, '#EAE2D3', 14, badNote7b);
  TX(0, -9, '✗ Hindari kalimat menyalahkan / kabur: "Sistem TI lambat membuat tim kami kewalahan!"', 14.5, '#8C4A5B', badNote7b, { weight: 600 });
  TX(0, 19, 'Bila fungsi lain masih perlu bertanya "Maksudnya apa?", rumusan belum cukup spesifik', 13, '#7A6F64', badNote7b, { weight: 500 });

  const brassLoupe = G({ transform: 'translate(180, -45)', opacity: '0' }, doc7b);
  R(64, 60, 114, 18, '#8A5630', 9, brassLoupe, { transform: 'rotate(34 64 60)' });
  CI(0, 0, 88, 'url(#lu3LoupeLens)', brassLoupe);
  CI(0, 0, 88, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '8.5' });
  CI(0, 0, 80, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#122248', 'stroke-width': '3' });

  const nadia7b = mkDirActor(actLoupe7b, 185,  808, 0.80, 'nadia', 1,  { architect: true });
  const raka7b  = mkDirActor(actLoupe7b, 1735, 808, 0.80, 'raka',  -1, { architect: true });
  addCalmThreeLayerDepth(actLoupe7b, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo7b = easeInOutCubic(clamp01((lt - 16.15) / 0.52));
    const opA = smoothUnderOp(uTo7b);
    const opB = uTo7b;
    showAct(actDesk7a, opA);
    showAct(actLoupe7b, opB);

    if (opA > 0.004) {
      applyActCam(actDesk7a, [
        [0.0,  960, 495, 0.96],
        [1.1,  960, 468, 1.00],
        [16.2, 960, 468, 1.07]
      ], lt);

      popCardUniform(tSquare, 148, 455, lt, 0.25, 0.42, 0.0);
      popCardUniform(mug7, 1735, 335, lt, 0.35, 0.42, 0.0);
      popCardUniform(masterPage, 960, 446, lt, 0.38, 0.52, 0.0);
      pageHeader.setAttribute('opacity', easeOutCubic(clamp01((lt - 0.58) / 0.32)).toFixed(3));

      let activeCol = 1.0;
      tileSpecs7a.forEach(({ ts, tg, innerSeq, tx, ty, startX, startY }) => {
        if (lt >= ts.t0) activeCol = ts.colIdx;
        const u = easeInOutCubic(clamp01((lt - ts.t0) / 0.54));
        const baseOp = clamp01((lt - ts.t0) / 0.24);
        tg.setAttribute('opacity', baseOp.toFixed(3));
        tg.setAttribute('transform', `translate(${lerp(startX, tx, u).toFixed(2)},${lerp(startY, ty, u).toFixed(2)}) scale(${lerp(0.88, 1.0, u).toFixed(4)})`);
        revealSeqChildren(innerSeq, lt, ts.t0 + 0.08, 0.11, 0.28);
      });

      const aimDeg = (activeCol - 1.0) * 10.5;
      tdNadia7.setPose(960 + (activeCol - 1.0) * 42, 856, aimDeg, 0.48 + 0.42 * Math.sin(lt * 2.1), 0.25);
      tdRaka7.setPose(1735, 625, -90 + Math.sin(lt * 1.9) * 6, 0.44 + 0.35 * Math.cos(lt * 1.8), 0.22);
    }

    if (opB > 0.004) {
      const camKfs7b = [
        [16.34, 960, 512, 1.00],
        [17.20, 960, 496, 1.04],
        [25.86, 960, 494, 1.05]
      ];
      applyActCam(actLoupe7b, camKfs7b, lt);

      nadia7b.place.setAttribute('transform', 'translate(165, 808) scale(0.80)');
      nadia7b.place.setAttribute('opacity', '1');
      nadia7b.place.style.display = 'block';
      if (nadia7b.floorShadow) nadia7b.floorShadow.setAttribute('opacity', '0.35');

      // Selective Contextual Diagonal Pop-In of Raka (Fungsi TI) at lt = 20.50s ("Ujinya@20.50 sederhana") for "Uji Cepat Fungsi Lain"!
      if (lt < 20.45) {
        raka7b.place.setAttribute('opacity', '0');
        raka7b.place.style.display = 'none';
        if (raka7b.floorShadow) raka7b.floorShadow.setAttribute('opacity', '0');
      } else {
        const uPopRaka7b = backOutC(clamp01((lt - 20.45) / 0.58), 1.18);
        const opRaka7b = clamp01((lt - 20.45) / 0.24);
        const rx7b = lerp(1930, 1755, uPopRaka7b);
        const ry7b = lerp(1095, 808, uPopRaka7b);
        raka7b.place.style.display = 'block';
        raka7b.place.setAttribute('opacity', opRaka7b.toFixed(3));
        raka7b.place.setAttribute('transform', `translate(${rx7b.toFixed(2)}, ${ry7b.toFixed(2)}) scale(-0.80, 0.80)`);
        if (raka7b.floorShadow) {
          raka7b.floorShadow.setAttribute('cx', rx7b.toFixed(2));
          raka7b.floorShadow.setAttribute('opacity', (0.35 * opRaka7b).toFixed(3));
        }
      }

      popCardUniform(doc7b, 960, 468, lt, 16.40, 0.48, 0.0);
      popCardUniform(loupeFocus, 0, -60, lt, 16.70, 0.42, 0.0);
      lineHdr7b.setAttribute('opacity', easeOutCubic(clamp01((lt - 16.85) / 0.28)).toFixed(3));

      const uTypeL1 = clamp01((lt - 16.91) / 0.90);
      const uTypeL2 = clamp01((lt - 17.85) / 0.85);
      line1_7b.setAttribute('opacity', lt >= 16.88 ? '1' : '0');
      line2_7b.setAttribute('opacity', lt >= 17.82 ? '1' : '0');

      const nChars1 = Math.max(1, Math.round(uTypeL1 * str7bLine1Full.length));
      tx1_7b.textContent = (uTypeL1 < 0.995)
        ? (str7bLine1Full.slice(0, nChars1) + ' |')
        : str7bLine1Full;

      if (lt >= 17.82) {
        const nChars2 = Math.max(1, Math.round(uTypeL2 * str7bLine2Full.length));
        tx2_7b.textContent = (uTypeL2 < 0.995)
          ? (str7bLine2Full.slice(0, nChars2) + ' |')
          : str7bLine2Full;
      } else {
        tx2_7b.textContent = '';
      }

      popCardUniform(badNote7b, 0, 146, lt, 17.68, 0.42, 0.0);
      popCardUniform(okPill7b, -65, 42, lt, 21.57, 0.38, 0.0);
      seal7b.setAttribute('opacity', easeOutCubic(clamp01((lt - 21.45) / 0.35)).toFixed(3));

      const lU = easeInOutCubic(clamp01((lt - 20.50) / 1.10));
      brassLoupe.setAttribute('opacity', clamp01((lt - 17.20) / 0.35).toFixed(3));
      brassLoupe.setAttribute('transform', `translate(${lerp(245, 364, lU).toFixed(2)},${lerp(-45, -86, lU).toFixed(2)})`);

      actDirChar(nadia7b, t, S, [
        { t: S + 16.4, dur: 0,    pose: 'presentRight' },
        { t: S + 20.4, dur: 1.00, pose: 'pointR' }
      ], 'proud', { isSpeaking: lt >= 16.85 && lt <= 25.05, posture: 'leanIn' });

      actDirChar(raka7b, t, S, [
        { t: S + 16.4, dur: 0,    pose: 'ponderChin' },
        { t: S + 20.5, dur: 1.00, pose: 'presentLeft' }
      ], 'warmSmile', { posture: 'nod' });
    }
  });
})();

/* ============================================================================
   SLOT 7 · B08 (17.233s) — LANGKAH 4: MEJA VERIFIKASI DOKUMEN & DAFTAR PERIKSA 4 BUTIR
   BERSAMA ATASAN SEBELUM DIBAWA KE FUNGSI LAIN!
============================================================================ */
(function buildB08() {
  const S = 7 * SLOT_STRIDE;
  const st = createStage('b08_langkah4_checklist_tinjauan', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 4, 3, 'Langkah 4 • Periksa Checklist & Tinjauan Atasan', S, 0.65, 4.10);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  const act8a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 96, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 4: Periksa dengan Checklist Sebelum ke Fungsi Lain',
    titleSize: 27, highlights: ['Langkah', '4:', 'Checklist', 'Sebelum', 'Fungsi', 'Lain'],
    tIn: 1.50, tOut: 6.50
  }, S);

  // Left-Center Physical Document Preview Easel (x = 505, y = 488)
  const docEasel8a = G({ transform: 'translate(505, 488)', opacity: '0', 'data-self-tf': '1' }, act8a);
  R(-205, -236, 410, 472, '#13264E', 22, docEasel8a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
  R(-185, -214, 370, 428, '#FAF3E3', 16, docEasel8a);
  R(-168, -196, 336, 38, '#15254E', 10, docEasel8a);
  TX(0, -171, 'DOKUMEN RUMUSAN KEBUTUHAN', 13, '#FFD166', docEasel8a, { weight: 700 });
  // 4 Document Clauses Highlighting in Sync with Checklist Items (Exact VO Word Lock: 7.95s, 9.94s, 12.51s, 13.73s)
  const docClauses8a = [
    { y: -116, t0: 7.95,  col: '#1B6CA8', lbl: '1. Pihak: Pusat Bantuan → Integrasi' },
    { y: -48,  t0: 9.94,  col: '#178F68', lbl: '2. Tujuan: 1 Hari • Tenggat: Akhir Q2' },
    { y: 20,   t0: 12.51, col: '#D98A26', lbl: '3. Akar Isu: Salin Manual 2 Sistem' },
    { y: 88,   t0: 13.73, col: '#178F68', lbl: '4. Fungsi Terkait: Teknologi Informasi' }
  ].map((dc) => {
    const dg = G({ transform: `translate(0, ${dc.y})` }, docEasel8a);
    R(-162, -24, 324, 48, '#E6EEF8', 10, dg, { 'data-keep-facial-detail': '1', stroke: dc.col, 'stroke-width': '1.8' });
    TX(0, 6, dc.lbl, 13, '#15254E', dg, { weight: 700 });
    return { dc, dg };
  });
  const docStamp8a = G({ transform: 'translate(0, 166)', opacity: '0', 'data-self-tf': '1' }, docEasel8a);
  R(-148, -20, 296, 40, '#178F68', 20, docStamp8a);
  TX(0, 6, 'TERVERIFIKASI LENGKAP ✓', 13, '#FFD166', docStamp8a, { weight: 700 });

  // Right-Center 4-Row Interactive Checklist Verification Console (x = 1175, y = 488)
  const checkBoard = G({ transform: 'translate(1175, 488)', opacity: '0', 'data-self-tf': '1' }, act8a);
  R(-395, -236, 790, 472, 'url(#lu3BacklitTable)', 24, checkBoard, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(-365, -212, 730, 44, '#15254E', 14, checkBoard);
  TX(0, -184, 'DAFTAR PERIKSA (CHECKLIST) 4 BUTIR VERIFIKASI', 15.5, '#FFD166', checkBoard, { weight: 700 });

  const checkItems = [
    { x: -182, y: -74, t0: 7.95,  num: '01', col: '#5CE1E6', title: '1. Pihak & Kebutuhan Jelas ✓',    sub: 'Siapa yang butuh & dukungan spesifik' },
    { x:  182, y: -74, t0: 9.94,  num: '02', col: '#2ED598', title: '2. Tujuan & Waktu Masuk Akal ✓',  sub: 'Sasaran & tenggat realistis dicapai' },
    { x: -182, y:  58, t0: 12.51, num: '03', col: '#FFD166', title: '3. Berangkat dari Akar Isu ✓',    sub: 'Menjawab hambatan, bukan gejala' },
    { x:  182, y:  58, t0: 13.73, num: '04', col: '#2ED598', title: '4. Fungsi Terdampak Terdata ✓',   sub: 'Teknologi Informasi teridentifikasi' }
  ].map((ci) => {
    const cg = G({ transform: `translate(${ci.x}, ${ci.y})`, opacity: '0', 'data-self-tf': '1' }, checkBoard);
    R(-172, -52, 344, 104, '#0E244A', 16, cg, { 'data-keep-facial-detail': '1', stroke: ci.col, 'stroke-width': '2' });
    const chkBox = G({ transform: 'translate(-132, 0)' }, cg);
    R(-22, -22, 44, 44, '#178F68', 12, chkBox);
    PA('M -10 2 L -2 10 L 12 -8', 'none', chkBox, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    TX(22, -7, ci.title, 14.2, '#FFFFFF', cg, { weight: 700 });
    TX(22, 20, ci.sub, 11.8, '#BCEEFF', cg, { weight: 500 });
    return { ci, cg };
  });

  const readyBanner8a = G({ transform: 'translate(0, 174)', opacity: '0', 'data-self-tf': '1' }, checkBoard);
  R(-295, -23, 590, 46, '#178F68', 23, readyBanner8a);
  TX(0, 6, 'KEEMPAT BUTIR CHECKLIST TERPENUHI • SIAP DITINJAU ATASAN ✓', 14.2, '#FFD166', readyBanner8a, { weight: 700 });

  const nadia8a = mkDirActor(act8a, 158,  808, 0.80, 'nadia',  1,  { architect: true });
  const boss8a  = mkDirActor(act8a, 1755, 808, 0.80, 'boss_m', -1, { glasses: false });
  addCalmThreeLayerDepth(act8a, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    // Subject-Led Camera Follow -> Contextual Highlight Track-In toward Document Easel & 4-Point Checklist Board
    const camKfs8a = [
      [0.0,   835, 526, 1.07],
      [1.55,  960, 516, 1.00],
      [7.80,  960, 514, 1.01],
      [14.20, 955, 492, 1.12],
      [17.20, 955, 492, 1.12]
    ];
    applyActCam(act8a, camKfs8a, lt);
    const curCam8a = evalActCam(camKfs8a, lt);
    const zoomOutShift8a = clamp01((curCam8a.z - 1.02) / 0.12) * 110;

    popCardUniform(docEasel8a, 505, 488, lt, 1.57, 0.44, 0.0);
    popCardUniform(checkBoard, 1175, 488, lt, 2.54, 0.46, 0.0);
    if (lt >= 16.65) {
      const endFade8a = 1.0 - easeInOutCubic(clamp01((lt - 16.65) / 0.48));
      docEasel8a.setAttribute('opacity', endFade8a.toFixed(3));
      checkBoard.setAttribute('opacity', endFade8a.toFixed(3));
    }
    docClauses8a.forEach(({ dc, dg }) => {
      const activeOp = lt >= dc.t0 ? 1.0 : 0.38;
      dg.setAttribute('opacity', activeOp.toFixed(2));
    });
    checkItems.forEach(({ ci, cg }) => popCardUniform(cg, ci.x, ci.y, lt, ci.t0, 0.40, 0.0));
    popCardUniform(docStamp8a, 0, 166, lt, 14.56, 0.38, 0.0);
    popCardUniform(readyBanner8a, 0, 174, lt, 14.88, 0.42, 0.0);

    const step8a = easeInOutCubic(clamp01((lt - 0.10) / 1.15));
    nadia8a.baseX = lerp(335, 160, step8a) - zoomOutShift8a;
    nadia8a.place.setAttribute('transform', `translate(${nadia8a.baseX.toFixed(2)}, 808) scale(0.80)`);
    if (nadia8a.floorShadow) nadia8a.floorShadow.setAttribute('cx', nadia8a.baseX.toFixed(2));
    boss8a.baseX = lerp(1775, 1748, step8a) + zoomOutShift8a;
    boss8a.place.setAttribute('transform', `translate(${boss8a.baseX.toFixed(2)}, 808) scale(-0.80, 0.80)`);
    if (boss8a.floorShadow) boss8a.floorShadow.setAttribute('cx', boss8a.baseX.toFixed(2));

    actDirChar(nadia8a, t, S, [
      { t: S + 0.5,  dur: 0,    pose: 'presentRight' },
      { t: S + 6.8,  dur: 0.95, pose: 'pointR' },
      { t: S + 12.4, dur: 0.95, pose: 'pointR' },
      { t: S + 14.8, dur: 0.95, pose: 'presentBoth' }
    ], [
      { t: S + 0.5,  expr: 'focused' },
      { t: S + 14.8, dur: 0.70, expr: 'proud' }
    ], { isSpeaking: lt >= 1.50 && lt <= 16.30, walkEnv: Math.sin(step8a * Math.PI) * 0.5, posture: 'leanIn' });

    actDirChar(boss8a, t, S, [
      { t: S + 0.5,  dur: 0,    pose: 'ponderChin' },
      { t: S + 8.0,  dur: 0.95, pose: 'pointL' },
      { t: S + 14.8, dur: 0.95, pose: 'presentLeft' }
    ], [
      { t: S + 0.5,  expr: 'serious' },
      { t: S + 14.8, dur: 0.70, expr: 'proud' }
    ], { walkEnv: Math.sin(step8a * Math.PI) * 0.5, posture: 'nod' });
  });
})();

/* ============================================================================
   SLOT 8 · B09 (17.233s) — MEJA TINJAUAN ATASAN & KALENDER KONFIRMASI TI (9a)
   & KORIDOR 2 RUANG PEMBAGIAN PERAN LEVEL 2 vs ATASAN (9b)!
============================================================================ */
(function buildB09() {
  const S = 8 * SLOT_STRIDE;
  const st = createStage('b09_tinjauan_atasan_pembagian_peran', S, S + 43, 'dark');
  drawFourSteppingStones(st.ui, 4, 3, 'Langkah 4 • Saran Atasan & Pembagian Peran', S, 0.45, 3.85);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 9A (0.00..9.99s): MEJA EKSEKUTIF ATASAN + KONFIRMASI KALENDER Q2 KE FUNGSI TI
  // =========================================================================
  const act9a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 96, {
    align: 'center', variant: 'riseBlur',
    title: 'Saran Atasan: Konfirmasi Batas Waktu Lebih Dulu ke TI',
    titleSize: 27, highlights: ['Saran', 'Atasan:', 'Konfirmasi', 'Batas', 'Waktu', 'TI'],
    tIn: 1.15, tOut: 8.65
  }, S);

  // 2.5D Background Layer: Seated Supervisor (`boss_m` at x = 395, y = 746, sc = 0.58) & TI Representative (`raka` at x = 1765, y = 786, sc = 0.70) with soft optical DoF 1.85px!
  const bgChars9aG = G({ filter: 'url(#lu1BgCharDof18)' }, act9a);
  const underExecDesk9a = G({}, bgChars9aG);
  const boss9a = mkDirActor(underExecDesk9a, 395, 746, 0.58, 'boss_m', 1, { seated: true, glasses: false });
  drawFullFrontDesk(bgChars9aG, 402, 778, 206, 94, KK.WOOD_WARM, '#162A54');
  const tiRep9a = mkDirActor(bgChars9aG, 1765, 786, 0.70, 'raka', -1, { architect: true });

  // Center-Right Cross-Functional Schedule & Capacity Console (x = 1055, y = 468)
  const adviceBoard9a = G({ transform: 'translate(1055, 468)', opacity: '0', 'data-self-tf': '1' }, act9a);
  R(-465, -222, 930, 444, '#0D2145', 26, adviceBoard9a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.5' });
  R(-430, -196, 860, 46, '#15254E', 14, adviceBoard9a);
  TX(0, -167, 'TINJAUAN ATASAN • KONFIRMASI JADWAL Q2 BERSAMA FUNGSI TI', 15, '#FFD166', adviceBoard9a, { weight: 700 });

  // Left Panel: Kalender Kapasitas Fungsi TI Kuartal II (2.74s)
  const tiConfirmBox = G({ transform: 'translate(-218, 12)', opacity: '0', 'data-self-tf': '1' }, adviceBoard9a);
  R(-206, -142, 412, 284, '#0E3339', 18, tiConfirmBox, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  // Visual Q1-Q2 Schedule Grid inside Left Panel
  R(-176, -116, 352, 74, '#081E24', 12, tiConfirmBox);
  R(-158, -100, 152, 42, '#143E46', 8, tiConfirmBox);
  TX(-82, -74, 'Q1: Persiapan Data', 12.5, '#BCEEFF', tiConfirmBox, { weight: 600 });
  R(6, -100, 152, 42, '#178F68', 8, tiConfirmBox, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.8' });
  TX(82, -74, 'Q2: Integrasi TI ✓', 12.5, '#FFD166', tiConfirmBox, { weight: 700 });
  TX(0, 4, '1. Konfirmasi Dulu ke Fungsi TI ✓', 16, '#FFFFFF', tiConfirmBox, { weight: 700 });
  TX(0, 34, 'Pastikan jadwal & kapasitas tim TI siap', 13, '#BCEEFF', tiConfirmBox, { weight: 500 });
  R(-172, 68, 344, 38, '#178F68', 19, tiConfirmBox);
  TX(0, 92, 'Tenggat Q2 Realistis & Disepakati ✓', 13, '#FFD166', tiConfirmBox, { weight: 700 });

  // Right Panel: Cegah Janji Tenggat Sepihak (6.77s)
  const noPromiseBox = G({ transform: 'translate(218, 12)', opacity: '0', 'data-self-tf': '1' }, adviceBoard9a);
  R(-206, -142, 412, 284, '#26122E', 18, noPromiseBox, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
  R(-176, -116, 352, 74, '#15081B', 12, noPromiseBox);
  CI(0, -79, 26, '#6E1433', noPromiseBox);
  drawClearIcon(noPromiseBox, 'stopwatch', 0, -79, 0.74, '#FFD166');
  TX(0, 4, '2. Hindari Janji Tenggat Sepihak ✕', 16, '#FFFFFF', noPromiseBox, { weight: 700 });
  TX(0, 34, 'Jangan mematok batas waktu tanpa cek TI', 13, '#FFD6E0', noPromiseBox, { weight: 500 });
  R(-172, 68, 344, 38, '#6E1433', 19, noPromiseBox);
  TX(0, 92, 'Cegah Tenggat Gagal Terpenuhi ✓', 13, '#FFD166', noPromiseBox, { weight: 700 });

  // 2.5D Foreground Protagonist: Nadia in Foreground Left (x = 136, y = 864, sc = 0.86, 100% sharp, clear of seated background supervisor!)
  const nadia9a = mkDirActor(act9a, 136, 864, 0.86, 'nadia', 1, { architect: true });

  // =========================================================================
  // ACT 9B (9.99..17.233s): TWO-ZONE AUTHORITY SPLIT (PERAN KAMU vs PERAN ATASAN)
  // =========================================================================
  const actSplit9b = G({ opacity: '0' }, st.hero);

  // Left Room: Ruang Peran Kamu (x = 95..915)
  R(95, 178, 820, 630, '#0E3339', 24, actSplit9b);
  const leftHdr9b = G({ transform: 'translate(505, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit9b);
  R(-310, -21, 620, 42, '#178F68', 21, leftHdr9b);
  TX(0, 6, 'PERAN KAMU • MENGGALI, MEMILAH & MERUMUSKAN ✓', 15, '#FFFFFF', leftHdr9b, { weight: 700 });

  const selfCard1 = G({ transform: 'translate(505, 288)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -34, 490, 68, '#13444A', 15, selfCard1);
  drawClearIcon(selfCard1, 'customer_happy', -190, 0, 0.72, '#5CE1E6');
  TX(18, -5, '1. Menggali Lewat Percakapan ✓', 16.5, '#FFFFFF', selfCard1, { weight: 700 });
  TX(18, 18, 'Dengarkan keluhan & libatkan anggota tim', 12.5, '#BCEEFF', selfCard1, { weight: 500 });

  const selfCard2 = G({ transform: 'translate(505, 368)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -34, 490, 68, '#13444A', 15, selfCard2);
  drawClearIcon(selfCard2, 'radar_eye', -190, 0, 0.72, '#2ED598');
  TX(18, -5, '2. Memilah Gejala & Akar Isu ✓', 16.5, '#FFFFFF', selfCard2, { weight: 700 });
  TX(18, 18, 'Temukan hambatan nyata (salin manual 2 sistem)', 12.5, '#BCEEFF', selfCard2, { weight: 500 });

  const selfCard3 = G({ transform: 'translate(505, 448)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -34, 490, 68, '#13444A', 15, selfCard3);
  drawClearIcon(selfCard3, 'workflow_3step', -190, 0, 0.72, '#FFD166');
  TX(18, -5, '3. Merumuskan Pernyataan Baku ✓', 16.5, '#FFFFFF', selfCard3, { weight: 700 });
  TX(18, 18, 'Tulis kerangka baku & target terukur ≥ 80%', 12.5, '#BCEEFF', selfCard3, { weight: 500 });

  const selfStamp = G({ transform: 'translate(505, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-175, -18, 350, 36, '#178F68', 18, selfStamp);
  TX(0, 6, 'PERAN UTAMA KAMU (LEVEL 2) ✓', 13, '#FFD166', selfStamp, { weight: 700 });

  const nadia9b = mkDirActor(actSplit9b, 225, 808, 0.66, 'nadia',   1,  { architect: true });
  const tech9b  = mkDirActor(actSplit9b, 805, 814, 0.64, 'teknisi', -1, { noHelmet: true, officeLanyard: true });

  // Center Brass Partition Pillar
  R(948, 168, 24, 640, '#FFD166', 12, actSplit9b);

  // Right Room: Ruang Peran Atasan (x = 1005..1825)
  R(1005, 178, 820, 630, '#1A2246', 24, actSplit9b);
  const rightHdr9b = G({ transform: 'translate(1415, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit9b);
  R(-310, -21, 620, 42, '#8C5A1B', 21, rightHdr9b);
  TX(0, 6, 'PERAN ATASAN • MENINJAU & MEMBERI PANDANGAN', 15, '#FFE8B3', rightHdr9b, { weight: 700 });

  const askCard1 = G({ transform: 'translate(1415, 304)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -39, 490, 78, '#25305E', 16, askCard1);
  drawClearIcon(askCard1, 'scope_shield', -190, 0, 0.78, '#FFD166');
  TX(18, -6, '1. Meninjau Kelengkapan Rumusan ✓', 17, '#FFFFFF', askCard1, { weight: 700 });
  TX(18, 19, 'Memeriksa ketajaman isu & kesiapan checklist', 13, '#DCE8FF', askCard1, { weight: 500 });

  const askCard2 = G({ transform: 'translate(1415, 404)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-245, -39, 490, 78, '#25305E', 16, askCard2);
  drawClearIcon(askCard2, 'globe_digital', -190, 0, 0.78, '#5CE1E6');
  TX(18, -6, '2. Memberi Pandangan Lintas Fungsi ✓', 17, '#FFFFFF', askCard2, { weight: 700 });
  TX(18, 19, 'Mengarahkan konfirmasi tenggat ke fungsi TI', 13, '#DCE8FF', askCard2, { weight: 500 });

  const askStamp = G({ transform: 'translate(1415, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit9b);
  R(-175, -18, 350, 36, '#8C5A1B', 18, askStamp);
  TX(0, 6, 'TINJAUAN & PANDANGAN ATASAN ✓', 13, '#FFE8B3', askStamp, { weight: 700 });

  const raka9b = mkDirActor(actSplit9b, 1135, 808, 0.66, 'raka', 1, { architect: true });
  const underBossDesk9b = G({}, actSplit9b);
  const bossSeat9b = mkDirActor(underBossDesk9b, 1685, 764, 0.66, 'boss_m', -1, { seated: true, glasses: false });
  drawFullFrontDesk(actSplit9b, 1665, 808, 240, 112, KK.WOOD_WARM, '#122248');

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo9b = easeInOutCubic(clamp01((lt - 9.85) / 0.52));
    const opA = smoothUnderOp(uTo9b);
    const opB = uTo9b;
    showAct(act9a, opA);
    showAct(actSplit9b, opB);

    if (opA > 0.004) {
      // Contextual Highlight Camera Track-In toward the Q2 Schedule Confirmation Console
      const camKfs9a = [
        [0.0,  930, 526, 1.00],
        [2.6,  960, 516, 1.02],
        [6.8, 1055, 474, 1.18],
        [9.8, 1055, 474, 1.20]
      ];
      applyActCam(act9a, camKfs9a, lt);
      const curCam9a = evalActCam(camKfs9a, lt);
      const zoomOutShift9a = clamp01((curCam9a.z - 1.04) / 0.16) * 210;
      const charEdgeOp9a = clamp01(1.0 - (curCam9a.z - 1.05) / 0.13);

      popCardUniform(adviceBoard9a, 1055, 468, lt, 1.50, 0.44, 0.0);
      popCardUniform(tiConfirmBox, -218, 12, lt, 2.74, 0.42, 0.0);
      popCardUniform(noPromiseBox, 218, 12, lt, 6.77, 0.42, 0.0);

      nadia9a.place.setAttribute('transform', `translate(${(136 - zoomOutShift9a).toFixed(2)}, 864) scale(0.86)`);
      nadia9a.place.setAttribute('opacity', charEdgeOp9a.toFixed(3));
      nadia9a.place.style.display = charEdgeOp9a <= 0.01 ? 'none' : 'block';
      if (nadia9a.floorShadow) {
        nadia9a.floorShadow.setAttribute('cx', (136 - zoomOutShift9a).toFixed(2));
        nadia9a.floorShadow.setAttribute('cy', '865');
        nadia9a.floorShadow.setAttribute('opacity', (0.36 * charEdgeOp9a).toFixed(3));
      }

      bgChars9aG.setAttribute('opacity', charEdgeOp9a.toFixed(3));
      bgChars9aG.style.display = charEdgeOp9a <= 0.01 ? 'none' : 'block';

      if (charEdgeOp9a > 0.01) {
        actDirChar(nadia9a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'presentRight' },
          { t: S + 2.8, dur: 0.95, pose: 'pointR' },
          { t: S + 6.7, dur: 0.95, pose: 'presentBoth' }
        ], 'focused', { isSpeaking: lt >= 1.15 && lt <= 9.50, posture: 'leanIn' });

        actDirChar(boss9a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'pointR' },
          { t: S + 4.5, dur: 0.95, pose: 'nodApproveSeated' }
        ], 'proud', { posture: 'nod' });

        actDirChar(tiRep9a, t, S, [
          { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
          { t: S + 2.9, dur: 0.95, pose: 'pointL' },
          { t: S + 6.7, dur: 0.95, pose: 'presentLeft' }
        ], 'warmSmile', { posture: 'nod' });
      }
    }

    if (opB > 0.004) {
      applyActCam(actSplit9b, [
        [9.85,  960, 520, 0.99],
        [10.80, 960, 516, 1.00],
        [17.20, 960, 514, 1.02]
      ], lt);

      popCardUniform(leftHdr9b, 505, 214, lt, 10.53, 0.36, 0.20);
      popCardUniform(selfCard1, 505, 288, lt, 11.81, 0.40, 0.0);
      popCardUniform(selfCard2, 505, 368, lt, 12.66, 0.40, 0.0);
      popCardUniform(selfCard3, 505, 448, lt, 13.39, 0.40, 0.0);
      popCardUniform(selfStamp, 505, 650, lt, 13.90, 0.38, 0.0);

      popCardUniform(rightHdr9b, 1415, 214, lt, 14.40, 0.36, 0.20);
      popCardUniform(askCard1, 1415, 304, lt, 14.80, 0.40, 0.0);
      popCardUniform(askCard2, 1415, 404, lt, 15.38, 0.40, 0.0);
      popCardUniform(askStamp, 1415, 650, lt, 15.92, 0.38, 0.0);

      actDirChar(nadia9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'presentRight' },
        { t: S + 11.8, dur: 0.95, pose: 'pointR' },
        { t: S + 13.4, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 10.45 && lt <= 16.50, posture: 'leanIn' });

      actDirChar(tech9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'ponderChin' },
        { t: S + 12.6, dur: 0.95, pose: 'presentLeft' }
      ], 'relieved', { posture: 'nod' });

      actDirChar(raka9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'presentRight' },
        { t: S + 14.6, dur: 0.95, pose: 'pointR' }
      ], 'warmSmile', { posture: 'nod' });

      actDirChar(bossSeat9b, t, S, [
        { t: S + 10.0, dur: 0,    pose: 'ponderChin' },
        { t: S + 14.7, dur: 0.95, pose: 'nodApproveSeated' }
      ], 'proud', { posture: 'nod' });
    }
  });
})();

/* ============================================================================
   SLOT 9 · B10 (22.267s) — GRANDE FINALE PENUTUP TC-002 LEVEL 2 KB 1 LU 1:
   - Act 10a (0.00..13.69s): 4 Steps + Titik Temu Assembling 1 Complete Requirement Home
     above sharp mkDirActor Nadia (x=148, sc=0.72) & Raka (x=1772, sc=0.70).
   - Act 10b (13.69..22.267s):
     * Shot 1 (13.69..15.65s, during narration pause): Medium Shot (MS) on Tukang Bakso & Buyer
       as seller ladles & hands a steaming bowl of bakso across the counter to the buyer.
     * Shot 2 (15.65..17.20s): Camera Track-Out + Optical Depth-of-Field Rack Focus shifting
       from the night neighborhood background to the 4 foreground NusaNet characters walking & waving.
     * "Sampai Jumpa!" Slide-Wipe Reveal from Behind Background Houses (17.15..22.267s, synced to VO @ 17.28s).
============================================================================ */
(function buildB10() {
  const S = 9 * SLOT_STRIDE;
  const st = createStage('b10_rumah_kebutuhan_dan_penutup', S, S + 44, 'dark');
  buildKokBisaWorld(st, 'golden_finale', { floorY: 808, widthSpan: 2400 });

  const defs = document.getElementById('masterDefs');
  let bgRackBlurEl = null;
  let fgRackBlurEl = null;
  let byeWipeRectEl = null;
  if (defs) {
    const fBg = N('filter', {
      id: 'lu1B10BgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    bgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fBg);

    const fFg = N('filter', {
      id: 'lu1B10FgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    fgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fFg);

    const cpBehindHouses = N('clipPath', { id: 'lu1B10BehindHousesClip' }, defs);
    N('path', {
      d: 'M -200 -220 L 2120 -220 L 2120 236 L 1760 236 L 1760 218 L 1310 218 L 1310 198 L 610 198 L 610 218 L 160 218 L 160 236 L -200 236 Z'
    }, cpBehindHouses);

    const cpTextWipe = N('clipPath', { id: 'lu1B10TextBottomWipeClip' }, defs);
    byeWipeRectEl = N('rect', {
      id: 'lu1B10TextWipeRect', x: '-340', y: '48', width: '680', height: '0'
    }, cpTextWipe);
  }

  // ==========================================================================
  // ACT 10A (0.00..13.69s): 4 STEPS BUILDING THE CROSS-FUNCTIONAL ALIGNMENT BRIDGE & HUB
  // (JEMBATAN TITIK TEMU LINTAS FUNGSI: PUSAT BANTUAN ⇄ TEKNOLOGI INFORMASI)
  // ==========================================================================
  const actBloom = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 78, {
    align: 'center', variant: 'riseBlur',
    title: 'Empat Langkah Membangun Rumusan Matang & Titik Temu',
    titleSize: 27, highlights: ['Empat', 'Langkah', 'Rumusan', 'Matang', 'Titik', 'Temu'],
    tIn: 1.35, tOut: 8.60
  }, S);

  const plotBase = G({ 'data-bg-fixed': '1' }, actBloom);
  PA('M 265 738 L 1655 738 L 1735 782 L 185 782 Z', '#123D48', plotBase);
  PA('M 265 738 L 1655 738', 'none', plotBase, { stroke: '#2ED598', 'stroke-width': '3.5', opacity: '0.78' });
  PA('M 825 738 L 1095 738 L 1135 782 L 785 782 Z', '#1D4E6B', plotBase);

  const houseScaleWrap = G({ transform: 'translate(960, 738) scale(1.12)' }, actBloom);
  const houseRoot = G({}, houseScaleWrap);

  // Layer 1 (1.45s): Dual Function Foundation Plinths (Pusat Bantuan Left <-> Fungsi TI Right)
  const layer1G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-320, -42, 640, 42, '#1A365D', 10, layer1G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2' });
  R(-305, -32, 220, 24, '#0E2348', 6, layer1G);
  TX(-195, -15, 'FUNGSI PUSAT BANTUAN', 11, '#5CE1E6', layer1G, { weight: 700 });
  R(85, -32, 220, 24, '#0E2348', 6, layer1G);
  TX(195, -15, 'FUNGSI TEKNOLOGI INFORMASI', 11, '#2ED598', layer1G, { weight: 700 });

  // Layer 2 (3.10s): Twin Diagnostic Support Towers (Left Helpdesk Pier & Right IT Pier)
  const layer2G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-286, -210, 146, 168, '#132B52', 10, layer2G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2' });
  R(-268, -190, 110, 56, '#091834', 8, layer2G);
  TX(-213, -166, 'SISTEM A', 12, '#5CE1E6', layer2G, { weight: 700 });
  TX(-213, -146, 'Tiket Layanan', 10.5, '#FFFFFF', layer2G, { weight: 500 });
  R(140, -210, 146, 168, '#10343E', 10, layer2G, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  R(158, -190, 110, 56, '#071B22', 8, layer2G);
  TX(213, -166, 'SISTEM B', 12, '#2ED598', layer2G, { weight: 700 });
  TX(213, -146, 'Data Jaringan', 10.5, '#FFFFFF', layer2G, { weight: 500 });

  // Layer 3 (5.65s): Illuminated Cross-Functional Bridge Deck & >=80% Automated Data Conduit
  const layer3G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-296, -236, 592, 28, '#C98A55', 8, layer3G);
  R(-140, -206, 280, 164, '#163564', 12, layer3G, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
  R(-118, -184, 236, 48, '#0B1D3D', 10, layer3G);
  TX(0, -164, 'JEMBATAN KERANGKA BAKU', 11.5, '#FFD166', layer3G, { weight: 700 });
  TX(0, -146, 'Target ≥ 80% Tanpa Salin Manual ✓', 10.5, '#5CE1E6', layer3G, { weight: 600 });

  // Layer 4 (7.55s): Verification Arch & Supervisor Review Gateway
  const layer4G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-96, -124, 192, 82, '#178F68', 12, layer4G, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  TX(0, -92, 'CHECKLIST & TINJAUAN ✓', 11.5, '#FFD166', layer4G, { weight: 700 });
  TX(0, -70, 'Jadwal Q2 Disepakati Bersama', 10.5, '#FFFFFF', layer4G, { weight: 600 });
  [[-268, -46], [268, -46]].forEach(([bx, by], bi) => {
    CI(bx, by - 12, 20, bi % 2 === 0 ? '#178F68' : '#2ED598', layer4G);
  });

  // Layer 5 (10.00s): Upper Convergence Pavilion (Rumusan Kebutuhan yang Matang)
  const layer5G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-226, -342, 452, 106, '#0F274E', 12, layer5G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.2' });
  R(-196, -322, 392, 66, '#091834', 10, layer5G);
  TX(0, -296, 'PERNYATAAN KEBUTUHAN MATANG & JELAS', 13, '#FFD166', layer5G, { weight: 700 });
  TX(0, -272, 'Sistem A ⇄ Sistem B Terhubung • Waktu Kembali 1 Hari ✓', 11.5, '#2ED598', layer5G, { weight: 600 });

  // Layer 6 (11.45s): Golden-Teal Cross-Functional Alignment Canopy Roof (Titik Temu Fungsi Lain)
  const layer6G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  PA('M -262 -338 L 0 -448 L 262 -338 Z', '#178F68', layer6G);
  PA('M -262 -338 L 0 -448 L 18 -338 Z', '#2ED598', layer6G);
  PA('M -270 -334 L 0 -450 L 270 -334', 'none', layer6G, { stroke: '#FFD166', 'stroke-width': '6.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  R(-112, -384, 224, 34, '#15254E', 17, layer6G, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2' });
  TX(0, -362, 'TITIK TEMU FUNGSI LAIN ✓', 12, '#FFD166', layer6G, { weight: 700 });

  const crownHouse10a = G({ transform: 'translate(960, 168)', opacity: '0', 'data-self-tf': '1' }, actBloom);
  R(-245, -26, 490, 52, '#178F68', 26, crownHouse10a);
  TX(0, 6, 'RUMUSAN MATANG • BAHAN TITIK TEMU FUNGSI LAIN ✓', 15, '#FFD166', crownHouse10a, { weight: 700 });

  // Exact VO Word Lock in B10 Act 10a:
  // "Keluhan@1.39 ... kebutuhan@3.08 ... menggali,@5.72 memilah,@6.22 menulis,@6.86 dan meminta@7.70 tinjauan.@8.20 Rumusan@10.03 yang matang ... titik@11.74 temu"
  const houseLayerSpecs = [
    { side: 'L', cx: 382,  cy: 678, col: '#2ED598', t0: 1.39,  bT0: 5.72,  gEl: layer1G, riseY:  24, lbl: '1. Menggali Percakapan', sub: 'Pondasi Fakta Lapangan' },
    { side: 'R', cx: 1538, cy: 616, col: '#5CE1E6', t0: 3.08,  bT0: 6.22,  gEl: layer2G, riseY:  28, lbl: '2. Memilah Gejala & Isu', sub: 'Tiang Akar Hambatan' },
    { side: 'L', cx: 382,  cy: 550, col: '#FFD166', t0: 6.86,  bT0: 6.86,  gEl: layer3G, riseY:  24, lbl: '3. Menulis Kerangka Baku', sub: 'Jembatan Target ≥ 80%' },
    { side: 'R', cx: 1538, cy: 488, col: '#2ED598', t0: 7.70,  bT0: 7.70,  gEl: layer4G, riseY:  20, lbl: '4. Meminta Tinjauan',     sub: 'Verifikasi Checklist & Atasan' },
    { side: 'L', cx: 382,  cy: 422, col: '#FFD166', t0: 10.03, bT0: 10.03, gEl: layer5G, riseY:  26, lbl: '5. Rumusan yang Matang',  sub: 'Pernyataan Kebutuhan Jelas' },
    { side: 'R', cx: 1538, cy: 360, col: '#5CE1E6', t0: 11.74, bT0: 11.74, gEl: layer6G, riseY: -26, lbl: '6. Titik Temu Fungsi Lain', sub: 'Kolaborasi Lintas Fungsi ✓' }
  ].map((ls) => {
    const badge = G({ transform: `translate(${ls.cx}, ${ls.cy})`, opacity: '0', 'data-self-tf': '1' }, actBloom);
    R(-158, -28, 316, 56, '#14264F', 16, badge);
    TX(0, -3, ls.lbl, 14.5, '#FFFFFF', badge, { weight: 700 });
    TX(0, 17, ls.sub, 11.5, ls.col, badge, { weight: 600 });
    return { ls, badge };
  });

  const nadia10a = mkDirActor(actBloom, 148,  808, 0.72, 'nadia', 1,  { architect: true });
  const raka10a  = mkDirActor(actBloom, 1772, 808, 0.70, 'raka',  -1, { architect: true });

  // ==========================================================================
  // ACT 10B (13.69..22.267s): GEDUNG KANTOR NUSANET & PELATARAN PLAZA KANTOR OUTRO WITH DOF RACK FOCUS!
  // (100% Modern Multi-Story Corporate Office Building & Granite Forecourt Plaza — Zero Residential Houses/Street!)
  // ==========================================================================
  const actFinale = G({ opacity: '0' }, st.hero);

  const bgNightLifeG = G(defs ? { filter: 'url(#lu1B10BgRackFilter)' } : {}, actFinale);
  const estateBg = G({ 'data-bg-fixed': '1' }, bgNightLifeG);

  R(-360, -240, 2640, 900, 'url(#lu3SkyGoldenFinale)', 0, estateBg);
  EL(960, 460, 1120, 360, 'url(#kkHaloGold)', estateBg, { opacity: '0.54' });
  EL(960, 340, 960, 300, 'url(#kkHaloCyan)', estateBg, { opacity: '0.32' });
  CI(1460, 224, 124, 'url(#kkHaloGold)', estateBg, { opacity: '0.62' });
  CI(1460, 224, 46, '#FFE8A3', estateBg, { opacity: '0.88' });

  // Distant CBD Corporate High-Rise Skyline Silhouette (Kawasan Perkantoran)
  [
    [-180, 310, 210, 350], [45, 275, 165, 385],
    [1720, 270, 175, 390], [1910, 315, 210, 345]
  ].forEach(([bx, by, bw, bh]) => {
    R(bx, by, bw, bh, '#0E2448', 8, estateBg, { opacity: '0.74' });
    R(bx + 10, by + 10, bw - 20, bh - 16, '#132E58', 6, estateBg, { opacity: '0.66' });
    for (let wy = by + 28; wy < by + bh - 36; wy += 34) {
      R(bx + 22, wy, bw - 44, 14, '#5CE1E6', 3, estateBg, { opacity: '0.20' });
    }
  });

  // Paved Granite Corporate Forecourt & Pedestrian Office Plaza (Zero Asphalt Road / Zero Street Lines!)
  R(-320, 646, 2560, 14, '#2796A3', 0, estateBg);
  R(-320, 658, 2560, 92, '#102446', 0, estateBg);
  R(-320, 662, 2560, 26, '#16315B', 0, estateBg);
  R(-320, 716, 2560, 30, '#0D1E3C', 0, estateBg);
  // Central Granite Lobby Forecourt Carpet Path
  PA('M 730 658 L 1190 658 L 1280 748 L 640 748 Z', '#1A3A68', estateBg);
  LN('M 730 658 L 640 748 M 1190 658 L 1280 748', '#5CE1E6', 2.2, estateBg, { opacity: '0.45' });
  // Architectural Granite Plaza Tile Grid Lines
  for (let gx = -240; gx <= 2160; gx += 160) {
    LN(`M ${gx} 658 L ${gx - 48} 748`, '#2796A3', 1.4, estateBg, { opacity: '0.26' });
  }
  LN('M -320 688 L 2240 688 M -320 718 L 2240 718', '#5CE1E6', 1.4, estateBg, { opacity: '0.22' });

  const winSilhouetteActors = [];

  // Helper: Sleek Corporate Curtain-Wall Glass Office Bay (Panoramic Multi-Desk Office Window — NOT a square house window!)
  function drawCorporateCurtainWallBay(parent, wx, wy, ww, wh, desksCount, phBase) {
    // Deep Aluminum Curtain-Wall Mullion Frame
    R(wx - 4, wy - 4, ww + 8, wh + 8, '#0A1A36', 6, parent, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.8' });
    // Cool Daylight-Teal & Warm Interior Office Ceiling Glow Glass Pane
    R(wx, wy, ww, wh, '#183E6E', 4, parent);
    R(wx + 2, wy + 2, ww - 4, wh * 0.34, '#3A7CA5', 3, parent, { opacity: '0.52' });
    // Interior Ceiling LED Strip Lights
    const stripStep = ww / desksCount;
    for (let i = 0; i < desksCount; i++) {
      const sx = wx + i * stripStep + 14;
      R(sx, wy + 7, stripStep - 28, 3.5, '#FFE8A3', 1.5, parent, { opacity: '0.86' });
    }
    // Continuous Office Workstation Desk Counter inside Window
    R(wx + 6, wy + wh - 16, ww - 12, 16, '#0E2242', 2, parent);
    R(wx + 6, wy + wh - 18, ww - 12, 3, '#C98A55', 1, parent);

    // Office Staff Silhouettes Working at Dual-Monitor Desks Inside the Corporate Building
    for (let i = 0; i < desksCount; i++) {
      const dx = wx + (i + 0.5) * stripStep;
      const dy = wy + wh - 16;
      const silG = G({ transform: `translate(${dx.toFixed(1)}, ${dy.toFixed(1)})` }, parent);
      const bodySil = G({}, silG);
      PA('M -11 0 C -11 -17 11 -17 11 0 Z', '#08152B', bodySil);
      CI(-1, -22, 6.2, '#08152B', bodySil);
      // Dual Office Monitors on Desk
      R(-18, -14, 15, 11, '#0A1933', 1.5, silG);
      R(-16.5, -12.5, 12, 8, '#5CE1E6', 1, silG, { opacity: '0.90' });
      R(2, -14, 15, 11, '#0A1933', 1.5, silG);
      R(3.5, -12.5, 12, 8, i % 2 === 0 ? '#2ED598' : '#5CE1E6', 1, silG, { opacity: '0.85' });
      winSilhouetteActors.push({ el: bodySil, mode: i % 2 === 0 ? 'laptop' : 'architect', ph: phBase + i * 1.1 });
    }

    // Vertical Architectural Glass Mullion Dividers & Upper Transom Bar
    for (let i = 1; i < desksCount; i++) {
      const mx = wx + i * stripStep;
      LN(`M ${mx.toFixed(1)} ${wy} L ${mx.toFixed(1)} ${wy + wh}`, '#0A1A36', 2.6, parent);
    }
    LN(`M ${wx} ${(wy + wh * 0.30).toFixed(1)} L ${wx + ww} ${(wy + wh * 0.30).toFixed(1)}`, '#2796A3', 1.5, parent, { opacity: '0.55' });
    // Diagonal Architectural Glass Reflection Sheen
    PA(`M ${wx + 12} ${wy + wh - 4} L ${wx + 38} ${wy + 4} L ${wx + 54} ${wy + 4} L ${wx + 28} ${wy + wh - 4} Z`, '#7CE8FF', parent, { opacity: '0.16' });
  }

  // ==========================================================================
  // UNIFIED MODERN CORPORATE OFFICE BUILDING COMPLEX: GEDUNG KANTOR NUSANET
  // Spanning x = 160..1760, y = 198..656 (Left Wing + Central Atrium Tower + Right Wing)
  // ==========================================================================
  const corpOfficeG = G({}, estateBg);

  // 1. LEFT CORPORATE OFFICE WING (x = 160..610, y = 218..656): SAYAP OPERASIONAL • PUSAT BANTUAN
  R(160, 218, 452, 438, '#10264A', 10, corpOfficeG);
  R(170, 228, 432, 428, '#163462', 8, corpOfficeG);
  // Roof Parapet & Wing Fascia Band
  R(152, 212, 464, 14, '#2796A3', 5, corpOfficeG);
  R(176, 232, 416, 26, '#0B1B38', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.6' });
  CI(198, 245, 5.5, '#5CE1E6', corpOfficeG);
  TX(392, 250, 'GEDUNG NUSANET • SAYAP PUSAT BANTUAN', 10.5, '#FFD166', corpOfficeG, { weight: 700 });
  // Vertical Steel Architectural Columns / Pilasters & Floor Spandrel Beams
  [170, 382, 594].forEach((px) => R(px, 258, 12, 398, '#0D2040', 0, corpOfficeG));
  [370, 488].forEach((sy) => {
    R(170, sy, 432, 16, '#0E2244', 0, corpOfficeG);
    LN(`M 170 ${sy + 8} L 602 ${sy + 8}`, '#2796A3', 2.0, corpOfficeG, { opacity: '0.70' });
  });
  // Left Curtain-Wall Office Column (x = 192..372): 3 Floors of Panoramic Corporate Office Windows
  drawCorporateCurtainWallBay(corpOfficeG, 192, 274, 178, 86, 2, 0.4);
  drawCorporateCurtainWallBay(corpOfficeG, 192, 394, 178, 84, 2, 1.8);
  drawCorporateCurtainWallBay(corpOfficeG, 192, 512, 178, 88, 2, 3.1);
  // Right Column of Left Wing (x = 398..586):
  // Top Floor (y = 274..360): Panoramic Office Window Bay directly above the Exterior HVAC Service Bay
  drawCorporateCurtainWallBay(corpOfficeG, 398, 274, 186, 86, 2, 0.9);
  // Mid & Ground Floor (x = 398..586, y = 394..650): Architectural Exterior Utility & HVAC Wall Pier of Gedung Kantor
  // (Solid granite-steel office facade bay where the Outdoor Split AC Condenser Unit is mounted!)
  R(396, 392, 190, 256, '#132D56', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.8' });
  R(406, 402, 170, 236, '#183766', 5, corpOfficeG);
  // Architectural Horizontal Cladding Seam Lines on the Office Facade Pier
  [432, 466, 500, 534, 568, 602].forEach((ly) => {
    LN(`M 408 ${ly} L 574 ${ly}`, '#0E2244', 1.6, corpOfficeG, { opacity: '0.75' });
  });
  // Vertical Galvanized HVAC Conduit Duct running up into the Office Ceiling Plenum
  R(512, 362, 14, 132, '#526E8A', 3, corpOfficeG);
  R(515, 362, 5, 132, '#8CA6C4', 2, corpOfficeG);
  // Corporate Building Wall Plaque above Ladder
  R(414, 404, 154, 20, '#0A1934', 5, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.2' });
  TX(491, 418, 'FASILITAS HVAC • GEDUNG KANTOR', 7.2, '#5CE1E6', corpOfficeG, { weight: 700 });
  // Lower Louvered Building Ventilation Grille & Service Door on the Office Wall Pier
  R(416, 564, 92, 68, '#0D2142', 4, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.4' });
  [576, 588, 600, 612, 622].forEach((gy) => LN(`M 424 ${gy} L 500 ${gy}`, '#2796A3', 2.2, corpOfficeG));

  // 2. RIGHT CORPORATE OFFICE WING (x = 1310..1760, y = 218..656): SAYAP TEKNOLOGI INFORMASI (TI)
  R(1308, 218, 452, 438, '#10264A', 10, corpOfficeG);
  R(1318, 228, 432, 428, '#163462', 8, corpOfficeG);
  R(1304, 212, 464, 14, '#2796A3', 5, corpOfficeG);
  R(1328, 232, 416, 26, '#0B1B38', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '1.6' });
  CI(1350, 245, 5.5, '#2ED598', corpOfficeG);
  TX(1544, 250, 'GEDUNG NUSANET • SAYAP TEKNOLOGI (TI)', 10.5, '#FFD166', corpOfficeG, { weight: 700 });
  [1318, 1528, 1738].forEach((px) => R(px, 258, 12, 398, '#0D2040', 0, corpOfficeG));
  [370, 488].forEach((sy) => {
    R(1318, sy, 432, 16, '#0E2244', 0, corpOfficeG);
    LN(`M 1318 ${sy + 8} L 1750 ${sy + 8}`, '#2796A3', 2.0, corpOfficeG, { opacity: '0.70' });
  });
  // 3 Floors x 2 Wide Columns of Panoramic Curtain-Wall Office Windows
  drawCorporateCurtainWallBay(corpOfficeG, 1336, 274, 184, 86, 2, 1.2);
  drawCorporateCurtainWallBay(corpOfficeG, 1546, 274, 184, 86, 2, 2.4);
  drawCorporateCurtainWallBay(corpOfficeG, 1336, 394, 184, 84, 2, 3.6);
  drawCorporateCurtainWallBay(corpOfficeG, 1546, 394, 184, 84, 2, 4.8);
  drawCorporateCurtainWallBay(corpOfficeG, 1336, 512, 184, 88, 2, 0.7);
  drawCorporateCurtainWallBay(corpOfficeG, 1546, 512, 184, 88, 2, 1.9);

  // 3. CENTRAL CORPORATE ATRIUM TOWER (x = 602..1318, y = 198..656): GEDUNG KANTOR NUSANET • LOBI UTAMA
  R(602, 198, 716, 458, '#0C1F40', 12, corpOfficeG);
  R(614, 208, 692, 448, '#143261', 10, corpOfficeG);
  // Tower Crown Cornice & Illuminated Corporate Headquarters Signboard
  R(592, 192, 736, 16, '#2EB3C0', 6, corpOfficeG);
  R(660, 210, 600, 40, '#091833', 10, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.4' });
  CI(694, 230, 12, '#2EB3C0', corpOfficeG);
  drawClearIcon(corpOfficeG, 'globe_digital', 694, 230, 0.42, '#FFFFFF');
  TX(976, 236, 'GEDUNG KANTOR NUSANET • PUSAT BANTUAN & TI', 14.5, '#FFD166', corpOfficeG, { weight: 700 });
  // Vertical Tower Curtain-Wall Mullion Columns & Spandrels
  [614, 842, 1078, 1294].forEach((px) => R(px, 254, 12, 402, '#0A1B38', 0, corpOfficeG));
  [364, 476].forEach((sy) => {
    R(614, sy, 692, 14, '#0D2144', 0, corpOfficeG);
    LN(`M 614 ${sy + 7} L 1306 ${sy + 7}`, '#5CE1E6', 2.0, corpOfficeG, { opacity: '0.65' });
  });
  // Upper Floors of Central Atrium Tower (3 Wide Curtain-Wall Glass Bays per Floor)
  drawCorporateCurtainWallBay(corpOfficeG, 634,  268, 200, 86, 2, 0.2);
  drawCorporateCurtainWallBay(corpOfficeG, 862,  268, 196, 86, 2, 1.5);
  drawCorporateCurtainWallBay(corpOfficeG, 1086, 268, 200, 86, 2, 2.8);
  drawCorporateCurtainWallBay(corpOfficeG, 634,  384, 200, 84, 2, 3.4);
  drawCorporateCurtainWallBay(corpOfficeG, 862,  384, 196, 84, 2, 4.1);
  drawCorporateCurtainWallBay(corpOfficeG, 1086, 384, 200, 84, 2, 5.2);

  // Ground-Floor Grand Corporate Glass Lobby Atrium & Cantilevered Canopy (x = 634..1286, y = 494..656)
  drawCorporateCurtainWallBay(corpOfficeG, 634,  510, 136, 92, 1, 2.1);
  drawCorporateCurtainWallBay(corpOfficeG, 1150, 510, 136, 92, 1, 3.9);
  // Central Double-Height Glass Lobby Entrance Portal (x = 784..1136, y = 502..656)
  R(784, 502, 352, 154, '#091936', 8, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.6' });
  R(794, 512, 332, 144, '#1B457A', 6, corpOfficeG);
  // Warm Illuminated Lobby Ceiling & Reception Desk Inside Glass Doors
  R(812, 518, 296, 12, '#FFE8A3', 4, corpOfficeG, { opacity: '0.78' });
  R(890, 608, 140, 36, '#0E2347', 4, corpOfficeG);
  R(884, 604, 152, 7, '#C98A55', 3, corpOfficeG);
  // Automatic Sliding Glass Entrance Doors & Stainless Frames
  R(876, 548, 82, 108, '#235B96', 3, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#7CE8FF', 'stroke-width': '2.0' });
  R(962, 548, 82, 108, '#235B96', 3, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#7CE8FF', 'stroke-width': '2.0' });
  LN('M 917 592 L 917 616 M 1003 592 L 1003 616', '#FFD166', 3.0, corpOfficeG, { 'stroke-linecap': 'round' });
  // Cantilevered Corporate Entrance Canopy & Fascia
  R(780, 488, 360, 22, '#0D2246', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2EB3C0', 'stroke-width': '2.0' });
  TX(960, 503, 'LOBI UTAMA', 9.8, '#5CE1E6', corpOfficeG, { weight: 700 });

  // Modern Rectangular Stone Corporate Plaza Planters & Architectural Bollard Lights (No Picket Fences / No Street!)
  [260, 620, 1300, 1650].forEach((px) => {
    R(px - 38, 636, 76, 22, '#1A3864', 5, estateBg, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.5' });
    CI(px - 16, 628, 16, '#178F68', estateBg);
    CI(px + 14, 630, 14, '#2ED598', estateBg, { opacity: '0.88' });
    CI(px, 622, 18, '#1D9E74', estateBg);
  });
  [736, 1184, 1490].forEach((lx) => {
    R(lx - 5, 616, 10, 44, '#16325C', 3, estateBg, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.2' });
    CI(lx, 620, 18, 'url(#kkHaloGold)', estateBg, { opacity: '0.68' });
    R(lx - 3, 618, 6, 8, '#FFE8A3', 2, estateBg);
  });

  // Story-Bookend Callback Mounted Directly on the Left Corporate Office Wing HVAC Wall Pier (Act 10b):
  // Pak Bima (Tukang Servis AC with Yellow Cap) atop an Aluminum Step-Ladder on the Office Plaza repairing the Outdoor AC Unit ("22°C SEJUK ✓")!
  // During the Camera Jimmy Jib Out (15.42s), he suddenly notices the camera, turns his head surprised ("!"), then smiles & waves!
  const baksoStallG = G({ transform: 'translate(504, 656) scale(0.92)' }, bgNightLifeG);
  EL(12, 6, 96, 9, 'rgba(4, 9, 22, 0.50)', baksoStallG);

  // 1. Wall-Mounted Outdoor Split AC Condenser Unit Bolted to the Gedung Kantor Wall Pier (x = -52, y = -172 -> world x ≈ 456, y ≈ 498)
  const outdoorAcUnitG = G({ transform: 'translate(-52, -172)' }, baksoStallG);
  // Heavy Steel Wall Brackets Anchored to the Office Facade Pier
  PA('M -48 34 L -48 54 L -28 34 Z M 36 34 L 36 54 L 16 34 Z', '#6B8299', outdoorAcUnitG);
  // Copper Refrigerant Pipes Entering the Office Building Wall Conduit Flange
  R(56, -20, 14, 46, '#0D2142', 3, outdoorAcUnitG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.2' });
  PA('M 52 -12 L 64 -12 L 64 14 M 52 4 L 60 4 L 60 22', 'none', outdoorAcUnitG, { stroke: '#D98A26', 'stroke-width': '3.5', 'stroke-linecap': 'round' });
  // Condenser Metal Chassis
  R(-62, -40, 114, 74, '#E8F2FA', 10, outdoorAcUnitG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.2' });
  R(-58, -36, 106, 10, '#15254E', 4, outdoorAcUnitG);
  TX(-5, -28, 'OUTDOOR AC • GEDUNG KANTOR', 5.8, '#FFD166', outdoorAcUnitG, { weight: 700 });
  // Circular Condenser Fan Grille & Spinning Fan Rotor
  CI(-22, 4, 24, '#0B1933', outdoorAcUnitG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  const acFanRotor10b = G({ transform: 'translate(-22, 4)' }, outdoorAcUnitG);
  PA('M -3 -20 C 5 -18 7 -5 0 0 C -7 -5 -5 -18 -3 -20 Z', '#5CE1E6', acFanRotor10b);
  PA('M 3 20 C -5 18 -7 5 0 0 C 7 5 5 18 3 20 Z', '#5CE1E6', acFanRotor10b);
  PA('M -20 3 C -18 -5 -5 -7 0 0 C -5 7 -18 5 -20 3 Z', '#2EB3C0', acFanRotor10b);
  PA('M 20 -3 C 18 5 5 7 0 0 C 5 -7 18 -5 20 -3 Z', '#2EB3C0', acFanRotor10b);
  CI(0, 0, 5.5, '#FFD166', acFanRotor10b);
  // Right Service Panel & Digital 22°C Status Readout
  R(12, -18, 34, 44, '#102448', 5, outdoorAcUnitG);
  R(15, -13, 28, 16, '#07142B', 3, outdoorAcUnitG);
  TX(29, -2, '22°C ✓', 6.8, '#2ED598', outdoorAcUnitG, { weight: 700 });
  R(16, 8, 26, 5, '#178F68', 2.5, outdoorAcUnitG);
  R(16, 16, 20, 4, '#5CE1E6', 2, outdoorAcUnitG);
  // Cool Cyan Airflow Waves & Top Status Pill
  fxSteamWisps(outdoorAcUnitG, -22, -6, S + 13.5, S + 22.3, 'rgba(92, 225, 230, 0.82)', 0.34);
  const acFixedPill10b = G({ transform: 'translate(-5, -54)' }, outdoorAcUnitG);
  R(-58, -11, 116, 22, '#178F68', 11, acFixedPill10b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.5' });
  TX(0, 4, 'AC KANTOR 22°C SEJUK ✓', 6.8, '#FFD166', acFixedPill10b, { weight: 700 });

  // 2. Tall Aluminum A-Frame Step-Ladder & Red Toolbag Planted on the Granite Office Plaza Terrace (x = 58, y = 0)
  const ladder10bG = G({ transform: 'translate(58, 0)' }, baksoStallG);
  PA('M -34 2 L -8 -146 L 0 -146 L -24 2 Z', '#8CA6C4', ladder10bG);
  PA('M 28 2 L 2 -146 L -6 -146 L 18 2 Z', '#6B8299', ladder10bG);
  [-28, -56, -84, -112, -136].forEach((ry) => R(-26, ry, 46, 5.5, '#DCE8F5', 2.5, ladder10bG));
  R(-14, -152, 22, 8, '#FF9F1C', 3, ladder10bG);
  // Red Technician Toolbag at Base of Ladder on Office Terrace
  R(18, -28, 38, 28, '#8C1D2E', 5, ladder10bG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.4' });
  PA('M 28 -28 C 28 -36 46 -36 46 -28', 'none', ladder10bG, { stroke: '#FFD166', 'stroke-width': '2.2' });

  // 3. Pak Bima (Tukang Servis AC with Yellow Cap!) Standing High on the Ladder Repairing the Outdoor AC -> Surprised Turn & Wave!
  const acTech10b = mkDirActor(baksoStallG, 52, -84, 0.28, 'teknisi', -1, {
    glasses: false,
    phaseOffset: 0.35
  });
  // Attach Silver Service Wrench in AC Technician's Left Hand (facing Outdoor AC on his left)
  let acWrenchProp10b = null;
  if (acTech10b && acTech10b.Lhand && acTech10b.Lhand.el) {
    acWrenchProp10b = G({ transform: 'translate(-4, 14) rotate(28)', 'data-is-char': '1' }, acTech10b.Lhand.el);
    R(-4, -34, 8, 38, '#DCE8F5', 3, acWrenchProp10b);
    CI(0, -36, 9, '#8CA6C4', acWrenchProp10b);
    CI(0, -38, 4, '#0D1E3A', acWrenchProp10b);
  }
  // Comic Surprise Burst ("! Kaget") Above & Right of AC Technician's Yellow Cap (100% clear of face!) When Camera Jimmy Jib Outs at 15.44s!
  const acSurpriseMark10b = G({ transform: 'translate(82, -214) scale(0)', opacity: '0', 'data-self-tf': '1' }, baksoStallG);
  CI(0, 0, 11, '#FF4D6D', acSurpriseMark10b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.0' });
  TX(0, 4.2, '!', 12.5, '#FFD166', acSurpriseMark10b, { weight: 700 });
  PA('M -14 -8 L -21 -15 M 0 -14 L 0 -22 M 14 -8 L 21 -15', 'none', acSurpriseMark10b, { stroke: '#FFD166', 'stroke-width': '2.0', 'stroke-linecap': 'round' });

  // Office Colleagues Walking Across the Granite Corporate Courtyard Plaza (Zero Street / Zero Cars / Zero Motorcycles!)
  const pedWalk1 = mkSideActor(bgNightLifeG, 185,  664, 0.25, 'raka',         1,  { glasses: false, phaseOffset: 0.11 });
  const pedWalk2 = mkSideActor(bgNightLifeG, 910,  664, 0.25, 'nadia',        1,  { glasses: false, phaseOffset: 0.42 });
  const pedWalk3 = mkSideActor(bgNightLifeG, 1565, 664, 0.26, 'staff_manual', -1, { glasses: false, phaseOffset: 0.64 });

  const byeBehindHousesLayer = G(defs ? { 'clip-path': 'url(#lu1B10BehindHousesClip)' } : {}, actFinale);
  const byePill = G({ transform: 'translate(960, 256)', opacity: '0', 'data-self-tf': '1' }, byeBehindHousesLayer);
  R(-258, -42, 516, 84, '#15254E', 42, byePill);
  R(-248, -33, 496, 66, '#0E1C3D', 33, byePill);
  CI(-212, 0, 7.5, '#2EB3C0', byePill);
  CI(212,  0, 7.5, '#5CE1E6', byePill);
  const byeTextClipHost = G(defs ? { 'clip-path': 'url(#lu1B10TextBottomWipeClip)' } : {}, byePill);
  const byeTextInnerG = G({ 'data-self-tf': '1' }, byeTextClipHost);
  TX(0, 12, 'Sampai Jumpa!', 34, '#FFD166', byeTextInnerG, { weight: 700, 'letter-spacing': '0.04em' });

  const fgTeamWaveG = G(defs ? { filter: 'url(#lu1B10FgRackFilter)' } : {}, actFinale);

  R(-320, 746, 2560, 10, '#2796A3', 0, fgTeamWaveG);
  R(-320, 756, 2560, 340, '#0C1C3A', 0, fgTeamWaveG);
  R(-320, 858, 2560, 76, '#142A52', 0, fgTeamWaveG, { opacity: '0.72' });
  LN('M -320 858 L 2240 858', '#2796A3', 2, fgTeamWaveG, { opacity: '0.32' });
  EL(960, 888, 720, 48, 'url(#kkHaloCyan)', fgTeamWaveG, { opacity: '0.22' });

  const tech10b  = mkDirActor(fgTeamWaveG, 605,  884, 0.56, 'teknisi', 1, { phaseOffset: 0.20, noHelmet: true, officeLanyard: true });
  const nadia10b = mkDirActor(fgTeamWaveG, 830,  884, 0.58, 'nadia',   1, { architect: true, phaseOffset: 1.75 });
  const raka10b  = mkDirActor(fgTeamWaveG, 1055, 884, 0.56, 'raka',    1, { architect: true, phaseOffset: 3.30 });
  const boss10b  = mkDirActor(fgTeamWaveG, 1280, 884, 0.56, 'boss_m',  1, { glasses: false, phaseOffset: 4.85 });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo10b = easeInOutCubic(clamp01((lt - 13.69) / 0.40));
    const opA = smoothUnderOp(uTo10b);
    const opB = uTo10b;
    showAct(actBloom, opA);
    showAct(actFinale, opB);

    if (opA > 0.004) {
      // Contextual Highlight Camera Track-In toward the Cross-Functional Titik Temu Hub
      applyActCam(actBloom, [
        [0.0,   960, 534, 1.00],
        [8.4,   960, 514, 1.02],
        [11.7,  960, 476, 1.15],
        [13.65, 960, 476, 1.16]
      ], lt);

      houseLayerSpecs.forEach(({ ls, badge }) => {
        if (lt < ls.t0) {
          ls.gEl.setAttribute('opacity', '0');
        } else {
          const u = backOutC(clamp01((lt - ls.t0) / 0.50), 1.18);
          const op = clamp01((lt - ls.t0) / 0.24);
          ls.gEl.setAttribute('opacity', op.toFixed(3));
          ls.gEl.setAttribute('transform', `translate(0, ${((1 - u) * ls.riseY).toFixed(2)})`);
        }
        const badgeT0 = ls.bT0 !== undefined ? ls.bT0 : (ls.t0 + 0.06);
        popCardUniform(badge, ls.cx, ls.cy, lt, badgeT0, 0.40, 0.0);
      });
      popCardUniform(crownHouse10a, 960, 168, lt, 11.74, 0.38, 0.0);

      actDirChar(nadia10a, t, S, [
        { t: S + 0.3,  dur: 0,    pose: 'presentRight' },
        { t: S + 5.7,  dur: 1.00, pose: 'pointR' },
        { t: S + 11.7, dur: 1.00, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 1.35 && lt <= 13.30, posture: 'leanIn' });

      actDirChar(raka10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentLeft' },
        { t: S + 7.7, dur: 1.00, pose: 'pointL' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Shot 1 (13.69..15.42s): High Close-Medium Shot on Pak Bima (Tukang AC) on Ladder Repairing Outdoor AC Unit (cx=506, cy=508, z=2.54)
      // Shot 2 (15.42..17.10s): Smooth Camera Jimmy Jib Out / Crane Down-and-Back (z: 2.46 -> 1.00) as Pak Bima turns surprised & waves!
      applyActCam(actFinale, [
        [13.69, 506, 508, 2.54],
        [15.42, 514, 510, 2.46],
        [17.08, 960, 506, 1.00],
        [22.26, 960, 508, 1.02]
      ], lt);

      const fgRevealOp = easeInOutCubic(clamp01((lt - 15.37) / 0.56));
      fgTeamWaveG.setAttribute('opacity', fgRevealOp.toFixed(3));
      fgTeamWaveG.style.display = fgRevealOp <= 0.005 ? 'none' : 'block';

      const uRackToFg = easeInOutCubic(clamp01((lt - 15.47) / 1.30));
      const uBgBloom  = easeInOutCubic(clamp01((lt - 15.62) / 1.40));
      const uBgSettle = easeInOutCubic(clamp01((lt - 17.67) / 2.40));
      const fgBlurPx  = (1.0 - uRackToFg) * 5.2;
      const bgBlurPx  = lerp(0.0, 3.0, uBgBloom) - 1.10 * uBgSettle;

      if (fgRackBlurEl) {
        if (fgBlurPx > 0.12) {
          fgTeamWaveG.setAttribute('filter', 'url(#lu1B10FgRackFilter)');
          fgRackBlurEl.setAttribute('stdDeviation', fgBlurPx.toFixed(2));
        } else {
          fgTeamWaveG.removeAttribute('filter');
          fgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }
      if (bgRackBlurEl) {
        if (bgBlurPx > 0.12) {
          bgNightLifeG.setAttribute('filter', 'url(#lu1B10BgRackFilter)');
          bgRackBlurEl.setAttribute('stdDeviation', bgBlurPx.toFixed(2));
        } else {
          bgNightLifeG.removeAttribute('filter');
          bgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }

      winSilhouetteActors.forEach((w) => {
        const bob = Math.sin(lt * 2.8 + w.ph) * 1.6;
        const tilt = Math.cos(lt * 2.2 + w.ph) * 3.8;
        w.el.setAttribute('transform', `translate(0, ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      });

      // Outdoor AC Condenser Fan Spinning Smoothly (Fixed 22°C Cool Airflow!)
      acFanRotor10b.setAttribute('transform', `translate(-22, 4) rotate(${((lt * 240) % 360).toFixed(1)})`);

      // Pak Bima (Tukang Servis AC on Ladder) Acting:
      // Phase 1 (13.69..15.42s): Facing Left (-1) repairing Outdoor AC with wrench ratcheting motion
      // Phase 2 (15.42..16.18s): Camera Jimmy Jib Outs -> He suddenly turns toward camera surprised (expr: 'curious'/gasp + "!" pop!)
      // Phase 3 (16.18..22.267s): Smiles happily & waves enthusiastically from the top of the ladder!
      const isTurnedToCam = lt >= 15.44;
      const uTurnFlip = easeInOutCubic(clamp01((lt - 15.38) / 0.22));
      const scaleXTech = lerp(-0.28, 0.28, uTurnFlip);
      const jumpSurpriseY = (lt >= 15.42 && lt <= 15.92) ? (-Math.sin(((lt - 15.42) / 0.50) * Math.PI) * 5.5) : 0;
      acTech10b.place.setAttribute('transform', `translate(52, ${(-84 + jumpSurpriseY).toFixed(2)}) scale(${scaleXTech.toFixed(4)}, 0.2800)`);

      // Surprise "!" Burst above & right of yellow technician cap (15.45..16.32s, 100% clear of face!)
      if (lt >= 15.44 && lt <= 16.38) {
        const uSurpIn = backOutC(clamp01((lt - 15.44) / 0.24), 1.45);
        const uSurpOut = 1.0 - easeInOutCubic(clamp01((lt - 16.12) / 0.24));
        const surpSc = Math.max(0, uSurpIn * uSurpOut);
        acSurpriseMark10b.setAttribute('opacity', clamp01(surpSc * 1.2).toFixed(3));
        acSurpriseMark10b.setAttribute('transform', `translate(82, ${(-214 + jumpSurpriseY).toFixed(2)}) scale(${surpSc.toFixed(3)})`);
      } else {
        acSurpriseMark10b.setAttribute('opacity', '0');
      }

      actDirChar(acTech10b, t, S, [
        { t: S + 13.7,  dur: 0,    pose: 'pointL' },
        { t: S + 15.45, dur: 0.35, pose: 'shrugQuestion' },
        { t: S + 16.05, dur: 0.55, pose: 'wave' }
      ], [
        { t: S + 13.7,  expr: 'focused' },
        { t: S + 15.44, dur: 0.20, expr: 'curious' },
        { t: S + 16.10, dur: 0.45, expr: 'happy' }
      ], {
        posture: isTurnedToCam ? 'nod' : 'leanIn',
        waveBaseArm: -84,
        waveBaseFore: -52,
        waveFreq: 4.10
      });

      // Wrench ratcheting motion during Phase 1 repair (13.69..15.42s)
      if (!isTurnedToCam && acTech10b.Larm && acTech10b.Lfore) {
        const rOsc = Math.sin(lt * 8.5);
        acTech10b.Larm.r  = 46.0 + rOsc * 8.0;
        acTech10b.Lfore.r = 28.0 - rOsc * 14.0;
        acTech10b.Larm.apply();
        acTech10b.Lfore.apply();
      }

      const pedDt = Math.max(0, lt - 13.69);

      const p1x = 185 + pedDt * 18.5;
      const cyc1 = (pedDt * 0.88 + 0.11) % 1.0;
      animateSideProfileActor(pedWalk1, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk1, cyc1, 1.0);
      pedWalk1.place.setAttribute('transform', `translate(${p1x.toFixed(2)}, 664.00) scale(0.25)`);
      if (pedWalk1.floorShadow) {
        pedWalk1.floorShadow.setAttribute('cx', p1x.toFixed(2));
        pedWalk1.floorShadow.setAttribute('cy', '664.5');
      }

      const p2x = 910 + pedDt * 17.5;
      const cyc2 = (pedDt * 0.84 + 0.42) % 1.0;
      animateSideProfileActor(pedWalk2, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk2, cyc2, 1.0);
      pedWalk2.place.setAttribute('transform', `translate(${p2x.toFixed(2)}, 664.00) scale(0.25)`);
      if (pedWalk2.floorShadow) {
        pedWalk2.floorShadow.setAttribute('cx', p2x.toFixed(2));
        pedWalk2.floorShadow.setAttribute('cy', '664.5');
      }

      const p3x = 1565 - pedDt * 20.0;
      const cyc3 = (pedDt * 0.90 + 0.64) % 1.0;
      animateSideProfileActor(pedWalk3, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk3, cyc3, 1.0);
      pedWalk3.place.setAttribute('transform', `translate(${p3x.toFixed(2)}, 664.00) scale(0.26)`);
      if (pedWalk3.floorShadow) {
        pedWalk3.floorShadow.setAttribute('cx', p3x.toFixed(2));
        pedWalk3.floorShadow.setAttribute('cy', '664.5');
      }

      if (lt < 16.95) {
        byePill.setAttribute('opacity', '0');
      } else {
        const uRise = easeOutCubic(clamp01((lt - 16.98) / 0.96));
        const uWipe = easeOutCubic(clamp01((lt - 17.02) / 0.88));
        const curByeY = lerp(256, 126, uRise);
        const curByeOp = clamp01((lt - 16.98) / 0.16);
        byePill.setAttribute('opacity', curByeOp.toFixed(3));
        byePill.setAttribute('transform', `translate(960, ${curByeY.toFixed(2)})`);
        if (byeWipeRectEl) {
          const wipeH = lerp(0, 102, uWipe);
          const wipeY = 48 - wipeH;
          byeWipeRectEl.setAttribute('y', wipeY.toFixed(2));
          byeWipeRectEl.setAttribute('height', wipeH.toFixed(2));
        }
        byeTextInnerG.setAttribute('transform', `translate(0, ${((1 - uWipe) * 36).toFixed(2)})`);
      }

      const uStroll = clamp01((lt - 15.42) / 6.85);
      const strollDx = lerp(-32, 34, uStroll);
      const strollDy = lerp(-6, 8, uStroll);
      const strollScDelta = lerp(-0.012, 0.016, uStroll);

      const t10x = 605 + strollDx;
      const t10y = 884 + strollDy;
      const t10sc = 0.56 + strollScDelta;
      tech10b.place.setAttribute('transform', `translate(${t10x.toFixed(2)}, ${t10y.toFixed(2)}) scale(${t10sc.toFixed(4)})`);
      if (tech10b.floorShadow) {
        tech10b.floorShadow.setAttribute('cx', t10x.toFixed(2));
        tech10b.floorShadow.setAttribute('cy', t10y.toFixed(2));
      }

      const n10x = 830 + strollDx;
      const n10y = 884 + strollDy;
      const n10sc = 0.58 + strollScDelta;
      nadia10b.place.setAttribute('transform', `translate(${n10x.toFixed(2)}, ${n10y.toFixed(2)}) scale(${n10sc.toFixed(4)})`);
      if (nadia10b.floorShadow) {
        nadia10b.floorShadow.setAttribute('cx', n10x.toFixed(2));
        nadia10b.floorShadow.setAttribute('cy', n10y.toFixed(2));
      }

      const r10x = 1055 + strollDx;
      const r10y = 884 + strollDy;
      const r10sc = 0.56 + strollScDelta;
      raka10b.place.setAttribute('transform', `translate(${r10x.toFixed(2)}, ${r10y.toFixed(2)}) scale(${r10sc.toFixed(4)})`);
      if (raka10b.floorShadow) {
        raka10b.floorShadow.setAttribute('cx', r10x.toFixed(2));
        raka10b.floorShadow.setAttribute('cy', r10y.toFixed(2));
      }

      const b10x = 1280 + strollDx;
      const b10y = 884 + strollDy;
      const b10sc = 0.56 + strollScDelta;
      boss10b.place.setAttribute('transform', `translate(${b10x.toFixed(2)}, ${b10y.toFixed(2)}) scale(${b10sc.toFixed(4)})`);
      if (boss10b.floorShadow) {
        boss10b.floorShadow.setAttribute('cx', b10x.toFixed(2));
        boss10b.floorShadow.setAttribute('cy', b10y.toFixed(2));
      }

      const spkFarewell = lt >= 17.20 && lt <= 18.65;
      const slowWalkOpts = {
        walkEnv: 0.86,
        walkFreq: 3.55,
        strideDeg: 21,
        walkCounterArmL: true
      };

      actDirChar(tech10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentRight' },
        { t: S + 15.6, dur: 1.00, pose: 'wave' }
      ], 'relieved', {
        ...slowWalkOpts,
        waveBaseArm: -90,
        waveBaseFore: -44,
        waveFreq: 3.50,
        counterArmBase: 16.0,
        counterForeBase: -18.0
      });

      actDirChar(nadia10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentBoth' },
        { t: S + 15.5, dur: 1.00, pose: 'wave' }
      ], 'proud', {
        ...slowWalkOpts,
        isSpeaking: spkFarewell,
        posture: 'nod',
        waveBaseArm: -78,
        waveBaseFore: -56,
        waveFreq: 3.35,
        counterArmBase: 19.0,
        counterForeBase: -22.0
      });

      actDirChar(raka10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentRight' },
        { t: S + 15.6, dur: 1.00, pose: 'wave' }
      ], 'warmSmile', {
        ...slowWalkOpts,
        waveBaseArm: -70,
        waveBaseFore: -66,
        waveFreq: 3.60,
        counterArmBase: 15.0,
        counterForeBase: -24.0
      });

      actDirChar(boss10b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'presentRight' },
        { t: S + 15.7, dur: 1.00, pose: 'wave' }
      ], 'proud', {
        ...slowWalkOpts,
        posture: 'nod',
        waveBaseArm: -84,
        waveBaseFore: -50,
        waveFreq: 3.25,
        counterArmBase: 18.0,
        counterForeBase: -16.0
      });
    }
  });
})();

/* ============================================================================
   100%-OPAQUE <clipPath> PARTITION WIPE TRANSITIONS & SMOOTH 2-KEYFRAME STAGE CAMERAS
   - Matches TC-002 Level 3 Golden Standard: ZERO mid-scene camera resets in KEYS!
============================================================================ */
const CUSTOM_TRANS_MODES = {
  1: 'cameraCraneUpAtrium',
  2: 'cameraTiltDownDesk',
  3: 'diagonalGlassSashWipe',
  4: 'cameraCraneUpAtrium',
  5: 'signalConduitWipeRight',
  6: 'compassIrisExpand',
  7: 'harborLockGateWipeLeft',
  8: 'authorityGoldSplit',
  9: 'parchmentChartDive'
};

const KEYS = {
  b01_keluhan_kabur_empat_langkah: [
    [0.0,  960, 540, 1.00],
    [24.3, 960, 540, 1.00]
  ],
  b02_analogi_ac_lima_pertanyaan: [
    [0.0,  960, 540, 1.00],
    [22.0, 960, 540, 1.00]
  ],
  b03_langkah1_gali_percakapan_tim: [
    [0.0,  960, 520, 1.00],
    [20.5, 960, 518, 1.02]
  ],
  b04_kasus_pusat_bantuan_nusanet: [
    [0.0,  960, 520, 1.00],
    [11.6, 960, 518, 1.02]
  ],
  b05_langkah2_pilah_gejala_isu_kebutuhan: [
    [0.0,  960, 520, 1.00],
    [19.2, 960, 518, 1.02]
  ],
  b06_salin_manual_dua_sistem_ti: [
    [0.0,  960, 520, 1.00],
    [13.8, 960, 518, 1.02]
  ],
  b07_langkah3_kerangka_baku_80persen: [
    [0.0,  960, 540, 1.00],
    [25.9, 960, 540, 1.00]
  ],
  b08_langkah4_checklist_tinjauan: [
    [0.0,  960, 520, 1.00],
    [17.3, 960, 518, 1.02]
  ],
  b09_tinjauan_atasan_pembagian_peran: [
    [0.0,  960, 520, 1.00],
    [17.3, 960, 518, 1.02]
  ],
  b10_rumah_kebutuhan_dan_penutup: [
    [0.0,  960, 520, 1.00],
    [22.3, 960, 518, 1.02]
  ]
};
