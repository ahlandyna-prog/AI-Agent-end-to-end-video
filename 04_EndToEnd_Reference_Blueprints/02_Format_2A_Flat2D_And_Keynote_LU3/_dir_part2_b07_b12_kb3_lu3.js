/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   VISUAL DIRECTOR'S "SHOW, DON'T TELL" CUT (GOLDEN STANDARD LU 2 ARCHITECTURE)
   PART 2: BLOCKS B07 .. B12 + CUSTOM_TRANS_MODES + SMOOTH 2-KEYFRAME STAGE KEYS
============================================================================ */

/* ============================================================================
   SLOT 6 · B07 (16.667s) — LANGKAH 5: MEJA ARSITEK TOP-DOWN 1 HALAMAN (8 BAGIAN)
============================================================================ */
(function buildB07() {
  const S = 6 * SLOT_STRIDE;
  const st = createStage('b07_langkah5_satu_halaman_delapan', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 5, 4, 'Langkah 5 • Rangkuman 1 Halaman', S, 0.72, 4.10);

  const actDesk = G({}, st.hero);
  R(-320, -220, 2560, 1520, '#6B4224', 0, actDesk);
  for (let i = 0; i < 10; i++) R(-320, i * 132, 2560, 4, 'rgba(35, 18, 6, 0.24)', 0, actDesk);
  PA('M 220 -120 L 1540 -120 L 1900 1140 L 580 1140 Z', 'rgba(255, 232, 175, 0.16)', actDesk);
  PA('M -80 -120 L 110 -120 L 420 1140 L 230 1140 Z', 'rgba(255, 232, 175, 0.08)', actDesk);

  const tSquare = G({ transform: 'translate(148, 455)', opacity: '0', 'data-self-tf': '1' }, actDesk);
  R(-22, -225, 44, 450, '#C98A55', 10, tSquare);
  R(22, -16, 108, 32, '#FFD166', 6, tSquare);

  const mug7 = G({ transform: 'translate(1735, 335)', opacity: '0', 'data-self-tf': '1' }, actDesk);
  CI(8, 12, 56, 'rgba(20, 10, 4, 0.30)', mug7);
  CI(0, 0, 52, '#FAF5EC', mug7);
  CI(0, 0, 34, '#B86824', mug7);
  fxSteamWisps(mug7, 0, -10, S + 0.5, S + 16.8, 'rgba(255,250,235,0.72)', 0.68);

  const masterPage = G({ transform: 'translate(960, 446)', opacity: '0', 'data-self-tf': '1' }, actDesk);
  R(-546, -306, 1092, 612, 'rgba(15, 25, 48, 0.32)', 26, masterPage);
  R(-538, -314, 1076, 608, 'url(#lu3VellumGlow)', 24, masterPage);

  const pageHeader = G({ opacity: '0' }, masterPage);
  R(-510, -288, 1020, 52, '#122248', 14, pageHeader);
  CI(-474, -262, 9, '#FFD166', pageHeader);
  CI(-448, -262, 9, '#2ED598', pageHeader);
  TX(16, -255, 'CETAK BIRU KEBUTUHAN PERBAIKAN • RANGKUMAN 1 HALAMAN (8 BAGIAN)', 17.5, '#FFFFFF', pageHeader, { weight: 700 });

  const tileSpecs = [
    { colIdx: 0, rowIdx: 0, n: '01', t0: 2.15,  col: '#22A6B3', ic: 'radar_eye',      lbl: 'Tren & Alasan',      sub: 'Latar bukti awal' },
    { colIdx: 1, rowIdx: 0, n: '02', t0: 3.85,  col: '#FF6B8B', ic: 'split_docs',     lbl: 'Kesenjangan',        sub: 'Selisih 3 sisi' },
    { colIdx: 2, rowIdx: 0, n: '03', t0: 5.45,  col: '#178F68', ic: 'workflow_3step', lbl: 'Kebutuhan',          sub: 'Rumus 5 unsur hasil' },
    { colIdx: 3, rowIdx: 0, n: '04', t0: 7.10,  col: '#1B6CA8', ic: 'target_flag',    lbl: 'Indikator & Target', sub: '6 hari → 3 hari' },
    { colIdx: 0, rowIdx: 1, n: '05', t0: 8.75,  col: '#D98A26', ic: 'globe_digital',  lbl: 'Uji Coba',           sub: '2 kota • ambang ≤4h' },
    { colIdx: 1, rowIdx: 1, n: '06', t0: 10.40, col: '#22A6B3', ic: 'scope_shield',   lbl: 'Risiko & Pihak',     sub: 'Mitigasi & kuadran' },
    { colIdx: 2, rowIdx: 1, n: '07', t0: 12.05, col: '#178F68', ic: 'wrench_manual',  lbl: 'Keputusan Sendiri',  sub: 'Dalam kendali tim' },
    { colIdx: 3, rowIdx: 1, n: '08', t0: 13.65, col: '#B85D1E', ic: 'doc_evidence',   lbl: 'Persetujuan Atasan', sub: 'Anggaran & jam latih' }
  ].map((ts) => {
    const tx = -381 + ts.colIdx * 254;
    const ty = -104 + ts.rowIdx * 228;
    const startX = tx + (ts.colIdx < 2 ? -65 : 65);
    const startY = ty + (ts.rowIdx === 0 ? -44 : 44);
    const tg = G({ transform: `translate(${startX},${startY})`, opacity: '0' }, masterPage);
    R(-115, -94, 230, 188, '#EEF4FA', 16, tg, { 'data-bg-fixed': '1' });

    const innerSeq = G({}, tg);
    const badgeG = G({ opacity: '0' }, innerSeq);
    R(-98, -74, 40, 25, ts.col, 8, badgeG);
    TX(-78, -56, ts.n, 13.5, '#FFFFFF', badgeG, { weight: 700 });
    const iconG = G({ opacity: '0' }, innerSeq);
    CI(0, -22, 32, '#122248', iconG);
    drawClearIcon(iconG, ts.ic, 0, -22, 0.86, '#FFD166');
    const titleG = G({ opacity: '0' }, innerSeq);
    TX(0, 40, ts.lbl, 17, '#122248', titleG, { weight: 700 });
    const subG = G({ opacity: '0' }, innerSeq);
    TX(0, 68, ts.sub, 13, '#4A6285', subG, { weight: 500 });

    return { ts, tg, innerSeq, tx, ty, startX, startY };
  });

  const tdRaka7  = drawTopDownActor(actDesk, 960, 856, 0.96, 'raka', 0);
  const tdNadia7 = drawTopDownActor(actDesk, 1735, 625, 0.86, 'nadia', -90);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    applyActCam(actDesk, [
      [0.0,  960, 495, 0.96],
      [1.1,  960, 468, 1.00],
      [16.5, 960, 468, 1.08]
    ], lt, 1);

    popCardUniform(tSquare, 148, 455, lt, 0.25, 0.42, 0.0);
    popCardUniform(mug7, 1735, 335, lt, 0.35, 0.42, 0.0);
    popCardUniform(masterPage, 960, 446, lt, 0.38, 0.52, 0.0);
    pageHeader.setAttribute('opacity', easeOutCubic(clamp01((lt - 0.58) / 0.32)).toFixed(3));

    let activeCol = 1.5;
    tileSpecs.forEach(({ ts, tg, innerSeq, tx, ty, startX, startY }) => {
      if (lt >= ts.t0) activeCol = ts.colIdx;
      const u = easeInOutCubic(clamp01((lt - ts.t0) / 0.54));
      const baseOp = clamp01((lt - ts.t0) / 0.24);
      tg.setAttribute('opacity', baseOp.toFixed(3));
      tg.setAttribute('transform', `translate(${lerp(startX, tx, u).toFixed(2)},${lerp(startY, ty, u).toFixed(2)}) scale(${lerp(0.88, 1.0, u).toFixed(4)})`);
      revealSeqChildren(innerSeq, lt, ts.t0 + 0.08, 0.11, 0.28);
    });

    const aimDeg = (activeCol - 1.5) * 8.5;
    tdRaka7.setPose(960 + (activeCol - 1.5) * 34, 856, aimDeg, 0.48 + 0.42 * Math.sin(lt * 2.1), 0.25);
    tdNadia7.setPose(1735, 625, -90 + Math.sin(lt * 1.9) * 6, 0.44 + 0.35 * Math.cos(lt * 1.8), 0.22);
  });
})();

/* ============================================================================
   SLOT 7 · B08 (14.767s) — KORIDOR 2 RUANG KERJA WEWENANG & LUP KALIMAT PEMBUKA
============================================================================ */
(function buildB08() {
  const S = 7 * SLOT_STRIDE;
  const st = createStage('b08_keputusan_dan_kalimat_pembuka', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 5, 4, 'Langkah 5 • Pemisahan & Kalimat Keputusan', S, 0.45, 3.65);
  buildKokBisaWorld(st, 'boardroom_warm', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 8A (0.00..10.28s): TWO-ZONE AUTHORITY SPLIT
  // =========================================================================
  const actSplit = G({}, st.hero);

  // Left Room: Ruang Kerja Tim (x = 95..915)
  R(95, 178, 820, 630, '#0E3339', 24, actSplit);
  const leftHdr8a = G({ transform: 'translate(505, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit);
  R(-310, -21, 620, 42, '#178F68', 21, leftHdr8a);
  TX(0, 6, 'RUANG TIM • PUTUSKAN SENDIRI ✓', 15.5, '#FFFFFF', leftHdr8a, { weight: 700 });

  const selfCard1 = G({ transform: 'translate(505, 292)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#13444A', 16, selfCard1, { 'data-bg-fixed': '1' });
  const selfSeq1 = G({}, selfCard1);
  const s1Ic = G({ opacity: '0' }, selfSeq1);
  drawClearIcon(s1Ic, 'training_grad', -176, 0, 0.78, '#2ED598');
  const s1Tx = G({ opacity: '0' }, selfSeq1);
  TX(20, -6, '1. Urutan Materi Pelatihan ✓', 17.5, '#FFFFFF', s1Tx, { weight: 700 });
  TX(20, 19, 'Diatur langsung oleh tim fungsi', 13, '#BCEEFF', s1Tx, { weight: 500 });

  const selfCard2 = G({ transform: 'translate(505, 384)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#13444A', 16, selfCard2, { 'data-bg-fixed': '1' });
  const selfSeq2 = G({}, selfCard2);
  const s2Ic = G({ opacity: '0' }, selfSeq2);
  drawClearIcon(s2Ic, 'stopwatch', -176, 0, 0.78, '#5CE1E6');
  const s2Tx = G({ opacity: '0' }, selfSeq2);
  TX(20, -6, '2. Jadwal Pelaksanaan Uji Coba ✓', 17.5, '#FFFFFF', s2Tx, { weight: 700 });
  TX(20, 19, 'Langsung jalan tanpa rapat direksi', 13, '#BCEEFF', s2Tx, { weight: 500 });

  const selfStamp = G({ transform: 'translate(505, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-155, -18, 310, 36, '#178F68', 18, selfStamp);
  TX(0, 6, 'WEWENANG PENUH TIM ✓', 13, '#FFD166', selfStamp, { weight: 700 });

  const raka8a = mkDirActor(actSplit, 225, 808, 0.66, 'raka',    1,  { architect: true });
  const tech8a = mkDirActor(actSplit, 805, 814, 0.64, 'teknisi', -1);

  // Center Brass Partition Pillar
  R(948, 168, 24, 640, '#FFD166', 12, actSplit);

  // Right Room: Ruang Pimpinan (x = 1005..1825)
  R(1005, 178, 820, 630, '#1A2246', 24, actSplit);
  const rightHdr8a = G({ transform: 'translate(1415, 214)', opacity: '0.20', 'data-self-tf': '1' }, actSplit);
  R(-310, -21, 620, 42, '#8C5A1B', 21, rightHdr8a);
  TX(0, 6, 'RUANG PIMPINAN • PERLU PERSETUJUAN', 15.5, '#FFE8B3', rightHdr8a, { weight: 700 });

  const askCard1 = G({ transform: 'translate(1415, 292)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#25305E', 16, askCard1, { 'data-bg-fixed': '1' });
  const askSeq1 = G({}, askCard1);
  const a1Ic = G({ opacity: '0' }, askSeq1);
  drawClearIcon(a1Ic, 'ai_chip', -176, 0, 0.78, '#FFD166');
  const a1Tx = G({ opacity: '0' }, askSeq1);
  TX(20, -6, '1. Anggaran Asisten Virtual', 17.5, '#FFFFFF', a1Tx, { weight: 700 });
  TX(20, 19, 'Investasi lintas fungsi & sistem baru', 13, '#DCE8FF', a1Tx, { weight: 500 });

  const askCard2 = G({ transform: 'translate(1415, 384)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-235, -39, 470, 78, '#25305E', 16, askCard2, { 'data-bg-fixed': '1' });
  const askSeq2 = G({}, askCard2);
  const a2Ic = G({ opacity: '0' }, askSeq2);
  drawClearIcon(a2Ic, 'profit_coins', -176, 0, 0.78, '#FFD166');
  const a2Tx = G({ opacity: '0' }, askSeq2);
  TX(20, -6, '2. Tambahan Jam Pelatihan', 17.5, '#FFFFFF', a2Tx, { weight: 700 });
  TX(20, 19, 'Alokasi jam kerja lintas departemen', 13, '#DCE8FF', a2Tx, { weight: 500 });

  const askStamp = G({ transform: 'translate(1415, 650)', opacity: '0', 'data-self-tf': '1' }, actSplit);
  R(-162, -18, 324, 36, '#8C5A1B', 18, askStamp);
  TX(0, 6, 'AJUKAN PERSETUJUAN ATASAN ✓', 13, '#FFE8B3', askStamp, { weight: 700 });

  const nadia8a = mkDirActor(actSplit, 1135, 808, 0.66, 'nadia', 1);
  const underBossDesk8a = G({}, actSplit);
  const bossSeat8a = mkDirActor(underBossDesk8a, 1685, 764, 0.66, 'boss_m', -1, { seated: true, glasses: false });
  drawFullFrontDesk(actSplit, 1665, 808, 240, 112, KK.WOOD_WARM, '#122248');

  // =========================================================================
  // ACT 8B (10.28..14.767s): TOP-OF-PAGE DECISION SENTENCE + MAGNIFYING LOUPE
  // =========================================================================
  const actLoupe = G({ opacity: '0' }, st.hero);

  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Buka Langsung dengan Keputusan yang Diminta',
    titleSize: 27, highlights: ['Keputusan', 'Diminta'],
    tIn: wordLt('B08', 'buka', 11.45), tOut: wordLt('B08', 'menebak', 14.10)
  }, S);

  const doc8b = G({ transform: 'translate(960, 468)', opacity: '0', 'data-self-tf': '1' }, actLoupe);
  R(-500, -242, 1000, 484, 'url(#lu3VellumGlow)', 26, doc8b);

  const loupeFocus = G({ transform: 'translate(0, -60)', opacity: '0', 'data-self-tf': '1' }, doc8b);
  R(-468, -142, 936, 224, '#0E3D3E', 22, loupeFocus);

  const lineHdr8b = G({ opacity: '0' }, loupeFocus);
  TX(-65, -96, 'BARIS PEMBUKA HALAMAN • KEPUTUSAN YANG DIMINTA ✓', 14.5, '#FFD166', lineHdr8b, { weight: 700 });

  const str8bLine1Full = '"Mohon persetujuan 7 jam pelatihan tambahan & uji coba';
  const str8bLine2Full = '2 kota (6 minggu) guna memangkas aktivasi ke 3 hari."';
  const line1_8b = G({ opacity: '0' }, loupeFocus);
  const tx1_8b = TX(-65, -44, str8bLine1Full, 17.5, '#FFFFFF', line1_8b, { weight: 700 });
  const line2_8b = G({ opacity: '0' }, loupeFocus);
  const tx2_8b = TX(-65, -10, str8bLine2Full, 17.5, '#5CE1E6', line2_8b, { weight: 700 });

  const okPill8b = G({ transform: 'translate(-65, 42)', opacity: '0', 'data-self-tf': '1' }, loupeFocus);
  R(-202, -20, 404, 40, '#178F68', 20, okPill8b);
  TX(0, 6, 'Kalimat Lengkap • Siap Diputuskan ✓', 14.5, '#FFFFFF', okPill8b, { weight: 700 });

  const seal8b = G({ opacity: '0' }, loupeFocus);
  CI(358, -28, 56, '#178F68', seal8b);
  drawClearIcon(seal8b, 'scope_shield', 358, -40, 0.92, '#FFD166');
  TX(358, 16, 'INTI AWAL', 12, '#FFD166', seal8b, { weight: 700 });

  const badNote8b = G({ transform: 'translate(0, 146)', opacity: '0', 'data-self-tf': '1' }, doc8b);
  R(-455, -40, 910, 80, '#EAE2D3', 14, badNote8b);
  TX(0, -8, '✗ Hindari potongan kata kabur: "Tambahan pelatihan — uji coba — mohon arahan"', 14.5, '#8C4A5B', badNote8b, { weight: 600 });
  TX(0, 20, 'Membuat pengambil keputusan harus menebak keputusan yang diminta', 13, '#7A6F64', badNote8b, { weight: 500 });

  const brassLoupe = G({ transform: 'translate(180, -45)', opacity: '0' }, doc8b);
  R(64, 60, 114, 18, '#8A5630', 9, brassLoupe, { transform: 'rotate(34 64 60)' });
  CI(0, 0, 88, 'url(#lu3LoupeLens)', brassLoupe);
  CI(0, 0, 88, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '8.5' });
  CI(0, 0, 80, 'none', brassLoupe, { 'data-keep-facial-detail': '1', stroke: '#122248', 'stroke-width': '3' });

  const boss8b = mkDirActor(actLoupe, 185,  808, 0.80, 'boss_m', 1,  { glasses: false });
  const raka8b = mkDirActor(actLoupe, 1735, 808, 0.80, 'raka',   -1, { architect: true });
  addCalmThreeLayerDepth(actLoupe, st);

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo8b = easeInOutCubic(clamp01((lt - 10.02) / 0.52));
    const opA = smoothUnderOp(uTo8b);
    const opB = uTo8b;
    showAct(actSplit, opA);
    showAct(actLoupe, opB);
    if (st.bgFar && st.__bgWinG) {
      if (!st.__origBgFarFilter) st.__origBgFarFilter = st.bgFar.getAttribute('filter') || 'url(#dofFar)';
      if (opB > 0.05) {
        st.bgFar.setAttribute('filter', 'url(#lu3CalmBgBokeh22)');
        st.__bgWinG.removeAttribute('filter');
      } else {
        st.bgFar.setAttribute('filter', st.__origBgFarFilter);
        st.__bgWinG.removeAttribute('filter');
      }
    }

    if (opA > 0.004) {
      applyActCam(actSplit, [
        [0.0,  960, 520, 0.99],
        [1.2,  960, 516, 1.00],
        [10.0, 960, 514, 1.02]
      ], lt, opA);
      const transDoneOp8a = lerp(0.20, 1.0, clamp01((lt - 0.55) / 0.25));
      tech8a.place.setAttribute('opacity', transDoneOp8a.toFixed(3));
      nadia8a.place.setAttribute('opacity', transDoneOp8a.toFixed(3));
      if (tech8a.floorShadow) tech8a.floorShadow.setAttribute('opacity', (0.35 * transDoneOp8a).toFixed(3));
      if (nadia8a.floorShadow) nadia8a.floorShadow.setAttribute('opacity', (0.35 * transDoneOp8a).toFixed(3));

      popCardUniform(leftHdr8a, 505, 214, lt, 0.72, 0.36, 0.20);
      popCardUniform(selfCard1, 505, 292, lt, 1.31, 0.42, 0.0);
      revealSeqChildren(selfSeq1, lt, 1.44, 0.16, 0.30);
      popCardUniform(selfCard2, 505, 384, lt, 2.55, 0.42, 0.0);
      revealSeqChildren(selfSeq2, lt, 2.68, 0.16, 0.30);
      popCardUniform(selfStamp, 505, 650, lt, 3.74, 0.40, 0.0);

      popCardUniform(rightHdr8a, 1415, 214, lt, 4.95, 0.38, 0.20);
      popCardUniform(askCard1, 1415, 292, lt, 5.56, 0.42, 0.0);
      revealSeqChildren(askSeq1, lt, 5.70, 0.16, 0.30);
      popCardUniform(askCard2, 1415, 384, lt, 7.45, 0.42, 0.0);
      revealSeqChildren(askSeq2, lt, 7.58, 0.16, 0.30);
      popCardUniform(askStamp, 1415, 650, lt, 7.75, 0.40, 0.0);

      const stepN8a = easeInOutCubic(clamp01((lt - 5.30) / 0.85));
      nadia8a.baseX = lerp(1115, 1145, stepN8a);
      nadia8a.place.setAttribute('transform', `translate(${nadia8a.baseX.toFixed(2)}, 808) scale(0.66)`);

      actDirChar(raka8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'presentRight' },
        { t: S + 2.5, dur: 0.95, pose: 'pointR' },
        { t: S + 3.7, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 0.69 && lt <= 9.35, posture: 'leanIn' });

      actDirChar(tech8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
        { t: S + 2.5, dur: 0.95, pose: 'presentLeft' }
      ], 'relieved', { posture: 'nod' });

      actDirChar(nadia8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'presentRight' },
        { t: S + 5.5, dur: 0.95, pose: 'pointR' },
        { t: S + 7.4, dur: 0.95, pose: 'presentRight' }
      ], 'warmSmile', { walkEnv: Math.sin(stepN8a * Math.PI) * 0.5, posture: 'nod' });

      actDirChar(bossSeat8a, t, S, [
        { t: S + 0.4, dur: 0,    pose: 'ponderChin' },
        { t: S + 7.4, dur: 0.95, pose: 'nodApproveSeated' }
      ], [{ t: S + 0.4, expr: 'serious' }, { t: S + 8.4, dur: 0.70, expr: 'proud' }], { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Note #8: Close-Up Camera Focus on the Opening Decision Box + Character-by-Character Typewriting Effect!
      const camKfs8b = [
        [10.28, 960, 520, 1.00],
        [10.95, 960, 424, 1.38],
        [13.85, 960, 432, 1.38],
        [14.77, 960, 466, 1.18]
      ];
      applyActCam(actLoupe, camKfs8b, lt, opB);
      const curCam8b = evalActCam(camKfs8b, lt);

      // As camera pushes into Close-Up (z -> 1.38), Boss & Raka step outward cleanly off-frame so the close-up centers purely on the document!
      const zoomOutShift8b = clamp01((curCam8b.z - 1.05) / 0.28) * 250;
      const charEdgeOp8b   = clamp01(1.0 - (curCam8b.z - 1.08) / 0.16);
      boss8b.place.setAttribute('transform', `translate(${(185 - zoomOutShift8b).toFixed(2)}, 808) scale(0.80)`);
      boss8b.place.setAttribute('opacity', charEdgeOp8b.toFixed(3));
      boss8b.place.style.display = charEdgeOp8b <= 0.01 ? 'none' : 'block';
      if (boss8b.floorShadow) boss8b.floorShadow.setAttribute('opacity', (0.35 * charEdgeOp8b).toFixed(3));

      raka8b.place.setAttribute('transform', `translate(${(1735 + zoomOutShift8b).toFixed(2)}, 808) scale(-0.80, 0.80)`);
      raka8b.place.setAttribute('opacity', charEdgeOp8b.toFixed(3));
      raka8b.place.style.display = charEdgeOp8b <= 0.01 ? 'none' : 'block';
      if (raka8b.floorShadow) raka8b.floorShadow.setAttribute('opacity', (0.35 * charEdgeOp8b).toFixed(3));

      popCardUniform(doc8b, 960, 468, lt, 10.22, 0.48, 0.0);
      popCardUniform(loupeFocus, 0, -60, lt, 10.55, 0.42, 0.0);
      lineHdr8b.setAttribute('opacity', easeOutCubic(clamp01((lt - 10.72) / 0.28)).toFixed(3));

      // Character-by-Character Typewriting Effect on Line 1 (10.85..11.68s) & Line 2 (11.68..12.48s) with Leading Single Caret |
      const uTypeL1 = clamp01((lt - 10.85) / 0.83);
      const uTypeL2 = clamp01((lt - 11.68) / 0.80);
      line1_8b.setAttribute('opacity', lt >= 10.82 ? '1' : '0');
      line2_8b.setAttribute('opacity', lt >= 11.66 ? '1' : '0');

      const nChars1 = Math.max(1, Math.round(uTypeL1 * str8bLine1Full.length));
      tx1_8b.textContent = (uTypeL1 < 0.995)
        ? (str8bLine1Full.slice(0, nChars1) + ' |')
        : str8bLine1Full;

      if (lt >= 11.66) {
        const nChars2 = Math.max(1, Math.round(uTypeL2 * str8bLine2Full.length));
        tx2_8b.textContent = (uTypeL2 < 0.995)
          ? (str8bLine2Full.slice(0, nChars2) + ' |')
          : str8bLine2Full;
      } else {
        tx2_8b.textContent = '';
      }

      popCardUniform(okPill8b, -65, 42, lt, 12.50, 0.38, 0.0);
      seal8b.setAttribute('opacity', easeOutCubic(clamp01((lt - 12.42) / 0.35)).toFixed(3));

      const lU = easeInOutCubic(clamp01((lt - 10.55) / 0.85));
      brassLoupe.setAttribute('opacity', clamp01((lt - 10.50) / 0.30).toFixed(3));
      brassLoupe.setAttribute('transform', `translate(${lerp(250, 358, lU).toFixed(2)},${lerp(-45, -88, lU).toFixed(2)})`);
      popCardUniform(badNote8b, 0, 146, lt, 12.82, 0.42, 0.0);

      if (charEdgeOp8b > 0.01) {
        actDirChar(boss8b, t, S, [
          { t: S + 10.3, dur: 0,    pose: 'ponderChin' },
          { t: S + 12.0, dur: 1.00, pose: 'presentRight' }
        ], [{ t: S + 10.3, expr: 'serious' }, { t: S + 12.2, dur: 0.70, expr: 'proud' }], { posture: 'nod' });

        actDirChar(raka8b, t, S, [
          { t: S + 10.3, dur: 0,    pose: 'presentLeft' },
          { t: S + 11.8, dur: 1.00, pose: 'pointL' }
        ], 'proud', { isSpeaking: lt >= 10.49 && lt <= 13.55, posture: 'leanIn' });
      }
    }
  });
})();

/* ============================================================================
   SLOT 8 · B09 (21.567s) — LANGKAH 6: KONSOL 3 IRAMA TINJAUAN BERKALA & TUAS PEMICU 3 PERIODE
============================================================================ */
(function buildB09() {
  const S = 8 * SLOT_STRIDE;
  const st = createStage('b09_langkah6_tinjau_berkala_pemicu', S, S + 43, 'dark');
  drawSixSteppingStones(st.ui, 6, 5, 'Langkah 6 • Tinjau Berkala & Pemicu', S, 0.45, 3.85);
  buildKokBisaWorld(st, 'observatory', { floorY: 808, widthSpan: 2400 });

  // =========================================================================
  // ACT 9A (0.00..15.23s): 3-RING REVIEW CADENCE CONSOLE & 3 VERDICTS
  // =========================================================================
  const actOrrery = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 108, {
    align: 'center', variant: 'riseBlur',
    title: 'Langkah 6: Tiga Irama Tinjauan Berkala Rancangan',
    titleSize: 27, highlights: ['Tiga', 'Irama', 'Tinjauan', 'Berkala'],
    tIn: wordLt('B09', 'keenam', 1.45), tOut: wordLt('B09', 'indikator', 5.35)
  }, S);

  const orreryCenter = G({ transform: 'translate(960, 448)' }, actOrrery);
  const ringOuter = G({ opacity: '0' }, orreryCenter);
  CI(0, 0, 224, 'none', ringOuter, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '3.5', 'stroke-dasharray': '18 10' });
  CI(0, -224, 9, '#FFD166', ringOuter);
  const ringMid = G({ opacity: '0' }, orreryCenter);
  CI(0, 0, 156, 'none', ringMid, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '3.5', 'stroke-dasharray': '14 8' });
  CI(156, 0, 8, '#2ED598', ringMid);
  const ringInner = G({ opacity: '0' }, orreryCenter);
  CI(0, 0, 90, 'none', ringInner, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '3.5', 'stroke-dasharray': '10 6' });
  CI(-90, 0, 7, '#5CE1E6', ringInner);
  const coreDial = G({ transform: 'translate(0,0)', opacity: '0', 'data-self-tf': '1' }, orreryCenter);
  CI(0, 0, 40, '#14264F', coreDial);
  drawClearIcon(coreDial, 'stopwatch', 0, 0, 0.96, '#FFD166');

  const cadenceCards = [
    { x: 412,  y: 346, t0: 2.88,  col: '#5CE1E6', bg: '#12325B', title: 'MINGGUAN / 2 MINGGUAN', sub: 'Baca arah pergerakan indikator' },
    { x: 1508, y: 346, t0: 6.30,  col: '#2ED598', bg: '#133D43', title: 'KUARTALAN',              sub: 'Perbarui tren, garis dasar & target' },
    { x: 960,  y: 216, t0: 10.18, col: '#FFD166', bg: '#3B2D18', title: 'TAHUNAN • EVALUASI PENUH', sub: 'Tinjau keutuhan seluruh rancangan' }
  ].map((cc) => {
    const cg = G({ transform: `translate(${cc.x},${cc.y})`, opacity: '0', 'data-self-tf': '1' }, actOrrery);
    R(-218, -46, 436, 92, cc.bg, 16, cg, { 'data-bg-fixed': '1' });
    const seq = G({}, cg);
    const tEl = G({ opacity: '0' }, seq);
    TX(0, -8, cc.title, 15.5, cc.col, tEl, { weight: 700 });
    const sEl = G({ opacity: '0' }, seq);
    TX(0, 20, cc.sub, 14, '#FFFFFF', sEl, { weight: 500 });
    return { cc, cg, seq };
  });

  // Note #9: Unified, Interconnected 3-Stage Decision Console Bar (Menyatu Menjadi Satu Rangkaian!)
  const verdictConsole9a = G({ transform: 'translate(960, 718)', opacity: '0', 'data-self-tf': '1' }, actOrrery);
  // Vertical Conduit Trunk Connecting Orrery Dial (y=448) Directly to the Unified Decision Console (y=718)
  LN('M 0 -230 L 0 -42', '#2796A3', 4, verdictConsole9a, { 'stroke-dasharray': '8 6', opacity: '0.75' });
  R(-516, -42, 1032, 84, '#0B1D3E', 42, verdictConsole9a, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '3' });
  R(-502, -32, 1004, 64, '#112954', 32, verdictConsole9a);
  R(-188, -56, 376, 24, '#15254E', 12, verdictConsole9a, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '1.8' });
  TX(0, -40, 'RANGKAIAN KEPUTUSAN TINJAUAN BERKALA', 11.5, '#FFD166', verdictConsole9a, { weight: 700 });
  // Continuous Interlocking Horizontal Track Rail Linking All 3 Verdicts into One Series
  R(-460, -7, 920, 14, '#08152E', 7, verdictConsole9a);
  const verdictRailFill9a = R(-460, -4, 0, 8, '#FFD166', 4, verdictConsole9a);

  const verdictBtns = [
    { x: -325, y: 0, t0: 12.68, bg: '#178F68', txCol: '#FFFFFF', lbl: '1. LANJUTKAN ↗' },
    { x: 0,    y: 0, t0: 13.30, bg: '#D98A26', txCol: '#0D1830', lbl: '2. UBAH HALUAN ⇄' },
    { x: 325,  y: 0, t0: 14.00, bg: '#6E1433', txCol: '#FFD6E0', lbl: '3. HENTIKAN ■' }
  ].map((vb) => {
    const g = G({ transform: `translate(${vb.x},${vb.y})`, opacity: '0.25', 'data-self-tf': '1' }, verdictConsole9a);
    R(-146, -24, 292, 48, vb.bg, 24, g, { 'data-keep-facial-detail': '1', stroke: '#FFFFFF', 'stroke-width': '1.6', 'stroke-opacity': '0.35' });
    TX(0, 6, vb.lbl, 15.5, vb.txCol, g, { weight: 700 });
    return { vb, g };
  });

  // Interlocking Series Connector Nodes Between Capsule 1->2 and Capsule 2->3
  [-162, 162].forEach((cx) => {
    const jg = G({ transform: `translate(${cx}, 0)` }, verdictConsole9a);
    R(-22, -13, 44, 26, '#15254E', 13, jg, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '2.2' });
    TX(0, 5, '━━▸', 11, '#FFD166', jg, { weight: 700 });
  });

  const rakaDir9a  = mkDirActor(actOrrery, 150,  808, 0.72, 'raka', 1, { architect: true });
  const nadiaDir9a = mkDirActor(actOrrery, 1770, 808, 0.70, 'nadia', -1);

  // =========================================================================
  // ACT 9B (15.23..21.567s): 3-PERIOD DROP MONITOR & MANUAL OVERRIDE LEVER
  // =========================================================================
  const actTrigger = G({ opacity: '0' }, st.hero);
  PA('M 840 -20 L 340 808 L 1460 808 Z', 'url(#lu3CrimsonCone)', actTrigger);

  drawAppleKeynoteText(st.ui, 960, 148, {
    align: 'center', variant: 'riseBlur',
    title: 'Pemicu Luar Jadwal: Indikator Turun 3 Periode',
    titleSize: 27, highlights: ['Indikator', 'Turun', '3', 'Periode'],
    tIn: wordLt('B09', 'pemicu', 16.20), tOut: wordLt('B09', 'berturut', 19.70)
  }, S);

  const tech9b = mkDirActor(actTrigger, 145, 808, 0.72, 'teknisi', 1);

  const seismoBox = G({ transform: 'translate(792, 472)', opacity: '0', 'data-self-tf': '1' }, actTrigger);
  R(-432, -220, 864, 440, '#140B29', 22, seismoBox);
  LN('M -372 -92 L 368 -92', 'rgba(255,255,255,0.24)', 2.5, seismoBox, { 'stroke-dasharray': '10 8' });
  TX(238, -110, 'GARIS AMAN INDIKATOR', 12, '#BCEEFF', seismoBox, { weight: 600 });

  fxSteamWisps(seismoBox, 320, -235, S + 18.0, S + 19.8, 'rgba(255,140,165,0.75)', 0.78);

  const segDrop1 = LN('M -337 -92 L -117 -27', '#FFD166', 6.5, seismoBox, { 'stroke-dasharray': '0 400', opacity: '0' });
  const segDrop2 = LN('M -117 -27 L 103 40', '#FF9F1C', 6.5, seismoBox, { 'stroke-dasharray': '0 400', opacity: '0' });
  const segDrop3 = LN('M 103 40 L 303 104', '#FF4D6D', 7.0, seismoBox, { 'stroke-dasharray': '0 400', opacity: '0' });
  const segRecover = PA('M 303 104 Q 343 -27 383 -107', 'none', seismoBox, {
    'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '6.5', 'stroke-dasharray': '0 320', opacity: '0'
  });

  const dropNodes = [
    { x: -337, y: -92, t0: 17.45, lbl: 'Awal',      col: '#5CE1E6' },
    { x: -117, y: -27, t0: 18.00, lbl: 'Turun 1 ↘', col: '#FFD166' },
    { x: 103,  y: 40,  t0: 18.50, lbl: 'Turun 2 ↘', col: '#FF9F1C' },
    { x: 303,  y: 104, t0: 18.95, lbl: 'Turun 3 !', col: '#FF4D6D' }
  ].map((nd) => {
    const ng = G({ transform: `translate(${nd.x},${nd.y})`, opacity: '0', 'data-self-tf': '1' }, seismoBox);
    CI(0, 0, 12, nd.col, ng);
    R(-54, -44, 108, 26, '#081021', 13, ng);
    TX(0, -26, nd.lbl, 12.5, nd.col, ng, { weight: 700 });
    return { nd, ng };
  });

  const tripBanner = G({ transform: 'translate(0, 168)', opacity: '0', 'data-self-tf': '1' }, seismoBox);
  R(-338, -24, 676, 48, '#178F68', 24, tripBanner);
  TX(0, 6, 'PEMICU AKTIF • KOREKSI SAAT ITU JUGA TANPA TUNGGU TAHUNAN ✓', 14.5, '#FFFFFF', tripBanner, { weight: 700 });

  const leverPedestal = G({ transform: 'translate(1335, 646)', opacity: '0', 'data-self-tf': '1' }, actTrigger);
  R(-88, -28, 176, 178, '#14264A', 16, leverPedestal);
  R(-98, 144, 196, 18, '#22A6B3', 8, leverPedestal);
  R(-36, -48, 72, 26, '#233B6E', 10, leverPedestal);
  const leverLamp = CI(0, -33, 9, '#FF4D6D', leverPedestal);
  TX(0, 26, 'TUAS PEMICU', 13.5, '#FFD166', leverPedestal, { weight: 700 });
  TX(0, 50, 'Koreksi Cepat', 13, '#BCEEFF', leverPedestal, { weight: 500 });
  const leverArm = G({ transform: 'translate(0, -22) rotate(30)' }, leverPedestal);
  R(-6, -88, 12, 88, '#FFD166', 6, leverArm);
  CI(0, -92, 17, '#FF4D6D', leverArm);

  const raka9b = mkDirActor(actTrigger, 1565, 808, 0.74, 'raka', -1, { architect: true });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo9b = easeInOutCubic(clamp01((lt - 14.96) / 0.52));
    const opA = smoothUnderOp(uTo9b);
    const opB = uTo9b;
    showAct(actOrrery, opA);
    showAct(actTrigger, opB);

    if (opA > 0.004) {
      // Note #10: Smooth Camera Movement Focused on Each Narrative Cadence Card & the Unified 3-Stage Decision Console (Zero edge-clipping!)
      applyActCam(actOrrery, [
        [0.00,  960,  516, 1.00],
        [2.60,  960,  510, 1.02],
        [3.45,  845,  450, 1.12],
        [5.65,  845,  450, 1.12],
        [6.45,  1075, 450, 1.12],
        [9.45,  1075, 450, 1.12],
        [10.25, 960,  420, 1.13],
        [12.00, 960,  420, 1.13],
        [12.70, 960,  560, 1.10],
        [15.05, 960,  560, 1.10]
      ], lt, opA);

      popCardUniform(coreDial, 0, 0, lt, 0.85, 0.42, 0.0);
      ringInner.setAttribute('opacity', (0.76 * clamp01((lt - 1.25) / 0.45)).toFixed(3));
      ringMid.setAttribute('opacity', (0.68 * clamp01((lt - 5.95) / 0.45)).toFixed(3));
      ringOuter.setAttribute('opacity', (0.58 * clamp01((lt - 10.00) / 0.45)).toFixed(3));

      ringInner.setAttribute('transform', `rotate(${(lt * 32).toFixed(2)})`);
      ringMid.setAttribute('transform', `rotate(${(-lt * 17).toFixed(2)})`);
      ringOuter.setAttribute('transform', `rotate(${(lt * 8).toFixed(2)})`);

      cadenceCards.forEach(({ cc, cg, seq }) => {
        popCardUniform(cg, cc.x, cc.y, lt, cc.t0, 0.42, 0.0);
        revealSeqChildren(seq, lt, cc.t0 + 0.12, 0.14, 0.28);
      });

      // Note #9: Pop Unified Decision Console & Progressively Fill Connecting Track Rail Across the 3 Linked Stages
      popCardUniform(verdictConsole9a, 960, 718, lt, 12.35, 0.42, 0.15);
      const uRail9a = easeInOutCubic(clamp01((lt - 12.65) / 1.55));
      verdictRailFill9a.setAttribute('width', (920 * uRail9a).toFixed(1));
      verdictBtns.forEach(({ vb, g }) => popCardUniform(g, vb.x, vb.y, lt, vb.t0, 0.36, 0.28));

      actDirChar(rakaDir9a, t, S, [
        { t: S + 0.4,  dur: 0,    pose: 'presentRight' },
        { t: S + 6.2,  dur: 0.95, pose: 'pointR' },
        { t: S + 12.6, dur: 0.95, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 0.49 && lt <= 14.50, posture: 'leanIn' });
      actDirChar(nadiaDir9a, t, S, [
        { t: S + 0.4,  dur: 0,    pose: 'presentLeft' },
        { t: S + 10.1, dur: 0.95, pose: 'pointL' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Note #12: Smooth Camera Focus Movement per Narrative Context (3-Period Drop Monitor -> Raka Pulling Override Lever -> Pulled Lever & Recovery Banner)
      applyActCam(actTrigger, [
        [15.23, 960,  516, 1.02],
        [16.05, 865,  485, 1.14],
        [18.80, 885,  488, 1.14],
        [19.45, 1085, 535, 1.14],
        [20.20, 1085, 535, 1.14],
        [20.80, 980,  516, 1.08],
        [21.57, 980,  516, 1.08]
      ], lt, opB);

      popCardUniform(seismoBox, 792, 472, lt, 15.45, 0.44, 0.0);
      popCardUniform(leverPedestal, 1335, 646, lt, 15.75, 0.44, 0.0);

      dropNodes.forEach(({ nd, ng }) => popCardUniform(ng, nd.x, nd.y, lt, nd.t0, 0.34, 0.0));
      drawStrokeProgress(segDrop1, 240, lt, 17.65, 0.38);
      drawStrokeProgress(segDrop2, 240, lt, 18.18, 0.38);
      drawStrokeProgress(segDrop3, 230, lt, 18.68, 0.38);

      // Note #11: Realistic Hand-to-Lever Kinematic Lock at Chest Height:
      // In scale(-0.74, 0.74), Rarm (local tx=+50 -> world baseX - 37) is Raka's SCREEN-LEFT front arm facing the lever!
      // Raka stands cleanly to the right of leverPedestal (x=1512 -> 1468, zero overlap with "TUAS PEMICU" box at x=1247..1423!)
      // and reaches out with his screen-left hand (Rarm -> Rfore -> Rhand) to grip the chest-height red lever knob (pivot (1335, 624), radius 92px)
      // and pull/push it from +30 deg to -14 deg while his screen-right back arm (Larm) rests naturally at his side!
      const reachU = easeInOutCubic(clamp01((lt - 18.75) / 0.60));
      const pullU  = easeInOutCubic(clamp01((lt - 19.38) / 0.72));
      const leverDeg = lerp(30, -14, pullU);
      leverArm.setAttribute('transform', `translate(0, -22) rotate(${leverDeg.toFixed(2)})`);
      leverLamp.setAttribute('fill', pullU > 0.55 ? '#2ED598' : '#FF4D6D');
      drawStrokeProgress(segRecover, 220, lt, 19.85, 0.55);
      popCardUniform(tripBanner, 0, 168, lt, 20.15, 0.42, 0.0);

      raka9b.baseX = lerp(lerp(1565, 1512, reachU), 1468, pullU);
      raka9b.place.setAttribute('transform', `translate(${raka9b.baseX.toFixed(2)}, 808) scale(-0.74, 0.74)`);
      if (raka9b.floorShadow) raka9b.floorShadow.setAttribute('cx', raka9b.baseX.toFixed(2));

      const sw9b = clamp01((lt - 17.8) / 0.4) * (1 - pullU) * 0.65;
      actDirChar(tech9b, t, S, [
        { t: S + 15.3, dur: 0,    pose: 'checkWatch' },
        { t: S + 17.8, dur: 0.92, pose: 'confused' },
        { t: S + 19.6, dur: 0.95, pose: 'presentRight' }
      ], [
        { t: S + 15.3, expr: 'worried' },
        { t: S + 18.0, dur: 0.70, expr: 'stressed' },
        { t: S + 19.8, dur: 0.70, expr: 'relieved' }
      ], { sweat: sw9b, posture: 'nod' });

      const walkEnv9b = Math.max(Math.sin(reachU * Math.PI) * 0.58, Math.sin(pullU * Math.PI) * 0.42);
      actDirChar(raka9b, t, S, [
        { t: S + 15.3, dur: 0, pose: 'presentLeft' }
      ], [
        { t: S + 15.3, expr: 'serious' },
        { t: S + 19.6, dur: 0.70, expr: 'proud' }
      ], { isSpeaking: lt >= 15.42 && lt <= 20.15, walkEnv: walkEnv9b, posture: 'leanIn' });

      // 2-Bone Exact Inverse Kinematics Locking Raka's Screen-Left Reaching Hand (Rarm -> Rfore -> Rhand) onto the Chest-Height Lever Knob!
      if (reachU > 0.01 && raka9b.torso && raka9b.Rarm && raka9b.Rfore && raka9b.Rhand && raka9b.Larm && raka9b.Lfore) {
        const torsoLeanDeg = lerp(2.5, 9.0, pullU) * reachU;
        raka9b.torso.r = torsoLeanDeg;
        raka9b.torso.apply();

        // World coordinates of lever knob (pivot at (1335, 624), arm radius 92px -> knobWY ~ 534..544, right at chest level!)
        const radLever = leverDeg * Math.PI / 180;
        const knobWX = 1335 + 92 * Math.sin(radLever);
        const knobWY = 624  - 92 * Math.cos(radLever);

        // Convert world (knobWX, knobWY) into raka9b local unflipped space (origin at (raka9b.baseX, 808), scale(-0.74, 0.74))
        const rootY = (raka9b.root && raka9b.root.y) || 0;
        const rootX = (raka9b.root && raka9b.root.x) || 0;
        const targetLX = (raka9b.baseX - knobWX) / 0.74 - rootX;
        const targetLY = (knobWY - 808) / 0.74 - rootY;

        // Rarm shoulder in local space is at (+50, -132) relative to torso pivot (0, -190)
        const tRad = torsoLeanDeg * Math.PI / 180;
        const shX = 50 * Math.cos(tRad) - (-132) * Math.sin(tRad);
        const shY = -190 + 50 * Math.sin(tRad) + (-132) * Math.cos(tRad);

        const dx = targetLX - shX;
        const dy = targetLY - shY;
        const L1 = 76.0;
        const L2 = 82.0;
        const dist = Math.max(24.0, Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy)));
        const aimRad = Math.atan2(-dx, dy);
        const cosSh  = Math.max(-1, Math.min(1, (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist)));
        const cosEl  = Math.max(-1, Math.min(1, (L1 * L1 + L2 * L2 - dist * dist) / (2 * L1 * L2)));

        // Natural elbow-down reach: upper arm swings forward with forearm bending slightly upward to chest-height knob
        const ikArmDeg  = ((aimRad + Math.acos(cosSh)) * 180 / Math.PI) - torsoLeanDeg;
        const ikForeDeg = -((Math.PI - Math.acos(cosEl)) * 180 / Math.PI);
        const ikHandDeg = -6.0 - pullU * 10.0;

        raka9b.Rarm.r  = lerp(raka9b.Rarm.r,  ikArmDeg,  reachU);
        raka9b.Rfore.r = lerp(raka9b.Rfore.r, ikForeDeg, reachU);
        raka9b.Rhand.r = lerp(raka9b.Rhand.r, ikHandDeg, reachU);
        raka9b.Rarm.apply();
        raka9b.Rfore.apply();
        raka9b.Rhand.apply();

        // Keep screen-right back arm (Larm) relaxed naturally at Raka's right side!
        raka9b.Larm.r  = lerp(raka9b.Larm.r,  20.0, reachU);
        raka9b.Lfore.r = lerp(raka9b.Lfore.r, 12.0, reachU);
        if (raka9b.Lhand) { raka9b.Lhand.r = 0.0; raka9b.Lhand.apply(); }
        raka9b.Larm.apply();
        raka9b.Lfore.apply();
      }
    }
  });
})();

/* ============================================================================
   SLOT 9 · B10 (22.800s) — SYARAT LANJUT ≤ 4 HARI (10a), 3 DISIPLIN LAKUKAN (10b), & 3 JEBAKAN HINDARI (10c)
============================================================================ */
(function buildB10() {
  const S = 9 * SLOT_STRIDE;
  const st = createStage('b10_disiplin_lakukan_hindari', S, S + 43, 'dark');
  buildKokBisaWorld(st, 'daylight_studio', { floorY: 808, widthSpan: 2400 });

  // Note #13: Dedicated <clipPath> Mask for the NusaNet Service Van Body so NO text, stripe, or asset EVER overflows or collides with the wheels!
  const defs = document.getElementById('masterDefs');
  if (defs && !document.getElementById('lu3B10VanBodyClip')) {
    const cpVan = N('clipPath', { id: 'lu3B10VanBodyClip' }, defs);
    N('path', {
      d: 'M -136 30 L -136 -56 Q -136 -74 -118 -74 L 46 -74 Q 60 -74 68 -60 L 116 -14 Q 128 -4 128 10 L 128 30 Z'
    }, cpVan);
  }

  // =========================================================================
  // ACT 10A (0.00..5.57s): REAL-WORLD NUSANET FIELD DISPATCH YARD, AUTOMATED BARRIER GATE,
  // <clipPath>-MASKED FIBER SERVICE VAN, & THRESHOLD LOCK CONSOLE (Notes #13 & #14)
  // =========================================================================
  const actGate10a = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 104, {
    align: 'center', variant: 'riseBlur',
    title: 'Kunci Syarat Lanjut Sebelum Uji Coba Dimulai',
    titleSize: 27, highlights: ['Kunci', 'Syarat', 'Lanjut', 'Sebelum'],
    tIn: wordLt('B10', 'syarat', 2.40), tOut: wordLt('B10', 'dimulai', 5.05)
  }, S);

  // Real-World NusaNet Field Operations Dispatch Yard Backdrop & Starting Lane
  const dispatchYardG = G({}, actGate10a);
  // Left Dispatch Garage Bay Archway & Fiber Cable Rack (Header placed at y=336 well above tech10a helmet at y=422!)
  R(76, 304, 290, 504, '#0D2144', 16, dispatchYardG, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(96, 322, 250, 42, '#152F5E', 10, dispatchYardG);
  TX(221, 348, 'DEPO ARMADA UJI COBA', 13.5, '#5CE1E6', dispatchYardG, { weight: 700 });
  R(104, 380, 234, 428, '#08152E', 10, dispatchYardG);
  for (let sy = 416; sy <= 720; sy += 52) {
    LN(`M 116 ${sy} L 326 ${sy}`, '#163566', 3, dispatchYardG);
  }

  // Asphalt Dispatch Roadway, Yellow-Navy Safety Curbing, & Checkered Starting Line ("GARIS MULAI")
  R(80, 748, 1680, 60, '#0C1B36', 8, dispatchYardG);
  R(80, 742, 1680, 8, '#2796A3', 4, dispatchYardG);
  LN('M 140 778 L 1460 778', '#5CE1E6', 3, dispatchYardG, { 'stroke-dasharray': '18 14', opacity: '0.75' });
  // Checkered Starting Line on the Dispatch Asphalt at x = 640 (100% clear of gatePillarG at x = 748!)
  const startLineG = G({ transform: 'translate(640, 748)' }, dispatchYardG);
  for (let row = 0; row < 4; row++) {
    R(-10, row * 15, 10, 15, row % 2 === 0 ? '#FFD166' : '#15254E', 1, startLineG);
    R(0,   row * 15, 10, 15, row % 2 === 0 ? '#15254E' : '#FFD166', 1, startLineG);
  }
  R(-58, 16, 116, 26, '#15254E', 13, startLineG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.8' });
  TX(0, 33, 'GARIS MULAI', 11.5, '#FFD166', startLineG, { weight: 700 });

  // Overhead Operations Gantry Arch & Automated Barrier Gate Pillar at x = 748
  const gatePillarG = G({ transform: 'translate(748, 748)' }, actGate10a);
  // Gantry Column Connecting up to the Threshold Display Board (preArch10a)
  R(182, -490, 22, 490, '#10274D', 6, gatePillarG);
  R(187, -490, 12, 490, '#1E437A', 4, gatePillarG);
  LN('M 0 -96 L 182 -96', '#2796A3', 5, gatePillarG);
  // Automated Barrier Gate Pedestal Housing
  R(-28, -132, 56, 132, '#132D59', 12, gatePillarG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.5' });
  R(-20, -104, 40, 62, '#0A1833', 8, gatePillarG);
  const gateBeacon10a = CI(0, -146, 13, '#FF9F1C', gatePillarG);
  CI(0, -82, 14, '#1B3F73', gatePillarG);
  // Articulated Barrier Boom Arm (lowers & locks at 0 deg horizontally across the lane to hold the van until threshold is locked!)
  const gateBoomArm10a = G({ transform: 'translate(0, -82) rotate(-32)' }, gatePillarG);
  R(-152, -8, 152, 16, '#FFD166', 8, gateBoomArm10a);
  [-136, -100, -64, -28].forEach((sx) => R(sx, -8, 20, 16, '#6E1433', 2, gateBoomArm10a));
  const boomTag10a = G({ opacity: '0' }, gateBoomArm10a);
  R(-144, -36, 122, 22, '#15254E', 11, boomTag10a, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.6' });
  TX(-83, -21, 'TAHAN: KUNCI SYARAT', 10, '#FFD166', boomTag10a, { weight: 700 });

  // Note #13: Clean <clipPath>-Masked NusaNet Fiber Service Van (0.0px overlap between wheels and text!)
  const serviceVan = G({ transform: 'translate(285, 704)', opacity: '1', 'data-self-tf': '1' }, actGate10a);
  // Top Roof Ladder Rack & Amber Beacon (outside body clip)
  R(-114, -84, 152, 10, '#FFD166', 5, serviceVan);
  R(-96,  -75, 8,   6,  '#8CA6C4', 2, serviceVan);
  R(12,   -75, 8,   6,  '#8CA6C4', 2, serviceVan);
  CI(34,  -81, 7,   '#2ED598', serviceVan);
  // Clipped Van Body Shell & Upper Side-Panel Graphics (100% clipped inside #lu3B10VanBodyClip!)
  const vanBodyMaskedG = G(defs ? { 'clip-path': 'url(#lu3B10VanBodyClip)' } : {}, serviceVan);
  R(-140, -78, 272, 112, '#1B828E', 0, vanBodyMaskedG);
  PA('M 42 -78 L 132 -78 L 132 34 L 42 34 Z', '#22A6B3', vanBodyMaskedG);
  R(-140, 8, 272, 24, '#0E4F57', 0, vanBodyMaskedG);
  R(-140, 4, 272, 5, '#FFD166', 0, vanBodyMaskedG);
  // Front Cabin Windshield & Side Window
  PA('M 54 -56 L 94 -56 L 118 -14 L 54 -14 Z', '#BCEEFF', vanBodyMaskedG);
  // Upper-Left Cargo Side Signboard (y = -64..-12 -> 24px above wheel tops at y = +12! Zero wheel collision!)
  R(-124, -64, 156, 52, '#0B1D3E', 10, vanBodyMaskedG, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2' });
  TX(-46, -42, 'TIM UJI COBA', 13.5, '#FFD166', vanBodyMaskedG, { weight: 700 });
  TX(-46, -22, 'Armada Fiber NusaNet', 11.5, '#FFFFFF', vanBodyMaskedG, { weight: 600 });
  // Headlight & Tail-Light inside body mask
  R(118, 6, 10, 12, '#FFE082', 3, vanBodyMaskedG);
  R(-136, 4, 8, 14, '#FF4D6D', 2, vanBodyMaskedG);
  // Dark Wheel Well Cutout Arches & Crisp Wheels Sitting cleanly at y = +32 (well below text panel y = -12!)
  CI(-76, 32, 25, '#071022', serviceVan);
  CI(-76, 32, 21, '#0D1B36', serviceVan, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2' });
  CI(-76, 32, 9,  '#9DB4C8', serviceVan);
  CI(82,  32, 25, '#071022', serviceVan);
  CI(82,  32, 21, '#0D1B36', serviceVan, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2' });
  CI(82,  32, 9,  '#9DB4C8', serviceVan);

  // Note #14: Real Operations Gantry Threshold Lock Board (x=1095, y=462) with Visual 1H..6H Pass/Fail Gauge!
  const preArch10a = G({ transform: 'translate(1095, 462)', opacity: '0', 'data-self-tf': '1' }, actGate10a);
  R(-285, -172, 570, 336, '#0C2438', 24, preArch10a, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '3' });
  R(-285, -172, 570, 46, '#144B48', 16, preArch10a);
  TX(0, -143, 'PAPAN GERBANG UJI COBA • KUNCI SYARAT LULUS', 15, '#FFD166', preArch10a, { weight: 700 });

  // Visual 6-Day Activation Threshold Bar Gauge inside preArch10a
  const gaugeBar10a = G({ transform: 'translate(0, -54)' }, preArch10a);
  R(-248, -38, 332, 64, '#113B38', 12, gaugeBar10a, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
  TX(-82, -12, 'ZONA LULUS UJI COBA ✓', 13, '#2ED598', gaugeBar10a, { weight: 700 });
  TX(-82, 12, '1 Hari  •  2 Hari  •  3 Hari  •  4 Hari', 12.5, '#FFFFFF', gaugeBar10a, { weight: 600 });
  R(96, -38, 152, 64, '#4A182E', 12, gaugeBar10a, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
  TX(172, -12, 'GAGAL ✗', 13, '#FF6B8B', gaugeBar10a, { weight: 700 });
  TX(172, 12, '> 4 Hari (5–6H)', 12, '#FFD6E0', gaugeBar10a, { weight: 600 });

  const archSeal10a = G({ transform: 'translate(88, -6)', opacity: '0', 'data-self-tf': '1' }, gaugeBar10a);
  LN('M 0 -42 L 0 42', '#FFD166', 4.5, archSeal10a);
  CI(0, 0, 26, '#FFD166', archSeal10a);
  drawClearIcon(archSeal10a, 'scope_shield', 0, 0, 0.72, '#122248');

  const archText10a = G({ opacity: '0' }, preArch10a);
  TX(0, 42, 'SYARAT LANJUT: AKTIVASI ≤ 4 HARI KERJA ✓', 19.5, '#FFFFFF', archText10a, { weight: 700 });
  TX(0, 74, 'Dikunci bersama di konsol gerbang sebelum armada berangkat!', 14, '#FFD166', archText10a, { weight: 600 });
  const readyPill10a = G({ transform: 'translate(0, 122)', opacity: '0', 'data-self-tf': '1' }, preArch10a);
  R(-185, -20, 370, 40, '#178F68', 20, readyPill10a);
  TX(0, 6, 'SYARAT TERKUNCI • GERBANG SIAP DIBUKA ✓', 13.5, '#FFFFFF', readyPill10a, { weight: 700 });

  // Physical Dispatch Threshold Control Console Operated by Nadia & Raka on the Right (x=1595, y=808)
  // Screen mounted on raised stand (y=-258..-198) so Raka & Nadia's hands at y=-168 NEVER cover the text!
  const dispatchConsole10a = G({ transform: 'translate(1595, 808)', opacity: '0', 'data-self-tf': '1' }, actGate10a);
  LN('M -430 -150 L 0 -150', '#2ED598', 3.5, dispatchConsole10a, { 'stroke-dasharray': '10 6' });
  R(-95, -146, 190, 146, '#10254A', 14, dispatchConsole10a, { 'data-keep-facial-detail': '1', stroke: '#2796A3', 'stroke-width': '2.5' });
  R(-106, -158, 212, 18, KK.WOOD_WARM, 7, dispatchConsole10a);
  R(-10, -200, 20, 44, '#1B3F73', 4, dispatchConsole10a);
  R(-74, -258, 148, 58, '#0A1A36', 10, dispatchConsole10a, { 'data-keep-facial-detail': '1', stroke: '#5CE1E6', 'stroke-width': '2.5' });
  TX(0, -234, 'KUNCI AMBANG', 11.5, '#5CE1E6', dispatchConsole10a, { weight: 700 });
  const consoleLockTx10a = TX(0, -212, '≤ 4 HARI 🔒', 13.5, '#FFD166', dispatchConsole10a, { weight: 700 });
  TX(0, -82, 'KONSOL GERBANG', 12.5, '#FFD166', dispatchConsole10a, { weight: 700 });
  TX(0, -58, 'Uji Coba Lapangan', 11.5, '#BCEEFF', dispatchConsole10a, { weight: 500 });

  const tech10a  = mkDirActor(actGate10a, 168,  808, 0.78, 'teknisi', 1);
  const nadia10a = mkDirActor(actGate10a, 1465, 808, 0.76, 'nadia',   1);
  const raka10a  = mkDirActor(actGate10a, 1745, 808, 0.80, 'raka',    -1, { architect: true });

  // =========================================================================
  // ACT 10B (5.57..14.57s): 3 REAL-WORLD WORKPLACE/FIELD STATIONS — 3 DISIPLIN LAKUKAN (Note #15)
  // =========================================================================
  const actPillars10b = G({ opacity: '0' }, st.hero);

  function drawRealVignette10b(parent, idx) {
    // Positioned at x=88 (width 312 -> x=-68..+244) so it stays 100% clear of seated character head at x=-152 (x=-210..-94)!
    const vg = G({ transform: 'translate(88, 396)' }, parent);
    R(-156, -86, 312, 172, '#0A2229', 14, vg, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
    if (idx === 0) {
      TX(0, -58, '✗ BUKAN BELI ALAT → ✓ HASIL', 11.5, '#FFD166', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#0F3834', 10, vg);
      R(-44, -22, 88, 18, '#15254E', 5, vg);
      LN('M -30 -22 L -30 -34 M 30 -22 L 30 -34', '#5CE1E6', 2.5, vg);
      CI(-16, -13, 3, '#2ED598', vg); CI(0, -13, 3, '#2ED598', vg); CI(16, -13, 3, '#FFD166', vg);
      TX(0, 14, 'Aktivasi Wi-Fi: 6H → 3H ✓', 13, '#2ED598', vg, { weight: 700 });
      R(-138, 38, 276, 30, '#144B48', 15, vg);
      TX(0, 58, 'Pelanggan Aktif 3 Hari Kerja ✓', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else if (idx === 1) {
      TX(0, -58, 'REMBUK TIM TEKNIS LAPANGAN', 11.5, '#5CE1E6', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#0F2E4C', 10, vg);
      LN('M -104 6 L -42 -6 L 24 -18 L 96 -22', '#2ED598', 3.5, vg);
      CI(-104, 6, 4.5, '#FF9F1C', vg);
      CI(96, -22, 5.5, '#2ED598', vg);
      TX(0, 16, 'Target 6H → 3H Realistis ✓', 12.5, '#FFD166', vg, { weight: 700 });
      R(-138, 38, 276, 30, '#144B48', 15, vg);
      TX(0, 58, 'Disepakati Pelaksana & Fungsi ✓', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else {
      TX(0, -58, 'PISAHKAN 2 JALUR WEWENANG', 11.5, '#FFD166', vg, { weight: 700 });
      R(-138, -38, 130, 64, '#103B38', 10, vg);
      TX(-73, -14, '1. TIM ✓', 12, '#2ED598', vg, { weight: 700 });
      TX(-73, 10, 'Alur & Jadwal', 11, '#FFFFFF', vg, { weight: 600 });
      R(8, -38, 130, 64, '#3B2B14', 10, vg);
      TX(73, -14, '2. ATASAN 📋', 12, '#FFD166', vg, { weight: 700 });
      TX(73, 10, '+7J & Uji 2 Kota', 11, '#FFFFFF', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#144B48', 15, vg);
      TX(0, 58, 'Mandiri vs Izin Direksi Jelas ✓', 11.5, '#FFFFFF', vg, { weight: 700 });
    }
    return vg;
  }

  const doScenes = [
    { cx: 345,  t0: 5.85,  role: 'raka',    expr: 'proud',     col: '#2ED598', lbl: '1. Kebutuhan = Hasil',        sub: 'Tulis capaian kinerja, bukan alat' },
    { cx: 960,  t0: 8.85,  role: 'teknisi', expr: 'relieved',  col: '#2ED598', lbl: '2. Target Bersama Pelaksana', sub: 'Disepakati tim lapangan & fungsi' },
    { cx: 1575, t0: 11.10, role: 'nadia',   expr: 'warmSmile', col: '#2ED598', lbl: '3. Pisahkan Keputusan',       sub: 'Kendali sendiri vs konsultasi atasan' }
  ].map((dc, idx) => {
    const stationG = G({ transform: `translate(${dc.cx}, 0)`, opacity: '0', 'data-self-tf': '1' }, actPillars10b);
    R(-275, 230, 550, 535, '#0E3339', 18, stationG, { 'data-keep-facial-detail': '1', stroke: '#178F68', 'stroke-width': '2' });
    R(-275, 230, 550, 48, '#178F68', 14, stationG);
    TX(0, 260, 'DISIPLIN #0' + (idx + 1) + ' • LAKUKAN ✓', 15, '#FFD166', stationG, { weight: 700 });

    drawRealVignette10b(stationG, idx);

    const underDesk = G({}, stationG);
    const ch = mkDirActor(underDesk, -152, 675, 0.68, dc.role, 1, {
      seated: true,
      architect: dc.role === 'raka',
      glasses: dc.role === 'raka' || dc.role === 'nadia'
    });
    R(-252, 556, 504, 118, '#0B1A34', 10, stationG);
    R(-258, 548, 516, 15, '#C88D55', 7, stationG);
    // Concrete Real-World Desk Props in front of each character!
    if (idx === 0) {
      R(32, 514, 146, 34, '#F5EEDB', 6, stationG);
      TX(105, 536, 'KPI: 6H → 3H ✓', 12, '#15254E', stationG, { weight: 700 });
    } else if (idx === 1) {
      R(28, 516, 112, 32, '#15254E', 6, stationG, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2' });
      LN('M 46 516 L 46 496 M 120 516 L 120 496', '#5CE1E6', 3, stationG);
      CI(64, 532, 4, '#2ED598', stationG); CI(84, 532, 4, '#2ED598', stationG); CI(104, 532, 4, '#FFD166', stationG);
    } else {
      R(18, 518, 92, 30, '#178F68', 6, stationG);
      TX(64, 538, 'TIM ✓', 11.5, '#FFFFFF', stationG, { weight: 700 });
      R(120, 518, 102, 30, '#8C5A1B', 6, stationG);
      TX(171, 538, 'DIREKSI 📋', 11.5, '#FFD166', stationG, { weight: 700 });
    }

    R(-250, 685, 500, 64, '#178F68', 14, stationG);
    TX(0, 711, dc.lbl, 18.5, '#FFFFFF', stationG, { weight: 700 });
    TX(0, 735, dc.sub, 13.5, '#D4F5E9', stationG, { weight: 500 });

    return { dc, stationG, ch };
  });

  // =========================================================================
  // ACT 10C (14.57..22.80s): 3 REAL-WORLD FIELD TRAP VIGNETTES — 3 JEBAKAN HINDARI (Note #15)
  // =========================================================================
  const actTraps10c = G({ opacity: '0' }, st.hero);

  function drawRealVignette10c(parent, idx) {
    // Positioned at x=88 (width 312 -> x=-68..+244) so it stays 100% clear of seated character head at x=-152 (x=-210..-94)!
    const vg = G({ transform: 'translate(88, 396)' }, parent);
    R(-156, -86, 312, 172, '#260E21', 14, vg, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
    if (idx === 0) {
      TX(0, -58, 'INSTRUKSI SEPIHAK TANPA DIALOG !', 11.5, '#FF6B8B', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#3D1227', 10, vg);
      TX(0, -14, '"Pokoknya Target 1 Hari!"', 13, '#FFD166', vg, { weight: 700 });
      TX(0, 10, 'Alat & Teknisi Kewalahan ✗', 11.5, '#FFD6E0', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#6E1433', 15, vg);
      TX(0, 58, 'Ditolak Pelaksana Lapangan ✗', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else if (idx === 1) {
      TX(0, -58, 'KLAIM MULUK TANPA DATA UJI !', 11.5, '#FF6B8B', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#3D1227', 10, vg);
      TX(0, -14, 'Janji Laba +200% Tanpa Bukti ?', 12.5, '#FFD166', vg, { weight: 700 });
      TX(0, 10, 'Map Bukti Uji Coba: 0% Data ✗', 11.5, '#FFD6E0', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#6E1433', 15, vg);
      TX(0, 58, 'Hilang Kepercayaan Direksi ✗', 11.5, '#FFFFFF', vg, { weight: 700 });
    } else {
      TX(0, -58, 'GESER GAWANG USAI HASIL !', 11.5, '#FF6B8B', vg, { weight: 700 });
      R(-136, -38, 272, 64, '#3D1227', 10, vg);
      TX(0, -14, 'Hasil 5,5H → Ubah Syarat ≤ 6H ✗', 12.5, '#FFD166', vg, { weight: 700 });
      TX(0, 10, 'Menurunkan Standar Agar Lulus', 11.5, '#FFD6E0', vg, { weight: 600 });
      R(-138, 38, 276, 30, '#6E1433', 15, vg);
      TX(0, 58, 'Masalah Lapangan Tetap Gagal ✗', 11.5, '#FFFFFF', vg, { weight: 700 });
    }
    return vg;
  }

  const trapSpecs = [
    { cx: 345,  t0: 14.85, role: 'teknisi', p0: 'confused',      p1: 'shrugQuestion', ex0: 'worried',   ex1: 'stressed',  lbl: 'Target Dipatok Sepihak ✗',  sub: 'Tanpa dialog pelaksana lapangan' },
    { cx: 960,  t0: 16.62, role: 'nadia',   p0: 'shrugQuestion', p1: 'pointR',        ex0: 'skeptical', ex1: 'skeptical', lbl: 'Manfaat Melampaui Bukti ✗', sub: 'Klaim berlebih tanpa data uji' },
    { cx: 1575, t0: 19.10, role: 'raka',    p0: 'ponderChin',    p1: 'pointR',        ex0: 'impatient', ex1: 'complain',  lbl: 'Ubah Standar Usai Hasil ✗', sub: 'Menurunkan ambang agar lolos' }
  ].map((tr, idx) => {
    const stationG = G({ transform: `translate(${tr.cx}, 0)`, opacity: '0', 'data-self-tf': '1' }, actTraps10c);
    R(-275, 230, 550, 535, '#1F102B', 18, stationG, { 'data-keep-facial-detail': '1', stroke: '#6E1433', 'stroke-width': '2' });
    R(-275, 230, 550, 48, '#6E1433', 14, stationG);
    TX(0, 260, 'JEBAKAN #0' + (idx + 1) + ' • HINDARI ✗', 15, '#FFD166', stationG, { weight: 700 });

    drawRealVignette10c(stationG, idx);

    const underDesk = G({}, stationG);
    const ch = mkDirActor(underDesk, -152, 675, 0.68, tr.role, 1, {
      seated: true,
      architect: tr.role === 'raka',
      glasses: tr.role === 'raka' || tr.role === 'nadia'
    });
    R(-252, 556, 504, 118, '#140B29', 10, stationG);
    R(-258, 548, 516, 15, '#C88D55', 7, stationG);
    // Real-World Warning Desk Props on Each Trap Desk
    R(24, 516, 156, 32, '#4A152B', 6, stationG, { 'data-keep-facial-detail': '1', stroke: '#FF4D6D', 'stroke-width': '1.8' });
    TX(102, 537, idx === 0 ? 'BEBAN OVERLOAD !' : (idx === 1 ? 'DATA KOSONG !' : 'STANDAR DIGESER !'), 11.5, '#FFD166', stationG, { weight: 700 });

    R(-250, 685, 500, 64, '#6E1433', 14, stationG);
    TX(0, 711, tr.lbl, 18.5, '#FFFFFF', stationG, { weight: 700 });
    TX(0, 735, tr.sub, 13.5, '#F8C7D8', stationG, { weight: 500 });

    return { tr, stationG, ch, idx };
  });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo10b = easeInOutCubic(clamp01((lt - 5.30) / 0.52));
    const uTo10c = easeInOutCubic(clamp01((lt - 14.30) / 0.52));
    const opA = smoothUnderOp(uTo10b);
    const opB = uTo10b * smoothUnderOp(uTo10c);
    const opC = uTo10c;
    showAct(actGate10a, opA);
    showAct(actPillars10b, opB);
    showAct(actTraps10c, opC);

    if (opA > 0.004) {
      applyActCam(actGate10a, [
        [0.0,  940, 535, 1.00],
        [1.4,  960, 520, 1.02],
        [3.2,  990, 515, 1.05],
        [5.5,  960, 516, 1.02]
      ], lt, opA);

      // Service Van drives smoothly up to the Checkered Starting Line (x=640) and stops cleanly at x=455 (front bumper at 583, 100% clear of boomTag10a at x=604..726!)
      const uDrive = easeOutCubic(clamp01((lt - 0.15) / 2.25));
      const vanX = lerp(285, 455, uDrive);
      serviceVan.setAttribute('transform', `translate(${vanX.toFixed(2)}, 704)`);

      // Barrier Gate Boom Arm lowers & locks horizontally (0 deg) at lt = 2.40..2.95s when Raka & Nadia lock the threshold!
      const uLockGate = easeInOutCubic(clamp01((lt - 2.35) / 0.60));
      const boomDeg = lerp(-32, 0, uLockGate);
      gateBoomArm10a.setAttribute('transform', `translate(0, -82) rotate(${boomDeg.toFixed(2)})`);
      boomTag10a.setAttribute('opacity', easeOutCubic(clamp01((lt - 2.65) / 0.30)).toFixed(3));
      gateBeacon10a.setAttribute('fill', uLockGate > 0.7 ? '#2ED598' : '#FF9F1C');
      consoleLockTx10a.setAttribute('fill', uLockGate > 0.7 ? '#2ED598' : '#FFD166');
      popCardUniform(dispatchConsole10a, 1595, 808, lt, 0.85, 0.40, 0.0);

      popCardUniform(preArch10a, 1095, 462, lt, 1.25, 0.46, 0.0);
      popCardUniform(archSeal10a, 88, -6, lt, 2.65, 0.42, 0.0);
      archText10a.setAttribute('opacity', easeOutCubic(clamp01((lt - 2.80) / 0.35)).toFixed(3));
      popCardUniform(readyPill10a, 0, 122, lt, 3.95, 0.40, 0.0);

      actDirChar(tech10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'checkWatch' },
        { t: S + 2.5, dur: 0.95, pose: 'pointR' },
        { t: S + 3.8, dur: 0.95, pose: 'presentRight' }
      ], [
        { t: S + 0.3, expr: 'focused' },
        { t: S + 2.7, dur: 0.70, expr: 'relieved' }
      ], { posture: 'nod' });
      actDirChar(raka10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentLeft' },
        { t: S + 2.4, dur: 0.95, pose: 'pointL' },
        { t: S + 3.9, dur: 0.95, pose: 'confidentChest' }
      ], 'proud', { isSpeaking: lt >= 0.75 && lt <= 5.20, posture: 'leanIn' });
      actDirChar(nadia10a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentRight' },
        { t: S + 2.3, dur: 0.95, pose: 'pointR' },
        { t: S + 3.8, dur: 0.95, pose: 'presentLeft' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      // Smooth Camera Focus Drift across the 3 Real-World Discipline Stations (Zero edge clipping!)
      applyActCam(actPillars10b, [
        [5.30,  960,  520, 1.00],
        [6.30,  925,  515, 1.03],
        [8.40,  925,  515, 1.03],
        [9.35,  960,  515, 1.04],
        [10.85, 960,  515, 1.04],
        [11.65, 995,  515, 1.03],
        [13.45, 995,  515, 1.03],
        [14.35, 960,  515, 1.02]
      ], lt, opB);
      doScenes.forEach(({ dc, stationG, ch }) => {
        popCardUniform(stationG, dc.cx, 0, lt, dc.t0, 0.44, 0.0);
        actDirChar(ch, t, S, [
          { t: S + 5.6,         dur: 0,    pose: 'typingSeated' },
          { t: S + dc.t0 + 0.4, dur: 0.95, pose: 'pointR' },
          { t: S + dc.t0 + 1.5, dur: 0.95, pose: 'nodApproveSeated' }
        ], dc.expr, { isSpeaking: dc.role === 'raka' && lt >= 5.57 && lt <= 13.50, posture: 'leanIn' });
      });
    }

    if (opC > 0.004) {
      // Smooth Camera Focus Drift across the 3 Real-World Trap Stations (Zero edge clipping!)
      applyActCam(actTraps10c, [
        [14.30, 960,  520, 1.00],
        [15.25, 925,  515, 1.03],
        [16.40, 925,  515, 1.03],
        [17.15, 960,  515, 1.04],
        [18.85, 960,  515, 1.04],
        [19.65, 995,  515, 1.03],
        [21.65, 995,  515, 1.03],
        [22.65, 960,  515, 1.02]
      ], lt, opC);
      trapSpecs.forEach(({ tr, stationG, ch, idx }) => {
        popCardUniform(stationG, tr.cx, 0, lt, tr.t0, 0.44, 0.0);
        actDirChar(ch, t, S, [
          { t: S + 14.6,        dur: 0,    pose: tr.p0 },
          { t: S + tr.t0 + 0.7, dur: 0.95, pose: tr.p1 }
        ], [
          { t: S + 14.6,        expr: tr.ex0 },
          { t: S + tr.t0 + 0.4, dur: 0.70, expr: tr.ex1 }
        ], { isSpeaking: tr.role === 'raka' && lt >= 14.77 && lt <= 21.40, sweat: idx === 0 ? 0.65 : 0.30, posture: 'slump' });
      });
    }
  });
})();

/* ============================================================================
   SLOT 10 · B11 (23.900s) — 6 KENDALA UMUM & SOLUSI PRAKTIS LAPANGAN (Note #15)
============================================================================ */
(function buildB11() {
  const S = 10 * SLOT_STRIDE;
  const st = createStage('b11_enam_kendala_solusi', S, S + 43, 'dark');
  buildKokBisaWorld(st, 'observatory', { floorY: 814, widthSpan: 4200 });

  const hudDots11 = G({ transform: 'translate(960, 108)' }, st.ui);
  const dots11 = [0, 1, 2, 3, 4, 5].map((i) => {
    const bx = -225 + i * 90;
    if (i < 5) LN(`M ${bx + 18} 0 L ${bx + 72} 0`, '#27467A', 3, hudDots11);
    const c = CI(bx, 0, 15, '#15254E', hudDots11);
    TX(bx, 5, String(i + 1), 12.5, '#FFFFFF', hudDots11, { weight: 700 });
    return c;
  });

  const strip11 = G({}, st.hero);

  // Note #15: Real-World Problem -> Field Solution Visual Vignettes for All 6 Obstacles (#01..#06)
  function drawRealProblemVignette11(parent, idx) {
    R(-156, -78, 312, 156, '#361226', 14, parent, { 'data-keep-facial-detail': '1', stroke: '#FF6B8B', 'stroke-width': '2' });
    if (idx === 0) {
      TX(0, -50, 'PROPOSAL BELI ALAT ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      TX(0, -8, '"Beli Aplikasi CRM Baru"', 13, '#FFD166', parent, { weight: 700 });
      TX(0, 12, 'Dampak ke Pelanggan: ?', 11.5, '#FFD6E0', parent, { weight: 500 });
      TX(0, 52, 'Solusi Terselubung Tanpa Hasil', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 1) {
      TX(0, -50, 'INSTRUKSI TANPA DIALOG ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      TX(0, -8, 'Target Turun dari Atas !', 13, '#FFD166', parent, { weight: 700 });
      TX(0, 12, 'Kapasitas Tim Teknis Diabaikan', 11.5, '#FFD6E0', parent, { weight: 500 });
      TX(0, 52, 'Pelaksana Lapangan Menolak', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 2) {
      TX(0, -50, 'TARIK-MENARIK DIVISI ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-132, -28, 118, 48, '#4E182E', 8, parent);
      TX(-73, -8, 'PENJUALAN', 11, '#FFD166', parent, { weight: 700 });
      TX(-73, 10, 'Janji 1 Hari', 11, '#FFFFFF', parent, { weight: 600 });
      TX(0, -4, '⚡', 18, '#FF4D6D', parent, { weight: 700 });
      R(14, -28, 118, 48, '#4E182E', 8, parent);
      TX(73, -8, 'OPERASI', 11, '#5CE1E6', parent, { weight: 700 });
      TX(73, 10, 'Butuh 6 Hari', 11, '#FFFFFF', parent, { weight: 600 });
      TX(0, 52, 'Jadwal & Sasaran Saling Bentrok', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 3) {
      TX(0, -50, 'GRAFIK TANPA BUKTI UJI ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      LN('M -96 10 L -32 4 L 36 -22 L 96 -26', '#FF4D6D', 4, parent, { 'stroke-dasharray': '6 4' });
      TX(0, 0, 'Klaim Laba +200% Tanpa Data ?', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 52, 'Dianggap Muluk oleh Direksi', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else if (idx === 4) {
      TX(0, -50, 'UJI COBA 1 AREA MUDAH ✗', 12, '#FF6B8B', parent, { weight: 700 });
      R(-124, -30, 248, 52, '#220A18', 8, parent);
      TX(0, -8, 'Hanya Diuji di 1 Kota Sepi', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 12, 'Gagal Saat Masuk Area Bisnis Padat', 11, '#FFD6E0', parent, { weight: 500 });
      TX(0, 52, 'Sampel Uji Tidak Mewakili Lapangan', 11.5, '#FF9EBB', parent, { weight: 600 });
    } else {
      TX(0, -50, 'LAPORAN TEBAL 25 HALAMAN ✗', 12, '#FF6B8B', parent, { weight: 700 });
      [-18, -10, -2, 6].forEach((by, bi) => {
        R(-104 + bi * 4, by - 10, 208, 12, bi % 2 === 0 ? '#5E1932' : '#7A2442', 3, parent);
      });
      TX(0, 32, 'Inti Keputusan Tenggelam', 12, '#FFD166', parent, { weight: 700 });
      TX(0, 54, 'Pimpinan Sulit Mengambil Keputusan', 11.5, '#FF9EBB', parent, { weight: 600 });
    }
  }

  function drawRealFixVignette11(parent, idx) {
    R(-156, -78, 312, 156, '#0E3834', 14, parent, { 'data-keep-facial-detail': '1', stroke: '#2ED598', 'stroke-width': '2.2' });
    if (idx === 0) {
      TX(0, -50, 'SASARAN HASIL KINERJA ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-128, -30, 256, 54, '#092424', 8, parent);
      TX(0, -9, 'Aktivasi Wi-Fi: 6 Hari → 3 Hari ✓', 13, '#FFD166', parent, { weight: 700 });
      TX(0, 13, 'Ukuran Keberhasilan Pelanggan Nyata', 11.5, '#BCEEFF', parent, { weight: 600 });
      TX(0, 52, 'Fokus pada Dampak Terukur ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 1) {
      TX(0, -50, 'REMBUK TIM LAPANGAN ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-128, -30, 256, 54, '#092424', 8, parent);
      TX(0, -9, 'Tim Teknis + Perencana Sepakat', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 13, 'Target 3 Hari + +7 Jam Latih ✓', 12, '#FFFFFF', parent, { weight: 600 });
      TX(0, 52, 'Pelaksana Mendukung Penuh ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 2) {
      TX(0, -50, 'MEJA PENYELARASAN 3 FUNGSI ✓', 12, '#2ED598', parent, { weight: 700 });
      [-86, 0, 86].forEach((cx, ci) => {
        R(cx - 40, -28, 80, 46, '#144B48', 8, parent);
        TX(cx, -8, ['SALES', 'OPS', 'FIN'][ci], 11, '#FFD166', parent, { weight: 700 });
        TX(cx, 10, 'Selaras ✓', 10.5, '#FFFFFF', parent, { weight: 600 });
      });
      TX(0, 52, 'Satu Jadwal & Satu Target Bersama ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 3) {
      TX(0, -50, 'DATA TERUJI UJI COBA ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-128, -30, 256, 54, '#092424', 8, parent);
      TX(0, -9, 'Bukti Pilot: -50% Waktu Tunggu', 12.5, '#FFD166', parent, { weight: 700 });
      TX(0, 13, 'Catatan Garis Dasar 6H → 3H Valid', 11.5, '#BCEEFF', parent, { weight: 600 });
      TX(0, 52, 'Kredibel di Hadapan Direksi ✓', 12, '#2ED598', parent, { weight: 700 });
    } else if (idx === 4) {
      TX(0, -50, '2 AREA UJI BERAGAM ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-132, -28, 122, 48, '#123D42', 8, parent);
      TX(-71, -8, 'KOTA A • BISNIS', 10.5, '#5CE1E6', parent, { weight: 700 });
      TX(-71, 10, 'Trafik Padat ✓', 10.5, '#FFFFFF', parent, { weight: 600 });
      R(10, -28, 122, 48, '#123D42', 8, parent);
      TX(71, -8, 'KOTA B • RUMAH', 10.5, '#FFD166', parent, { weight: 700 });
      TX(71, 10, 'Area Hunian ✓', 10.5, '#FFFFFF', parent, { weight: 600 });
      TX(0, 52, 'Siap Diperluas ke Seluruh Area ✓', 12, '#2ED598', parent, { weight: 700 });
    } else {
      TX(0, -50, '1 HALAMAN INTI + LAMPIRAN ✓', 12, '#2ED598', parent, { weight: 700 });
      R(-132, -28, 132, 50, '#FAF3E3', 8, parent);
      TX(-66, -8, '1 HALAMAN INTI', 11, '#15254E', parent, { weight: 700 });
      TX(-66, 10, '8 Bagian Utama ✓', 10.5, '#178F68', parent, { weight: 700 });
      R(12, -28, 120, 50, '#14385C', 8, parent);
      TX(72, -8, 'MAP LAMPIRAN', 11, '#FFD166', parent, { weight: 700 });
      TX(72, 10, 'Data Teknis 📋', 10.5, '#BCEEFF', parent, { weight: 600 });
      TX(0, 52, 'Ringkas & Langsung Diputuskan ✓', 12, '#2ED598', parent, { weight: 700 });
    }
  }

  const specs11 = [
    { idx: 0, bx: 0,    cx: 345,  num: '01', role: 'raka',    tProb: 1.78,  tFix: 4.19,  pPose: 'ponderChin',    pExpr: 'curious',   fExpr: 'proud',     prob: 'Terdengar Beli Alat',        fix: 'Tulis Sebagai Hasil Kinerja ✓' },
    { idx: 1, bx: 0,    cx: 960,  num: '02', role: 'teknisi', tProb: 5.88,  tFix: 6.55,  pPose: 'confused',      pExpr: 'stressed',  fExpr: 'relieved',  prob: 'Target Ditolak Lapangan',    fix: 'Libatkan Pelaksana Sejak Awal ✓' },
    { idx: 2, bx: 0,    cx: 1575, num: '03', role: 'nadia',   tProb: 8.32,  tFix: 9.94,  pPose: 'shrugQuestion', pExpr: 'worried',   fExpr: 'warmSmile', prob: 'Target Bentrok Antarfungsi', fix: 'Adakan Meja Penyelarasan ✓' },
    { idx: 3, bx: 2040, cx: 345,  num: '04', role: 'boss_m',  tProb: 11.90, tFix: 13.31, pPose: 'ponderChin',    pExpr: 'skeptical', fExpr: 'proud',     prob: 'Manfaat Dianggap Muluk',     fix: 'Pakai Angka Teruji Bukti ✓' },
    { idx: 4, bx: 2040, cx: 960,  num: '05', role: 'sales',   tProb: 15.41, tFix: 17.28, pPose: 'confused',      pExpr: 'impatient', fExpr: 'relieved',  prob: 'Uji Coba Gagal Diperluas',   fix: 'Pilih Area Uji yang Beragam ✓' },
    { idx: 5, bx: 2040, cx: 1575, num: '06', role: 'raka',    tProb: 19.46, tFix: 20.79, pPose: 'shrugQuestion', pExpr: 'stressed',  fExpr: 'proud',     prob: 'Melebihi Satu Halaman',      fix: 'Pindahkan Rincian ke Lampiran ✓' }
  ];

  const cards11 = specs11.map((sp) => {
    const ox = sp.bx + sp.cx;
    const host = G({ opacity: '1' }, strip11);
    const bgCard = R(ox - 275, 200, 550, 565, '#1F102B', 18, host);
    const topBar = R(ox - 275, 200, 550, 50, '#6E1433', 14, host);
    TX(ox - 175, 231, 'KENDALA #' + sp.num, 15, '#FFD166', host, { weight: 700 });
    const stChip = G({ transform: `translate(${ox + 172}, 225)` }, host);
    const stRect = R(-84, -15, 168, 30, '#3D0F24', 15, stChip);
    const stTx   = TX(0, 5, 'KENDALA !', 11.5, '#FFD6E0', stChip, { weight: 700 });

    const propProbG = G({ transform: `translate(${ox + 88}, 362)` }, host);
    drawRealProblemVignette11(propProbG, sp.idx);

    const propFixG = G({ transform: `translate(${ox + 88}, 362)`, opacity: '0' }, host);
    drawRealFixVignette11(propFixG, sp.idx);

    const underDesk = G({}, host);
    const ch = mkDirActor(underDesk, ox - 148, 650, 0.70, sp.role, 1, {
      seated: true,
      architect: sp.role === 'raka',
      glasses: sp.role === 'raka' || sp.role === 'nadia'
    });
    CI(ox - 215, 521, 10, '#F7B731', host);
    R(ox + 25, 510, 96, 18, '#1E3563', 5, host);
    R(ox - 252, 536, 504, 116, '#0B1A34', 10, host);
    R(ox - 258, 528, 516, 15, '#C88D55', 7, host);

    const probBanner = G({ transform: `translate(${ox}, 704)` }, host);
    R(-250, -39, 500, 78, '#6E1433', 14, probBanner);
    TX(0, -8, sp.prob, 18, '#FFFFFF', probBanner, { weight: 700 });
    TX(0, 20, 'Menghambat persetujuan & eksekusi lapangan', 13.5, '#F8C7D8', probBanner, { weight: 500 });

    const fixBanner = G({ transform: `translate(${ox}, 704)`, opacity: '0' }, host);
    R(-250, -39, 500, 78, '#178F68', 14, fixBanner);
    TX(0, -8, sp.fix, 18, '#FFFFFF', fixBanner, { weight: 700 });
    TX(0, 20, 'Solusi praktis diterapkan nyata di lapangan ✓', 13.5, '#D4F5E9', fixBanner, { weight: 500 });

    return { sp, ox, host, bgCard, topBar, stRect, stTx, propProbG, propFixG, ch, probBanner, fixBanner };
  });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const slideU = easeInOutCubic(clamp01((lt - 10.90) / 0.88));

    // Smooth Camera Focus Movement Following Active Card #01 -> #02 -> #03 (Page 1) and #04 -> #05 -> #06 (Page 2) with Zero Edge Clipping!
    const camKfs11 = [
      [0.00,  960,  535, 1.00],
      [1.70,  932,  530, 1.02],
      [4.95,  932,  530, 1.02],
      [5.75,  960,  528, 1.03],
      [7.75,  960,  528, 1.03],
      [8.45,  988,  530, 1.02],
      [10.55, 988,  530, 1.02],
      [11.35, 960,  535, 1.00],
      [12.00, 932,  530, 1.02],
      [14.70, 932,  530, 1.02],
      [15.45, 960,  528, 1.03],
      [18.60, 960,  528, 1.03],
      [19.45, 988,  530, 1.02],
      [22.40, 988,  530, 1.02],
      [23.50, 960,  532, 1.01]
    ];
    const cm11 = evalActCam(camKfs11, lt);
    const pageShiftX = -2040 * slideU;
    strip11.setAttribute(
      'transform',
      `translate(960, 540) scale(${cm11.z.toFixed(4)}) translate(${(-cm11.cx + pageShiftX).toFixed(2)}, ${(-cm11.cy).toFixed(2)})`
    );

    cards11.forEach((c, i) => {
      const { sp, ox, host, bgCard, topBar, stRect, stTx, propProbG, propFixG, ch, probBanner, fixBanner } = c;

      if (sp.bx === 0 && slideU > 0.01) {
        const visOp = clamp01(1.0 - slideU * 3.4);
        host.setAttribute('opacity', visOp.toFixed(3));
        host.style.display = visOp <= 0.008 ? 'none' : 'block';
      } else if (sp.bx > 0 && slideU < 0.99) {
        const visOp = clamp01((slideU - 0.70) * 3.4);
        host.setAttribute('opacity', visOp.toFixed(3));
        host.style.display = visOp <= 0.008 ? 'none' : 'block';
      } else {
        host.setAttribute('opacity', '1');
        host.style.display = 'block';
      }

      const probInU = easeOutCubic(clamp01((lt - 0.65) / 0.30));
      const fixU = easeInOutCubic(clamp01((lt - sp.tFix) / 0.60));
      const solved = fixU > 0.5;
      const outOp = clamp01(1.0 - fixU * 2.28);
      const inOp  = clamp01((fixU - 0.52) * 2.10);

      propProbG.setAttribute('opacity', (probInU * outOp).toFixed(3));
      propProbG.setAttribute('transform', `translate(${ox + 88}, 362) scale(${(1 - fixU * 0.18).toFixed(4)})`);
      propFixG.setAttribute('opacity', inOp.toFixed(3));
      propFixG.setAttribute('transform', `translate(${ox + 88}, 362) scale(${lerp(0.75, 1.0, backOutC(inOp, 1.22)).toFixed(4)})`);

      probBanner.setAttribute('opacity', (probInU * outOp).toFixed(3));
      fixBanner.setAttribute('opacity', inOp.toFixed(3));
      bgCard.setAttribute('fill', kkLerpColor('#1F102B', '#0E3339', fixU));
      topBar.setAttribute('fill', kkLerpColor('#6E1433', '#178F68', fixU));
      stRect.setAttribute('fill', kkLerpColor('#3D0F24', '#0D4A38', fixU));
      stTx.textContent = solved ? 'TERATASI ✓' : 'KENDALA !';
      stTx.setAttribute('fill', kkLerpColor('#FFD6E0', '#FFD166', fixU));

      if (dots11[i]) {
        const probU = clamp01((lt - sp.tProb) / 0.32);
        const dotBase = probU > 0 ? kkLerpColor('#15254E', '#FF6B8B', probU) : '#15254E';
        dots11[i].setAttribute('fill', fixU > 0 ? kkLerpColor('#FF6B8B', '#2ED598', fixU) : dotBase);
      }

      const spkRaka11 = sp.role === 'raka' && (
        (sp.idx === 0 && lt >= 0.88 && lt <= 5.65) ||
        (sp.idx === 5 && lt >= 19.40 && lt <= 22.40)
      );
      const sweatFade = clamp01((lt - sp.tProb) / 0.45) * (1 - fixU) * 0.70;

      actDirChar(ch, t, S, [
        { t: S + sp.tProb - 0.2, dur: 0,    pose: sp.pPose },
        { t: S + sp.tFix - 0.3,  dur: 0.98, pose: 'pointR' },
        { t: S + sp.tFix + 0.7,  dur: 1.02, pose: 'presentRight' }
      ], [
        { t: S + 0.0,           expr: sp.pExpr },
        { t: S + sp.tFix - 0.1, dur: 0.70, expr: sp.fExpr }
      ], { isSpeaking: spkRaka11, sweat: sweatFade, posture: solved ? 'nod' : undefined });
    });
  });
})();

/* ============================================================================
   SLOT 11 · B12 (16.733s) — GRANDE FINALE PENUTUP TC-002:
   - Act 12a (0.00..8.12s): 6 Architectural Layers Building 1 Complete Performance Home (0.64s..6.85s)
     scaled grandly above sharp mkDirActor Raka (x=148, sc=0.72) & Nadia (x=1772, sc=0.70), followed by
     a natural narration breathing pause before the closing farewell.
   - Act 12b (8.12..16.733s):
     * Shot 1 (8.12..9.95s, during narration pause): Medium Shot (MS) on Tukang Bakso & Character Buying Bakso
       as seller actively hands a steaming bowl of bakso across the counter to the buyer.
     * Shot 2 (9.95..11.45s): Camera Track-Out (Dolly Out backward) + Optical Depth-of-Field Rack Focus shifting
       from the night neighborhood background to the 4 foreground NusaNet characters walking slowly while waving.
     * "Sampai Jumpa!" Slide-Wipe Reveal from Behind Background Houses (11.20..16.733s, synced to VO @ 11.584s):
       Emerges upward from behind the pitched roofs of the background houses with a bottom slide-wipe text animation.
============================================================================ */
(function buildB12() {
  const S = 11 * SLOT_STRIDE;
  const st = createStage('b12_kota_cahaya_dan_penutup', S, S + 44, 'dark');
  buildKokBisaWorld(st, 'golden_finale', { floorY: 808, widthSpan: 2400 });

  const defs = document.getElementById('masterDefs');
  let bgRackBlurEl = null;
  let fgRackBlurEl = null;
  let byeWipeRectEl = null;
  if (defs) {
    const fBg = N('filter', {
      id: 'lu3B12BgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    bgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fBg);

    const fFg = N('filter', {
      id: 'lu3B12FgRackFilter', x: '-20%', y: '-20%', width: '140%', height: '140%',
      'color-interpolation-filters': 'sRGB'
    }, defs);
    fgRackBlurEl = N('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: '0' }, fFg);

    // Exact Roofline Horizon <clipPath> so "Sampai Jumpa!" literally emerges from behind the background houses!
    const cpBehindHouses = N('clipPath', { id: 'lu3B12BehindHousesClip' }, defs);
    N('path', {
      d: 'M -200 -220 L 2120 -220 L 2120 212 L 1785 212 L 1645 199 L 1505 212 L 1328 212 L 1188 199 L 1048 212 L 872 212 L 732 199 L 592 212 L 415 212 L 275 199 L 135 212 L -200 212 Z'
    }, cpBehindHouses);

    // Bottom-Up Slide-Wipe <clipPath> for the "Sampai Jumpa!" typography
    const cpTextWipe = N('clipPath', { id: 'lu3B12TextBottomWipeClip' }, defs);
    byeWipeRectEl = N('rect', {
      id: 'lu3B12TextWipeRect', x: '-340', y: '48', width: '680', height: '0'
    }, cpTextWipe);
  }

  // ==========================================================================
  // ACT 12A (0.00..8.12s): 6 ARCHITECTURAL LAYERS ASSEMBLING 1 COMPLETE HOME
  // ==========================================================================
  const actBloom = G({}, st.hero);
  drawAppleKeynoteText(st.ui, 960, 78, {
    align: 'center', variant: 'riseBlur',
    title: 'Enam Langkah Membangun Rumah Kinerja yang Utuh',
    titleSize: 27, highlights: ['Enam', 'Langkah', 'Rumah', 'Kinerja', 'Utuh'],
    tIn: wordLt('B12', 'enam', 0.55), tOut: wordLt('B12', 'utuh', 4.10)
  }, S);

  const plotBase = G({ 'data-bg-fixed': '1' }, actBloom);
  PA('M 265 738 L 1655 738 L 1735 782 L 185 782 Z', '#1D5E53', plotBase);
  PA('M 265 738 L 1655 738', 'none', plotBase, { stroke: '#2ED598', 'stroke-width': '3.5', opacity: '0.78' });
  PA('M 895 738 L 1025 738 L 1055 782 L 865 782 Z', '#CBD8E6', plotBase);

  const houseScaleWrap = G({ transform: 'translate(960, 738) scale(1.15)' }, actBloom);
  const houseRoot = G({}, houseScaleWrap);

  // LAYER 1: Solid Stone Plinth & Reinforced Concrete Slab Foundation
  const layer1G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-290, -38, 580, 38, '#536B88', 8, layer1G);
  R(-298, -46, 596, 12, '#8CA6C4', 5, layer1G);
  [-220, -110, 0, 110, 220].forEach((sx) => LN(`M ${sx} -34 L ${sx} -4`, '#3D526B', 2.5, layer1G));

  // LAYER 2: Timber Deck & 4 Structural Columns
  const layer2G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-276, -58, 552, 14, '#C98A55', 4, layer2G);
  [-248, -96, 96, 248].forEach((px) => {
    R(px - 11, -212, 22, 154, '#DCE8F5', 4, layer2G);
    R(px - 15, -216, 30, 8, '#9FB7D1', 3, layer2G);
  });
  R(-264, -220, 528, 12, '#7B96B5', 4, layer2G);

  // LAYER 3: Warm Cream Masonry Facade Walls & Lit Panoramic Windows
  const layer3G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-242, -208, 484, 150, '#FFF8EB', 4, layer3G);
  R(88,   -208, 154, 150, '#F0E2CA', 2, layer3G);
  [[-198, -178, 92, 76], [116, -178, 94, 76]].forEach(([wx, wy, ww, wh]) => {
    R(wx - 5, wy - 5, ww + 10, wh + 10, '#1B355E', 6, layer3G);
    R(wx, wy, ww, wh, '#FFE294', 4, layer3G);
    LN(`M ${wx + ww/2} ${wy} L ${wx + ww/2} ${wy + wh} M ${wx} ${wy + wh/2} L ${wx + ww} ${wy + wh/2}`, '#1B355E', 3, layer3G);
    R(wx - 8, wy + wh + 3, ww + 16, 7, '#C98A55', 3, layer3G);
  });

  // LAYER 4: Teak Double Entrance Door, Cantilevered Porch Canopy, & Front Shrubs
  const layer4G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-58, -176, 116, 118, '#7A4622', 6, layer4G);
  R(-50, -168, 46, 110, '#9E5E2E', 4, layer4G);
  R(4,   -168, 46, 110, '#9E5E2E', 4, layer4G);
  CI(-10, -112, 4, '#FFD166', layer4G);
  CI(10,  -112, 4, '#FFD166', layer4G);
  R(-88, -194, 176, 16, '#1D4E6B', 6, layer4G);
  R(-88, -194, 176, 5, '#5CE1E6', 2.5, layer4G);
  [[-268, -46], [-234, -44], [234, -44], [268, -46]].forEach(([bx, by], bi) => {
    CI(bx, by - 12, bi % 2 === 0 ? 22 : 18, bi % 2 === 0 ? '#178F68' : '#2ED598', layer4G);
  });
  R(-68, -46, 136, 12, '#B6C7D9', 4, layer4G);
  R(-78, -34, 156, 12, '#9EB3CA', 4, layer4G);

  // LAYER 5: Second-Story Mezzanine Walls, Upper Windows, & Glass Balcony
  const layer5G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(-216, -334, 432, 116, '#FFFDF7', 4, layer5G);
  R(68,   -334, 148, 116, '#F4E8D4', 2, layer5G);
  [[-168, -308, 86, 62], [-28, -308, 72, 62], [102, -308, 80, 62]].forEach(([wx, wy, ww, wh], wi) => {
    R(wx - 4, wy - 4, ww + 8, wh + 8, '#1B355E', 5, layer5G);
    R(wx, wy, ww, wh, wi === 1 ? '#8CE8FA' : '#FFE294', 3, layer5G);
    LN(`M ${wx + ww/2} ${wy} L ${wx + ww/2} ${wy + wh}`, '#1B355E', 2.6, layer5G);
  });
  R(-232, -248, 464, 24, 'rgba(124, 232, 255, 0.28)', 4, layer5G);
  LN('M -232 -248 L 232 -248', '#DCE8F5', 4, layer5G);
  [-230, -115, 0, 115, 230].forEach((rx) => LN(`M ${rx} -248 L ${rx} -222`, '#DCE8F5', 3, layer5G));

  // LAYER 6: Complete Pitched Gable Roof & Dormer Skylight
  const layer6G = G({ opacity: '0', 'data-self-tf': '1' }, houseRoot);
  R(132, -432, 34, 68, '#8A5630', 4, layer6G);
  R(126, -438, 46, 10, '#DCE8F5', 3, layer6G);
  PA('M -258 -330 L 0 -452 L 258 -330 Z', '#178F68', layer6G);
  PA('M -258 -330 L 0 -452 L 18 -330 Z', '#2ED598', layer6G);
  PA('M -266 -326 L 0 -454 L 266 -326', 'none', layer6G, { stroke: '#FFD166', 'stroke-width': '7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  PA('M -52 -346 L 0 -386 L 52 -346 Z', '#FFFDF7', layer6G);
  CI(0, -360, 13, '#FFE294', layer6G, { stroke: '#1B355E', 'stroke-width': '3.5' });

  const crownHouse12a = G({ transform: 'translate(960, 168)', opacity: '0', 'data-self-tf': '1' }, actBloom);
  R(-195, -26, 390, 52, '#178F68', 26, crownHouse12a);
  TX(0, 6, 'RUMAH KINERJA TERBANGUN UTUH ✓', 15, '#FFD166', crownHouse12a, { weight: 700 });

  const houseLayerSpecs = [
    { side: 'L', cx: 382,  cy: 678, col: '#2ED598', t0: 0.64, gEl: layer1G, riseY:  24, lbl: '1. Tulis Sebagai Hasil',  sub: 'Pondasi Sasaran' },
    { side: 'R', cx: 1538, cy: 616, col: '#5CE1E6', t0: 1.95, gEl: layer2G, riseY:  28, lbl: '2. Sepakati Target',      sub: 'Tiang & Lantai' },
    { side: 'L', cx: 382,  cy: 550, col: '#FFD166', t0: 2.86, gEl: layer3G, riseY:  24, lbl: '3. Timbang dengan Jujur', sub: 'Dinding & Jendela' },
    { side: 'R', cx: 1538, cy: 488, col: '#2ED598', t0: 4.32, gEl: layer4G, riseY:  20, lbl: '4. Uji Terkendali',       sub: 'Pintu & Teras' },
    { side: 'L', cx: 382,  cy: 422, col: '#FFD166', t0: 5.03, gEl: layer5G, riseY:  26, lbl: '5. Rangkum 1 Halaman',    sub: 'Lantai Atas' },
    { side: 'R', cx: 1538, cy: 360, col: '#5CE1E6', t0: 5.88, gEl: layer6G, riseY: -26, lbl: '6. Tinjau Berkala',       sub: 'Atap Pelindung' }
  ].map((ls) => {
    const badge = G({ transform: `translate(${ls.cx}, ${ls.cy})`, opacity: '0', 'data-self-tf': '1' }, actBloom);
    R(-154, -28, 308, 56, '#14264F', 16, badge);
    TX(0, -3, ls.lbl, 14.5, '#FFFFFF', badge, { weight: 700 });
    TX(0, 17, ls.sub, 11.5, ls.col, badge, { weight: 600 });
    return { ls, badge };
  });

  const raka12a  = mkDirActor(actBloom, 148,  808, 0.72, 'raka', 1, { architect: true });
  const nadia12a = mkDirActor(actBloom, 1772, 808, 0.70, 'nadia', -1);

  // ==========================================================================
  // ACT 12B (8.12..16.733s): LIVELY NIGHT NEIGHBORHOOD OUTRO WITH DOF RACK FOCUS!
  // ==========================================================================
  const actFinale = G({ opacity: '0' }, st.hero);

  // PLANE 1: BACKGROUND & MIDGROUND NIGHT NEIGHBORHOOD LIFE (Receives Dynamic Rack Focus Blur!)
  const bgNightLifeG = G(defs ? { filter: 'url(#lu3B12BgRackFilter)' } : {}, actFinale);
  const estateBg = G({ 'data-bg-fixed': '1' }, bgNightLifeG);

  R(-360, -240, 2640, 900, 'url(#lu3SkyGoldenFinale)', 0, estateBg);
  EL(960, 500, 1080, 360, 'url(#kkHaloGold)', estateBg, { opacity: '0.62' });
  CI(1380, 236, 136, 'url(#kkHaloGold)', estateBg, { opacity: '0.68' });
  CI(1380, 236, 52, '#FFE8A3', estateBg, { opacity: '0.92' });
  PA('M -320 660 Q 280 500 920 602 Q 1520 495 2240 660 Z', '#153F4B', estateBg, { opacity: '0.82' });
  R(-320, 628, 2560, 22, '#154640', 0, estateBg);
  R(-320, 646, 2560, 18, '#294D73', 0, estateBg);
  R(-320, 664, 2560, 82, '#0F203C', 0, estateBg);
  LN('M -280 704 L 2200 704', 'rgba(255, 225, 148, 0.38)', 3.2, estateBg, { 'stroke-dasharray': '22 18' });

  const winSilhouetteActors = [];

  function drawGrandNightHouseWithSilhouettes(parent, cx, groundY, sc, cfg) {
    const hg = G({ transform: `translate(${cx}, ${groundY}) scale(${sc})` }, parent);
    R(-136, -32, 272, 6, '#23486E', 3, hg, { opacity: '0.85' });
    for (let fx = -132; fx <= 132; fx += 24) R(fx - 2.5, -38, 5, 38, '#1B3958', 2, hg, { opacity: '0.85' });
    R(-122, -14, 244, 14, '#365173', 3, hg);
    R(-114, -128, 228, 114, cfg.wall, 4, hg);
    R(26,   -128, 88,  114, cfg.wallShade, 2, hg);

    function drawLitWindowWithWorker(wx, wy, ww, wh, workerMode, phOff) {
      R(wx - 3.5, wy - 3.5, ww + 7, wh + 7, '#0D1E38', 4, hg);
      R(wx, wy, ww, wh, '#F4B942', 3, hg);
      R(wx + 2, wy + 2, ww - 4, wh * 0.35, '#FFE396', 2, hg, { opacity: '0.68' });

      const silG = G({ transform: `translate(${(wx + ww * 0.5).toFixed(1)}, ${(wy + wh).toFixed(1)})` }, hg);
      if (workerMode === 'laptop') {
        R(-ww * 0.44, -10, ww * 0.88, 10, '#102240', 1, silG);
        const bodySil = G({}, silG);
        PA('M -12.5 -10 C -12.5 -24 11.5 -24 11.5 -10 Z', '#081326', bodySil);
        CI(-2.5, -28.5, 6.8, '#081326', bodySil);
        PA('M 3 -10 L 14 -10 L 16 -20 L 5 -20 Z', '#081326', silG);
        PA('M 5 -19 L 14 -19 L 12.5 -11.5 L 4 -11.5 Z', '#5CE1E6', silG, { opacity: '0.88' });
        winSilhouetteActors.push({ el: bodySil, mode: 'laptop', ph: phOff });
      } else if (workerMode === 'architect') {
        R(2, -30, 15, 20, '#0E2242', 1.5, silG);
        R(4, -28, 11, 15, '#5CE1E6', 1, silG, { opacity: '0.68' });
        const bodySil = G({}, silG);
        PA('M -14 -4 C -14 -23 3.5 -23 3.5 -4 Z', '#081326', bodySil);
        CI(-5.5, -28.5, 6.4, '#081326', bodySil);
        LN('M -2 -17 L 7 -22', '#081326', 3.4, bodySil, { 'stroke-linecap': 'round' });
        winSilhouetteActors.push({ el: bodySil, mode: 'architect', ph: phOff });
      }
      LN(`M ${wx + ww / 2} ${wy} L ${wx + ww / 2} ${wy + wh} M ${wx} ${wy + wh * 0.52} L ${wx + ww} ${wy + wh * 0.52}`, '#0D1E38', 2.2, hg);
    }

    let roofBaseY = -126;
    if (cfg.twoStory) {
      R(-100, -218, 200, 92, cfg.wall, 4, hg);
      R(20,   -218, 80,  92, cfg.wallShade, 2, hg);
      drawLitWindowWithWorker(-74, -196, 50, 44, cfg.wTopL || 'laptop', cx * 0.01);
      drawLitWindowWithWorker(24,  -196, 50, 44, cfg.wTopR || 'architect', cx * 0.01 + 1.5);
      R(-108, -142, 216, 16, 'rgba(62,158,190,0.28)', 3, hg);
      LN('M -108 -142 L 108 -142', '#2B5B84', 3, hg);
      roofBaseY = -216;
    }

    drawLitWindowWithWorker(-88, -98, 52, 48, cfg.wBotL || 'architect', cx * 0.01 + 0.8);
    drawLitWindowWithWorker(36,  -98, 52, 48, cfg.wBotR || 'laptop', cx * 0.01 + 2.2);

    R(-19, -90, 38, 76, '#7E4924', 4, hg);
    CI(11, -50, 3, '#FFD166', hg);
    R(-34, -102, 68, 10, '#163D57', 4, hg);

    R(58, roofBaseY - 64, 22, 44, '#6E4324', 3, hg);
    PA(`M -134 ${roofBaseY + 2} L 0 ${roofBaseY - 84} L 134 ${roofBaseY + 2} Z`, cfg.roofShade, hg);
    PA(`M -134 ${roofBaseY + 2} L 0 ${roofBaseY - 84} L 14 ${roofBaseY + 2} Z`, cfg.roof, hg);
    PA(`M -136 ${roofBaseY + 4} L 0 ${roofBaseY - 86} L 136 ${roofBaseY + 4}`, 'none', hg, {
      stroke: cfg.trim, 'stroke-width': '4.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    });
    CI(0, roofBaseY - 32, 10, '#FFE294', hg, { stroke: '#0F223D', 'stroke-width': '2.8' });

    CI(-116, -14, 15, '#146E52', hg);
    CI(116,  -14, 15, '#1D8A68', hg);
  }

  drawGrandNightHouseWithSilhouettes(estateBg, 275,  634, 1.44, {
    twoStory: true, wall: '#1B365D', wallShade: '#122645', roof: '#1F8391', roofShade: '#15606B', trim: '#D9A441',
    wTopL: 'laptop', wTopR: 'architect', wBotL: 'architect', wBotR: 'laptop'
  });
  drawGrandNightHouseWithSilhouettes(estateBg, 732,  634, 1.44, {
    twoStory: true, wall: '#173257', wallShade: '#102340', roof: '#B86E18', roofShade: '#8F5310', trim: '#D9A441',
    wTopL: 'architect', wTopR: 'laptop', wBotL: 'laptop', wBotR: 'architect'
  });
  drawGrandNightHouseWithSilhouettes(estateBg, 1188, 634, 1.44, {
    twoStory: true, wall: '#173257', wallShade: '#102340', roof: '#1D8A68', roofShade: '#13634B', trim: '#D9A441',
    wTopL: 'laptop', wTopR: 'architect', wBotL: 'architect', wBotR: 'laptop'
  });
  drawGrandNightHouseWithSilhouettes(estateBg, 1645, 634, 1.44, {
    twoStory: true, wall: '#1B365D', wallShade: '#122645', roof: '#246694', roofShade: '#1A4B6E', trim: '#5CE1E6',
    wTopL: 'architect', wTopR: 'laptop', wBotL: 'laptop', wBotR: 'architect'
  });

  [436, 960, 1416].forEach((lx) => {
    const armDir = 1;
    R(lx - 3.5, 446, 7, 210, '#162C4E', 3, estateBg);
    PA(`M ${lx} 449 Q ${lx + armDir * 22} 431 ${lx + armDir * 34} 447`, 'none', estateBg, { stroke: '#162C4E', 'stroke-width': '5', 'stroke-linecap': 'round' });
    PA(`M ${lx + armDir * 26} 453 L ${lx + armDir * 42} 453 L ${lx + armDir * 125} 662 L ${lx - armDir * 55} 662 Z`, 'url(#lu3AmberKeyCone)', estateBg, { opacity: '0.36' });
    CI(lx + armDir * 34, 453, 24, 'url(#kkHaloGold)', estateBg, { opacity: '0.72' });
    CI(lx + armDir * 34, 453, 8, '#FFE082', estateBg);
  });

  const baksoStallG = G({ transform: 'translate(504, 656) scale(0.84)' }, bgNightLifeG);
  EL(-4, 6, 94, 9, 'rgba(4, 9, 22, 0.50)', baksoStallG);
  const baksoSeller = mkDirActor(baksoStallG, -23, 2, 0.25, 'raka', 1, {
    casualTheme: 'emerald',
    glasses: false,
    gazeTarget: 'right_monitor',
    phaseOffset: 0.25
  });
  const baksoBuyer  = mkDirActor(baksoStallG, 66,  4, 0.25, 'sales', -1, {
    glasses: false,
    gazeTarget: 'left_audience',
    phaseOffset: 1.65
  });

  const cartBodyG = G({}, baksoStallG);
  R(-74, -20, 6, 22, '#6E4323', 3, cartBodyG);
  R(34,  -20, 6, 22, '#6E4323', 3, cartBodyG);
  R(-94, -48, 22, 6, '#8A5630', 3, cartBodyG);
  R(-76, -50, 118, 38, '#1B6CA8', 7, cartBodyG);
  R(-71, -46, 108, 30, '#C98A55', 5, cartBodyG);
  R(-66, -42, 98,  19, '#15254E', 4, cartBodyG, { 'data-keep-facial-detail': '1', stroke: '#FFD166', 'stroke-width': '1.5' });
  TX(-17, -29, 'BAKSO & MIE AYAM', 8.2, '#FFD166', cartBodyG, { weight: 700 });
  R(-76, -118, 5.5, 68, '#8A5630', 2, cartBodyG);
  R(36,  -118, 5.5, 68, '#8A5630', 2, cartBodyG);
  R(-72, -114, 108, 64, 'rgba(188, 238, 255, 0.14)', 6, cartBodyG, { 'data-keep-facial-detail': '1', stroke: '#C98A55', 'stroke-width': '2.2' });
  R(-70, -66, 24, 16, '#B8C7D9', 3.5, cartBodyG);
  R(-70, -66, 7.5, 16, '#9EB2C8', 3, cartBodyG);
  EL(-58.0, -66, 12.8, 3.2, '#DCE8F5', cartBodyG);
  const baksoLadleG = G({ transform: 'translate(-58.0, -66) rotate(8)', 'data-self-tf': '1' }, cartBodyG);
  LN('M 0 1.5 L -1.2 -10.5', '#DCE8F5', 2.3, baksoLadleG, { 'stroke-linecap': 'round' });
  CI(-1.3, -11.2, 2.2, '#FFD166', baksoLadleG);
  EL(0.5, 1.8, 4.6, 2.1, '#95ADC4', baksoLadleG);
  fxSteamWisps(cartBodyG, -58.0, -72, S + 8.0, S + 16.8, 'rgba(255, 248, 230, 0.78)', 0.36);
  const servedBowlG = G({ transform: 'translate(18, -57)', 'data-self-tf': '1' }, cartBodyG);
  PA('M -10 -4 C -10 5.5 10 5.5 10 -4 Z', '#FFFDF7', servedBowlG);
  R(-10.5, -5.6, 21, 2.1, '#2EB3C0', 1.0, servedBowlG);
  CI(-4.0, -6.0, 2.9, '#9E7350', servedBowlG);
  CI(0.5,  -7.0, 3.2, '#B58963', servedBowlG);
  CI(4.6,  -5.8, 2.8, '#A67C58', servedBowlG);
  CI(-1.8, -7.5, 1.6, '#2EB3C0', servedBowlG);
  CI(2.8,  -7.3, 1.5, '#FF4D6D', servedBowlG);
  fxSteamWisps(servedBowlG, 0, -10, S + 8.0, S + 16.8, 'rgba(255, 248, 230, 0.85)', 0.28);
  LN('M 8 -116 L 8 -104', '#15254E', 1.8, cartBodyG);
  CI(8, -101, 15, 'url(#kkHaloGold)', cartBodyG, { opacity: '0.85' });
  CI(8, -101, 4.5, '#FFE082', cartBodyG);
  PA('M -84 -116 L 48 -116 L 38 -132 L -74 -132 Z', '#8C1D2E', cartBodyG);
  R(-78, -119, 120, 4.5, '#FFD166', 2.2, cartBodyG);
  CI(-16, -12, 14, '#101D3B', cartBodyG, { 'data-keep-facial-detail': '1', stroke: '#C98A55', 'stroke-width': '3.5' });
  CI(-16, -12, 3.8, '#FFD166', cartBodyG);

  const pedWalk1 = mkSideActor(bgNightLifeG, 165,  656, 0.25, 'raka',         1,  { glasses: false, casualTheme: 'urban', phaseOffset: 0.11 });
  const pedWalk2 = mkSideActor(bgNightLifeG, 888,  656, 0.25, 'nadia',        1,  { glasses: false, phaseOffset: 0.42 });
  const pedWalk3 = mkSideActor(bgNightLifeG, 1565, 656, 0.26, 'staff_manual', -1, { glasses: false, phaseOffset: 0.64 });

  const nightCarG = G({ transform: 'translate(125, 690) scale(1.16)' }, bgNightLifeG);
  PA('M 84 -12 L 265 -34 L 265 18 L 84 4 Z', 'url(#lu3AmberKeyCone)', nightCarG, { opacity: '0.62' });
  EL(0, 12, 86, 9, 'rgba(4, 8, 20, 0.55)', nightCarG);
  PA('M -78 4 L -78 -16 L -48 -20 L -24 -42 L 32 -42 L 56 -20 L 84 -14 L 84 4 Z', '#1D7888', nightCarG);
  PA('M -20 -38 L 8 -38 L 8 -20 L -38 -20 Z', '#8CE8FA', nightCarG, { opacity: '0.76' });
  PA('M 14 -38 L 30 -38 L 48 -20 L 14 -20 Z', '#8CE8FA', nightCarG, { opacity: '0.76' });
  CI(24, -29, 5.5, '#0D1B36', nightCarG);
  R(78, -12, 8, 7, '#FFE082', 3, nightCarG);
  R(-80, -13, 6, 7, '#FF4D6D', 2, nightCarG);
  CI(-46, 4, 15, '#0B152C', nightCarG);
  CI(-46, 4, 7, '#9DB4C8', nightCarG);
  CI(48, 4, 15, '#0B152C', nightCarG);
  CI(48, 4, 7, '#9DB4C8', nightCarG);

  const nightMotoG = G({ transform: 'translate(1785, 724) scale(1.14)' }, bgNightLifeG);
  PA('M -38 -14 L -185 -30 L -185 12 L -38 0 Z', 'url(#lu3AmberKeyCone)', nightMotoG, { opacity: '0.58' });
  EL(0, 10, 44, 7, 'rgba(4, 8, 20, 0.52)', nightMotoG);
  CI(-26, 2, 12, '#0B152C', nightMotoG);
  CI(-26, 2, 5.5, '#9DB4C8', nightMotoG);
  CI(26, 2, 12, '#0B152C', nightMotoG);
  CI(26, 2, 5.5, '#9DB4C8', nightMotoG);
  PA('M -28 -2 L -18 -24 L -8 -24 L -12 -6 L 12 -6 L 20 -20 L 34 -18 L 28 -2 Z', '#E05A6D', nightMotoG);
  PA('M -4 -22 L 10 -42 L 22 -38 L 14 -18 Z', '#1D6B78', nightMotoG);
  LN('M 6 -38 L -14 -24', '#268C9E', 4.5, nightMotoG, { 'stroke-linecap': 'round' });
  CI(11, -48, 8.5, '#FFD166', nightMotoG);
  CI(-22, -16, 4.5, '#FFE082', nightMotoG);

  const byeBehindHousesLayer = G(defs ? { 'clip-path': 'url(#lu3B12BehindHousesClip)' } : {}, actFinale);
  const byePill = G({ transform: 'translate(960, 256)', opacity: '0', 'data-self-tf': '1' }, byeBehindHousesLayer);
  R(-258, -42, 516, 84, '#15254E', 42, byePill);
  R(-248, -33, 496, 66, '#0E1C3D', 33, byePill);
  CI(-212, 0, 7.5, '#2EB3C0', byePill);
  CI(212,  0, 7.5, '#5CE1E6', byePill);
  const byeTextClipHost = G(defs ? { 'clip-path': 'url(#lu3B12TextBottomWipeClip)' } : {}, byePill);
  const byeTextInnerG = G({ 'data-self-tf': '1' }, byeTextClipHost);
  TX(0, 12, 'Sampai Jumpa!', 34, '#FFD166', byeTextInnerG, { weight: 700, 'letter-spacing': '0.04em' });

  const fgTeamWaveG = G(defs ? { filter: 'url(#lu3B12FgRackFilter)' } : {}, actFinale);

  R(-320, 746, 2560, 10, '#2796A3', 0, fgTeamWaveG);
  R(-320, 756, 2560, 340, '#0C1C3A', 0, fgTeamWaveG);
  R(-320, 858, 2560, 76, '#142A52', 0, fgTeamWaveG, { opacity: '0.72' });
  LN('M -320 858 L 2240 858', '#2796A3', 2, fgTeamWaveG, { opacity: '0.32' });
  EL(960, 888, 720, 48, 'url(#kkHaloCyan)', fgTeamWaveG, { opacity: '0.22' });

  const tech12b  = mkDirActor(fgTeamWaveG, 605,  884, 0.56, 'teknisi', 1, { phaseOffset: 0.20 });
  const raka12b  = mkDirActor(fgTeamWaveG, 830,  884, 0.58, 'raka',    1, { architect: true, phaseOffset: 1.75 });
  const nadia12b = mkDirActor(fgTeamWaveG, 1055, 884, 0.56, 'nadia',   1, { phaseOffset: 3.30 });
  const boss12b  = mkDirActor(fgTeamWaveG, 1280, 884, 0.56, 'boss_m',  1, { glasses: false, phaseOffset: 4.85 });

  ANIM((t) => {
    const lt = Math.max(0, t - S);
    const uTo12b = easeInOutCubic(clamp01((lt - 8.12) / 0.40));
    const opA = smoothUnderOp(uTo12b);
    const opB = uTo12b;
    showAct(actBloom, opA);
    showAct(actFinale, opB);

    if (opA > 0.004) {
      // Touch 2 — Single Continuous Unbroken Pedestal-Rise Micro-Glide (~3.4 px/sec, easeInOutCubic, ZERO intermediate stops/jumps)
      applyActCam(actBloom, [
        [0.0,  960, 534, 1.00],
        [8.26, 960, 506, 1.05]
      ], lt, opA);

      houseLayerSpecs.forEach(({ ls, badge }) => {
        if (lt < ls.t0) {
          ls.gEl.setAttribute('opacity', '0');
          badge.setAttribute('opacity', '0');
          return;
        }
        const u = backOutC(clamp01((lt - ls.t0) / 0.50), 1.18);
        const op = clamp01((lt - ls.t0) / 0.24);
        ls.gEl.setAttribute('opacity', op.toFixed(3));
        ls.gEl.setAttribute('transform', `translate(0, ${((1 - u) * ls.riseY).toFixed(2)})`);
        popCardUniform(badge, ls.cx, ls.cy, lt, ls.t0 + 0.06, 0.40, 0.0);
      });
      popCardUniform(crownHouse12a, 960, 168, lt, 6.08, 0.38, 0.0);

      actDirChar(raka12a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentRight' },
        { t: S + 2.8, dur: 1.00, pose: 'pointR' },
        { t: S + 6.8, dur: 1.00, pose: 'presentBoth' }
      ], 'proud', { isSpeaking: lt >= 0.60 && lt <= 8.04, posture: 'leanIn' });

      actDirChar(nadia12a, t, S, [
        { t: S + 0.3, dur: 0,    pose: 'presentLeft' },
        { t: S + 4.3, dur: 1.00, pose: 'pointL' }
      ], 'warmSmile', { posture: 'nod' });
    }

    if (opB > 0.004) {
      applyActCam(actFinale, [
        [8.12,  506, 594, 2.56],
        [9.92,  514, 590, 2.46],
        [11.45, 960, 506, 1.00],
        [16.73, 960, 508, 1.02]
      ], lt, opB);

      // Foreground Promenade Reveal & 3-Phase Optical Depth-of-Field Rack Focus:
      // - During Medium Shot on Tukang Bakso (8.12..9.80s): bgBlur=0.0px (100% tack-sharp!), fgTeamWaveG is behind the lens (opacity=0 -> fades in smoothly 9.80..10.38s as camera tracks out!)
      // - During Camera Track-Out (9.90..11.45s): Focus racks from Background (bgBlur: 0.0 -> 3.4px) to Foreground Waving Team (fgBlur: 5.2 -> 0.0px)!
      // - During Farewell & Post-VO Hold (11.45..16.73s): Foreground 100% sharp (0.0px), Background settles to 2.3px creamy night bokeh.
      const fgRevealOp = easeInOutCubic(clamp01((lt - 9.80) / 0.56));
      fgTeamWaveG.setAttribute('opacity', fgRevealOp.toFixed(3));
      fgTeamWaveG.style.display = fgRevealOp <= 0.005 ? 'none' : 'block';

      const uRackToFg = easeInOutCubic(clamp01((lt - 9.90) / 1.30));
      const uBgBloom  = easeInOutCubic(clamp01((lt - 10.05) / 1.40));
      const uBgSettle = easeInOutCubic(clamp01((lt - 12.10) / 2.40));
      const fgBlurPx  = (1.0 - uRackToFg) * 5.2;
      const bgBlurPx  = lerp(0.0, 3.4, uBgBloom) - 1.10 * uBgSettle;

      if (fgRackBlurEl) {
        if (fgBlurPx > 0.12) {
          fgTeamWaveG.setAttribute('filter', 'url(#lu3B12FgRackFilter)');
          fgRackBlurEl.setAttribute('stdDeviation', fgBlurPx.toFixed(2));
        } else {
          fgTeamWaveG.removeAttribute('filter');
          fgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }
      if (bgRackBlurEl) {
        if (bgBlurPx > 0.12) {
          bgNightLifeG.setAttribute('filter', 'url(#lu3B12BgRackFilter)');
          bgRackBlurEl.setAttribute('stdDeviation', bgBlurPx.toFixed(2));
        } else {
          bgNightLifeG.removeAttribute('filter');
          bgRackBlurEl.setAttribute('stdDeviation', '0');
        }
      }

      // 1. Animate Working Silhouettes inside the 16 Lit House Windows
      winSilhouetteActors.forEach((w) => {
        const bob = Math.sin(lt * 2.8 + w.ph) * 1.6;
        const tilt = Math.cos(lt * 2.2 + w.ph) * 3.8;
        w.el.setAttribute('transform', `translate(0, ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)})`);
      });

      // 2. Animate Tukang Bakso & Customer Buying Bakso (Fluid Ladling with Left Hand & Steaming Bowl Hand-Off across Open Right Counter!)
      const uLadleDip  = easeInOutCubic(clamp01((lt - 8.12) / 0.45));
      const uServeBowl = easeInOutCubic(clamp01((lt - 8.42) / 1.18));
      const sBr  = Math.sin(lt * 2.4 + 0.25);
      const sLag = Math.sin(lt * 2.4 - 0.15);
      const ladleRot = lerp(-10, 12, uLadleDip) + sLag * 7.5;
      const ladleY   = -66.0 + Math.sin(uLadleDip * Math.PI) * 2.0 - sBr * 1.0;
      baksoLadleG.setAttribute('transform', `translate(-58.0, ${ladleY.toFixed(2)}) rotate(${ladleRot.toFixed(2)})`);

      const bowlX = lerp(12.0, 19.5, uServeBowl);
      const bowlY = lerp(-57.5, -56.5, uServeBowl) - Math.sin(uServeBowl * Math.PI) * 2.4;
      servedBowlG.setAttribute('transform', `translate(${bowlX.toFixed(2)}, ${bowlY.toFixed(2)})`);

      actDirChar(baksoSeller, t, S, [
        { t: S + 8.1, dur: 0,    pose: 'presentRight' },
        { t: S + 8.5, dur: 0.95, pose: 'pointR' },
        { t: S + 9.6, dur: 0.95, pose: 'presentRight' }
      ], 'happy', { posture: 'leanIn' });

      // Articulate Tukang Bakso's arms so his left hand (above y=-66 cauldron rim at x=-59, y=-76) physically grips & stirs the cauldron ladle and his right hand presents the steaming bowl across the open counter!
      if (baksoSeller.torso && baksoSeller.head && baksoSeller.Larm && baksoSeller.Lfore && baksoSeller.Rarm && baksoSeller.Rfore) {
        baksoSeller.torso.r = 2.6 + uServeBowl * 2.4 + sBr * 0.9;
        baksoSeller.torso.apply();
        baksoSeller.head.r = 2.2 + uServeBowl * 1.6 + Math.sin(lt * 3.1) * 1.8;
        baksoSeller.head.apply();
        // Screen-left arm reaches above cauldron rim (elbow y=-67.8, wrist y=-76.0 -> 100% visible above cauldron y=-66!)
        baksoSeller.Larm.r  = 54.0 + sBr * 3.8;
        baksoSeller.Lfore.r = 72.0 - sLag * 6.5;
        if (baksoSeller.Lhand) { baksoSeller.Lhand.r = -18.0 + sLag * 5.0; baksoSeller.Lhand.apply(); }
        baksoSeller.Larm.apply();
        baksoSeller.Lfore.apply();
        // Screen-right arm extends unimpeded across the open counter to present the steaming bakso bowl
        baksoSeller.Rarm.r  = lerp(-36.0, -52.0, uServeBowl) + sBr * 3.5;
        baksoSeller.Rfore.r = lerp(-26.0, -18.0, uServeBowl) + sLag * 4.5;
        if (baksoSeller.Rhand) { baksoSeller.Rhand.r = 10.0 + sLag * 3.5; baksoSeller.Rhand.apply(); }
        baksoSeller.Rarm.apply();
        baksoSeller.Rfore.apply();
      }

      actDirChar(baksoBuyer, t, S, [
        { t: S + 8.1, dur: 0, pose: 'presentLeft' }
      ], [
        { t: S + 8.1, expr: 'curious' },
        { t: S + 8.75, dur: 0.70, expr: 'warmSmile' }
      ], { posture: 'nod' });

      // Articulate Customer's contrapposto legs, torso lean-in, receiving left hand at right rim of bowl (+30, -58), & visible inward-bent right forearm!
      if (baksoBuyer.root && baksoBuyer.torso && baksoBuyer.head && baksoBuyer.Larm && baksoBuyer.Lfore && baksoBuyer.Rarm && baksoBuyer.Rfore) {
        const bSw  = Math.cos(lt * 1.65 + 1.65);
        const bBr  = Math.sin(lt * 2.20 + 1.65);
        const bLag = Math.sin(lt * 2.20 + 1.45);
        baksoBuyer.root.x = -2.0 - uServeBowl * 1.6 + bSw * 1.4;
        baksoBuyer.root.y = -Math.abs(bSw) * 1.4;
        baksoBuyer.root.apply();
        if (baksoBuyer.Lthigh && baksoBuyer.Rthigh && baksoBuyer.Lshin && baksoBuyer.Rshin && baksoBuyer.Lfoot && baksoBuyer.Rfoot) {
          baksoBuyer.Lthigh.r = -6.2 - uServeBowl * 1.8 + bSw * 1.5;
          baksoBuyer.Lshin.r  =  9.2 + uServeBowl * 2.2;
          baksoBuyer.Rthigh.r =  5.4 + bSw * 1.2;
          baksoBuyer.Rshin.r  =  2.4 + Math.max(0, bSw) * 2.6;
          baksoBuyer.Lfoot.r  = -(baksoBuyer.Lthigh.r + baksoBuyer.Lshin.r) * 0.35;
          baksoBuyer.Rfoot.r  = -(baksoBuyer.Rthigh.r + baksoBuyer.Rshin.r) * 0.35;
          baksoBuyer.Lthigh.apply(); baksoBuyer.Rthigh.apply();
          baksoBuyer.Lshin.apply();  baksoBuyer.Rshin.apply();
          baksoBuyer.Lfoot.apply();  baksoBuyer.Rfoot.apply();
        }
        baksoBuyer.torso.r = -3.6 - uServeBowl * 1.8 - bBr * 0.8;
        baksoBuyer.torso.apply();
        baksoBuyer.head.r = -2.6 - uServeBowl * 1.0 + Math.sin(lt * 3.0 + 0.8) * 2.0;
        baksoBuyer.head.apply();
        // Front screen-left arm reaches to right rim of servedBowlG (x=+30, y=-58 -> 0% finger-meatball overlap!)
        baksoBuyer.Larm.r  = lerp(32.0, 41.0, uServeBowl) + bBr * 2.8;
        baksoBuyer.Lfore.r = lerp(20.0, 28.0, uServeBowl) + bLag * 3.8;
        if (baksoBuyer.Lhand) { baksoBuyer.Lhand.r = 6.0 + bLag * 3.2; baksoBuyer.Lhand.apply(); }
        baksoBuyer.Larm.apply();
        baksoBuyer.Lfore.apply();
        // Outer screen-right arm bends naturally inward in front of cardigan waist (100% visible 5-finger right hand!)
        baksoBuyer.Rarm.r  = -18.0 - bBr * 1.8;
        baksoBuyer.Rfore.r =  22.0 + bLag * 3.0;
        if (baksoBuyer.Rhand) { baksoBuyer.Rhand.r = 5.0 + bLag * 2.4; baksoBuyer.Rhand.apply(); }
        baksoBuyer.Rarm.apply();
        baksoBuyer.Rfore.apply();
      }

      // 3. Animate 3 Strolling Night Pedestrians with Ground-Clamped 4-Pose Contrapposto Walk Cycle (`applySideWalkCycle4Pose`)
      const pedDt = Math.max(0, lt - 8.12);

      const p1x = 226 + pedDt * 19.5;
      const cyc1 = (pedDt * 0.88 + 0.11) % 1.0;
      animateSideProfileActor(pedWalk1, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk1, cyc1, 1.0);
      pedWalk1.place.setAttribute('transform', `translate(${p1x.toFixed(2)}, 656.00) scale(0.25)`);
      if (pedWalk1.floorShadow) {
        pedWalk1.floorShadow.setAttribute('cx', p1x.toFixed(2));
        pedWalk1.floorShadow.setAttribute('cy', '656.5');
      }

      const p2x = 928 + pedDt * 18.0;
      const cyc2 = (pedDt * 0.84 + 0.42) % 1.0;
      animateSideProfileActor(pedWalk2, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk2, cyc2, 1.0);
      pedWalk2.place.setAttribute('transform', `translate(${p2x.toFixed(2)}, 656.00) scale(0.25)`);
      if (pedWalk2.floorShadow) {
        pedWalk2.floorShadow.setAttribute('cx', p2x.toFixed(2));
        pedWalk2.floorShadow.setAttribute('cy', '656.5');
      }

      const p3x = 1565 - pedDt * 21.0;
      const cyc3 = (pedDt * 0.90 + 0.64) % 1.0;
      animateSideProfileActor(pedWalk3, t, 'idle', false);
      applySideWalkCycle4Pose(pedWalk3, cyc3, 1.0);
      pedWalk3.place.setAttribute('transform', `translate(${p3x.toFixed(2)}, 656.00) scale(0.26)`);
      if (pedWalk3.floorShadow) {
        pedWalk3.floorShadow.setAttribute('cx', p3x.toFixed(2));
        pedWalk3.floorShadow.setAttribute('cy', '656.5');
      }

      // 4. Animate Properly Scaled Passing Night Car & Motorcycle in Open Road Corridors (100% clear of sidewalk feet!)
      const carX = 72 + pedDt * 48;
      nightCarG.setAttribute('transform', `translate(${carX.toFixed(1)}, 700) scale(1.12)`);
      const motoX = 1810 - pedDt * 54;
      nightMotoG.setAttribute('transform', `translate(${motoX.toFixed(1)}, 726) scale(1.14)`);

      // 5. "Sampai Jumpa!" Emerging from Behind Background Houses with Bottom Slide-Wipe Animation (11.38..12.34s, synced to VO @ 11.584s!)
      if (lt < 11.36) {
        byePill.setAttribute('opacity', '0');
      } else {
        const uRise = easeOutCubic(clamp01((lt - 11.38) / 0.96));
        const uWipe = easeOutCubic(clamp01((lt - 11.42) / 0.88));
        const curByeY = lerp(256, 126, uRise);
        const curByeOp = clamp01((lt - 11.38) / 0.16);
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

      // 6. Foreground Waving NusaNet Team Walking Slowly Along Promenade While Waving Hands (9.80..16.73s!)
      const uStroll = clamp01((lt - 9.85) / 6.85);
      const strollDx = lerp(-32, 34, uStroll);
      const strollDy = lerp(-6, 8, uStroll);
      const strollScDelta = lerp(-0.012, 0.016, uStroll);

      const t12x = 605 + strollDx;
      const t12y = 884 + strollDy;
      const t12sc = 0.56 + strollScDelta;
      tech12b.place.setAttribute('transform', `translate(${t12x.toFixed(2)}, ${t12y.toFixed(2)}) scale(${t12sc.toFixed(4)})`);
      if (tech12b.floorShadow) {
        tech12b.floorShadow.setAttribute('cx', t12x.toFixed(2));
        tech12b.floorShadow.setAttribute('cy', t12y.toFixed(2));
      }

      const r12x = 830 + strollDx;
      const r12y = 884 + strollDy;
      const r12sc = 0.58 + strollScDelta;
      raka12b.place.setAttribute('transform', `translate(${r12x.toFixed(2)}, ${r12y.toFixed(2)}) scale(${r12sc.toFixed(4)})`);
      if (raka12b.floorShadow) {
        raka12b.floorShadow.setAttribute('cx', r12x.toFixed(2));
        raka12b.floorShadow.setAttribute('cy', r12y.toFixed(2));
      }

      const n12x = 1055 + strollDx;
      const n12y = 884 + strollDy;
      const n12sc = 0.56 + strollScDelta;
      nadia12b.place.setAttribute('transform', `translate(${n12x.toFixed(2)}, ${n12y.toFixed(2)}) scale(${n12sc.toFixed(4)})`);
      if (nadia12b.floorShadow) {
        nadia12b.floorShadow.setAttribute('cx', n12x.toFixed(2));
        nadia12b.floorShadow.setAttribute('cy', n12y.toFixed(2));
      }

      const b12x = 1280 + strollDx;
      const b12y = 884 + strollDy;
      const b12sc = 0.56 + strollScDelta;
      boss12b.place.setAttribute('transform', `translate(${b12x.toFixed(2)}, ${b12y.toFixed(2)}) scale(${b12sc.toFixed(4)})`);
      if (boss12b.floorShadow) {
        boss12b.floorShadow.setAttribute('cx', b12x.toFixed(2));
        boss12b.floorShadow.setAttribute('cy', b12y.toFixed(2));
      }

      const spkFarewell = lt >= 11.55 && lt <= 12.98;
      const slowWalkOpts = {
        walkEnv: 0.86,
        walkFreq: 3.55,
        strideDeg: 21,
        walkCounterArmL: true
      };

      actDirChar(tech12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentRight' },
        { t: S + 10.0, dur: 1.00, pose: 'wave' }
      ], 'relieved', {
        ...slowWalkOpts,
        waveBaseArm: -90,
        waveBaseFore: -44,
        waveFreq: 3.50,
        counterArmBase: 16.0,
        counterForeBase: -18.0
      });

      actDirChar(raka12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentBoth' },
        { t: S + 9.95, dur: 1.00, pose: 'wave' }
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

      actDirChar(nadia12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentRight' },
        { t: S + 10.05, dur: 1.00, pose: 'wave' }
      ], 'warmSmile', {
        ...slowWalkOpts,
        waveBaseArm: -70,
        waveBaseFore: -66,
        waveFreq: 3.60,
        counterArmBase: 15.0,
        counterForeBase: -24.0
      });

      actDirChar(boss12b, t, S, [
        { t: S + 9.7,  dur: 0,    pose: 'presentRight' },
        { t: S + 10.15, dur: 1.00, pose: 'wave' }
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
   - Matches KB 3 · LU 2 Golden Standard: ZERO mid-scene camera resets in KEYS!
============================================================================ */
const CUSTOM_TRANS_MODES = {
  1:  'cameraCraneUpAtrium',
  2:  'cameraTiltDownDesk',
  3:  'diagonalGlassSashWipe',
  4:  'cameraCraneUpAtrium',
  5:  'signalConduitWipeRight',
  6:  'compassIrisExpand',
  7:  'harborLockGateWipeLeft',
  8:  'authorityGoldSplit',
  9:  'cameraWhipTrackRight',
  10: 'cameraCraneDownCommand',
  11: 'parchmentChartDive'
};

const KEYS = {
  b01_arsitek_denah_enam_langkah: [
    [0.0,  960, 540, 1.00],
    [17.2, 960, 540, 1.00]
  ],
  b02_nusanet_penyelarasan_fungsi: [
    [0.0,  960, 520, 1.00],
    [16.4, 960, 518, 1.02]
  ],
  b03_langkah1_pernyataan_lima_unsur: [
    [0.0,  960, 540, 1.00],
    [21.8, 960, 540, 1.00]
  ],
  b04_langkah2_target_bersama: [
    [0.0,  960, 520, 1.00],
    [15.4, 960, 518, 1.02]
  ],
  b05_langkah3_timbang_lima_hal: [
    [0.0,  960, 520, 1.00],
    [27.9, 960, 518, 1.02]
  ],
  b06_langkah4_ujicoba_pemangku: [
    [0.0,  960, 520, 1.00],
    [34.5, 960, 518, 1.02]
  ],
  b07_langkah5_satu_halaman_delapan: [
    [0.0,  960, 540, 1.00],
    [16.7, 960, 540, 1.00]
  ],
  b08_keputusan_dan_kalimat_pembuka: [
    [0.0,  960, 520, 1.00],
    [14.8, 960, 518, 1.02]
  ],
  b09_langkah6_tinjau_berkala_pemicu: [
    [0.0,  960, 520, 1.00],
    [21.6, 960, 518, 1.02]
  ],
  b10_disiplin_lakukan_hindari: [
    [0.0,  960, 520, 1.00],
    [22.8, 960, 518, 1.02]
  ],
  b11_enam_kendala_solusi: [
    [0.0,  960, 515, 1.00],
    [23.9, 960, 515, 1.01]
  ],
  b12_kota_cahaya_dan_penutup: [
    [0.0,  960, 520, 1.00],
    [16.8, 960, 518, 1.02]
  ]
};
