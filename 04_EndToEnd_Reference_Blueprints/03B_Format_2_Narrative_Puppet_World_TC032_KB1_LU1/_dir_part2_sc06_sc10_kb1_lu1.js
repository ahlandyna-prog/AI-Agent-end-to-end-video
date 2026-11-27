/* ============================================================================
   TC-032 LEVEL 3 · KB 1 · LU 1 — MERENCANAKAN INTERAKSI DENGAN PELANGGAN BISNIS
   AUTHENTIC TC002_L3_KB1_LU3 CHARACTER-DRIVEN NARRATIVE STORYTELLING ("SHOW, DON'T TELL")
   PART 2: SCENES SC06 .. SC10 (01:33.60 – 03:41.07)
   - 100% TC002_L3_KB1_LU3 Character Proportions (mkKurzChar + mkKurzSeatedActor + animateCharWalkSegment)
   - Grounded Real-World Workplace Dioramas on the Room Floor (0% Giant Slide-Board Containers!)
============================================================================ */

/* ============================================================================
   SCENE 06 (01:33.60 – 02:10.20 · Shots 05A, 05B, 05C, 05D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S06, S12, & S17 of TC002_L3_KB1_LU3):
   - Act 6a (0.00..9.00s local): 7 Rising Floor Gauge Podiums (-3 to +3) + Frosted Glass Booth
     for "KODE U · BELUM DIKENAL" on the right floor (floorY = 845).
   - Act 6b (9.00..22.30s local): Modeled directly on S06 (s06_step1_balance_scale) of TC002_L3_KB1_LU3.
     Rani operates the Giant Brass Balance Scale on the floor (x = 1090, y = 845):
       * Left Pan: Pink feather weight "Keramahan Bukanlah Bukti ✗"
       * Right Pan: 3 Heavy Solid Behavioral Evidence Plaques ("1. Rutin Memulai Kontak ✓",
         "2. Terbuka Berbagi Informasi ✓", "3. Sebutan Positif Perusahaan ✓") tipping the beam +13.5°!
   - Act 6c (22.30..36.60s local): Modeled on S17 of TC002_L3_KB1_LU3.
     Rani stands beside seated Nadia as Nadia types the 2 verified dated dossiers:
       * Pak Darma: Skor 0 (Netral) · 14 Okt 2026 · Belum Pernah Membalas Pesan
       * Mas Joko: Skor +2 (Pendukung) · 14 Okt 2026 · Menelpon 5x/Minggu & Berbagi Data Gudang ✓
============================================================================ */
(function buildScene06() {
  const B = 93.60, E = 130.20;
  const s = createStage('sc06_skala_dan_timbangan_bukti', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 845 });

  const tSkala    = B + wordLt('05A', 'skala', 2.85);
  const tMinus3   = B + wordLt('05A', 'minus', 3.70);
  const tPlus3    = B + wordLt('05A', 'plus', 5.30);
  const tBelum    = B + wordLt('05A', 'belum', 7.35);
  const tKodeU    = B + wordLt('05A', 'kode', 9.05);

  const tAct6b    = 9.65;
  const tRamah    = B + wordLt('05B', 'keramahan', 12.15);
  const tPerilaku = B + wordLt('05B', 'perilaku', 14.95);
  const tKontak   = B + wordLt('05C', 'kontak', 17.55);
  const tBerbagi  = B + wordLt('05C', 'berbagi', 19.65);
  const tSebutan  = B + wordLt('05C', 'sebutan', 22.10);

  const tAct6c    = 23.20;
  const tTanggal  = B + wordLt('05C', 'tanggal', 24.15);
  const tDarma0   = B + wordLt('05D', 'darma', 26.85);
  const tNol      = B + wordLt('05D', 'nol', 28.45);
  const tJoko2    = B + wordLt('05D', 'joko', 32.05);
  const tPlus2    = B + wordLt('05D', 'dua', 33.85);

  // ---------------- ACT 6A (0.00..9.65s local): 7 RISING FLOOR GAUGE PODIUMS (-3..+3) & KODE U BOOTH ----------------
  const act6a = G({}, s.hero);
  drawFiveSteppingStones(act6a, 2, 1);
  drawSolidPill(act6a, 1020, 72, 'LANGKAH 2 · MENILAI KEKUATAN HUBUNGAN (SKALA -3 S.D. +3 & KODE U)', KK.NAVY_CARD, KK.CYAN_SOFT, B + 0.12, {
    size: 19, allCaps: true
  });

  // Rani walking smoothly in on the left (x: 135 -> 235, y = 845)
  const rani6a = mkKurzChar(act6a, 135, 845, 0.80, 'rani', 1);

  const SCALE_STEPS = [
    { x: 430,  val: '-3', lbl: 'Menolak',   col: KK.CRIMSON_DEEP, h: 170, t0: tSkala },
    { x: 580,  val: '-2', lbl: 'Menghambat',col: KK.CORAL_CRISIS, h: 205, t0: tMinus3 },
    { x: 730,  val: '-1', lbl: 'Ragu-ragu', col: '#D96B43',       h: 240, t0: tMinus3 + 0.25 },
    { x: 880,  val: '0',  lbl: 'Netral',    col: KK.GOLD_WARM,    h: 275, t0: tMinus3 + 0.50 },
    { x: 1030, val: '+1', lbl: 'Terbuka',   col: KK.CYAN_SOFT,    h: 310, t0: tPlus3 - 0.35 },
    { x: 1180, val: '+2', lbl: 'Pendukung', col: KK.TEAL_BRIGHT,  h: 345, t0: tPlus3 - 0.10 },
    { x: 1330, val: '+3', lbl: 'Champion',  col: KK.MINT_VIVID,   h: 380, t0: tPlus3 + 0.15 }
  ];

  SCALE_STEPS.forEach((st) => {
    const podG = G({ opacity: '0', 'data-self-tf': '1' }, act6a);
    const cy = 845 - st.h / 2;
    EL(0, st.h / 2, 58, 9, 'rgba(5, 10, 25, 0.35)', podG);
    R(-56, -st.h / 2, 112, st.h, KK.NAVY_CARD, 16, podG, { filter: 'url(#propRimShadow)' });
    R(-56, -st.h / 2, 112, 54, st.col, 16, podG);
    TX(0, -st.h / 2 + 37, st.val, 25, (st.val === '0' || st.val === '+1' || st.val === '+3') ? KK.INK_DARK : KK.WHITE_PURE, podG, { weight: 700 });
    TX(0, -st.h / 2 + 88, st.lbl, 14.5, KK.WHITE_PURE, podG, { weight: 600 });
    R(-42, st.h / 2 - 22, 84, 8, st.col, 4, podG, { opacity: '0.65' });
    animateEasyProp(podG, st.x, cy, st.t0, { dy: 22, dur: 0.48 });
  });

  // Frosted Glass Booth on the Right Floor for KODE U (Belum Dikenal Sama Sekali — x = 1645, y = 845)
  const kodeUG = G({ opacity: '0', 'data-self-tf': '1' }, act6a);
  EL(0, 215, 165, 12, 'rgba(5, 10, 25, 0.38)', kodeUG);
  R(-175, -215, 350, 430, KK.NAVY_CARD, 22, kodeUG, { filter: 'url(#propRimShadow)' });
  R(-175, -215, 350, 52, KK.AMBER_HOT, 20, kodeUG);
  TX(0, -181, 'KODE U · BELUM DIKENAL', 17, KK.INK_DARK, kodeUG, { weight: 700, 'letter-spacing': '0.045em' });
  CI(0, -68, 56, '#1B366B', kodeUG);
  TX(0, -46, 'U', 64, KK.GOLD_WARM, kodeUG, { weight: 700 });
  TX(0, 32, 'Pihak Baru / Belum Ada Kontak', 16.5, KK.WHITE_PURE, kodeUG, { weight: 600 });
  TX(0, 64, 'Jangan Diberi Skor Tebakan!', 14.5, KK.CYAN_SOFT, kodeUG, { weight: 600 });
  R(-145, 105, 290, 42, '#0E1F46', 14, kodeUG);
  TX(0, 132, 'Tandai dengan Kode U ✓', 15.5, KK.GOLD_WARM, kodeUG, { weight: 600 });
  animateEasyProp(kodeUG, 1645, 630, tBelum, { dy: 24, dur: 0.54 });

  drawSolidPill(act6a, 960, 778, 'Skala Kekuatan Hubungan: -3 (Menolak) s.d. +3 (Pendukung Kuat) · Kode U bila Belum Dikenal', KK.NAVY_CARD, KK.WHITE_PURE, tKodeU - 0.35, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 6B (9.65..23.20s local): GIANT BRASS BALANCE SCALE (MODELED DIRECTLY ON S06 OF TC002_L3_KB1_LU3!) ----------------
  const act6b = G({ opacity: '0' }, s.hero);
  act6b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act6b, 960, 72, 'TIMBANGAN PENILAIAN: KERAMAHAN SEMU VS 3 BUKTI PERILAKU NYATA', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct6b + 0.12, {
    size: 19.5, allCaps: true
  });

  const rani6b = mkKurzChar(act6b, 235, 845, 0.80, 'rani', 1);

  // Giant Brass Balance Scale anchored at x = 1090, y = 845 (Identical mechanics to S06 of TC002_L3_KB1_LU3!)
  const scaleOriginX = 1090;
  const scalePivotY  = 350;
  const armSpan      = 385;

  const pillarG = G({ transform: 'translate(' + scaleOriginX + ', 0)' }, act6b);
  EL(0, 845, 215, 15, 'rgba(5, 10, 24, 0.50)', pillarG);
  PA('M -150 845 L -112 806 L 112 806 L 150 845 Z', '#1D3366', pillarG);
  R(-96, 796, 192, 14, KK.GOLD_WARM, 6, pillarG);
  R(-20, scalePivotY, 40, 450, '#1B3163', 10, pillarG);
  R(-7, scalePivotY + 18, 14, 415, KK.CYAN_SOFT, 6, pillarG, { opacity: '0.40' });
  CI(0, scalePivotY, 34, KK.NAVY_CARD, pillarG);
  CI(0, scalePivotY, 17, KK.GOLD_WARM, pillarG);

  const beamG = G({ transform: 'translate(' + scaleOriginX + ',' + scalePivotY + ')', 'data-self-tf': '1' }, act6b);
  R(-armSpan - 22, -10, (armSpan + 22) * 2, 20, KK.GOLD_WARM, 10, beamG);
  CI(-armSpan, 0, 12, KK.NAVY_CARD, beamG);
  CI(armSpan,  0, 12, KK.NAVY_CARD, beamG);
  PA('M -10 -10 L 0 -58 L 10 -10 Z', KK.CYAN_NEON, beamG);

  // Left Pan: "Keramahan Bukanlah Bukti ✗"
  const leftPanG = G({ transform: 'translate(' + (scaleOriginX - armSpan) + ',' + scalePivotY + ')', 'data-self-tf': '1' }, act6b);
  LN('M 0 0 L -88 190', '#96B3D2', 3.5, leftPanG, { 'data-keep-facial-detail': '1' });
  LN('M 0 0 L 88 190',  '#96B3D2', 3.5, leftPanG, { 'data-keep-facial-detail': '1' });
  PA('M -135 190 L 135 190 L 112 212 L -112 212 Z', '#2B4278', leftPanG);
  R(-122, 184, 244, 8, KK.CORAL_CRISIS, 4, leftPanG);

  const ramahCard = G({ opacity: '0', 'data-self-tf': '1' }, leftPanG);
  R(-188, 56, 376, 122, '#3D1E36', 18, ramahCard, { filter: 'url(#propRimShadow)' });
  R(-188, 56, 376, 38, KK.PINK_WEAK, 16, ramahCard);
  TX(0, 81, 'ASUMSI SUBJEKTIF ✗', 14.5, KK.INK_DARK, ramahCard, { weight: 700, 'letter-spacing': '0.04em' });
  TX(-14, 118, 'Keramahan Bukanlah Bukti', 17.5, KK.WHITE_PURE, ramahCard, { weight: 600 });
  TX(-14, 148, 'Sopan Belum Tentu Mendukung ✗', 13.8, '#FFD0DC', ramahCard, { weight: 500 });
  drawAnimCross(ramahCard, 158, 128, tRamah + 0.25, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
  animateEasyProp(ramahCard, 0, 0, tRamah - 0.20, { dy: -22, dur: 0.48 });

  // Right Pan: 3 Heavy Solid Behavioral Evidence Plaques
  const rightPanG = G({ transform: 'translate(' + (scaleOriginX + armSpan) + ',' + scalePivotY + ')', 'data-self-tf': '1' }, act6b);
  LN('M 0 0 L -88 190', '#96B3D2', 3.5, rightPanG, { 'data-keep-facial-detail': '1' });
  LN('M 0 0 L 88 190',  '#96B3D2', 3.5, rightPanG, { 'data-keep-facial-detail': '1' });
  PA('M -150 190 L 150 190 L 124 214 L -124 214 Z', '#1D4E6B', rightPanG);
  R(-136, 184, 272, 8, KK.MINT_VIVID, 4, rightPanG);

  const EV_BLOCKS = [
    { yTop: 120, col: KK.TEAL_BRIGHT, txt: '1. Rutin Memulai Kontak ✓',      t0: tKontak,  ink: KK.WHITE_PURE },
    { yTop: 52,  col: KK.CYAN_SOFT,   txt: '2. Terbuka Berbagi Informasi ✓', t0: tBerbagi, ink: KK.INK_DARK },
    { yTop: -16, col: KK.MINT_VIVID,  txt: '3. Sebutan Positif Perusahaan ✓',t0: tSebutan, ink: KK.INK_DARK }
  ];
  EV_BLOCKS.forEach((eb) => {
    const bG = G({ opacity: '0', 'data-self-tf': '1' }, rightPanG);
    R(-175, eb.yTop, 350, 58, eb.col, 14, bG, { filter: 'url(#propRimShadow)' });
    TX(0, eb.yTop + 36, eb.txt, 17, eb.ink, bG, { weight: 600 });
    animateEasyProp(bG, 0, 0, eb.t0 - 0.15, { dy: -24, dur: 0.48 });
  });

  drawSolidPill(act6b, 960, 778, 'Penilaian Skor Wajib Didasarkan pada Bukti Perilaku Nyata, Bukan Sekadar Keramahan ✓', KK.MINT_DEEP, KK.WHITE_PURE, tPerilaku, {
    size: 18.5, icon: 'check'
  });

  // ---------------- ACT 6C (23.20..36.60s local): DATED EVIDENCE DOSSIERS (PAK DARMA 0 vs MAS JOKO +2) ----------------
  const act6c = G({ opacity: '0' }, s.hero);
  act6c.__subTransMode = 'dollyPanRight';

  drawSolidPill(act6c, 960, 72, 'CATATAN BUKTI PERILAKU BERTANGGAL DI PT MITRA LOGISTIK', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct6c + 0.12, {
    size: 19.5, allCaps: true
  });

  // Rani standing on left (x = 205) beside seated Nadia typing at her CRM workstation (x = 495, y = 845)
  const rani6c  = mkKurzChar(act6c, 205, 845, 0.80, 'rani', 1);
  const nadia6c = mkKurzSeatedActor(act6c, 495, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_NEON,
    deskW: 215
  });

  // Dossier 1: Pak Darma (Skor 0 · Netral) at x = 1045, y = 435
  const dosDarma = G({ opacity: '0', 'data-self-tf': '1' }, act6c);
  R(-235, -210, 470, 420, KK.NAVY_CARD, 22, dosDarma, { filter: 'url(#propRimShadow)' });
  R(-235, -210, 470, 54, KK.GOLD_WARM, 20, dosDarma);
  TX(0, -176, 'PAK DARMA · KEPALA OPERASIONAL', 16.5, KK.INK_DARK, dosDarma, { weight: 700, 'letter-spacing': '0.04em' });
  R(-185, -134, 370, 34, '#10224A', 10, dosDarma);
  TX(0, -112, 'Tanggal Catatan: 14 Oktober 2026', 14.5, KK.CYAN_SOFT, dosDarma, { weight: 600 });
  CI(0, -28, 56, '#1E356B', dosDarma);
  TX(0, -8, '0', 56, KK.GOLD_WARM, dosDarma, { weight: 700 });
  TX(0, 56, 'Status: NETRAL (Skor 0)', 18.5, KK.WHITE_PURE, dosDarma, { weight: 600 });
  R(-205, 84, 410, 96, '#0E1D42', 14, dosDarma);
  TX(0, 120, 'Bukti Perilaku Tercatat:', 14.5, KK.GOLD_WARM, dosDarma, { weight: 600 });
  TX(0, 152, 'Belum Pernah Membalas Pesan', 16.5, KK.WHITE_PURE, dosDarma, { weight: 600 });
  animateEasyProp(dosDarma, 1045, 435, tDarma0 - 0.30, { dy: 24, dur: 0.54 });

  // Dossier 2: Mas Joko (Skor +2 · Pendukung) at x = 1575, y = 435
  const dosJoko = G({ opacity: '0', 'data-self-tf': '1' }, act6c);
  R(-235, -210, 470, 420, KK.NAVY_CARD, 22, dosJoko, { filter: 'url(#propRimShadow)' });
  R(-235, -210, 470, 54, KK.MINT_VIVID, 20, dosJoko);
  TX(0, -176, 'MAS JOKO · KOORDINATOR GUDANG', 16.5, KK.INK_DARK, dosJoko, { weight: 700, 'letter-spacing': '0.04em' });
  R(-185, -134, 370, 34, '#10224A', 10, dosJoko);
  TX(0, -112, 'Tanggal Catatan: 14 Oktober 2026', 14.5, KK.CYAN_SOFT, dosJoko, { weight: 600 });
  CI(0, -28, 56, KK.MINT_DEEP, dosJoko);
  TX(0, -8, '+2', 52, KK.WHITE_PURE, dosJoko, { weight: 700 });
  TX(0, 56, 'Status: PENDUKUNG AKTIF (+2)', 18.5, KK.MINT_VIVID, dosJoko, { weight: 600 });
  R(-205, 84, 410, 96, '#0E1D42', 14, dosJoko);
  TX(0, 120, 'Bukti Perilaku Tercatat:', 14.5, KK.MINT_VIVID, dosJoko, { weight: 600 });
  TX(0, 152, 'Rutin Menelpon & Berbagi Data ✓', 16.5, KK.WHITE_PURE, dosJoko, { weight: 600 });
  drawAnimCheck(dosJoko, 195, -28, tPlus2 + 0.25, 16, KK.WHITE_PURE, KK.MINT_VIVID);
  animateEasyProp(dosJoko, 1575, 435, tJoko2 - 0.30, { dy: 24, dur: 0.54 });

  drawSolidPill(act6c, 960, 778, 'Catat Bukti Perilaku & Tanggalnya: Pak Darma Skor 0 (Netral) · Mas Joko Skor +2 (Pendukung) ✓', KK.NAVY_CARD, KK.WHITE_PURE, tTanggal, {
    size: 18, icon: 'check'
  });

  const KFS_6A = [
    [0.00, 950, 540, 1.00],
    [4.80, 970, 536, 1.03],
    [9.65, 980, 536, 1.03]
  ];
  const KFS_6B = [
    [9.65,  960, 540, 1.00],
    [16.50, 975, 535, 1.03],
    [23.20, 965, 538, 1.01]
  ];
  const KFS_6C = [
    [23.20, 950, 540, 1.00],
    [30.00, 975, 536, 1.03],
    [36.60, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u6bRaw = subEnv(lt, tAct6b, tAct6c, 0.58, 0.58);
    const u6c    = subEnv(lt, tAct6c, null, 0.58, 0.55);
    const u6b    = clamp01(u6bRaw * smoothUnderOp(u6c));
    const u6a    = clamp01(smoothUnderOp(subEnv(lt, tAct6b, null, 0.58, 0.55)));

    showAct(act6a, u6a);
    showAct(act6b, u6b);
    showAct(act6c, u6c);
    applyActCam(act6a, KFS_6A, lt);
    applyActCam(act6b, KFS_6B, lt);
    applyActCam(act6c, KFS_6C, lt);

    if (u6a > 0.01) {
      animateCharWalkSegment(rani6a, t, 135, 235, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
    }
    if (u6b > 0.01) {
      // Pure Easy-Ease Balance Scale Beam Physics (Identical to S06 of TC002_L3_KB1_LU3!)
      const wLeft  = easeInOutCubic(clamp01((t - tRamah) / 0.80));
      const wEv1   = easeInOutCubic(clamp01((t - tKontak) / 0.75));
      const wEv2   = easeInOutCubic(clamp01((t - tBerbagi) / 0.75));
      const wEv3   = easeInOutCubic(clamp01((t - tSebutan) / 0.75));
      const deg = -10.0 * wLeft + 9.0 * wEv1 + 7.5 * wEv2 + 7.0 * wEv3;
      const rad = deg * Math.PI / 180;
      beamG.setAttribute('transform', 'translate(' + scaleOriginX + ',' + scalePivotY + ') rotate(' + deg.toFixed(2) + ')');
      const lx = scaleOriginX - Math.cos(rad) * armSpan;
      const ly = scalePivotY  - Math.sin(rad) * armSpan;
      const rx = scaleOriginX + Math.cos(rad) * armSpan;
      const ry = scalePivotY  + Math.sin(rad) * armSpan;
      leftPanG.setAttribute('transform',  'translate(' + lx.toFixed(1) + ',' + ly.toFixed(1) + ')');
      rightPanG.setAttribute('transform', 'translate(' + rx.toFixed(1) + ',' + ry.toFixed(1) + ')');

      animateSceneActor(rani6b, t, [
        { t: B + tAct6b, dur: 0.00, pose: 'presentRight' },
        { t: tKontak,    dur: 0.85, pose: 'pointRight' },
        { t: tSebutan,   dur: 0.85, pose: 'presentBoth' }
      ], true, B);
    }
    if (u6c > 0.01) {
      animateSceneActor(rani6c, t, [
        { t: B + tAct6c, dur: 0.00, pose: 'presentRight' },
        { t: tNol,       dur: 0.85, pose: 'pointRight' },
        { t: tPlus2,     dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(nadia6c.ch, t, [
        { t: B + tAct6c, dur: 0.00, pose: 'typingSeated' },
        { t: tDarma0,    dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tPlus2,     dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 07 (02:10.20 – 02:28.85 · Shots 06A, 06B)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S15 & S10 of TC002_L3_KB1_LU3):
   - Act 7a (0.00..10.20s local): Target Perubahan Terukur + PJ Utama & PJ Cadangan (floorY = 845).
     Rani (PJ Utama, left) and Nadia (PJ Cadangan, right) flank the physical Milestone Target
     Pedestal Table showing Pak Darma's score target: Skor 0 (Netral) -> Target +1 (Terbuka)
     within 1 Review Period, with locked ownership plaques for PJ Utama & PJ Cadangan.
   - Act 7b (10.20..18.65s local): Real 2-Workstation Frequency Allocation on the Floor (floorY = 845):
     Rani allocates monthly contact frequency based on decision role & relationship gap:
       * Seated Pak Darma (Penentu Keputusan & Skor Masih 0) -> Dihubungi Lebih Sering: 3x / Bulan ✓
       * Seated Mas Joko (Hubungan Sudah Kuat +2) -> Cukup Dijaga Berkala: 1x / Bulan ✓
============================================================================ */
(function buildScene07() {
  const B = 130.20, E = 148.85;
  const s = createStage('sc07_target_dan_prioritas_frekuensi', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tTarget    = B + wordLt('06A', 'target', 1.25);
  const tNolKe1    = B + wordLt('06A', 'nol', 3.70);
  const tPeriode   = B + wordLt('06A', 'periode', 5.35);
  const tPjUtama   = B + wordLt('06A', 'penanggung', 6.95);
  const tCadangan  = B + wordLt('06A', 'cadangan', 8.40);

  const tAct7b     = 10.20;
  const tFrekuensi = B + wordLt('06B', 'frekuensi', 11.05);
  const tSering    = B + wordLt('06B', 'sering', 12.60);
  const tKuat      = B + wordLt('06B', 'kuat', 16.35);
  const tBerkala   = B + wordLt('06B', 'berkala', 17.75);

  // ---------------- ACT 7A (0.00..10.20s local): TARGET SKOR 0 -> +1 & PJ UTAMA + PJ CADANGAN ----------------
  const act7a = G({}, s.hero);
  drawFiveSteppingStones(act7a, 3, 2);
  drawSolidPill(act7a, 1020, 72, 'LANGKAH 3 · MENETAPKAN TARGET PERUBAHAN & PENANGGUNG JAWAB', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19, allCaps: true
  });

  // Rani (PJ Utama, Left) & Nadia (PJ Cadangan, Right) on the floor (y = 845)
  const rani7a  = mkKurzChar(act7a, 165, 845, 0.80, 'rani', 1);
  const nadia7a = mkKurzChar(act7a, 1685, 845, 0.78, 'nadia', -1);

  // Center Milestone Target Pedestal Table anchored to floor (x = 960, y = 845)
  drawEnvTable(act7a, 960, 845, 420, 126, KK.WOOD_WARM, KK.SLATE_DESK);

  const targetBoardG = G({ opacity: '0', 'data-self-tf': '1' }, act7a);
  R(-430, -185, 860, 290, KK.NAVY_CARD, 22, targetBoardG, { filter: 'url(#propRimShadow)' });
  R(-430, -185, 860, 52, KK.CYAN_SOFT, 20, targetBoardG);
  TX(0, -151, 'SASARAN PERUBAHAN SKOR · PAK DARMA (KEPALA OPERASIONAL)', 16.5, KK.INK_DARK, targetBoardG, { weight: 700, 'letter-spacing': '0.04em' });

  // From Score 0 -> Target Score +1
  R(-375, -108, 300, 130, '#1B3163', 16, targetBoardG);
  TX(-225, -62, 'SKOR SAAT INI: 0', 22, KK.GOLD_WARM, targetBoardG, { weight: 700 });
  TX(-225, -24, 'Netral · Belum Membalas', 15, KK.WHITE_PURE, targetBoardG, { weight: 500 });

  PA('M -45 -52 L 25 -52 L 25 -68 L 62 -42 L 25 -16 L 25 -32 L -45 -32 Z', KK.GOLD_WARM, targetBoardG);

  R(85, -108, 300, 130, KK.MINT_DEEP, 16, targetBoardG);
  TX(235, -62, 'TARGET: SKOR +1 ✓', 22, KK.WHITE_PURE, targetBoardG, { weight: 700 });
  TX(235, -24, 'Terbuka Berdiskusi Resmi', 15, '#DFFCEF', targetBoardG, { weight: 600 });

  R(-280, 44, 560, 42, '#0E1F46', 14, targetBoardG);
  TX(0, 71, 'Batas Waktu: Dalam 1 Periode Tinjauan Berikutnya ✓', 16, KK.GOLD_WARM, targetBoardG, { weight: 600 });
  animateEasyProp(targetBoardG, 960, 325, tTarget, { dy: 22, dur: 0.54 });

  // PJ Utama & PJ Cadangan Ownership Plaques on Left & Right of the Pedestal Table
  drawWorkstationPlaque(
    act7a, 665, 605, 430, 118,
    'PENANGGUNG JAWAB UTAMA (PJ UTAMA)',
    'Rani · Pengelola Akun Utama',
    'Memimpin Eksekusi Interaksi ✓',
    KK.CYAN_SOFT, tPjUtama,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act7a, 1255, 605, 430, 118,
    'PENANGGUNG JAWAB CADANGAN',
    'Nadia · Ketua Tim Pendamping',
    'Menjaga Kontinuitas Saat PJ Berhalangan ✓',
    KK.MINT_VIVID, tCadangan,
    { icon: 'check' }
  );

  drawSolidPill(act7a, 960, 778, 'Target Terukur: Naikkan Skor Pak Darma 0 → +1 dalam 1 Periode (PJ Utama & PJ Cadangan) ✓', KK.NAVY_CARD, KK.WHITE_PURE, tPeriode, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 7B (10.20..18.65s local): FREQUENCY ALLOCATION (PAK DARMA 3x/BLN vs MAS JOKO 1x/BLN) ----------------
  const act7b = G({ opacity: '0' }, s.hero);
  act7b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act7b, 960, 72, 'ALOKASI FREKUENSI KONTAK BERDASARKAN PERAN & SKOR HUBUNGAN', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct7b + 0.12, {
    size: 19.5, allCaps: true
  });

  const rani7b  = mkKurzChar(act7b, 205, 845, 0.80, 'rani', 1);
  const darma7b = mkKurzSeatedActor(act7b, 745, 845, 0.78, 'darma', 1, {
    monCol: KK.GOLD_WARM,
    deskW: 230
  });
  const joko7b  = mkKurzSeatedActor(act7b, 1435, 845, 0.78, 'joko', 1, {
    monCol: KK.MINT_VIVID,
    deskW: 230
  });

  drawWorkstationPlaque(
    act7b, 745, 255, 580, 156,
    'PRIORITAS UTAMA · PENENTU KEPUTUSAN (SKOR 0)',
    'Pak Darma · Dihubungi Lebih Sering (3x / Bulan)',
    'Fokus Membangun Kepercayaan & Membuka Akses ✓',
    KK.GOLD_WARM, tSering,
    { line2Col: KK.CYAN_SOFT, icon: 'check' }
  );
  drawWorkstationPlaque(
    act7b, 1435, 255, 580, 156,
    'PEMELIHARAAN · HUBUNGAN SUDAH KUAT (SKOR +2)',
    'Mas Joko · Cukup Dijaga Berkala (1x / Bulan)',
    'Hemat Waktu Tim agar Tidak Habis di Satu Titik ✓',
    KK.MINT_VIVID, tKuat,
    { line2Col: KK.GOLD_WARM, icon: 'check' }
  );

  drawSolidPill(act7b, 960, 778, 'Prioritas Frekuensi: Lebih Sering ke Penentu Keputusan (Skor 0), Berkala ke Pendukung (+2) ✓', KK.MINT_DEEP, KK.WHITE_PURE, tBerkala - 0.35, {
    size: 18, icon: 'check'
  });

  const KFS_7A = [
    [0.00,  950, 540, 1.00],
    [5.20,  965, 536, 1.03],
    [10.20, 975, 536, 1.03]
  ];
  const KFS_7B = [
    [10.20, 950, 540, 1.00],
    [14.50, 970, 536, 1.03],
    [18.65, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u7b = subEnv(lt, tAct7b, null, 0.58, 0.55);
    const u7a = smoothUnderOp(u7b);

    showAct(act7a, u7a);
    showAct(act7b, u7b);
    applyActCam(act7a, KFS_7A, lt);
    applyActCam(act7b, KFS_7B, lt);

    if (u7a > 0.01) {
      animateCharWalkSegment(rani7a, t, 165, 275, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
      animateSceneActor(nadia7a, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'presentLeft' },
        { t: tCadangan, dur: 0.85, pose: 'pointLeft' }
      ], false, B);
    }
    if (u7b > 0.01) {
      animateSceneActor(rani7b, t, [
        { t: B + tAct7b, dur: 0.00, pose: 'presentRight' },
        { t: tSering,    dur: 0.85, pose: 'pointRight' },
        { t: tKuat,      dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(darma7b.ch, t, [
        { t: B + tAct7b, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tSering,    dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(joko7b.ch, t, [
        { t: B + tAct7b, dur: 0.00, pose: 'typingSeated' },
        { t: tBerkala,   dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 08 (02:28.85 – 02:48.00 · Shots 07A, 07B)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S14 & S16 of TC002_L3_KB1_LU3):
   - Act 8a (0.00..13.50s local): Modeled directly on S14 (s14_step6_seven_block_charter) of TC002_L3_KB1_LU3.
     Seated Nadia (left) and standing Rani (right) assemble the cream vellum 7-Block One-Page
     Interaction Charter (buildOnePageCharter at x = 925, y = 445) as all 7 blocks pop in one by one!
   - Act 8b (13.50..19.15s local): Modeled directly on S16 (s16_boardroom_binder_handover) of TC002_L3_KB1_LU3:
     * Left Floor Zone: Rani walks up and hands over the physical "SIMULASI SLA -28%" binder
       (Rule 6 gripping fingers!) across the oak table to seated Pak Darma ("Pesan Berguna & Relevan ✓").
     * Right Floor Zone: An unprepared rep stands empty-handed before a locked executive door
       ("Bukan Sekadar Meminta Waktu Bertemu Tanpa Solusi ✗").
============================================================================ */
(function buildScene08() {
  const B = 148.85, E = 168.00;
  const s = createStage('sc08_rencana_satu_halaman_dan_solusi', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'boardroom_daylight', { horizonY: 845 });

  const tRencana   = B + wordLt('07A', 'rencana', 1.35);
  const tB1_Nama   = B + wordLt('07A', 'nama', 4.53);
  const tB2_Skor   = B + wordLt('07A', 'kekuatan', 6.10);
  const tB3_Tujuan = B + wordLt('07A', 'tujuan', 7.35);
  const tB4_Pesan  = B + wordLt('07A', 'pesan', 8.15);
  const tB5_Salur  = B + wordLt('07A', 'saluran', 8.95);
  const tB6_Jadwal = B + wordLt('07A', 'jadwal', 10.60);
  const tB7_Pj     = B + wordLt('07A', 'penanggung', 11.75);

  const tAct8b     = 13.45;
  const tBerguna   = B + wordLt('07B', 'berguna', 15.10);
  const tSekadar   = B + wordLt('07B', 'sekadar', 17.15);

  // ---------------- ACT 8A (0.00..13.45s local): 7-BLOCK ONE-PAGE INTERACTION CHARTER (S14 PARITY!) ----------------
  const act8a = G({}, s.hero);
  drawFiveSteppingStones(act8a, 4, 3);
  drawSolidPill(act8a, 1020, 72, 'LANGKAH 4 · MENYUSUN RENCANA INTERAKSI RINGKAS (7 KOMPONEN)', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19, allCaps: true
  });

  // Seated Nadia on Left (x = 265, y = 845) & Standing Rani on Right (x = 1585, y = 845, facing = -1)
  const nadia8a = mkKurzSeatedActor(act8a, 265, 845, 0.76, 'nadia', 1, {
    monCol: KK.CYAN_NEON,
    deskW: 210
  });
  const rani8a  = mkKurzChar(act8a, 1585, 845, 0.80, 'rani', -1);

  const charter8a = buildOnePageCharter(act8a, 945, 445, 1.00, {
    title: 'RENCANA INTERAKSI PELANGGAN BISNIS · 1 HALAMAN'
  });
  animateEasyProp(charter8a.wrap, 945, 445, tRencana - 0.45, { dy: 20, scale: 1.00, dur: 0.52 });

  const blockTimes = [tB1_Nama, tB2_Skor, tB3_Tujuan, tB4_Pesan, tB5_Salur, tB6_Jadwal, tB7_Pj];

  drawSolidPill(act8a, 960, 778, '7 Komponen Rencana Interaksi: Pihak · Skor · Tujuan · Pesan · Saluran & Frekuensi · Jadwal · PJ ✓', KK.NAVY_CARD, KK.WHITE_PURE, tB5_Salur, {
    size: 17.5, icon: 'check'
  });

  // ---------------- ACT 8B (13.45..19.15s local): VALUE BINDER HANDOVER vs EMPTY-HANDED MEETING REQUEST (S16 PARITY!) ----------------
  const act8b = G({ opacity: '0' }, s.hero);
  act8b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act8b, 960, 72, 'PRINSIP PESAN UTAMA: BAWA SOLUSI BERGUNA VS SEKADAR MINTA WAKTU', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct8b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Center Divider Pillar
  R(944, 145, 32, 700, '#122652', 8, act8b);
  R(956, 165, 8, 660, KK.GOLD_WARM, 4, act8b, { opacity: '0.60' });

  // LEFT ZONE (x = 120..910): Rani handing over physical "SIMULASI SLA -28%" binder across oak table to seated Pak Darma
  const leftValG = G({}, act8b);
  drawEnvTable(leftValG, 495, 845, 220, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  const rani8b  = mkKurzChar(leftValG, 185, 845, 0.78, 'rani', 1);
  const darma8b = mkKurzSeatedActor(leftValG, 695, 845, 0.76, 'darma', -1, {
    monCol: KK.MINT_VIVID,
    deskW: 210
  });

  // Physical Value Binder with Bezel-Gripping Fingers (Rule 6 — drawHandoverMapBinderLU2!)
  const binder8b = drawHandoverMapBinderLU2(leftValG, 485, 625, 'SOLUSI SLA -28%', tBerguna);
  animateEasyProp(binder8b.wrap, 485, 625, B + tAct8b + 0.25, { dx: -36, dy: 14, scale: 0.78, dur: 0.55 });

  const bubDarma8b = drawKokBisaBubbleChat(
    leftValG, 695, 390,
    'Simulasi penghematan waktu 28% ini relevan!',
    'Mari kita bahas jadwal penerapannya.',
    'downCenter',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubDarma8b.el, 695, 390, tBerguna + 0.20, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    leftValG, 520, 225, 680, 130,
    'LAKUKAN · PESAN BERGUNA & RELEVAN BAGI PELANGGAN',
    'Bawa Bukti Simulasi Efisiensi Gudang (-28%)',
    'Menjawab Masalah Operasi Nyata Pelanggan ✓',
    KK.MINT_VIVID, B + tAct8b + 0.20,
    { icon: 'check' }
  );

  // RIGHT ZONE (x = 1010..1800): Unprepared rep standing empty-handed before a locked executive door
  const rightEmptyG = G({}, act8b);
  const repEmpty = mkKurzChar(rightEmptyG, 1225, 845, 0.78, 'staff_manual', 1);
  setCharMoodFace(repEmpty, 'sad');

  // Locked Executive Door on the Right Floor (x = 1585, y = 845)
  R(1455, 355, 250, 490, '#241430', 14, rightEmptyG);
  R(1475, 375, 210, 240, 'rgba(255, 77, 109, 0.15)', 10, rightEmptyG);
  R(1475, 465, 210, 40, KK.CORAL_CRISIS, 8, rightEmptyG);
  TX(1580, 491, 'DITOLAK · TANPA AGENDA ✗', 13, KK.WHITE_PURE, rightEmptyG, { weight: 700 });

  const bubEmpty = drawKokBisaBubbleChat(
    rightEmptyG, 1225, 390,
    'Pak, minta waktu bertemu sebentar saja...',
    'Belum ada agenda solusi khusus sih.',
    'downCenter',
    { col2: KK.CORAL_CRISIS }
  );
  animateEasyProp(bubEmpty.el, 1225, 390, tSekadar - 0.20, { dy: 16, dur: 0.46 });

  drawWorkstationPlaque(
    rightEmptyG, 1435, 225, 680, 130,
    'HINDARI · SEKADAR MEMINTA WAKTU BERTEMU',
    'Datang Tanpa Membawa Nilai atau Solusi',
    'Dianggap Mengganggu Waktu Pelanggan ✗',
    KK.CORAL_CRISIS, tSekadar - 0.35,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  drawSolidPill(act8b, 960, 778, 'Setiap Interaksi Wajib Membawa Pesan Berguna bagi Pelanggan, Bukan Sekadar Minta Waktu ✓', KK.MINT_DEEP, KK.WHITE_PURE, tBerguna, {
    size: 18, icon: 'check'
  });

  const KFS_8A = [
    [0.00,  945, 540, 1.00],
    [6.80,  960, 535, 1.03],
    [13.45, 965, 536, 1.02]
  ];
  const KFS_8B = [
    [13.45, 950, 540, 1.00],
    [16.30, 965, 536, 1.03],
    [19.15, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u8b = subEnv(lt, tAct8b, null, 0.56, 0.55);
    const u8a = smoothUnderOp(u8b);

    showAct(act8a, u8a);
    showAct(act8b, u8b);
    applyActCam(act8a, KFS_8A, lt);
    applyActCam(act8b, KFS_8B, lt);

    if (u8a > 0.01) {
      // Progressive highlight of the 7 blocks on the 1-Page Charter as each component is spoken!
      charter8a.blocks.forEach((blk, idx) => {
        const tb = blockTimes[idx];
        const uBlk = easeInOutCubic(clamp01((t - (tb - 0.20)) / 0.42));
        blk.g.setAttribute('opacity', (0.32 + 0.68 * uBlk).toFixed(3));
        blk.hiBorder.setAttribute('opacity', uBlk.toFixed(3));
      });
      animateSceneActor(nadia8a.ch, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'typingSeated' },
        { t: tB3_Tujuan,dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tB7_Pj,    dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(rani8a, t, [
        { t: B + 0.00,  dur: 0.00, pose: 'presentLeft' },
        { t: tB2_Skor,  dur: 0.85, pose: 'pointLeft' },
        { t: tB6_Jadwal,dur: 0.85, pose: 'presentBoth' }
      ], true, B);
    }
    if (u8b > 0.01) {
      animateCharWalkSegment(rani8b, t, 185, 315, 845, 0.78, B + tAct8b, 1.35, 'presentRight', 'presentRight', true, B);
      if (binder8b && binder8b.rightGrip) {
        const gripOp = easeInOutCubic(clamp01((t - tBerguna) / 0.45));
        binder8b.rightGrip.setAttribute('opacity', gripOp.toFixed(3));
      }
      animateSceneActor(darma8b.ch, t, [
        { t: B + tAct8b, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tBerguna,   dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
      animateSceneActor(repEmpty, t, [
        { t: B + tAct8b, dur: 0.00, pose: 'shrugQuestion' },
        { t: tSekadar,   dur: 0.85, pose: 'confused' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 09 (02:48.00 – 03:08.25 · Shots 08A, 08B, 08C)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S11 of TC002_L3_KB1_LU3):
   - Act 9a (0.00..10.30s local): Floor-Standing Official CRM Vault & UU PDP Compliance (floorY = 845).
     Rani walks in beside seated Nadia as 2 official work data plaques ("1. Data Jabatan & Peran Kerja ✓",
     "2. Catatan & Bukti Interaksi Resmi ✓") lock into the Brankas Sistem Resmi CRM & the brass
     vault wheel rotates locked ("Patuh UU Perlindungan Data Pribadi / UU PDP ✓").
   - Act 9b (10.30..20.25s local): 2-Zone Ethical Governance Diorama on the Floor (floorY = 845):
     * Left Floor Zone: Rani feeds 3 prohibited personal data slips ("Keyakinan Pribadi ✗",
       "Kondisi Keluarga Tidak Resmi ✗", "Opini Pribadi ✗") into the floor-standing Compliance Shredder!
     * Right Floor Zone: Nadia stands at an oak reception table declining a vendor gift parcel
       from a courier under "Mengikuti Kebijakan Anti-Gratifikasi Perusahaan ✓".
============================================================================ */
(function buildScene09() {
  const B = 168.00, E = 188.25;
  const s = createStage('sc09_etika_uupdp_antigratifikasi', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 845 });

  const tSistem    = B + wordLt('08A', 'sistem', 1.85);
  const tUuPdp     = B + wordLt('08A', 'undang', 4.35);
  const tJabatan   = B + wordLt('08B', 'jabatan', 6.45);
  const tCatatan   = B + wordLt('08B', 'catatan', 8.15);

  const tAct9b     = 10.10;
  const tKeyakinan = B + wordLt('08B', 'keyakinan', 10.95);
  const tKeluarga  = B + wordLt('08B', 'keluarga', 12.25);
  const tOpini     = B + wordLt('08B', 'opini', 14.80);
  const tGratifik  = B + wordLt('08C', 'gratifikasi', 18.25);

  // ---------------- ACT 9A (0.00..10.10s local): BRANKAS SISTEM RESMI CRM & KEPATUHAN UU PDP ----------------
  const act9a = G({}, s.hero);
  drawFiveSteppingStones(act9a, 5, 4);
  drawSolidPill(act9a, 1020, 72, 'LANGKAH 5 · PENCATATAN SISTEM RESMI & KEPATUHAN UU PDP', KK.NAVY_CARD, KK.CYAN_SOFT, B + 0.12, {
    size: 19, allCaps: true
  });

  // Rani walking in on left (x: 175 -> 295) beside seated Nadia typing at official CRM terminal (x = 575, y = 845)
  const rani9a  = mkKurzChar(act9a, 175, 845, 0.80, 'rani', 1);
  const nadia9a = mkKurzSeatedActor(act9a, 575, 845, 0.76, 'nadia', 1, {
    monCol: KK.MINT_VIVID,
    deskW: 220
  });

  // 2 Permitted Work Data Plaques in center (x = 1035, y = 310 & 500)
  drawWorkstationPlaque(
    act9a, 1035, 310, 480, 134,
    'DATA RESMI 1 · RELEVAN DENGAN PEKERJAAN',
    'Jabatan, Peran & Tanggung Jawab Kerja',
    'Kontak Korporat Resmi Pelanggan Bisnis ✓',
    KK.CYAN_SOFT, tJabatan,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act9a, 1035, 500, 480, 134,
    'DATA RESMI 2 · RIWAYAT PROFESIONAL',
    'Catatan & Bukti Interaksi Bisnis Resmi',
    'Notulen Rapat, Tanggal & Tindak Lanjut ✓',
    KK.MINT_VIVID, tCatatan,
    { icon: 'check' }
  );

  // Floor-standing Brankas CRM Sistem Resmi UU PDP on Right Floor (x = 1565, y = 845)
  const vaultG = G({ transform: 'translate(1565, 845)' }, act9a);
  EL(0, 0, 210, 14, 'rgba(5, 10, 25, 0.46)', vaultG);
  R(-195, -540, 390, 540, '#132854', 24, vaultG, { filter: 'url(#propRimShadow)' });
  R(-175, -520, 350, 500, KK.NAVY_CARD, 18, vaultG);
  R(-175, -520, 350, 54, KK.GOLD_WARM, 16, vaultG);
  TX(0, -486, 'SISTEM RESMI CRM · UU PDP', 16.5, KK.INK_DARK, vaultG, { weight: 700, 'letter-spacing': '0.045em' });

  // Rotating Brass Vault Wheel
  const wheelG = G({ transform: 'translate(0, -305)', 'data-self-tf': '1' }, vaultG);
  CI(0, 0, 84, '#0E1D40', wheelG);
  CI(0, 0, 68, '#1D3975', wheelG);
  for (let i = 0; i < 6; i++) {
    const a = (i * 60) * Math.PI / 180;
    LN(`M 0 0 L ${(Math.cos(a) * 62).toFixed(1)} ${(Math.sin(a) * 62).toFixed(1)}`, KK.GOLD_WARM, 7, wheelG, { 'data-keep-facial-detail': '1' });
  }
  CI(0, 0, 22, KK.GOLD_WARM, wheelG);
  CI(0, 0, 9, KK.MINT_VIVID, wheelG);

  R(-145, -182, 290, 66, KK.MINT_DEEP, 14, vaultG);
  TX(0, -152, 'PATUH UU PDP ✓', 17.5, KK.WHITE_PURE, vaultG, { weight: 700 });
  TX(0, -127, 'Perlindungan Data Pribadi', 14, '#DFFCEF', vaultG, { weight: 500 });

  drawSolidPill(act9a, 780, 778, 'Simpan Hanya Data Terkait Pekerjaan di Sistem Resmi Sesuai UU PDP ✓', KK.MINT_DEEP, KK.WHITE_PURE, tUuPdp, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 9B (10.10..20.25s local): SHREDDING PROHIBITED PERSONAL DATA & ANTI-GRATIFICATION ----------------
  const act9b = G({ opacity: '0' }, s.hero);
  act9b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act9b, 960, 72, 'LARANGAN DATA PRIBADI NON-RELEVAN & KEBIJAKAN ANTI-GRATIFIKASI', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct9b + 0.12, {
    size: 19.5, allCaps: true
  });

  // Center Partition Pillar
  R(944, 145, 32, 700, '#10234A', 8, act9b);
  R(956, 165, 8, 660, KK.GOLD_WARM, 4, act9b, { opacity: '0.55' });

  // LEFT ZONE (x = 120..910): Rani shredding 3 prohibited personal data slips into the floor-standing Compliance Shredder
  const shredZoneG = G({}, act9b);
  const rani9b = mkKurzChar(shredZoneG, 215, 845, 0.80, 'rani', 1);

  // Floor-standing Compliance Shredder at x = 625, y = 845
  const shredderG = G({ transform: 'translate(625, 845)' }, shredZoneG);
  EL(0, 0, 185, 12, 'rgba(5, 10, 25, 0.42)', shredderG);
  R(-165, -245, 330, 245, '#162852', 18, shredderG, { filter: 'url(#propRimShadow)' });
  R(-165, -245, 330, 44, KK.CORAL_CRISIS, 14, shredderG);
  TX(0, -217, 'FILTER KEPATUHAN UU PDP · TOLAK ✗', 14.5, KK.WHITE_PURE, shredderG, { weight: 700 });
  R(-125, -175, 250, 140, '#0B1633', 10, shredderG);
  for (let sx = -95; sx <= 95; sx += 38) {
    R(sx - 4, -155, 8, 105, 'rgba(255, 77, 109, 0.35)', 4, shredderG);
  }

  // 3 Prohibited Data Slips above the shredder (x = 625, y = 225, 345, 465)
  const BAD_SLIPS = [
    { cy: 225, badge: 'DILARANG DICATAT 1', txt: 'Keyakinan / Agama Pribadi ✗',       t0: tKeyakinan },
    { cy: 350, badge: 'DILARANG DICATAT 2', txt: 'Kondisi Keluarga Tidak Resmi ✗',    t0: tKeluarga },
    { cy: 475, badge: 'DILARANG DICATAT 3', txt: 'Opini Pribadi Tanpa Bukti Kerja ✗', t0: tOpini }
  ];
  BAD_SLIPS.forEach((bs) => {
    const slG = G({ opacity: '0', 'data-self-tf': '1' }, shredZoneG);
    R(-215, -48, 430, 96, '#3B1833', 16, slG, { filter: 'url(#propRimShadow)' });
    R(-215, -48, 430, 32, KK.CORAL_CRISIS, 14, slG);
    TX(0, -27, bs.badge, 13, KK.WHITE_PURE, slG, { weight: 700, 'letter-spacing': '0.04em' });
    TX(-10, 18, bs.txt, 17, '#FFE0E8', slG, { weight: 600 });
    drawAnimCross(slG, 182, 14, bs.t0 + 0.20, 13, KK.WHITE_PURE, KK.CORAL_CRISIS);
    animateEasyProp(slG, 625, bs.cy, bs.t0 - 0.20, { dy: -20, dur: 0.48 });
  });

  // RIGHT ZONE (x = 1010..1800): Nadia declining a gift parcel on the reception table from a vendor courier
  const gratZoneG = G({}, act9b);
  const nadia9b   = mkKurzChar(gratZoneG, 1185, 845, 0.78, 'nadia', 1);
  const courier9b = mkKurzChar(gratZoneG, 1695, 845, 0.76, 'staff_manual', -1);

  // Oak table in between Nadia & Courier with crossed-out Gift Parcel
  drawEnvTable(gratZoneG, 1445, 845, 220, 128, KK.WOOD_WARM, KK.SLATE_DESK);
  const giftG = G({ transform: 'translate(1445, 717)' }, gratZoneG);
  R(-46, -64, 92, 64, KK.CORAL_CRISIS, 10, giftG);
  R(-8, -64, 16, 64, KK.GOLD_WARM, 2, giftG);
  R(-46, -38, 92, 14, KK.GOLD_WARM, 2, giftG);
  CI(0, -64, 24, 'rgba(15, 25, 55, 0.85)', giftG);
  drawAnimCross(giftG, 0, -64, tGratifik + 0.15, 16, KK.WHITE_PURE, KK.CORAL_CRISIS);

  const bubNadia9b = drawKokBisaBubbleChat(
    gratZoneG, 1245, 390,
    'Terima kasih, namun sesuai etika & kebijakan',
    'anti-gratifikasi, bingkisan tidak dapat diterima.',
    'downLeft',
    { col2: KK.MINT_DEEP }
  );
  animateEasyProp(bubNadia9b.el, 1245, 390, tGratifik - 0.35, { dy: 16, dur: 0.48 });

  drawWorkstationPlaque(
    gratZoneG, 1445, 235, 680, 134,
    'ETIKA INTERAKSI · KEBIJAKAN ANTI-GRATIFIKASI',
    'Menolak Pemberian / Janji di Luar Ketentuan Resmi',
    'Menjaga Integritas & Kepercayaan Jangka Panjang ✓',
    KK.MINT_VIVID, tGratifik - 0.50,
    { icon: 'check' }
  );

  drawSolidPill(act9b, 960, 778, 'Jangan Catat Hal Pribadi Non-Relevan & Patuhi Kebijakan Anti-Gratifikasi Perusahaan ✓', KK.NAVY_CARD, KK.WHITE_PURE, tOpini + 0.25, {
    size: 18, icon: 'check'
  });

  const KFS_9A = [
    [0.00,  950, 540, 1.00],
    [5.20,  970, 536, 1.03],
    [10.10, 975, 536, 1.03]
  ];
  const KFS_9B = [
    [10.10, 950, 540, 1.00],
    [15.20, 970, 536, 1.03],
    [20.25, 960, 540, 1.01]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u9b = subEnv(lt, tAct9b, null, 0.58, 0.55);
    const u9a = smoothUnderOp(u9b);

    showAct(act9a, u9a);
    showAct(act9b, u9b);
    applyActCam(act9a, KFS_9A, lt);
    applyActCam(act9b, KFS_9B, lt);

    if (u9a > 0.01) {
      animateCharWalkSegment(rani9a, t, 175, 295, 845, 0.80, B + 0.00, 1.65, 'presentRight', 'pointRight', true, B);
      const wRot = easeInOutCubic(clamp01((t - tSistem) / 1.85)) * 180;
      wheelG.setAttribute('transform', `translate(0, -305) rotate(${wRot.toFixed(1)})`);
      animateSceneActor(nadia9a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: tJabatan, dur: 0.85, pose: 'inspectMonitorSeated' },
        { t: tCatatan, dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u9b > 0.01) {
      animateSceneActor(rani9b, t, [
        { t: B + tAct9b, dur: 0.00, pose: 'presentRight' },
        { t: tKeluarga,  dur: 0.85, pose: 'pointRight' }
      ], true, B);
      animateSceneActor(nadia9b, t, [
        { t: B + tAct9b, dur: 0.00, pose: 'presentRight' },
        { t: tGratifik - 0.4, dur: 0.85, pose: 'confidentChest' }
      ], false, B);
      animateSceneActor(courier9b, t, [
        { t: B + tAct9b, dur: 0.00, pose: 'presentLeft' },
        { t: tGratifik,  dur: 0.85, pose: 'calmFront' }
      ], false, B);
    }
  });
})();

/* ============================================================================
   SCENE 10 (03:08.25 – 03:41.07 · Shots 09A, 09B, 10A, 10B, 10C, 10D)
   NARRATIVE STORYTELLING ("Show, Don't Tell" — Modeled on S13, S12, & S19 of TC002_L3_KB1_LU3):
   - Act 10a (0.00..13.35s local): Modeled directly on S13 (attachMagnifierProp) of TC002_L3_KB1_LU3.
     Rani (holding topmost magnifying glass attachMagnifierProp(rani10a, 'R')!) and seated Nadia
     diagnose why Pak Darma's score remained 0:
       * Ubah Isi & Cara Interaksi ✓ vs Bukan Sekadar Tambah Frekuensi ✗
       * Diagnosa Akar Penyebab: Libatkan Mas Joko Bawa Bukti Simulasi Data Operasi (-28%) ✓
   - Act 10b (13.35..27.30s local): Modeled on S12 & S19 Act 1 of TC002_L3_KB1_LU3.
     Rani & Nadia flank 4 Grounded Architectural Summary Podiums rising from the floor:
       1. Pemetaan Pihak
       2. Bukti Perilaku
       3. Tujuan Jelas
       4. Pencatatan Etis
     linked by a golden traceability bridge ("Setiap Panggilan dan Pertemuan Memiliki Arah yang Dapat Dijelaskan ✓").
   - Act 10c (27.30..32.82s local): Modeled directly on S19 Act 2 of TC002_L3_KB1_LU3 (warm_sunset, floorY = 845).
     Mas Joko, Rani, Nadia, and Pak Darma stand together on the sunset terrace waving warmly
     under the approved PT Mitra Logistik partnership banner and the solid capsule "Sampai Jumpa!"!
============================================================================ */
(function buildScene10() {
  const B = 188.25, E = 221.07;
  const s = createStage('sc10_tinjau_berkala_dan_outro', B, E, 'dark');
  buildKurzKokBisaWorld(s, 'daylight_office', { horizonY: 845 });

  const tTinjau    = B + wordLt('09A', 'tinjau', 1.25);
  const tBergerak  = B + wordLt('09A', 'bergerak', 2.95);
  const tIsiCara   = B + wordLt('09A', 'isi', 5.25);
  const tFrekuensi = B + wordLt('09A', 'frekuensi', 7.15);
  const tJokoSim   = B + wordLt('09B', 'joko', 10.65);

  const tAct10b    = 13.50;
  const tP1_Peta   = B + wordLt('10A', 'pemetaan', 16.85);
  const tP2_Bukti  = B + wordLt('10A', 'bukti', 18.30);
  const tP3_Tujuan = B + wordLt('10A', 'tujuan', 19.65);
  const tP4_Catat  = B + wordLt('10A', 'pencatatan', 20.85);
  const tArah      = B + wordLt('10B', 'arah', 23.60);

  const tAct10c    = 27.30;
  const tJumpa     = B + wordLt('10C', 'sampai', 28.00);

  // ---------------- ACT 10A (0.00..13.50s local): PERIODIC REVIEW & MAGNIFYING GLASS ROOT-CAUSE DIAGNOSIS ----------------
  const act10a = G({}, s.hero);
  drawSolidPill(act10a, 960, 72, 'TINJAU BERKALA · EVALUASI ISI & CARA INTERAKSI (BUKAN SEKADAR FREKUENSI)', KK.NAVY_CARD, KK.GOLD_WARM, B + 0.12, {
    size: 19, allCaps: true
  });

  // Cyan inspection beam from Rani's magnifying glass to the Root-Cause Solution card
  const magBeam = PA('M 340 535 L 615 545 L 615 695 L 340 585 Z', 'url(#kkLampFadeMint)', act10a, { opacity: '0' });

  // Rani on Left holding Topmost Magnifying Glass (Rule 6: attachMagnifierProp!)
  const rani10a = mkKurzChar(act10a, 255, 845, 0.80, 'rani', 1);
  attachMagnifierProp(rani10a, 'R');

  // Seated Nadia on Right at her evaluation desk (x = 1625, y = 845, facing = -1)
  const nadia10a = mkKurzSeatedActor(act10a, 1625, 845, 0.76, 'nadia', -1, {
    monCol: KK.CYAN_NEON,
    deskW: 215
  });

  // Top Symptom Plaque (x = 925, y = 210)
  drawWorkstationPlaque(
    act10a, 925, 210, 760, 118,
    'TEMUAN TINJAUAN BERKALA · SKOR TIDAK BERGERAK',
    'Skor Hubungan Pak Darma Masih Tetap 0 (Netral)',
    'Pesan Umum Belum Menarik Perhatian Kepala Operasional',
    KK.GOLD_WARM, tTinjau
  );

  // Center Contrast Cards: Ubah Isi & Cara (Green) vs Sekadar Tambah Frekuensi (Red)
  drawWorkstationPlaque(
    act10a, 665, 395, 485, 134,
    'TINDAKAN TEPAT · EVALUASI KUALITAS',
    'Ubah Isi & Cara Interaksi ✓',
    'Sesuaikan Bukti dengan Kebutuhan Operasi',
    KK.MINT_VIVID, tIsiCara,
    { icon: 'check' }
  );
  drawWorkstationPlaque(
    act10a, 1185, 395, 485, 134,
    'HINDARI · REAKSI MEKANIS',
    'Bukan Sekadar Tambah Frekuensi ✗',
    'Mengirim Pesan Sama Berulang Kali Tidak Efektif',
    KK.CORAL_CRISIS, tFrekuensi,
    { headerInk: KK.WHITE_PURE, line2Col: '#FFD1DC', icon: 'cross' }
  );

  // Bottom Root-Cause Breakthrough Plaque (x = 925, y = 600)
  drawWorkstationPlaque(
    act10a, 925, 600, 860, 142,
    'SOLUSI TEROBOSAN · LIBATKAN CHAMPION INTERNAL & DATA OPERASI',
    'Ajak Mas Joko Membawa Simulasi Data Operasi (-28% Waktu Tunggu)',
    'Membuka Pintu Diskusi Resmi dengan Pak Darma ✓',
    KK.CYAN_SOFT, tJokoSim - 0.45,
    { line2Col: KK.MINT_VIVID, icon: 'check' }
  );

  drawSolidPill(act10a, 960, 778, 'Bila Skor Tidak Bergerak: Evaluasi Isi & Cara Interaksi, Libatkan Mas Joko Bawa Data Simulasi ✓', KK.MINT_DEEP, KK.WHITE_PURE, tBergerak, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 10B (13.50..27.30s local): 4 GROUNDED SUMMARY PODIUMS & TRACEABILITY BRIDGE ----------------
  const act10b = G({ opacity: '0' }, s.hero);
  act10b.__subTransMode = 'dollyPanRight';

  drawSolidPill(act10b, 960, 72, 'EMPAT FONDASI KEBERHASILAN RENCANA INTERAKSI PELANGGAN BISNIS', KK.NAVY_CARD, KK.GOLD_WARM, B + tAct10b + 0.12, {
    size: 19.5, allCaps: true
  });

  const rani10b  = mkKurzChar(act10b, 185, 845, 0.80, 'rani', 1);
  const nadia10b = mkKurzChar(act10b, 1735, 845, 0.78, 'nadia', -1);

  const traceArc = PA('M 510 350 Q 960 225 1410 350', 'none', act10b, {
    stroke: KK.GOLD_WARM, 'stroke-width': '7', 'stroke-linecap': 'round', opacity: '0', 'data-keep-facial-detail': '1'
  });

  drawFloorPodiumCard(
    act10b, 510, 845, 272, 248,
    'FONDASI 1 · PIHAK',
    'Pemetaan Pihak',
    '5 Peran & Champion',
    KK.CYAN_SOFT, tP1_Peta,
    { cardCY: 455, titleSize: 18, subSize: 13.5, pillStr: 'Sasaran Tepat ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act10b, 810, 845, 272, 248,
    'FONDASI 2 · FAKTA',
    'Bukti Perilaku',
    'Skala -3..+3 & Kode U',
    KK.GOLD_WARM, tP2_Bukti,
    { cardCY: 430, titleSize: 18, subSize: 13.5, pillStr: 'Objektif & Jujur ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act10b, 1110, 845, 272, 248,
    'FONDASI 3 · TARGET',
    'Tujuan Jelas',
    'Rencana 1 Halaman',
    KK.TEAL_BRIGHT, tP3_Tujuan,
    { cardCY: 405, titleSize: 18, subSize: 13.5, badgeInk: KK.WHITE_PURE, pillStr: 'Pesan Bernilai ✓', icon: 'check' }
  );
  drawFloorPodiumCard(
    act10b, 1410, 845, 272, 248,
    'FONDASI 4 · ETIKA',
    'Pencatatan Etis',
    'Sistem Resmi & UU PDP',
    KK.MINT_VIVID, tP4_Catat,
    { cardCY: 380, titleSize: 18, subSize: 13.5, pillStr: 'Anti-Gratifikasi ✓', icon: 'check' }
  );

  drawSolidPill(act10b, 960, 215, 'Setiap Panggilan dan Pertemuan Memiliki Arah yang Dapat Dijelaskan ✓', KK.MINT_DEEP, KK.WHITE_PURE, tArah - 0.35, {
    size: 19, icon: 'check'
  });
  drawSolidPill(act10b, 960, 778, 'Keberhasilan Bertumpu pada: Pemetaan Pihak · Bukti Perilaku · Tujuan Jelas · Pencatatan Etis ✓', KK.NAVY_CARD, KK.WHITE_PURE, tP4_Catat + 0.30, {
    size: 18, icon: 'check'
  });

  // ---------------- ACT 10C (27.30..32.82s local): WARM SUNSET TERRACE OUTRO ("SAMPAI JUMPA!" — MODELED ON S19 ACT 2 OF TC002_L3_KB1_LU3!) ----------------
  const act10c = G({ opacity: '0' }, s.hero);
  act10c.__subTransMode = 'dollyPanRight';

  // Golden Sunset Terrace Backdrop inside act10c
  R(-400, -240, 2720, 1085, 'url(#kkSkySunset)', 0, act10c, { 'data-bg-fixed': '1' });
  EL(960, 620, 1100, 380, 'url(#kkHaloGold)', act10c, { opacity: '0.72', 'data-bg-fixed': '1' });
  CI(1460, 240, 140, 'url(#kkHaloGold)', act10c, { opacity: '0.68', 'data-bg-fixed': '1' });
  CI(1460, 240, 56, '#FFE8A3', act10c, { opacity: '0.90', 'data-bg-fixed': '1' });
  R(-400, 845, 2720, 420, 'url(#kkFloorSunset)', 0, act10c, { 'data-bg-fixed': '1' });
  R(-400, 843, 2720, 5, KK.GOLD_WARM, 0, act10c, { opacity: '0.72', 'data-bg-fixed': '1' });

  // Approved Partnership Banner above the team
  drawWorkstationPlaque(
    act10c, 960, 215, 860, 126,
    'HASIL RENCANA INTERAKSI TERARAH · PT MITRA LOGISTIK',
    'Pak Darma & Bu Wulan Menyetujui Rapat Evaluasi Solusi Resmi',
    'Skor Hubungan Pak Darma Naik 0 → +1 · Kepercayaan Terbangun ✓',
    KK.MINT_VIVID, B + tAct10c + 0.15,
    { icon: 'check' }
  );

  // All 4 Characters Standing Together on the Sunset Terrace Waving Warmly (y = 845)
  const joko10c  = mkKurzChar(act10c, 480,  845, 0.80, 'joko',  1);
  const rani10c  = mkKurzChar(act10c, 800,  845, 0.82, 'rani',  1);
  const nadia10c = mkKurzChar(act10c, 1120, 845, 0.80, 'nadia', -1);
  const darma10c = mkKurzChar(act10c, 1440, 845, 0.80, 'darma', -1);

  // Iconic Solid Capsule "Sampai Jumpa!" (Rule 4 & Rule 9)
  drawSolidPill(act10c, 960, 365, 'Sampai Jumpa!', KK.GOLD_WARM, KK.INK_DARK, tJumpa - 0.15, {
    size: 30, padX: 44
  });
  drawSolidPill(act10c, 960, 778, 'Selamat Menerapkan Perencanaan Interaksi Pelanggan Bisnis yang Terarah & Beretika! ✓', KK.NAVY_CARD, KK.WHITE_PURE, B + tAct10c + 0.25, {
    size: 18.5, icon: 'check'
  });

  const KFS_10A = [
    [0.00,  950, 540, 1.00],
    [6.80,  965, 536, 1.03],
    [13.50, 975, 536, 1.03]
  ];
  const KFS_10B = [
    [13.50, 950, 540, 1.00],
    [20.50, 965, 536, 1.03],
    [27.30, 960, 538, 1.02]
  ];
  const KFS_10C = [
    [27.30, 960, 532, 1.04],
    [29.80, 960, 538, 1.01],
    [32.82, 960, 540, 1.00]
  ];

  ANIM((t) => {
    if (t < B - 0.1 || t > E + 0.1) return;
    const lt = Math.max(0, t - B);
    const u10bRaw = subEnv(lt, tAct10b, tAct10c, 0.58, 0.58);
    const u10c    = subEnv(lt, tAct10c, null, 0.58, 0.55);
    const u10b    = clamp01(u10bRaw * smoothUnderOp(u10c));
    const u10a    = clamp01(smoothUnderOp(subEnv(lt, tAct10b, null, 0.58, 0.55)));

    showAct(act10a, u10a);
    showAct(act10b, u10b);
    showAct(act10c, u10c);
    applyActCam(act10a, KFS_10A, lt);
    applyActCam(act10b, KFS_10B, lt);
    applyActCam(act10c, KFS_10C, lt);

    if (u10a > 0.01) {
      const beamOp = easeInOutCubic(clamp01((t - (tJokoSim - 0.45)) / 0.55)) * 0.75;
      magBeam.setAttribute('opacity', beamOp.toFixed(3));
      animateSceneActor(rani10a, t, [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: tIsiCara, dur: 0.85, pose: 'pointRight' },
        { t: tJokoSim, dur: 0.85, pose: 'presentRight' }
      ], true, B);
      animateSceneActor(nadia10a.ch, t, [
        { t: B + 0.00, dur: 0.00, pose: 'inspectMonitorSeated' },
        { t: tIsiCara, dur: 0.85, pose: 'typingSeated' },
        { t: tJokoSim, dur: 0.85, pose: 'nodApproveSeated' }
      ], false, B);
    }
    if (u10b > 0.01) {
      drawStrokeProgress(traceArc, 980, t, tArah - 0.30, 0.90);
      animateSceneActor(rani10b, t, [
        { t: B + tAct10b, dur: 0.00, pose: 'presentRight' },
        { t: tP2_Bukti,   dur: 0.85, pose: 'pointRight' },
        { t: tArah,       dur: 0.85, pose: 'presentBoth' }
      ], true, B);
      animateSceneActor(nadia10b, t, [
        { t: B + tAct10b, dur: 0.00, pose: 'presentLeft' },
        { t: tP4_Catat,   dur: 0.85, pose: 'pointLeft' }
      ], false, B);
    }
    if (u10c > 0.01) {
      const isSpkOutro = t < B + 29.05;
      animateSceneActor(joko10c,  t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], false, B);
      animateSceneActor(rani10c,  t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], isSpkOutro, B);
      animateSceneActor(nadia10c, t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], false, B);
      animateSceneActor(darma10c, t, [{ t: B + tAct10c, dur: 0.00, pose: 'wave' }], false, B);
    }
  });
})();
