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
  // { docMatrixScene: true } (Explicit 6-Tile Blueprint Charter on Architect Desk)
  // =========================================================================
  const actDesk7a = G({}, st.hero);
  R(-320, -220, 2560, 1520, '#6B4224', 0, actDesk7a);
  for (let i = 0; i < 10; i++) R(-320, i * 132, 2560, 4, 'rgba(35, 18, 6, 0.24)', 0, actDesk7a);
  PA('M 220 -120 L 1540 -120 L 1900 1140 L 580 1140 Z', 'rgba(255, 232, 175, 0.16)', actDesk7a);
  PA('M -80 -120 L 110 -120 L 420 1140 L 230 1140 Z', 'rgba(255, 232, 175, 0.08)', actDesk7a);
  // Architect Desk Brass Compass & Fountain Pen Props on Tabletop
  PA('M 224 726 L 266 640 L 308 726', 'none', actDesk7a, { stroke: '#FFD166', 'stroke-width': '5.0', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  PA('M 1648 168 L 1762 212 L 1756 226 L 1642 182 Z', '#15254E', actDesk7a);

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
  // Physical Parchment Charter Sheet + Wooden Clipboard Clip & Corner Tape Props
  PA('M -484 -246 L 484 -246 Q 510 -246 510 -220 L 510 220 Q 510 246 484 246 L -484 246 Q -510 246 -510 220 L -510 -220 Q -510 -246 -484 -246 Z', 'url(#lu3VellumGlow)', doc7b);
  PA('M -96 -264 L 96 -264 L 114 -232 L -114 -232 Z', '#8A5630', doc7b);
  PA('M -460 -226 L -420 -266 M 420 -266 L 460 -226', 'none', doc7b, { stroke: '#C98A55', 'stroke-width': '4.5', 'stroke-linecap': 'round', opacity: '0.55' });

  const loupeFocus = G({ transform: 'translate(0, -60)', opacity: '0', 'data-self-tf': '1' }, doc7b);
  PA('M -454 -142 L 454 -142 Q 476 -142 476 -120 L 476 60 Q 476 82 454 82 L -454 82 Q -476 82 -476 60 L -476 -120 Q -476 -142 -454 -142 Z', '#0E3D3E', loupeFocus);

  const lineHdr7b = G({ opacity: '0' }, loupeFocus);
  TX(-65, -96, 'RUMUSAN NETRAL & TERUKUR ✓', 14.5, '#FFD166', lineHdr7b, { weight: 700 });

  const str7bLine1Full = '"Integrasi otomatis 2 sistem layanan Q2,';
  const str7bLine2Full = 'target ≥ 80% tiket tanpa salin manual."';
  const line1_7b = G({ opacity: '0' }, loupeFocus);
  const tx1_7b = TX(-65, -44, str7bLine1Full, 18.0, '#FFFFFF', line1_7b, { weight: 700 });
  const line2_7b = G({ opacity: '0' }, loupeFocus);
  const tx2_7b = TX(-65, -10, str7bLine2Full, 18.0, '#5CE1E6', line2_7b, { weight: 700 });

  const okPill7b = G({ transform: 'translate(-65, 42)', opacity: '0', 'data-self-tf': '1' }, loupeFocus);
  R(-195, -20, 390, 40, '#178F68', 20, okPill7b);
  TX(0, 6, 'Fungsi Lain Langsung Paham ✓', 14.5, '#FFFFFF', okPill7b, { weight: 700 });

  const seal7b = G({ opacity: '0' }, loupeFocus);
  CI(364, -28, 56, '#178F68', seal7b);
  drawClearIcon(seal7b, 'scope_shield', 364, -40, 0.92, '#FFD166');
  TX(364, 16, '80% TERUKUR', 11.5, '#FFD166', seal7b, { weight: 700 });

  const badNote7b = G({ transform: 'translate(0, 146)', opacity: '0', 'data-self-tf': '1' }, doc7b);
  PA('M -450 -40 L 450 -40 Q 464 -40 464 -26 L 464 26 Q 464 40 450 40 L -450 40 Q -464 40 -464 26 L -464 -26 Q -464 -40 -450 -40 Z', '#EAE2D3', badNote7b);
  PA('M -432 -14 L -408 10 M -408 -14 L -432 10', 'none', badNote7b, { stroke: '#C0392B', 'stroke-width': '4.2', 'stroke-linecap': 'round' });
  TX(0, -8, 'Hindari menyalahkan: "Sistem TI lambat!" ✕', 15, '#8C4A5B', badNote7b, { weight: 700 });
  TX(0, 19, 'Uji cepat: masih tanya "Maksudnya apa?"', 13.5, '#7A6F64', badNote7b, { weight: 600 });

  const brassLoupe = G({ transform: 'translate(180, -45)', opacity: '0' }, doc7b);
  PA('M 62 56 L 166 124 L 154 140 L 50 72 Z', '#8A5630', brassLoupe);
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
      // #46: Smooth Camera Zoom-In Focusing Directly on Each Kerangka Baku Card & Target >= 80% Synced to VO
      applyActCam(actDesk7a, [
        [0.00,  960, 495, 0.98],
        [1.45,  960, 452, 1.18],
        [4.55,  865, 382, 1.32],
        [6.15,  960, 382, 1.32],
        [7.25, 1055, 382, 1.32],
        [8.55,  865, 518, 1.32],
        [10.65, 960, 518, 1.32],
        [12.95, 1065, 518, 1.36],
        [14.95, 960, 456, 1.12],
        [16.20, 960, 456, 1.10]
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
  // ACT 9B (9.99..17.233s): #47 — SEQUENTIAL ONE-BY-ONE SPOTLIGHT SEPARATING PERAN KAMU vs PERAN ATASAN
  // =========================================================================
  const actSplit9b = G({ opacity: '0' }, st.hero);

  // Left Room Group: Ruang Peran Kamu (x = 95..915)
  const leftRoleGroup9b = G({ opacity: '1' }, actSplit9b);
  PA('M 119 178 L 891 178 Q 915 178 915 202 L 915 784 Q 915 808 891 808 L 119 808 Q 95 808 95 784 L 95 202 Q 95 178 119 178 Z', '#0E3339', leftRoleGroup9b);
  PA('M 140 530 L 870 530 L 870 538 L 140 538 Z', '#17545B', leftRoleGroup9b, { opacity: '0.55' });
  const leftHdr9b = G({ transform: 'translate(505, 214)', opacity: '0.20', 'data-self-tf': '1' }, leftRoleGroup9b);
  R(-255, -21, 510, 42, '#178F68', 21, leftHdr9b);
  TX(0, 6, 'PERAN KAMU • GALI, PILAH & RUMUSKAN ✓', 15, '#FFFFFF', leftHdr9b, { weight: 700 });

  const selfCard1 = G({ transform: 'translate(505, 288)', opacity: '0', 'data-self-tf': '1' }, leftRoleGroup9b);
  R(-235, -32, 470, 64, '#13444A', 15, selfCard1);
  drawClearIcon(selfCard1, 'customer_happy', -180, 0, 0.72, '#5CE1E6');
  TX(18, 5, '1. Gali Percakapan Tim ✓', 16.5, '#FFFFFF', selfCard1, { weight: 700 });

  const selfCard2 = G({ transform: 'translate(505, 368)', opacity: '0', 'data-self-tf': '1' }, leftRoleGroup9b);
  R(-235, -32, 470, 64, '#13444A', 15, selfCard2);
  drawClearIcon(selfCard2, 'radar_eye', -180, 0, 0.72, '#2ED598');
  TX(18, 5, '2. Pilah Gejala & Akar Isu ✓', 16.5, '#FFFFFF', selfCard2, { weight: 700 });

  const selfCard3 = G({ transform: 'translate(505, 448)', opacity: '0', 'data-self-tf': '1' }, leftRoleGroup9b);
  R(-235, -32, 470, 64, '#13444A', 15, selfCard3);
  drawClearIcon(selfCard3, 'workflow_3step', -180, 0, 0.72, '#FFD166');
  TX(18, 5, '3. Rumuskan Target ≥ 80% ✓', 16.5, '#FFFFFF', selfCard3, { weight: 700 });

  const selfStamp = G({ transform: 'translate(505, 650)', opacity: '0', 'data-self-tf': '1' }, leftRoleGroup9b);
  R(-165, -18, 330, 36, '#178F68', 18, selfStamp);
  TX(0, 6, 'PERAN UTAMA KAMU ✓', 13, '#FFD166', selfStamp, { weight: 700 });

  const nadia9b = mkDirActor(leftRoleGroup9b, 225, 808, 0.66, 'nadia',   1,  { architect: true });
  const tech9b  = mkDirActor(leftRoleGroup9b, 805, 814, 0.64, 'teknisi', -1, { noHelmet: true, officeLanyard: true });

  // Center Brass Partition Pillar
  const divider9b = G({ opacity: '0.25' }, actSplit9b);
  PA('M 948 168 L 972 168 L 972 808 L 948 808 Z', '#FFD166', divider9b);

  // Right Room Group: Ruang Peran Atasan (x = 1005..1825)
  const rightRoleGroup9b = G({ opacity: '0.14' }, actSplit9b);
  PA('M 1029 178 L 1801 178 Q 1825 178 1825 202 L 1825 784 Q 1825 808 1801 808 L 1029 808 Q 1005 808 1005 784 L 1005 202 Q 1005 178 1029 178 Z', '#1A2246', rightRoleGroup9b);
  PA('M 1050 530 L 1780 530 L 1780 538 L 1050 538 Z', '#2E3B6E', rightRoleGroup9b, { opacity: '0.55' });
  const rightHdr9b = G({ transform: 'translate(1415, 214)', opacity: '0.20', 'data-self-tf': '1' }, rightRoleGroup9b);
  R(-255, -21, 510, 42, '#8C5A1B', 21, rightHdr9b);
  TX(0, 6, 'PERAN ATASAN • TINJAU & ARAHKAN', 15, '#FFE8B3', rightHdr9b, { weight: 700 });

  const askCard1 = G({ transform: 'translate(1415, 304)', opacity: '0', 'data-self-tf': '1' }, rightRoleGroup9b);
  R(-235, -36, 470, 72, '#25305E', 16, askCard1);
  drawClearIcon(askCard1, 'scope_shield', -180, 0, 0.78, '#FFD166');
  TX(18, 5, '1. Tinjau Kelengkapan ✓', 17, '#FFFFFF', askCard1, { weight: 700 });

  const askCard2 = G({ transform: 'translate(1415, 404)', opacity: '0', 'data-self-tf': '1' }, rightRoleGroup9b);
  R(-235, -36, 470, 72, '#25305E', 16, askCard2);
  drawClearIcon(askCard2, 'globe_digital', -180, 0, 0.78, '#5CE1E6');
  TX(18, 5, '2. Pandangan Lintas Fungsi ✓', 17, '#FFFFFF', askCard2, { weight: 700 });

  const askStamp = G({ transform: 'translate(1415, 650)', opacity: '0', 'data-self-tf': '1' }, rightRoleGroup9b);
  R(-165, -18, 330, 36, '#8C5A1B', 18, askStamp);
  TX(0, 6, 'TINJAUAN ATASAN ✓', 13, '#FFE8B3', askStamp, { weight: 700 });

  const raka9b = mkDirActor(rightRoleGroup9b, 1135, 808, 0.66, 'raka', 1, { architect: true });
  const underBossDesk9b = G({}, rightRoleGroup9b);
  const bossSeat9b = mkDirActor(underBossDesk9b, 1685, 764, 0.66, 'boss_m', -1, { seated: true, glasses: false });
  drawFullFrontDesk(rightRoleGroup9b, 1665, 808, 240, 112, KK.WOOD_WARM, '#122248');
  // Brass Executive Desk Lamp on Boss's Desk
  PA('M 1574 686 L 1598 686 L 1592 678 L 1580 678 Z', '#FFD166', rightRoleGroup9b);
  PA('M 1586 678 L 1586 648 L 1602 642', 'none', rightRoleGroup9b, { stroke: '#FFD166', 'stroke-width': '3.0', 'stroke-linecap': 'round' });
  PA('M 1594 636 L 1618 646 L 1606 654 L 1590 644 Z', '#178F68', rightRoleGroup9b);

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
      // #47: Strict One-by-One Visual Focus Separating "PERAN KAMU" (9.85..13.60s) -> "PERAN ATASAN" (13.60..15.80s) -> Side-by-Side Resolution (15.80..17.20s)
      applyActCam(actSplit9b, [
        [9.85,   505, 492, 1.38],
        [10.80,  505, 490, 1.42],
        [13.45,  505, 490, 1.42],
        [14.15, 1415, 490, 1.42],
        [15.65, 1415, 490, 1.42],
        [16.35,  960, 505, 1.00],
        [17.20,  960, 505, 1.00]
      ], lt);

      const uToBoss = easeInOutCubic(clamp01((lt - 13.48) / 0.58));
      const uToBoth = easeInOutCubic(clamp01((lt - 15.65) / 0.62));
      const leftOp9b  = lerp(lerp(1.00, 0.16, uToBoss), 1.00, uToBoth);
      const rightOp9b = lerp(lerp(0.10, 1.00, uToBoss), 1.00, uToBoth);
      const divOp9b   = lerp(0.18, 1.00, uToBoth);
      leftRoleGroup9b.setAttribute('opacity', leftOp9b.toFixed(3));
      rightRoleGroup9b.setAttribute('opacity', rightOp9b.toFixed(3));
      divider9b.setAttribute('opacity', divOp9b.toFixed(3));

      // Exact VO Sync: "kamu(11.48) menggali(11.72), memilah(12.32), dan merumuskan(13.07); atasan(13.76) meninjau(14.12) dan memberi pandangan(15.21)"
      popCardUniform(leftHdr9b, 505, 214, lt, 10.20, 0.36, 0.35);
      popCardUniform(selfCard1, 505, 288, lt, 11.48, 0.38, 0.0);
      popCardUniform(selfCard2, 505, 368, lt, 12.22, 0.38, 0.0);
      popCardUniform(selfCard3, 505, 448, lt, 12.92, 0.38, 0.0);
      popCardUniform(selfStamp, 505, 650, lt, 13.20, 0.34, 0.0);

      popCardUniform(rightHdr9b, 1415, 214, lt, 13.70, 0.36, 0.25);
      popCardUniform(askCard1, 1415, 304, lt, 14.08, 0.38, 0.0);
      popCardUniform(askCard2, 1415, 404, lt, 14.95, 0.38, 0.0);
      popCardUniform(askStamp, 1415, 650, lt, 15.38, 0.34, 0.0);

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
  // ACT 10A (0.00..13.69s): OVER-THE-SHOULDER (OTS) TEKNISI MEMBONGKAR AC ->
  // CAMERA MACRO PORTAL ZOOM-IN KE SELA-SELA KOMPONEN AC -> 6 METAFORA ANALOGI KOMPONEN AC!
  // (Revisi #32 & #33: Posisi alat di genggaman tangan 100% presisi + OTS Teknisi membongkar AC +
  //  Zoom-In masuk ke sela-sela komponen AC yang memvisualkan ke-6 poin narasi hingga akar masalah jelas!)
  // ==========================================================================
  const actBloom = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 72, {
    align: 'center', variant: 'riseBlur',
    title: 'Empat Langkah Merumuskan Kebutuhan hingga Titik Temu',
    titleSize: 26, highlights: ['Empat', 'Langkah', 'Kebutuhan', 'Titik', 'Temu'],
    tIn: 1.35, tOut: 4.35
  }, S);

  // --------------------------------------------------------------------------
  // SUB-SCENE 10A-1 (0.00..4.25s): 50MM OVER-THE-SHOULDER (OTS) SHOT —
  // TEKNISI MEMBONGKAR COVER AC & MEMERIKSA SELA-SELA KOMPONEN INTERNAL AC
  // --------------------------------------------------------------------------
  const actOts10a = G({}, actBloom);
  // Technical Wall & Workbay Backdrop behind the AC Unit being disassembled
  R(120, 148, 1680, 650, '#0B1A36', 18, actOts10a, { opacity: '0.52' });
  for (let gx = 220; gx <= 1720; gx += 150) {
    LN(`M ${gx} 156 L ${gx} 788`, '#1C3E6E', 1.4, actOts10a, { opacity: '0.28' });
  }
  PA('M 120 762 L 1800 762 L 1860 808 L 60 808 Z', '#103444', actOts10a);
  PA('M 120 762 L 1800 762', 'none', actOts10a, { stroke: '#2796A3', 'stroke-width': '3.0', opacity: '0.75' });

  // Large Hero AC Unit Being Disassembled by the Technician (x = 560..1710, y = 264..684 — 100% clear below y=72 headline!)
  const acUnitOtsG = G({}, actOts10a);
  // Outer Split/Central AC Housing Chassis
  R(560, 264, 1150, 420, '#DCE8F5', 24, acUnitOtsG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '3.2' });
  R(578, 280, 1114, 388, '#09162E', 18, acUnitOtsG, { 'data-keep-facial-detail': '1', stroke: '#2EB3C0', 'stroke-width': '2.2' });

  // Exposed Internal AC Component Crevices (Sela-Sela Komponen Internal AC visible as cover hinges open!)
  const acExposedInnardsG = G({}, acUnitOtsG);
  // Vertical Aluminum Evaporator Cooling Fins inside the AC cavity
  for (let fx = 604; fx <= 1666; fx += 22) {
    LN(`M ${fx} 296 L ${fx} 652`, '#16345E', 3.0, acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#16345E', 'stroke-width': '3.0' });
  }
  // Internal Serpentine Copper Evaporator Coils (Pipa Tembaga Freon)
  [336, 390, 444, 498, 552, 606].forEach((cy, rIdx) => {
    LN(`M 620 ${cy} L 1648 ${cy}`, '#D98A26', 8.5, acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#D98A26', 'stroke-width': '8.5', 'stroke-linecap': 'round' });
    LN(`M 620 ${cy - 2} L 1648 ${cy - 2}`, '#FFD166', 2.4, acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.4', opacity: '0.70' });
    const bendX = rIdx % 2 === 0 ? 1648 : 620;
    if (rIdx < 5) {
      PA(`M ${bendX} ${cy} C ${bendX + (rIdx % 2 === 0 ? 26 : -26)} ${cy + 14} ${bendX + (rIdx % 2 === 0 ? 26 : -26)} ${cy + 40} ${bendX} ${cy + 54}`, 'none', acExposedInnardsG, {
        'data-keep-facial-detail': '1', stroke: '#D98A26', 'stroke-width': '8.5', 'stroke-linecap': 'round'
      });
    }
  });
  // Internal Brass Service Port on Left Edge of Open AC Cavity (where Manifold Hose connects!)
  R(586, 464, 24, 36, '#D98A26', 5, acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.0' });
  CI(598, 482, 6, '#09162E', acExposedInnardsG);

  // Internal Centrifugal Blower Turbine & Brass Manifold Valve Core inside the AC Crevice (Target of Macro Portal Zoom!)
  R(895, 352, 460, 250, '#071328', 16, acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.4' });
  CI(1030, 476, 76, '#0D2244', acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#2EB3C0', 'stroke-width': '3.0' });
  const otsTurbineRotorG = G({ transform: 'translate(1030, 476)', 'data-keep-facial-detail': '1' }, acExposedInnardsG);
  for (let a = 0; a < 360; a += 45) {
    const rad = (a * Math.PI) / 180;
    LN(`M 0 0 L ${(Math.cos(rad) * 62).toFixed(1)} ${(Math.sin(rad) * 62).toFixed(1)}`, '#5CE1E6', 5.0, otsTurbineRotorG, { 'stroke-linecap': 'round' });
  }
  CI(0, 0, 18, '#FFD166', otsTurbineRotorG);
  // Internal PCB Board & Brass Valve next to Turbine
  R(1138, 380, 190, 192, '#0B2838', 10, acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.0' });
  LN('M 1158 416 L 1308 416 M 1158 452 L 1264 452 M 1158 488 L 1298 488', '#2ED598', 3.0, acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '3.0' });
  CI(1232, 532, 22, '#D98A26', acExposedInnardsG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.5' });

  // Status Readout Badges inside Top of Open AC Cavity (Layer 1 @ 1.39s & Layer 2 @ 3.08s)
  const otsBadge1G = G({ opacity: '0', 'data-self-tf': '1' }, acUnitOtsG);
  R(602, 294, 468, 44, '#2A1229', 10, otsBadge1G, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2.0' });
  CI(628, 316, 6.5, '#FF4D6D', otsBadge1G);
  TX(846, 321, 'KELUHAN AWAL: AC 31°C PANAS • COVER DIBONGKAR', 12.5, '#FFD166', otsBadge1G, { weight: 700 });

  const otsBadge2G = G({ opacity: '0', 'data-self-tf': '1' }, acUnitOtsG);
  R(1092, 294, 574, 44, '#0D264C', 10, otsBadge2G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.0' });
  CI(1118, 316, 6.5, '#5CE1E6', otsBadge2G);
  TX(1388, 321, 'MASUK KE SELA-SELA KOMPONEN INTERNAL AC ->', 12.5, '#5CE1E6', otsBadge2G, { weight: 700 });

  // Hydraulic Support Struts & Top-Hinged 3D Foreshortened Front AC Casing Cover (hinged cleanly at y = 266 — NEVER touches y=72 headline!)
  const acCoverStrutsG = G({ 'data-keep-facial-detail': '1' }, acUnitOtsG);
  LN('M 596 284 L 584 228 M 1674 284 L 1686 228', '#8CA6C4', 5.0, acCoverStrutsG, { 'stroke-linecap': 'round' });
  const acFrontCover10a = G({ transform: 'translate(1135, 266)', 'data-self-tf': '1' }, acUnitOtsG);
  R(-568, 0, 1136, 152, '#EBF3FA', 18, acFrontCover10a, { 'data-keep-facial-detail': '1', stroke: '#8CA6C4', 'stroke-width': '2.4' });
  R(-536, 32, 1072, 16, '#B8CDE0', 6, acFrontCover10a);
  R(-536, 62, 1072, 16, '#B8CDE0', 6, acFrontCover10a);
  R(325, 92, 156, 40, '#241023', 8, acFrontCover10a, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '1.8' });
  TX(403, 118, '31°C !', 17.5, '#FF6B8B', acFrontCover10a, { weight: 700 });

  // Foreground-Left 50mm Over-The-Shoulder (OTS) 3/4-Rear Technician Character Disassembling the AC!
  // (#32: Canon SOGTM lineless solid Bezier arms + BOTH hands clearly visible & anatomically gripping tools!)
  const otsTech10aG = G({ transform: 'translate(352, 886)', 'data-is-char': '1', 'data-keep-facial-detail': '1' }, actOts10a);

  // Flexible Yellow Charging Hose curving cleanly from Left-Hand Manifold Meter (x=-152, y=-248) into AC Brass Service Port (x=246, y=-404)
  const otsManifoldHose = PA('M -146 -258 C -130 -360 110 -395 246 -404', 'none', otsTech10aG, {
    stroke: '#FFD166', 'stroke-width': '5.5', 'stroke-linecap': 'round'
  });
  PA('M -146 -258 C -130 -360 110 -395 246 -404', 'none', otsTech10aG, {
    stroke: '#D98A26', 'stroke-width': '2.0', 'stroke-dasharray': '8 8', 'stroke-linecap': 'round'
  });

  // 1. LEFT ARM & LEFT HAND (Extended cleanly OUT TO THE LEFT of torso at x=-152, y=-210 — 100% visible, zero head overlap!)
  const otsLArmG = G({ transform: 'translate(-78, -242)' }, otsTech10aG);
  // Solid sculpted upper-to-forearm Bezier sleeve + dark navy cuff
  PA('M 16 -22 C -26 -14 -68 8 -96 34 C -106 44 -94 74 -76 72 C -42 66 -6 46 22 24 Z', '#165259', otsLArmG);
  R(-98, 26, 38, 18, '#132552', 8, otsLArmG, { transform: 'rotate(-24 -79 35)' });
  // Left Hand Holding Upright Digital HVAC Manifold Pressure Analyzer (#32: Palm behind -> Meter -> Fingers wrapped ON TOP!)
  const otsLHandG = G({ transform: 'translate(-86, 36) rotate(-8)' }, otsLArmG);
  // Layer A (Back): Chibi Palm Base
  CI(4, 6, 22, '#FDFEFE', otsLHandG);
  // Layer B (Middle): Upright Digital HVAC Manifold Pressure Meter + Top Brass Port
  R(-30, -82, 12, 14, '#D98A26', 3, otsLHandG, { stroke: '#FFD166', 'stroke-width': '1.5' });
  R(-46, -70, 74, 92, '#15254E', 12, otsLHandG, { stroke: '#5CE1E6', 'stroke-width': '2.6' });
  R(-38, -60, 58, 34, '#07152B', 6, otsLHandG);
  TX(-9, -46, '31°C !', 11, '#FF8FA3', otsLHandG, { weight: 700 });
  LN('M -30 -34 L -16 -40 L -4 -31 L 12 -38', '#2ED598', 2.4, otsLHandG, { 'stroke-linecap': 'round' });
  CI(-22, -8, 11, '#0B1E3D', otsLHandG, { stroke: '#FFD166', 'stroke-width': '2.0' });
  LN('M -22 -8 L -16 -14', '#FFD166', 2.2, otsLHandG, { 'stroke-linecap': 'round' });
  CI(6, -8, 11, '#0B1E3D', otsLHandG, { stroke: '#5CE1E6', 'stroke-width': '2.0' });
  LN('M 6 -8 L 12 -13', '#5CE1E6', 2.2, otsLHandG, { 'stroke-linecap': 'round' });
  // Layer C (Front Clasp): 4 Chibi Fingers on Left Edge + Thumb Clasping Right/Bottom Bezel!
  R(-53, -48, 15, 9, '#FDFEFE', 4.5, otsLHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  R(-53, -36, 15, 9, '#FDFEFE', 4.5, otsLHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  R(-53, -24, 15, 9, '#FDFEFE', 4.5, otsLHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  R(-51, -12, 14, 8.5, '#FDFEFE', 4.2, otsLHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  PA('M 16 14 C 28 8 34 -6 26 -16 C 20 -20 14 -12 14 0 Z', '#FDFEFE', otsLHandG, { stroke: '#CBD5E1', 'stroke-width': '1.1' });

  // 2. OTS TECHNICIAN TORSO & SEAMLESS COLLAR (Canon drawOTSForegroundActor Rear-3/4 Proportions — Zero Neck Gap!)
  PA('M -114 0 C -106 -128 -88 -232 -60 -262 C -24 -278 30 -278 68 -260 C 92 -232 108 -128 116 0 Z', '#1D6A73', otsTech10aG);
  PA('M -114 0 C -106 -128 -88 -232 -60 -262 L -14 -272 L -24 0 Z', '#155058', otsTech10aG, { opacity: '0.62' });
  PA('M 24 -268 C 50 -266 74 -252 90 -226 L 74 -204 C 58 -228 36 -240 12 -244 Z', '#5CE1E6', otsTech10aG, { opacity: '0.26' });
  PA('M -38 -268 C -16 -280 20 -280 42 -268 L 36 -250 C 16 -260 -14 -260 -32 -250 Z', '#132552', otsTech10aG);

  // 3. RIGHT ARM & RIGHT HAND REACHING FORWARD-UPWARD TO UNLATCH OPEN AC UNIT (#32 Natural Fist Grip Around Handle!)
  const otsRArmG = G({ transform: 'translate(76, -242)' }, otsTech10aG);
  // Solid sculpted Bezier right sleeve reaching cleanly toward AC panel + dark navy cuff
  PA('M -18 18 C 28 -18 96 -86 148 -154 L 182 -128 C 128 -56 58 18 8 52 Z', '#1D6A73', otsRArmG);
  PA('M 138 -160 L 188 -122 L 176 -106 L 126 -144 Z', '#132552', otsRArmG);
  const otsRHandG = G({ transform: 'translate(174, -152) rotate(-30)' }, otsRArmG);
  // Layer A (Back): Rounded Palm Base
  CI(0, 0, 22, '#FDFEFE', otsRHandG);
  // Layer B (Middle): Insulated Precision AC Service Screwdriver Aligned Along Fist Grip Axis!
  R(-4.5, -118, 9, 82, '#DCE8F5', 3, otsRHandG);
  PA('M -6 -118 L 6 -118 L 3.5 -132 L -3.5 -132 Z', '#94A3B8', otsRHandG);
  R(-13, -40, 26, 62, '#D95D4E', 11, otsRHandG, { stroke: '#FFD166', 'stroke-width': '2.2' });
  R(-8, -32, 16, 44, '#B54639', 6, otsRHandG);
  R(-15, -42, 30, 9, '#FFD166', 4.5, otsRHandG);
  // Layer C (Front Clasp): 4 Curled White Chibi Fingers + Thumb Wrapped Cleanly Across the Handle!
  R(-17, -28, 28, 9.5, '#FDFEFE', 4.8, otsRHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  R(-17, -17, 29, 9.5, '#FDFEFE', 4.8, otsRHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  R(-16, -6,  28, 9.5, '#FDFEFE', 4.8, otsRHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  R(-14,  5,  25, 9.0, '#FDFEFE', 4.5, otsRHandG, { stroke: '#CBD5E1', 'stroke-width': '1.0' });
  PA('M 6 -26 C 20 -26 24 -12 16 -4 C 10 0 2 -6 4 -18 Z', '#FDFEFE', otsRHandG, { stroke: '#CBD5E1', 'stroke-width': '1.1' });

  // 4. CANON STUDIO REAR-3/4 HEAD + C-EAR + FITTED YELLOW SAFETY HARDHAT (Seated seamlessly on collar at y = -256!)
  const otsHeadG = G({ transform: 'translate(4, -242)' }, otsTech10aG);
  // Subtle right-facing 3/4 cheek crescent & C-ear
  PA('M 38 -150 C 78 -144 94 -116 92 -82 C 90 -54 70 -42 44 -44 Z', '#FDFEFE', otsHeadG);
  EL(82, -98, 13, 16, '#FDFEFE', otsHeadG);
  PA('M 80 -105 C 86 -103 87 -93 80 -91', 'none', otsHeadG, { stroke: '#B8CBE0', 'stroke-width': '2.4', 'stroke-linecap': 'round' });
  // Full Navy Back-of-Head Hair Dome (#1F2855) seamlessly meeting the collar at y = -28 (zero gap!)
  PA('M -10 -216 C -66 -222 -104 -182 -104 -120 C -104 -68 -72 -30 -6 -28 C 48 -28 80 -58 82 -116 C 84 -180 46 -226 -10 -216 Z', '#1F2855', otsHeadG);
  PA('M -70 -180 C -40 -210 22 -214 56 -184 C 22 -196 -34 -194 -70 -180 Z', '#2C3D7A', otsHeadG, { opacity: '0.50' });
  // Fitted Yellow Technician Safety Hardhat & Angled Right Visor Brim
  PA('M -108 -132 C -108 -238 96 -238 102 -132 Z', '#FFD166', otsHeadG);
  PA('M -108 -132 C -108 -216 -24 -230 16 -226 C -38 -214 -78 -176 -84 -132 Z', '#E59A3C', otsHeadG, { opacity: '0.46' });
  R(-114, -140, 234, 16, '#E59A3C', 8, otsHeadG);

  // --------------------------------------------------------------------------
  // SUB-SCENE 10A-2 & 10A-3 (3.35..13.69s): INSIDE THE CREVICES OF THE AC COMPONENTS
  // ("DI DALAM SELA-SELA KOMPONEN AC" — 6 ANALOGI KOMPONEN AC MEMVISUALKAN KONTEKS NARASI!)
  // --------------------------------------------------------------------------
  const actInsideAc10a = G({ opacity: '0' }, actBloom);
  // Deep Macro AC Interior Chassis & Vertical Aluminum Evaporator Cooling Fins Background
  R(84, 134, 1752, 658, '#071329', 24, actInsideAc10a, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '3.0' });
  R(102, 150, 1716, 626, '#0A1B3A', 18, actInsideAc10a);
  for (let fx = 128; fx <= 1792; fx += 28) {
    LN(`M ${fx} 162 L ${fx} 762`, '#122B54', 4.0, actInsideAc10a, { opacity: '0.65' });
  }
  // Glowing Copper Refrigerant Pipe Network Connecting All 6 Internal AC Component Bays (1 -> 2 -> 3 -> 4 -> 5 -> 6)
  PA('M 370 364 L 1550 364 L 1550 618 L 370 618', 'none', actInsideAc10a, {
    stroke: '#D98A26', 'stroke-width': '14', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  PA('M 370 360 L 1550 360 L 1550 614 L 370 614', 'none', actInsideAc10a, {
    stroke: '#FFD166', 'stroke-width': '3.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: '0.75'
  });
  // Animated Cyan Refrigerant Flow Pulse Dashed Line Inside the Copper Pipe Network
  const acPipeFlowLine10a = PA('M 370 364 L 1550 364 L 1550 618 L 370 618', 'none', actInsideAc10a, {
    stroke: '#5CE1E6', 'stroke-width': '5.0', 'stroke-dasharray': '18 14', 'stroke-linecap': 'round', opacity: '0.88'
  });

  // Top Macro Header Bar (#48: Direct focus on learning narration — ZERO AC component jargon!)
  const acMacroHeaderG = G({}, actInsideAc10a);
  R(510, 158, 900, 44, '#0D2348', 12, acMacroHeaderG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  CI(542, 180, 7, '#5CE1E6', acMacroHeaderG);
  CI(1378, 180, 7, '#FFD166', acMacroHeaderG);
  TX(960, 186, '4 LANGKAH RUMUSAN KEBUTUHAN • HINGGA TITIK TEMU ANTARFUNGSI', 13.5, '#FFD166', acMacroHeaderG, { weight: 700 });

  // #48: Rich Icon-First Semantic Illustrations Matching Learning Narration Directly (ZERO AC Component Jargon!)
  let acMacroRotor5G = null;
  let acMacroGaugeNeedle4G = null;
  let acMacroCoupler6G = null;
  function drawMacroAcComponentIcon(parent, idx, col) {
    const g = G({ transform: 'translate(0, -18)', 'data-keep-facial-detail': '1' }, parent);
    if (idx === 0) {
      // 1. Menggali: Two Dialogue Speech Bubbles + Listening/Probing Magnifier
      CI(0, 0, 48, '#081833', g, { 'data-keep-facial-detail': '1', stroke: col, 'stroke-width': '2.2' });
      R(-34, -22, 42, 26, '#5CE1E6', 10, g);
      PA('M -22 4 L -30 14 L -12 4 Z', '#5CE1E6', g);
      LN('M -24 -12 L -2 -12 M -24 -4 L -10 -4', '#081833', 2.8, g, { 'stroke-linecap': 'round' });
      R(-4, -4, 38, 24, '#FFD166', 10, g);
      PA('M 20 20 L 28 30 L 10 20 Z', '#FFD166', g);
      TX(15, 13, '?', 15, '#081833', g, { weight: 800 });
    } else if (idx === 1) {
      // 2. Memilah: Precision Funnel Filtering Symptoms -> Single Glowing Root Cause Core
      CI(0, 0, 48, '#081833', g, { 'data-keep-facial-detail': '1', stroke: col, 'stroke-width': '2.2' });
      CI(-16, -26, 5.5, '#FF6B8B', g);
      CI(0, -30, 5.5, '#FF9F1C', g);
      CI(16, -26, 5.5, '#FF6B8B', g);
      PA('M -28 -16 L 28 -16 L 10 6 L 10 22 L -10 22 L -10 6 Z', '#173C6A', g, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
      CI(0, 31, 8.5, '#2ED598', g);
      PA('M -3.5 31 L -1 33.8 L 4.2 28.4', 'none', g, { stroke: '#081833', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    } else if (idx === 2) {
      // 3. Menulis: Structured Blueprint Charter Document + Golden Pen + 80% Check
      CI(0, 0, 48, '#081833', g, { 'data-keep-facial-detail': '1', stroke: col, 'stroke-width': '2.2' });
      R(-24, -30, 42, 56, '#EEF6FC', 7, g);
      R(-16, -20, 26, 6, '#15254E', 3, g);
      LN('M -16 -6 L 10 -6 M -16 4 L 6 4 M -16 14 L 10 14', '#22A6B3', 3.0, g, { 'stroke-linecap': 'round' });
      // Diagonal Golden Pen Writing on Document
      PA('M 12 22 L 32 -6 L 40 0 L 20 28 L 9 30 Z', '#FFD166', g, { 'data-keep-facial-detail': '1', stroke: '#081833', 'stroke-width': '1.6' });
    } else if (idx === 3) {
      // 4. Minta Tinjauan: Verification Clipboard + Animated Inspection Loupe Checkmark
      CI(0, 0, 48, '#081833', g, { 'data-keep-facial-detail': '1', stroke: col, 'stroke-width': '2.2' });
      R(-26, -28, 44, 54, '#14335E', 7, g, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
      R(-12, -33, 16, 8, '#FFD166', 4, g);
      LN('M -16 -12 L 8 -12 M -16 0 L 4 0 M -16 12 L 2 12', '#BCEEFF', 2.8, g, { 'stroke-linecap': 'round' });
      acMacroGaugeNeedle4G = G({ transform: 'translate(16, 12)' }, g);
      CI(0, 0, 17, '#0E352E', acMacroGaugeNeedle4G, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.8' });
      LN('M 12 12 L 22 22', '#FFD166', 4.5, acMacroGaugeNeedle4G, { 'stroke-linecap': 'round' });
      PA('M -6 0 L -1.5 5 L 7.5 -5', 'none', acMacroGaugeNeedle4G, { stroke: '#2ED598', 'stroke-width': '3.0', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    } else if (idx === 4) {
      // 5. Rumusan Matang: Glowing Target Ring + Crisp Shield Seal Checkmark
      CI(0, 0, 48, '#081833', g, { 'data-keep-facial-detail': '1', stroke: col, 'stroke-width': '2.2' });
      acMacroRotor5G = G({ transform: 'translate(0, 0)' }, g);
      CI(0, 0, 34, 'none', acMacroRotor5G, { stroke: '#5CE1E6', 'stroke-width': '2.6', 'stroke-dasharray': '12 8' });
      CI(0, 0, 22, '#178F68', g, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.6' });
      PA('M -9 1 L -2 8 L 10 -6', 'none', g, { stroke: '#FFFFFF', 'stroke-width': '3.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    } else if (idx === 5) {
      // 6. Titik Temu: Two Interlocking Function Nodes Bridged by Glowing Gold Center Lock
      CI(0, 0, 48, '#081833', g, { 'data-keep-facial-detail': '1', stroke: col, 'stroke-width': '2.2' });
      acMacroCoupler6G = G({}, g);
      CI(-24, 0, 16, '#123D66', acMacroCoupler6G, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.6' });
      CI(24, 0, 16, '#124640', acMacroCoupler6G, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.6' });
      LN('M -12 0 L 12 0', '#FFD166', 4.5, acMacroCoupler6G, { 'stroke-linecap': 'round' });
      CI(0, 0, 13, '#FFD166', acMacroCoupler6G);
      PA('M -5 0.5 L -1.5 4.5 L 6 -4', 'none', acMacroCoupler6G, { stroke: '#081833', 'stroke-width': '2.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    }
  }

  // #48: 6 Clean Icon-First Narration Summary Cards (Synced 1:1 to VO @ 5.04s, 6.10s, 6.55s, 7.40s, 9.39s, 11.06s — ZERO AC Component Text!)
  const acComponentSpecs10a = [
    { cx: 376,  cy: 356, col: '#5CE1E6', t0: 5.04, num: '01', lbl: '1. Menggali' },
    { cx: 960,  cy: 356, col: '#FFD166', t0: 6.10, num: '02', lbl: '2. Memilah' },
    { cx: 1544, cy: 356, col: '#2ED598', t0: 6.55, num: '03', lbl: '3. Menulis' },
    { cx: 376,  cy: 618, col: '#FFD166', t0: 7.40, num: '04', lbl: '4. Minta Tinjauan' },
    { cx: 960,  cy: 618, col: '#5CE1E6', t0: 9.39, num: '05', lbl: 'Rumusan Matang ✓' },
    { cx: 1544, cy: 618, col: '#2ED598', t0: 11.06, num: '06', lbl: 'Titik Temu Antarfungsi ✓' }
  ].map((cs, idx) => {
    const card = G({ transform: `translate(${cs.cx}, ${cs.cy})`, opacity: '0', 'data-self-tf': '1' }, actInsideAc10a);
    R(-252, -104, 504, 208, '#0D2246', 20, card, { 'data-keep-facial-detail': '1', stroke: cs.col, 'stroke-width': '2.6' });
    // Minimal clean step number badge in top-left corner (NO verbose AC jargon banner!)
    R(-232, -88, 46, 28, '#08152E', 9, card, { 'data-keep-facial-detail': '1', stroke: cs.col, 'stroke-width': '1.6' });
    TX(-209, -69, cs.num, 13, cs.col, card, { weight: 700 });
    drawMacroAcComponentIcon(card, idx, cs.col);
    R(-216, 40, 432, 46, '#091733', 14, card);
    TX(0, 70, cs.lbl, 19.5, '#FFFFFF', card, { weight: 700 });
    return { cs, card, idx };
  });

  // Top Crown Confirmation Pill When All 6 Steps Complete at t0 = 11.06s
  const crownHouse10a = G({ transform: 'translate(960, 118)', opacity: '0', 'data-self-tf': '1' }, actInsideAc10a);
  R(-285, -24, 570, 48, '#178F68', 24, crownHouse10a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
  TX(0, 6, 'RUMUSAN MATANG • SIAP MENCARI TITIK TEMU ✓', 14.5, '#FFD166', crownHouse10a, { weight: 700 });

  // ==========================================================================
  // ACT 10B (13.69..22.267s): GEDUNG KANTOR NUSANET & PELATARAN PLAZA KANTOR OUTRO WITH DOF RACK FOCUS!
  // (100% Modern Multi-Story Corporate Office Building & Granite Forecourt Plaza — Zero Residential Houses/Street!)
  // ==========================================================================
  const actFinale = G({ opacity: '0' }, st.hero);

  const bgNightLifeG = G(defs ? { filter: 'url(#lu1B10BgRackFilter)' } : {}, actFinale);
  const estateBg = G({ 'data-bg-fixed': '1' }, bgNightLifeG);

  R(-480, -340, 2880, 1010, 'url(#lu3SkyGoldenFinale)', 0, estateBg);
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
  R(-480, 646, 2880, 14, '#2796A3', 0, estateBg);
  R(-480, 658, 2880, 92, '#102446', 0, estateBg);
  R(-480, 662, 2880, 26, '#16315B', 0, estateBg);
  R(-480, 716, 2880, 30, '#0D1E3C', 0, estateBg);
  // Central Granite Lobby Forecourt Carpet Path
  PA('M 730 658 L 1190 658 L 1280 748 L 640 748 Z', '#1A3A68', estateBg);
  LN('M 730 658 L 640 748 M 1190 658 L 1280 748', '#5CE1E6', 2.2, estateBg, { opacity: '0.45' });
  // Architectural Granite Plaza Tile Grid Lines
  for (let gx = -320; gx <= 2320; gx += 160) {
    LN(`M ${gx} 658 L ${gx - 48} 748`, '#2796A3', 1.4, estateBg, { opacity: '0.26' });
  }
  LN('M -480 688 L 2400 688 M -480 718 L 2400 718', '#5CE1E6', 1.4, estateBg, { opacity: '0.22' });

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
  const roofSignLeft10b = TX(392, 250, 'GEDUNG NUSANET • SAYAP PUSAT BANTUAN', 10.5, '#FFD166', corpOfficeG, { weight: 700, opacity: '0' });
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
  R(414, 390, 154, 18, '#0A1934', 5, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.2' });
  TX(491, 402.5, 'FASILITAS HVAC • GEDUNG KANTOR', 7.2, '#5CE1E6', corpOfficeG, { weight: 700 });
  // Lower Louvered Building Ventilation Grille & Service Door on the Office Wall Pier
  R(416, 564, 92, 68, '#0D2142', 4, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '1.4' });
  [576, 588, 600, 612, 622].forEach((gy) => LN(`M 424 ${gy} L 500 ${gy}`, '#2796A3', 2.2, corpOfficeG));

  // 2. RIGHT CORPORATE OFFICE WING (x = 1310..1760, y = 218..656): SAYAP TEKNOLOGI INFORMASI (TI)
  R(1308, 218, 452, 438, '#10264A', 10, corpOfficeG);
  R(1318, 228, 432, 428, '#163462', 8, corpOfficeG);
  R(1304, 212, 464, 14, '#2796A3', 5, corpOfficeG);
  R(1328, 232, 416, 26, '#0B1B38', 6, corpOfficeG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '1.6' });
  CI(1350, 245, 5.5, '#2ED598', corpOfficeG);
  const roofSignRight10b = TX(1544, 250, 'GEDUNG NUSANET • SAYAP TEKNOLOGI (TI)', 10.5, '#FFD166', corpOfficeG, { weight: 700, opacity: '0' });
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
  const roofSignCenter10b = TX(976, 236, 'GEDUNG KANTOR NUSANET • PUSAT BANTUAN & TI', 14.5, '#FFD166', corpOfficeG, { weight: 700, opacity: '0' });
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

  // 3. Pak Bima (Tukang Servis AC with Yellow Cap!) Standing High on the Ladder Repairing the Outdoor AC -> 2.5D Surprised Head Turn, Surprised Expression & Gesture -> Wave!
  // Created with facing = 1 (constant positive uniform scale(0.32, 0.32) — ZERO 2D scaleX paper-flip!)
  const acTech10b = mkDirActor(baksoStallG, 52, -84, 0.32, 'teknisi', 1, {
    glasses: false,
    phaseOffset: 0.35
  });
  // Build True 2.5D Decomposed Facial & Head-Turn Parallax Rig inside acTech10b.__headTurnG
  const techHeadTurnG = acTech10b && (acTech10b.__headTurnG || (acTech10b.head && acTech10b.head.el ? acTech10b.head.el.firstChild : null));
  let techFace25D = null;
  if (techHeadTurnG) {
    // Hide default static exprRig brows/catchlights so our 2.5D parallax eyes & brows have 100% clean control
    if (acTech10b.__exprRig && acTech10b.__exprRig.browL && acTech10b.__exprRig.browL.parentNode) {
      acTech10b.__exprRig.browL.parentNode.setAttribute('display', 'none');
    }
    const face25DG = G({ 'data-keep-facial-detail': '1' }, null);
    if (acTech10b.lidHalfG && acTech10b.lidHalfG.parentNode === techHeadTurnG) {
      techHeadTurnG.insertBefore(face25DG, acTech10b.lidHalfG);
    } else {
      techHeadTurnG.appendChild(face25DG);
    }
    // Pure white face skin mask covering static template eyes & brows (100% below hair bangs y <= -83.6)
    R(-43, -78.5, 86, 42, '#FDFEFE', 10, face25DG);
    const eyeL = EL(-36.5, -52.0, 5.7, 10.8, '#1F2855', face25DG);
    const eyeR = EL(9.5,   -52.0, 7.4, 10.8, '#1F2855', face25DG);
    const glintL = CI(-38.3, -55.0, 2.2, '#FFFFFF', face25DG);
    const glintR = CI(7.7,   -55.0, 2.2, '#FFFFFF', face25DG);
    const happyCheekL = EL(-25.5, -42.2, 8.8, 4.2, '#FDFEFE', face25DG, { opacity: '0' });
    const happyCheekR = EL(25.5,  -42.2, 8.8, 4.2, '#FDFEFE', face25DG, { opacity: '0' });
    const browL = G({ transform: 'translate(-36.5, -69.5) rotate(7.5)' }, face25DG);
    PA('M -10.8 0.6 Q 0 -3.2 10.8 0.6 L 10.0 3.8 Q 0 0.5 -10.0 3.8 Z', '#1F2855', browL);
    const browR = G({ transform: 'translate(9.5, -69.5) rotate(-8.5)' }, face25DG);
    PA('M -10.8 0.6 Q 0 -3.2 10.8 0.6 L 10.0 3.8 Q 0 0.5 -10.0 3.8 Z', '#1F2855', browR);
    // Locate yellow technician helmet group & visor brim for 2.5D cap parallax
    let helmG = null;
    let helmBrim = null;
    Array.from(techHeadTurnG.children).forEach((chEl) => {
      const tf = chEl.getAttribute && (chEl.getAttribute('transform') || '');
      if (tf.includes('-148')) {
        helmG = chEl;
        helmBrim = chEl.querySelector('rect');
      }
    });
    const mouthG = acTech10b.__mouth && acTech10b.__mouth.smilePath ? acTech10b.__mouth.smilePath.parentNode : null;
    techFace25D = { eyeL, eyeR, glintL, glintR, happyCheekL, happyCheekR, browL, browR, helmG, helmBrim, mouthG };
  }
  // Attach Silver Service Wrench in AC Technician's Left Hand (#32: Seated inside the palm at y=+18 with finger grip!)
  let acWrenchProp10b = null;
  if (acTech10b && acTech10b.Lhand && acTech10b.Lhand.el) {
    acWrenchProp10b = G({ transform: 'translate(0, 18) rotate(82)', 'data-is-char': '1' }, acTech10b.Lhand.el);
    R(-3.5, -8, 7, 42, '#DCE8F5', 3, acWrenchProp10b);
    CI(0, 36, 8.5, '#8CA6C4', acWrenchProp10b);
    CI(0, 38, 3.8, '#0D1E3A', acWrenchProp10b);
    // White finger grip wrapping over the wrench handle inside the palm
    R(-5.5, -2, 11, 5.5, '#FDFEFE', 2.8, acWrenchProp10b);
    R(-5.5, 5,  11, 5.5, '#FDFEFE', 2.8, acWrenchProp10b);
  }
  // Comic Surprise Burst ("! Kaget") Above & Right of AC Technician's Yellow Cap (100% clear of face!) When Camera Jimmy Jib Outs at 15.42s!
  const acSurpriseMark10b = G({ transform: 'translate(88, -228) scale(0)', opacity: '0', 'data-self-tf': '1' }, baksoStallG);
  CI(0, 0, 11, '#FF4D6D', acSurpriseMark10b, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.0' });
  TX(0, 4.2, '!', 12.5, '#FFD166', acSurpriseMark10b, { weight: 700 });
  PA('M -14 -8 L -21 -15 M 0 -14 L 0 -22 M 14 -8 L 21 -15', 'none', acSurpriseMark10b, { stroke: '#FFD166', 'stroke-width': '2.0', 'stroke-linecap': 'round' });

  // Office Colleagues Walking Across the Granite Corporate Courtyard Plaza (Zero Street / Zero Cars / Zero Motorcycles!)
  const pedWalk1 = mkSideActor(bgNightLifeG, 185,  664, 0.25, 'raka',         1,  { glasses: false, phaseOffset: 0.11 });
  const pedWalk2 = mkSideActor(bgNightLifeG, 910,  664, 0.25, 'nadia',        1,  { glasses: false, phaseOffset: 0.42 });
  const pedWalk3 = mkSideActor(bgNightLifeG, 1565, 664, 0.26, 'staff_manual', -1, { glasses: false, phaseOffset: 0.64 });

  // Lower Granite Corporate Forecourt Plaza Apron (Seamless Part of the Sharp Office Building Courtyard — Zero 4-Character Lineup!)
  R(-480, 746, 2880, 10, '#2796A3', 0, estateBg);
  R(-480, 756, 2880, 520, '#0C1C3A', 0, estateBg);
  R(-480, 858, 2880, 76, '#142A52', 0, estateBg, { opacity: '0.72' });
  LN('M -480 858 L 2400 858', '#2796A3', 2, estateBg, { opacity: '0.32' });
  for (let gx = -320; gx <= 2320; gx += 200) {
    LN(`M ${gx - 48} 746 L ${gx - 125} 1020`, '#2796A3', 1.4, estateBg, { opacity: '0.20' });
  }
  EL(960, 888, 720, 48, 'url(#kkHaloCyan)', estateBg, { opacity: '0.22' });

  const byeBehindHousesLayer = G(defs ? { 'clip-path': 'url(#lu1B10BehindHousesClip)' } : {}, actFinale);
  const byePill = G({ transform: 'translate(960, 256)', opacity: '0', 'data-self-tf': '1' }, byeBehindHousesLayer);
  R(-258, -42, 516, 84, '#15254E', 42, byePill);
  R(-248, -33, 496, 66, '#0E1C3D', 33, byePill);
  CI(-212, 0, 7.5, '#2EB3C0', byePill);
  CI(212,  0, 7.5, '#5CE1E6', byePill);
  const byeTextClipHost = G(defs ? { 'clip-path': 'url(#lu1B10TextBottomWipeClip)' } : {}, byePill);
  const byeTextInnerG = G({ 'data-self-tf': '1' }, byeTextClipHost);
  TX(0, 12, 'Sampai Jumpa!', 34, '#FFD166', byeTextInnerG, { weight: 700, 'letter-spacing': '0.04em' });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo10b = easeInOutCubic(clamp01((lt - 13.69) / 0.40));
    const opA = smoothUnderOp(uTo10b);
    const opB = uTo10b;
    showAct(actBloom, opA);
    showAct(actFinale, opB);

    if (opA > 0.004) {
      // Sub-Scene Transition inside Act 10a:
      // 1) lt = 0.00..3.45s: 50mm Over-The-Shoulder (OTS) Technician Disassembling the AC Cover (actOts10a)
      // 2) lt = 3.08..4.55s: Smooth Camera Macro Portal Zoom-In Directly Into the Crevices of the AC Components!
      // 3) lt = 4.20..13.69s: Inside the AC Crevices (actInsideAc10a) — 6 Macro AC Component Analogies Illustrating the Narrative Context!
      const uIntoAc = easeInOutCubic(clamp01((lt - 3.45) / 0.88));
      const opOts   = smoothUnderOp(uIntoAc);
      const opInAc  = uIntoAc;
      showAct(actOts10a, opOts);
      showAct(actInsideAc10a, opInAc);

      if (opOts > 0.004) {
        const otsFadeIn = clamp01((lt - 0.36) / 0.24).toFixed(3);
        acUnitOtsG.setAttribute('opacity', otsFadeIn);
        otsTech10aG.setAttribute('opacity', otsFadeIn);

        // Camera starts in 50mm OTS Framing (z=1.00), then at lt=3.08s zooms directly into the open AC component crevice (cx=1080, cy=476, z -> 2.42)!
        applyActCam(actOts10a, [
          [0.00, 950,  520, 1.00],
          [2.95, 976,  506, 1.04],
          [4.35, 1080, 476, 2.42]
        ], lt);

        // Top-Hinged 3D Foreshortened AC Front Louver Cover Opens Upward Cleanly (NEVER touching y=72 headline!)
        const uLiftCover = easeInOutCubic(clamp01((lt - 0.45) / 1.35));
        const coverScaleY = lerp(1.0, 0.36, uLiftCover);
        const coverLiftY  = lerp(266, 206, uLiftCover);
        acFrontCover10a.setAttribute('transform', `translate(1135, ${coverLiftY.toFixed(2)}) scale(1, ${coverScaleY.toFixed(3)})`);
        acCoverStrutsG.setAttribute('opacity', uLiftCover.toFixed(3));

        // OTS Technician Smooth 30fps Breathing, Head Nod, Left-Hand Gauge Steadying & Right-Hand Screwdriver Unlatching
        const techBobY = Math.sin(lt * 2.2) * 2.6;
        const headNodR = Math.sin(lt * 2.0 + 0.4) * 1.4;
        const armLiftY = lerp(0, -22, uLiftCover) + Math.sin(lt * 4.8) * 3.0 * (1.0 - 0.45 * uLiftCover);
        const toolRot  = -30 + Math.sin(lt * 7.2) * 7.5 * (1.0 - 0.55 * uLiftCover);
        const lHandSway = -8 + Math.cos(lt * 2.2) * 2.2;
        otsTech10aG.setAttribute('transform', `translate(352, ${(886 + techBobY).toFixed(2)})`);
        otsHeadG.setAttribute('transform', `translate(4, ${(-242 - techBobY * 0.35).toFixed(2)}) rotate(${headNodR.toFixed(2)})`);
        otsLHandG.setAttribute('transform', `translate(-86, 36) rotate(${lHandSway.toFixed(2)})`);
        otsRArmG.setAttribute('transform', `translate(76, ${(-242 + armLiftY * 0.40).toFixed(2)})`);
        otsRHandG.setAttribute('transform', `translate(174, ${(-152 + armLiftY * 0.50).toFixed(2)}) rotate(${toolRot.toFixed(2)})`);

        // Exposed Internal AC Turbine spinning inside the open AC cavity
        otsTurbineRotorG.setAttribute('transform', `translate(1030, 476) rotate(${((lt * 120) % 360).toFixed(1)})`);

        // Layer 1 (t0 = 1.39s == VO "Keluhan@1.39") & Layer 2 (t0 = 3.08s == VO "kebutuhan@3.08") Status Readouts on Open AC Chassis
        if (lt < 1.39) {
          otsBadge1G.setAttribute('opacity', '0');
        } else {
          otsBadge1G.setAttribute('opacity', clamp01((lt - 1.39) / 0.25).toFixed(3));
        }
        if (lt < 3.08) {
          otsBadge2G.setAttribute('opacity', '0');
        } else {
          otsBadge2G.setAttribute('opacity', clamp01((lt - 3.08) / 0.25).toFixed(3));
        }
      }

      if (opInAc > 0.004) {
        // Camera arrives from the macro portal zoom-in (z: 0.88 -> 1.00) and gently tracks across the internal AC component bays!
        applyActCam(actInsideAc10a, [
          [3.45,  960, 486, 0.88],
          [4.45,  960, 486, 1.00],
          [8.60,  960, 482, 1.02],
          [11.74, 960, 476, 1.04],
          [13.65, 960, 476, 1.04]
        ], lt);

        // Continuous Cyan Refrigerant Flow Pulse inside the Copper Pipe Network
        if (acPipeFlowLine10a) {
          acPipeFlowLine10a.setAttribute('stroke-dashoffset', (-lt * 64).toFixed(1));
        }

        // All 6 physical AC Component Bays are visible in standby (0.34) on zoom-in, then power up to 1.00 1:1 on VO Word Timestamps!
        acComponentSpecs10a.forEach(({ cs, card }) => {
          popCardUniform(card, cs.cx, cs.cy, lt, cs.t0, 0.42, 0.34);
        });

        // Smooth Semantic Icon Micro-Animations inside Bays 4, 5, and 6 (#48):
        if (acMacroGaugeNeedle4G) {
          const uLoupe = easeInOutCubic(clamp01((lt - 7.45) / 0.65));
          const loupeSway = Math.sin(lt * 2.8) * 2.5 * uLoupe;
          acMacroGaugeNeedle4G.setAttribute('transform', `translate(${(16 + loupeSway).toFixed(1)}, 12) scale(${lerp(0.86, 1.0, uLoupe).toFixed(3)})`);
        }
        if (acMacroRotor5G) {
          const rotSpeed = lt >= 9.39 ? 55 : 18;
          acMacroRotor5G.setAttribute('transform', `translate(0, 0) rotate(${((lt * rotSpeed) % 360).toFixed(1)})`);
        }
        if (acMacroCoupler6G) {
          const uLock = backOutC(clamp01((lt - 11.06) / 0.50), 1.25);
          const scLock = lerp(0.90, 1.0, uLock);
          acMacroCoupler6G.setAttribute('transform', `scale(${scLock.toFixed(3)})`);
        }

        // Top Crown Confirmation Banner when all 6 Steps Complete at t0 = 11.06s
        popCardUniform(crownHouse10a, 960, 118, lt, 11.06, 0.38, 0.0);
      }
    }

    if (opB > 0.004) {
      const uRoofSignOp = clamp01((lt - 18.85) / 0.45).toFixed(3);
      if (roofSignLeft10b) roofSignLeft10b.setAttribute('opacity', uRoofSignOp);
      if (roofSignCenter10b) roofSignCenter10b.setAttribute('opacity', uRoofSignOp);
      if (roofSignRight10b) roofSignRight10b.setAttribute('opacity', uRoofSignOp);
      // Continuous Gentle Jimmy Jib Track-Out (13.69s -> 22.267s, unbroken until video ends!):
      // Starts on Pak Bima repairing the Outdoor AC unit (cx=506, cy=506, z=2.36) and gently,
      // monotonically tracks out across the entire 8.58s duration all the way to z=0.86 at 22.267s (never stopping early!)
      const uJibRaw  = clamp01((lt - 13.69) / (22.267 - 13.69));
      const uJibSoft = (uJibRaw * uJibRaw) / (0.045 + 0.955 * uJibRaw);
      const uJibZoom = Math.pow(uJibSoft, 0.72);
      const uJibPan  = Math.pow(uJibSoft, 0.62);
      const jibZ     = 2.36 * Math.pow(0.86 / 2.36, uJibZoom);
      const jibCX    = lerp(506.0, 960.0, uJibPan);
      const jibCY    = lerp(506.0, 476.0, uJibPan);
      const jibTx    = 960.0 - jibCX * jibZ;
      const jibTy    = 540.0 - jibCY * jibZ;
      actFinale.setAttribute('transform', `translate(${jibTx.toFixed(3)},${jibTy.toFixed(3)}) scale(${jibZ.toFixed(5)})`);

      // Keep Gedung Kantor NusaNet & Pak Bima (Teknisi AC on Ladder) 100% Sharp (0.0px blur) throughout the entire Jimmy Jib Out!
      if (bgRackBlurEl) {
        bgNightLifeG.removeAttribute('filter');
        bgRackBlurEl.setAttribute('stdDeviation', '0');
      }

      winSilhouetteActors.forEach((w) => {
        const bob = Math.sin(lt * 2.8 + w.ph) * 1.6;
        const tilt = Math.cos(lt * 2.2 + w.ph) * 3.8;
        w.el.setAttribute('transform', `translate(0, ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      });

      // Outdoor AC Condenser Fan Spinning Smoothly (Fixed 22°C Cool Airflow!)
      acFanRotor10b.setAttribute('transform', `translate(-22, 4) rotate(${((lt * 240) % 360).toFixed(1)})`);

      // Pak Bima (Tukang Servis AC on Ladder) Acting — True 2.5D Head Turn, Surprised Expression & Dual-Hand Gesture (ZERO 2D scaleX flip!):
      // Phase 1 (13.69..15.40s): Focused 3/4 Left 2.5D head/face looking at Outdoor AC unit while left hand ratchets wrench
      // Phase 2 (15.40..16.42s): Smooth 2.5D face/head turn toward camera + Wide Surprised Facial Expression ("O" gasp + high arched brows + wide eyes + "!") + Startled Both-Hands-Up Gesture!
      // Phase 3 (16.42..22.267s): Melts into warm happy smile & waves enthusiastically from the ladder during Jimmy Jib Out & "Sampai Jumpa!"
      const uTurn25D = easeInOutCubic(clamp01((lt - 15.40) / 0.28));
      const uSurpIn  = backOutC(clamp01((lt - 15.42) / 0.20), 1.45);
      const uSurpOut = 1.0 - easeInOutCubic(clamp01((lt - 16.12) / 0.30));
      const uSurp    = (lt >= 15.42 && lt <= 16.42) ? clamp01(uSurpIn * uSurpOut) : 0.0;
      const uWave    = easeInOutCubic(clamp01((lt - 16.18) / 0.36));

      const jumpSurpriseY = (lt >= 15.42 && lt <= 15.96) ? (-Math.sin(((lt - 15.42) / 0.54) * Math.PI) * 6.8) : 0;
      // Always constant positive scale(0.3200, 0.3200) — NEVER negative scaleX flip!
      acTech10b.place.setAttribute('transform', `translate(52, ${(-84 + jumpSurpriseY).toFixed(2)}) scale(0.3200, 0.3200)`);

      // Surprise "!" Burst above & right of yellow technician cap (15.42..16.42s, 100% clear of face!)
      if (uSurp > 0.01) {
        acSurpriseMark10b.setAttribute('opacity', clamp01(uSurp * 1.25).toFixed(3));
        acSurpriseMark10b.setAttribute('transform', `translate(88, ${(-228 + jumpSurpriseY).toFixed(2)}) scale(${uSurp.toFixed(3)})`);
      } else {
        acSurpriseMark10b.setAttribute('opacity', '0');
      }

      actDirChar(acTech10b, t, S, [
        { t: S + 13.7,  dur: 0,    pose: 'pointL' },
        { t: S + 15.42, dur: 0.25, pose: 'shrugQuestion' },
        { t: S + 16.18, dur: 0.45, pose: 'wave' }
      ], 'warmSmile', {
        isSpeaking: false,
        posture: uTurn25D > 0.5 ? 'nod' : 'leanIn',
        waveBaseArm: -98,
        waveBaseFore: -34,
        waveFreq: 4.10
      });

      // 1) 2.5D Torso & Head Parallax Orientation (Focused Left on AC -> Startled Jolt to Camera -> Friendly Wave)
      if (acTech10b.torso && acTech10b.head) {
        const torsoFocusR = -4.6;
        const torsoSurpR  = 1.8;
        const torsoWaveR  = 1.2 + Math.sin(lt * 2.2) * 0.8;
        acTech10b.torso.r = lerp(torsoFocusR, lerp(torsoWaveR, torsoSurpR, uSurp), uTurn25D);
        acTech10b.torso.apply();

        const headFocusTx = -5.8;
        const headFocusR  = -6.8;
        const headSurpR   = Math.sin((lt - 15.42) * 26.0) * 1.8 * uSurp;
        const headWaveR   = Math.sin(lt * 2.8) * 1.6 * uWave;
        acTech10b.head.tx = lerp(headFocusTx, 0.0, uTurn25D);
        acTech10b.head.ty = (acTech10b.head.ty || -142) - uSurp * 3.2;
        acTech10b.head.r  = lerp(headFocusR, headSurpR + headWaveR, uTurn25D);
        acTech10b.head.apply();
      }

      // 2) 2.5D Decomposed Facial Parallax + Surprised Facial Expression ("O" Gasp + Wide Eyes + High Arched Brows)
      if (techHeadTurnG && techFace25D) {
        const headShiftX = lerp(-11.5, 0.0, uTurn25D);
        const headShiftY = lerp(1.2, -1.6 * uSurp, uTurn25D);
        techHeadTurnG.setAttribute('transform', `translate(${headShiftX.toFixed(2)}, ${headShiftY.toFixed(2)})`);

        // 2.5D Eye Horizontal Travel & Foreshortening + Surprised Eye Widening
        const eyeLX = lerp(-36.5, -25.5, uTurn25D);
        const eyeRX = lerp(9.5,   25.5,  uTurn25D);
        const eyeCY = lerp(-51.4, -53.1, uTurn25D) - uSurp * 0.8;
        const rxL   = lerp(5.7,   7.5,   uTurn25D) + uSurp * 1.3;
        const rxR   = lerp(7.4,   7.5,   uTurn25D) + uSurp * 1.3;
        const ryEye = 10.8 + uSurp * 2.8;
        techFace25D.eyeL.setAttribute('cx', eyeLX.toFixed(2));
        techFace25D.eyeL.setAttribute('cy', eyeCY.toFixed(2));
        techFace25D.eyeL.setAttribute('rx', rxL.toFixed(2));
        techFace25D.eyeL.setAttribute('ry', ryEye.toFixed(2));
        techFace25D.eyeR.setAttribute('cx', eyeRX.toFixed(2));
        techFace25D.eyeR.setAttribute('cy', eyeCY.toFixed(2));
        techFace25D.eyeR.setAttribute('rx', rxR.toFixed(2));
        techFace25D.eyeR.setAttribute('ry', ryEye.toFixed(2));

        // 2.5D Catchlight Gaze (Looking Left-Down at AC -> Startled Center Camera Lock)
        const glintDX = lerp(-2.0, 2.0 * (1.0 - 0.5 * uSurp), uTurn25D);
        const glintDY = lerp(-2.0, -3.5, uTurn25D);
        const glintR  = 2.15 + uSurp * 0.55;
        techFace25D.glintL.setAttribute('cx', (eyeLX + glintDX).toFixed(2));
        techFace25D.glintL.setAttribute('cy', (eyeCY + glintDY).toFixed(2));
        techFace25D.glintL.setAttribute('r',  glintR.toFixed(2));
        techFace25D.glintR.setAttribute('cx', (eyeRX + glintDX).toFixed(2));
        techFace25D.glintR.setAttribute('cy', (eyeCY + glintDY).toFixed(2));
        techFace25D.glintR.setAttribute('r',  glintR.toFixed(2));

        // Happy lower cheek arcs appear only during Phase 3 Waving Smile (uWave)
        const cheekOp = clamp01(uWave * (1.0 - uSurp)).toFixed(3);
        techFace25D.happyCheekL.setAttribute('cx', eyeLX.toFixed(2));
        techFace25D.happyCheekL.setAttribute('cy', (eyeCY + 10.6).toFixed(2));
        techFace25D.happyCheekL.setAttribute('opacity', cheekOp);
        techFace25D.happyCheekR.setAttribute('cx', eyeRX.toFixed(2));
        techFace25D.happyCheekR.setAttribute('cy', (eyeCY + 10.6).toFixed(2));
        techFace25D.happyCheekR.setAttribute('opacity', cheekOp);

        // 2.5D Eyebrows: Focused Furrow (+7.5° / -8.5°) -> High Startled Surprised Arch (-78.4y, -13° / +13°) -> Warm Smile Arch (-3.5° / +3.5°)
        const browBaseY = lerp(-69.5, -72.6, uTurn25D) - uSurp * 5.8;
        const browRotL  = lerp(7.5,  lerp(-3.5, -13.0, uSurp), uTurn25D);
        const browRotR  = lerp(-8.5, lerp( 3.5,  13.0, uSurp), uTurn25D);
        techFace25D.browL.setAttribute('transform', `translate(${eyeLX.toFixed(2)}, ${browBaseY.toFixed(2)}) rotate(${browRotL.toFixed(2)})`);
        techFace25D.browR.setAttribute('transform', `translate(${eyeRX.toFixed(2)}, ${browBaseY.toFixed(2)}) rotate(${browRotR.toFixed(2)})`);

        // 2.5D Yellow Technician Helmet & Visor Brim Parallax
        if (techFace25D.helmG) {
          const helmShiftX = lerp(-6.5, 0.0, uTurn25D);
          techFace25D.helmG.setAttribute('transform', `translate(${helmShiftX.toFixed(2)}, -148)`);
        }
        if (techFace25D.helmBrim) {
          const brimX = lerp(-102.0, -94.0, uTurn25D);
          techFace25D.helmBrim.setAttribute('x', brimX.toFixed(2));
        }

        // Prevent centered blink eyelids from flashing over 3/4-turned face or wide surprised eyes
        if (lt < 16.45) {
          if (acTech10b.lidG) acTech10b.lidG.setAttribute('opacity', '0');
          if (acTech10b.lidHalfG) acTech10b.lidHalfG.setAttribute('opacity', '0');
        }

        // 2.5D Mouth Parallax + Focused Pursed Oval -> Wide Surprised "O" Gasp -> Warm Happy Smile
        if (techFace25D.mouthG && acTech10b.__mouth) {
          const mouthX = lerp(-15.5, 0.0, uTurn25D);
          const mouthY = -26.0 + uSurp * 1.2;
          techFace25D.mouthG.setAttribute('transform', `translate(${mouthX.toFixed(2)}, ${mouthY.toFixed(2)})`);
          const { smilePath, frownPath, gaspMouth, talkMouth, talkTongue } = acTech10b.__mouth;
          if (frownPath) frownPath.setAttribute('opacity', '0');
          if (talkMouth) talkMouth.setAttribute('opacity', '0');
          if (lt < 15.42) {
            // Phase 1: Focused concentration mouth while repairing AC
            if (smilePath) smilePath.setAttribute('opacity', '0');
            if (gaspMouth) {
              gaspMouth.setAttribute('opacity', '0.92');
              gaspMouth.setAttribute('rx', '3.1');
              gaspMouth.setAttribute('ry', '1.7');
            }
            if (talkTongue) talkTongue.setAttribute('opacity', '0');
          } else if (uSurp > 0.14) {
            // Phase 2: Wide Surprised "O" Gasp Mouth!
            if (smilePath) smilePath.setAttribute('opacity', (1.0 - clamp01(uSurp * 1.4)).toFixed(3));
            if (gaspMouth) {
              gaspMouth.setAttribute('opacity', clamp01(uSurp * 1.35).toFixed(3));
              gaspMouth.setAttribute('rx', (3.6 + uSurp * 2.9).toFixed(2));
              gaspMouth.setAttribute('ry', (2.6 + uSurp * 5.4).toFixed(2));
            }
            if (talkTongue) {
              talkTongue.setAttribute('opacity', clamp01(uSurp * 1.1).toFixed(3));
              talkTongue.setAttribute('cy', (2.0 + uSurp * 2.0).toFixed(2));
              talkTongue.setAttribute('rx', (2.6 + uSurp * 1.5).toFixed(2));
              talkTongue.setAttribute('ry', (1.2 + uSurp * 1.1).toFixed(2));
            }
          } else {
            // Phase 3: Warm Happy Waving Smile!
            if (smilePath) smilePath.setAttribute('opacity', '1');
            if (gaspMouth) gaspMouth.setAttribute('opacity', '0');
            if (talkTongue) talkTongue.setAttribute('opacity', '0');
          }
        }
      }

      // 3) 3-Phase Arm & Hand Gesture Choreography:
      //    - Phase 1 (13.69..15.40s): Left hand reaches left into Outdoor AC ratcheting wrench; Right hand holds ladder
      //    - Phase 2 (15.42..16.42s): Startled Dual-Hand Surprised Gesture (BOTH arms shoot UP & OUT with open splayed palms!)
      //    - Phase 3 (16.42..22.267s): Left arm lowers comfortably; Right arm waves warmly to camera!
      if (acTech10b.Larm && acTech10b.Lfore && acTech10b.Lhand && acTech10b.Rarm && acTech10b.Rfore && acTech10b.Rhand) {
        const rOsc = Math.sin(lt * 8.5);
        // Phase 1 pose values (Repairing AC on left)
        const p1LArm  = 56.0 + rOsc * 8.5;
        const p1LFore = 28.0 - rOsc * 14.5;
        const p1LHand = 6.0;
        const p1RArm  = -22.0;
        const p1RFore = 18.0;
        const p1RHand = -4.0;

        // Phase 2 pose values (Startled Both-Hands-Up Surprised Reflex!)
        const surpTremor = Math.sin((lt - 15.42) * 32.0) * 3.8 * uSurp;
        const p2LArm  = 108.0 + surpTremor;
        const p2LFore = 34.0  - surpTremor;
        const p2LHand = 14.0;
        const p2RArm  = -108.0 - surpTremor;
        const p2RFore = -34.0  + surpTremor;
        const p2RHand = -14.0;

        // Phase 3 pose values (Left arm relaxed down with wrench, Right arm waving enthusiastically)
        const wv      = Math.sin((lt + 0.35) * 4.25);
        const wvLag   = Math.sin((lt + 0.19) * 4.25);
        const wvWrist = Math.sin((lt + 0.07) * 4.25);
        const p3LArm  = 24.0 + Math.sin(lt * 1.8) * 1.5;
        const p3LFore = -16.0;
        const p3LHand = -4.0;
        const p3RArm  = -102.0 + wv * 10.5;
        const p3RFore = -30.0  + wvLag * 23.0;
        const p3RHand = -6.0   + wvWrist * 17.5;

        const baseLArm  = lerp(p1LArm,  p3LArm,  uWave);
        const baseLFore = lerp(p1LFore, p3LFore, uWave);
        const baseLHand = lerp(p1LHand, p3LHand, uWave);
        const baseRArm  = lerp(p1RArm,  p3RArm,  uWave);
        const baseRFore = lerp(p1RFore, p3RFore, uWave);
        const baseRHand = lerp(p1RHand, p3RHand, uWave);

        acTech10b.Larm.r  = lerp(baseLArm,  p2LArm,  uSurp);
        acTech10b.Lfore.r = lerp(baseLFore, p2LFore, uSurp);
        acTech10b.Lhand.r = lerp(baseLHand, p2LHand, uSurp);
        acTech10b.Rarm.r  = lerp(baseRArm,  p2RArm,  uSurp);
        acTech10b.Rfore.r = lerp(baseRFore, p2RFore, uSurp);
        acTech10b.Rhand.r = lerp(baseRHand, p2RHand, uSurp);

        acTech10b.Larm.apply();
        acTech10b.Lfore.apply();
        acTech10b.Lhand.apply();
        acTech10b.Rarm.apply();
        acTech10b.Rfore.apply();
        acTech10b.Rhand.apply();

        if (typeof applyHandVecDeterministic === 'function' && typeof HAND_VECS === 'object') {
          if (uSurp > 0.15) {
            // Both palms spread wide open in startled surprise!
            applyHandVecDeterministic(acTech10b.Lhand, HAND_VECS.wave);
            applyHandVecDeterministic(acTech10b.Rhand, HAND_VECS.wave);
          } else if (uWave > 0.25) {
            applyHandVecDeterministic(acTech10b.Lhand, HAND_VECS.relaxed);
            applyHandVecDeterministic(acTech10b.Rhand, HAND_VECS.wave);
          }
        }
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

      if (lt < 16.12) {
        byePill.setAttribute('opacity', '0');
      } else {
        const uRise = easeInOutCubic(clamp01((lt - 16.15) / 1.18));
        const uWipe = easeOutCubic(clamp01((lt - 16.19) / 1.02));
        const curByeY = lerp(256, 128, uRise);
        const curByeOp = clamp01((lt - 16.15) / 0.22);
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
    }
  });
})();

/* ============================================================================
   100%-OPAQUE <clipPath> PARTITION WIPE TRANSITIONS & SMOOTH 2-KEYFRAME STAGE CAMERAS
   - Matches TC-002 Level 3 Golden Standard: ZERO mid-scene camera resets in KEYS!
============================================================================ */
const CUSTOM_TRANS_MODES = {
  1: 'focusDepthDissolve', // Pure smoothCrossFade (0% wipe) right as Intro Title Overlay exits into B02!
  2: 'cameraTiltDownDesk',
  3: 'cameraZoomInSmooth',
  4: 'cameraCraneUpAtrium',
  5: 'cameraZoomInOutSmooth',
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
    [0.0,  960, 540, 1.00],
    [22.3, 960, 540, 1.00]
  ]
};
