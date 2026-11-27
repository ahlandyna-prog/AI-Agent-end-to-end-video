/* ============================================================================
   TC-002 LEVEL 3 · KB 3 · LU 3 — MERANCANG KEBUTUHAN PERBAIKAN YANG TERUKUR
   PART 2: BLOCKS B07..B12 + PERSISTENT TOP-LEFT STEPPER HUD + CAMERA KEYS
============================================================================ */

/* ============================================================================
   B07 (Slot 6, B = 270.0, dur = 16.800s) — Langkah 5a: Denah Satu Halaman 8 Bagian
============================================================================ */
{
  const B = 6 * SLOT_STRIDE;
  const s = createStage('b07_langkah5_delapan_bagian', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  const act7a = G({}, env.hero);
  R(460, 142, 1000, 628, KK.CREAM_WARM, 26, act7a, { filter: 'url(#propRimShadow)' });
  R(460, 142, 1000, 72, '#15254E', 26, act7a);
  TX_Compat(960, 187, 'LANGKAH 5 • RINGKASAN SATU HALAMAN (8 BAGIAN)', 21.5, 700, KK.GOLD_WARM, act7a, 'middle');

  const sec8Specs = [
    { x: 720, y: 238, lbl: '1. Tren & Alasan', t0: 5.01, col: '#163560' },
    { x: 1200, y: 238, lbl: '2. Kesenjangan', t0: 5.91, col: '#163560' },
    { x: 720, y: 364, lbl: '3. Kebutuhan (Hasil)', t0: 6.91, col: '#184A73' },
    { x: 1200, y: 364, lbl: '4. Indikator & Target', t0: 7.76, col: '#184A73' },
    { x: 720, y: 490, lbl: '5. Rencana Uji Coba', t0: 9.43, col: '#1B617A' },
    { x: 1200, y: 490, lbl: '6. Risiko & Pihak', t0: 10.10, col: '#1B617A' },
    { x: 720, y: 616, lbl: '7. Keputusan Sendiri ✓', t0: 11.87, col: KK.MINT_DEEP },
    { x: 1200, y: 616, lbl: '8. Persetujuan Atasan', t0: 14.27, col: '#2D3A73' }
  ];
  const sec8Cells = sec8Specs.map((sc) => {
    const cg = G({}, act7a);
    R(sc.x - 215, sc.y, 430, 104, sc.col, 18, cg);
    TX_Compat(sc.x, sc.y + 61, sc.lbl, 20.5, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...sc };
  });

  const raka7a = mkLu3Actor(act7a, 240, 825, 0.78, 'raka', 1);
  const nad7a = mkLu3Actor(act7a, 1680, 825, 0.76, 'nadia', -1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak7a = lt >= 0.70 && lt <= 15.40;
    sec8Cells.forEach((sc) => animPop(sc.el, sc.x, sc.y + 52, lt, sc.t0, 0.34, 15));
    lockMouthIfSilent(raka7a, speak7a);
    setCharPosAndOpacity(raka7a, 240, 825, 1.0, 0.78);
    setCharPosAndOpacity(nad7a, 1680, 825, 1.0, 0.76);
    animateSceneActor(raka7a, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak7a, B);
    animateSceneActor(nad7a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
  };
}

/* ============================================================================
   B08 (Slot 7, B = 315.0, dur = 14.800s) — Langkah 5b: Wewenang NusaNet & Buka dengan Keputusan
   - 8a (0.00..10.28s): Split 2-Room Office (Keputusan Sendiri vs Perlu Persetujuan Atasan)
   - 8b (10.28..14.80s): Top Header Callout — Kalimat Lengkap & Buka dengan Keputusan yang Diminta!
============================================================================ */
{
  const B = 7 * SLOT_STRIDE;
  const s = createStage('b08_wewenang_dan_pembuka', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 8a: Split 2-Room Office
  const act8a = G({}, env.hero);
  R(105, 138, 845, 687, '#13274E', 18, act8a, { opacity: '0.88' });
  R(970, 138, 845, 687, '#1B2447', 18, act8a, { opacity: '0.88' });
  R(950, 120, 20, 705, '#09142B', 6, act8a);
  drawSubLampClean(act8a, 525, 'cyan', 146);
  drawSubLampClean(act8a, 1395, 'gold', 146);

  R(315, 162, 420, 44, '#0D1E40', 22, act8a);
  TX_Compat(525, 191, 'KEPUTUSAN SENDIRI ✓', 17, 700, KK.CYAN_NEON, act8a, 'middle');
  R(1185, 162, 420, 44, '#2A1D3D', 22, act8a);
  TX_Compat(1395, 191, 'PERLU PERSETUJUAN ATASAN', 17, 700, KK.GOLD_WARM, act8a, 'middle');

  R(390, 232, 495, 290, '#0D1D3D', 22, act8a, { filter: 'url(#propRimShadow)' });
  const own1G = G({}, act8a);
  R(418, 275, 438, 92, '#163D66', 16, own1G);
  TX_Compat(618, 330, 'Urutan Pelatihan', 21.5, 700, '#FFFFFF', own1G, 'middle');
  drawAnimCheck(own1G, 818, 321, 18, '#FFFFFF', B + 1.45);

  const own2G = G({}, act8a);
  R(418, 392, 438, 92, '#163D66', 16, own2G);
  TX_Compat(618, 447, 'Jadwal Uji Coba', 21.5, 700, '#FFFFFF', own2G, 'middle');
  drawAnimCheck(own2G, 818, 438, 18, '#FFFFFF', B + 2.75);

  R(1025, 232, 495, 290, '#141E3D', 22, act8a, { filter: 'url(#propRimShadow)' });
  const ask1G = G({}, act8a);
  R(1053, 275, 438, 92, '#2B3A6E', 16, ask1G);
  TX_Compat(1272, 330, 'Anggaran Asisten Virtual', 20.5, 700, '#FFFFFF', ask1G, 'middle');

  const ask2G = G({}, act8a);
  R(1053, 392, 438, 92, '#2B3A6E', 16, ask2G);
  TX_Compat(1272, 447, 'Tambahan Jam Pelatihan', 20.5, 700, '#FFFFFF', ask2G, 'middle');

  const raka8a = mkLu3Actor(act8a, 245, 825, 0.78, 'raka', 1);
  const atas8a = mkLu3Actor(act8a, 1665, 825, 0.76, 'atasan', -1);

  // 8b: One-Page Top Opening Rule ("Kalimat Lengkap & Buka dengan Keputusan yang Diminta!")
  const act8b = G({}, env.hero);
  const docCard8b = G({}, act8b);
  R(420, 195, 1080, 520, KK.CREAM_WARM, 28, docCard8b, { filter: 'url(#propRimShadow)' });
  R(420, 195, 1080, 74, '#15254E', 28, docCard8b);
  TX_Compat(960, 242, 'STRUKTUR PEMBUKA DOKUMEN SATU HALAMAN', 21, 700, KK.CYAN_NEON, docCard8b, 'middle');

  const topDecisionG = G({}, docCard8b);
  R(480, 308, 960, 148, KK.MINT_DEEP, 22, topDecisionG);
  TX_Compat(960, 366, 'PARAGRAF PERTAMA: KEPUTUSAN YANG DIMINTA ✓', 21, 700, KK.GOLD_WARM, topDecisionG, 'middle');
  TX_Compat(960, 418, '"Mohon persetujuan anggaran asisten virtual & 7 jam pelatihan."', 20.5, 600, '#FFFFFF', topDecisionG, 'middle');

  const fullSentG = G({}, docCard8b);
  R(540, 505, 840, 132, '#163560', 22, fullSentG);
  TX_Compat(960, 560, 'Tulis dalam Kalimat Lengkap & Jelas', 23, 700, '#FFFFFF', fullSentG, 'middle');
  TX_Compat(960, 606, 'Mudah Dipahami Lintas Fungsi Tanpa Penjelasan Lisan', 18, 600, KK.GOLD_WARM, fullSentG, 'middle');

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak8a = lt >= 1.05 && lt <= 9.40;
    const op8a = subSceneEnv(lt, 0.0, 10.22, 0.01, 0.24);
    const op8b = subSceneEnv(lt, 10.30, null, 0.24, 0.25);
    setActVis(act8a, op8a, 960, 520, 0.02);
    setActVis(act8b, op8b, 960, 515, 0.02);

    if (op8a > 0.01) {
      animPop(own1G, 637, 321, lt, 1.28, 0.34, 15);
      animPop(own2G, 637, 438, lt, 2.58, 0.34, 15);
      animPop(ask1G, 1272, 321, lt, 5.57, 0.34, 15);
      animPop(ask2G, 1272, 438, lt, 7.30, 0.34, 15);
      lockMouthIfSilent(raka8a, speak8a);
      setCharPosAndOpacity(raka8a, 245, 825, op8a, 0.78);
      setCharPosAndOpacity(atas8a, 1665, 825, op8a, 0.76);
      animateSceneActor(raka8a, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak8a, B);
      animateSceneActor(atas8a, t, [{ t: B, dur: 0, pose: 'presentLeft' }], false, B);
    }
    if (op8b > 0.01) {
      animPop(fullSentG, 960, 571, lt, 10.50, 0.34, 16);
      animPop(topDecisionG, 960, 382, lt, 11.88, 0.36, 16);
    }
  };
}

/* ============================================================================
   B09 (Slot 8, B = 360.0, dur = 22.033s) — Langkah 6: Tinjau Berkala & Pemicu 3 Periode
   - 9a (0.00..15.79s): 3 Review Cadences (Mingguan/2-Mingguan, Kuartalan, Tahunan)
   - 9b (15.79..22.03s): Off-Schedule Trigger — Indikator Menurun 3 Periode Berturut-turut!
============================================================================ */
{
  const B = 8 * SLOT_STRIDE;
  const s = createStage('b09_langkah6_tinjau_berkala', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'cyan_command', { horizonY: 825 });

  // 9a: 3 Review Cadences
  const act9a = G({}, env.hero);
  drawSolidPill(act9a, 960, 160, 'Langkah 6 • Irama Tinjauan Berkala', '#15254E', KK.CYAN_NEON, 22, B + 0.55, B + 15.65, 28);

  const cadSpecs9a = [
    { x: 430, title: 'MINGGUAN / 2-MINGGUAN', desc: 'Baca Arah Indikator', sub: 'Pantau Tren Berjalan', col: '#174A75', t0: 3.21 },
    { x: 960, title: 'KUARTALAN', desc: 'Perbarui Tren & Target', sub: 'Sesuaikan Garis Dasar', col: '#1B667D', t0: 6.53 },
    { x: 1490, title: 'TAHUNAN', desc: 'Tinjau Seluruh Rancangan', sub: 'Lanjutkan • Ubah • Hentikan', col: KK.MINT_DEEP, t0: 10.71 }
  ];
  const cadCards9a = cadSpecs9a.map((cd) => {
    const cg = G({}, act9a);
    R(cd.x - 235, 248, 470, 355, '#0E244D', 26, cg, { filter: 'url(#propRimShadow)' });
    R(cd.x - 205, 282, 410, 62, cd.col, 18, cg);
    TX_Compat(cd.x, 322, cd.title, 19.5, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(cd.x, 438, cd.desc, 24, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(cd.x, 518, cd.sub, 18.5, 600, KK.GOLD_WARM, cg, 'middle');
    return { el: cg, ...cd };
  });

  // 9b: Off-Schedule Trigger (3 Consecutive Declining Periods!)
  const act9b = G({}, env.hero);
  const trigCard9b = G({}, act9b);
  R(410, 198, 1100, 515, '#191B3D', 28, trigCard9b, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 264, 'PEMICU PERUBAHAN DI LUAR JADWAL RUTIN', 21, 700, KK.GOLD_WARM, trigCard9b, 'middle');

  // 3 consecutive declining bars (Periode 1 -> Periode 2 -> Periode 3)
  const bars9b = [
    { x: 660, h: 210, lbl: 'Periode 1 ↓', col: '#D98A3C', t0: 18.25 },
    { x: 960, h: 148, lbl: 'Periode 2 ↓', col: '#E65C4F', t0: 18.85 },
    { x: 1260, h: 92, lbl: 'Periode 3 ↓', col: KK.CORAL_CRISIS, t0: 19.35 }
  ].map((b) => {
    const bg = G({}, trigCard9b);
    R(b.x - 85, 545 - b.h, 170, b.h, b.col, 16, bg);
    TX_Compat(b.x, 584, b.lbl, 18.5, 700, '#FFFFFF', bg, 'middle');
    return { el: bg, ...b };
  });

  const alertPill9b = G({}, trigCard9b);
  R(585, 618, 750, 62, KK.CORAL_CRISIS, 31, alertPill9b);
  TX_Compat(960, 658, 'Menurun 3 Periode Beruntun -> Segera Tinjau Ulang !', 20.5, 700, '#FFFFFF', alertPill9b, 'middle');
  const raka9b = mkLu3Actor(act9b, 235, 825, 0.78, 'raka', 1);

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak9b = lt >= 16.10 && lt <= 20.45;
    const op9a = subSceneEnv(lt, 0.0, 15.72, 0.01, 0.25);
    const op9b = subSceneEnv(lt, 15.80, null, 0.25, 0.25);
    setActVis(act9a, op9a, 960, 515, 0.02);
    setActVis(act9b, op9b, 960, 515, 0.02);

    if (op9a > 0.01) {
      cadCards9a.forEach((cc) => animPop(cc.el, cc.x, 425, lt, cc.t0, 0.35, 16));
    }
    if (op9b > 0.01) {
      bars9b.forEach((b) => animPop(b.el, b.x, 500, lt, b.t0, 0.32, 14));
      animPop(alertPill9b, 960, 649, lt, 19.60, 0.36, 14);
      lockMouthIfSilent(raka9b, speak9b);
      setCharPosAndOpacity(raka9b, 235, 825, op9b, 0.78);
      animateSceneActor(raka9b, t, [{ t: B + 15.8, dur: 0, pose: 'pointR' }], speak9b, B);
    }
  };
}

/* ============================================================================
   B10 (Slot 9, B = 405.0, dur = 23.967s) — Kebiasaan Kunci, 3 Lakukan, & 3 Hindari
   - 10a (0.00..6.29s): Brass Padlock Locking "Syarat Lanjut <= 4 Hari" BEFORE Uji Coba Starts!
   - 10b (6.29..15.57s): 3 Emerald LAKUKAN ✓ Pillars
   - 10c (15.57..23.97s): 3 Coral HINDARI ✗ Pitfall Cards
============================================================================ */
{
  const B = 9 * SLOT_STRIDE;
  const s = createStage('b10_kebiasaan_lakukan_hindari', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'office_slate', { horizonY: 825 });

  // 10a: Pre-Pilot Threshold Padlock ("Syarat Lanjut Sebelum Uji Coba Dimulai!")
  const act10a = G({}, env.hero);
  R(450, 215, 1020, 485, '#0F254E', 28, act10a, { filter: 'url(#propRimShadow)' });
  TX_Compat(960, 280, 'KEBIASAAN PALING SERING TERLEWAT', 20, 700, KK.GOLD_WARM, act10a, 'middle');

  const lockWrap10a = G({}, act10a);
  const lockIcon10a = G({ transform: 'translate(960, 425)' }, lockWrap10a);
  PA('M -42 -20 L -42 -62 C -42 -98 42 -98 42 -62 L 42 -20', 'none', lockIcon10a, { stroke: KK.GOLD_WARM, 'stroke-width': '16', 'stroke-linecap': 'round' });
  R(-68, -24, 136, 104, KK.GOLD_WARM, 20, lockIcon10a);
  CI(0, 24, 14, '#15254E', lockIcon10a);

  R(550, 558, 820, 82, KK.MINT_DEEP, 24, act10a);
  TX_Compat(960, 609, 'Tetapkan Syarat Lanjut Sebelum Uji Coba Dimulai ✓', 23, 700, '#FFFFFF', act10a, 'middle');
  const raka10a = mkLu3Actor(act10a, 240, 825, 0.78, 'raka', 1);

  // 10b: 3 Emerald LAKUKAN ✓
  const act10b = G({}, env.hero);
  drawSolidPill(act10b, 960, 165, 'Tiga Kebiasaan yang Wajib Dilakukan ✓', KK.MINT_DEEP, '#FFFFFF', 22, B + 6.50, B + 15.45, 28);
  const doSpecs10b = [
    { x: 430, title: '1. Tulis Sebagai Hasil', sub: 'Bukan Pembelian Alat ✓', t0: 7.68 },
    { x: 960, title: '2. Bersama Pelaksana', sub: 'Target Disepakati Tim ✓', t0: 10.06 },
    { x: 1490, title: '3. Pisahkan Wewenang', sub: 'Sendiri vs Konsultasi ✓', t0: 11.90 }
  ];
  const doCards10b = doSpecs10b.map((ds) => {
    const cg = G({}, act10b);
    R(ds.x - 235, 285, 470, 285, '#0F3847', 26, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(ds.x, 405, ds.title, 25, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(ds.x, 478, ds.sub, 19.5, 600, KK.MINT_VIVID, cg, 'middle');
    return { el: cg, ...ds };
  });

  // 10c: 3 Coral HINDARI ✗
  const act10c = G({}, env.hero);
  drawSolidPill(act10c, 960, 165, 'Tiga Jebakan yang Harus Dihindari ✗', KK.CORAL_CRISIS, '#FFFFFF', 22, B + 15.70, null, 28);
  const dontSpecs10c = [
    { x: 430, title: 'Target Sepihak', sub: 'Tanpa Melibatkan Pelaksana ✗', t0: 15.94 },
    { x: 960, title: 'Melampaui Bukti', sub: 'Klaim Manfaat Berlebihan ✗', t0: 17.49 },
    { x: 1490, title: 'Geser Standar', sub: 'Diubah Setelah Lihat Hasil ✗', t0: 19.84 }
  ];
  const dontCards10c = dontSpecs10c.map((dn) => {
    const cg = G({}, act10c);
    R(dn.x - 235, 285, 470, 285, '#2E1633', 26, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(dn.x, 405, dn.title, 25, 700, '#FFFFFF', cg, 'middle');
    TX_Compat(dn.x, 478, dn.sub, 19.5, 600, KK.CORAL_CRISIS, cg, 'middle');
    return { el: cg, ...dn };
  });

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak10a = lt >= 1.00 && lt <= 5.45;
    const op10a = subSceneEnv(lt, 0.0, 6.23, 0.01, 0.24);
    const op10b = subSceneEnv(lt, 6.31, 15.51, 0.24, 0.24);
    const op10c = subSceneEnv(lt, 15.59, null, 0.24, 0.25);
    setActVis(act10a, op10a, 960, 515, 0.02);
    setActVis(act10b, op10b, 960, 515, 0.02);
    setActVis(act10c, op10c, 960, 515, 0.02);

    if (op10a > 0.01) {
      animPop(lockWrap10a, 960, 425, lt, 2.85, 0.36, 16);
      lockMouthIfSilent(raka10a, speak10a);
      setCharPosAndOpacity(raka10a, 240, 825, op10a, 0.78);
      animateSceneActor(raka10a, t, [{ t: B, dur: 0, pose: 'pointR' }], speak10a, B);
    }
    if (op10b > 0.01) {
      doCards10b.forEach((dc) => animPop(dc.el, dc.x, 427, lt, dc.t0, 0.35, 16));
    }
    if (op10c > 0.01) {
      dontCards10c.forEach((dn) => animPop(dn.el, dn.x, 427, lt, dn.t0, 0.35, 16));
    }
  };
}

/* ============================================================================
   B11 (Slot 10, B = 450.0, dur = 25.467s) — Enam Kendala Umum & Pindahkan Rincian ke Lampiran
============================================================================ */
{
  const B = 10 * SLOT_STRIDE;
  const s = createStage('b11_enam_kendala_lampiran', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'alpine_dawn', { horizonY: 825 });

  const act11 = G({}, env.hero);
  R(-420, 765, 2760, 360, '#122E4D', 0, act11);
  drawModernHouseModel(act11, 1615, 768, 0.68);

  const card11G = G({}, act11);
  R(390, 215, 960, 415, '#0F2248', 28, card11G, { filter: 'url(#propRimShadow)' });
  const badge11Bg = R(440, 250, 128, 46, KK.GOLD_WARM, 23, card11G);
  const badge11Tx = TX_Compat(504, 281, '1/6', 21, 700, '#0E1C3D', card11G, 'middle');
  TX_Compat(600, 281, 'KENDALA UMUM & SOLUSI RANCANGAN', 19, 700, KK.CYAN_NEON, card11G, 'start');

  R(440, 326, 860, 112, '#3D1B35', 20, card11G);
  const prob11Tx = TX_Compat(870, 392, '', 24, 700, '#FFFFFF', card11G, 'middle');

  const sol11Wrap = G({}, card11G);
  R(440, 468, 860, 118, KK.MINT_DEEP, 20, sol11Wrap);
  const sol11Tx = TX_Compat(870, 537, '', 24.5, 700, KK.GOLD_WARM, sol11Wrap, 'middle');

  const raka11 = mkLu3Actor(act11, 210, 825, 0.78, 'raka', 1);

  const obs6List = [
    { t0: 1.10, tSol: 5.20, idx: '1/6', prob: 'Kebutuhan Terdengar Seperti Pembelian Alat', sol: 'Tulis Sebagai Hasil Kinerja ✓' },
    { t0: 6.95, tSol: 8.20, idx: '2/6', prob: 'Target Ditolak oleh Tim', sol: 'Libatkan Pelaksana Sejak Awal ✓' },
    { t0: 9.75, tSol: 11.75, idx: '3/6', prob: 'Target Bertentangan Antarfungsi', sol: 'Adakan Penyelarasan Lintas Fungsi ✓' },
    { t0: 13.35, tSol: 15.05, idx: '4/6', prob: 'Manfaat Dianggap Berlebihan', sol: 'Pakai Angka yang Dapat Diuji ✓' },
    { t0: 16.75, tSol: 19.05, idx: '5/6', prob: 'Uji Coba Gagal Saat Diperluas', sol: 'Pilih Area Uji Coba yang Beragam ✓' },
    { t0: 20.70, tSol: 23.10, idx: '6/6', prob: 'Rancangan Melebihi Satu Halaman', sol: 'Pindahkan Rincian ke Lampiran ✓' }
  ];

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak11 = lt >= 1.10 && lt <= 24.45;
    let cur = obs6List[0];
    for (const ob of obs6List) {
      if (lt >= ob.t0) cur = ob;
    }
    badge11Tx.textContent = cur.idx;
    prob11Tx.textContent = cur.prob;
    sol11Tx.textContent = cur.sol;
    const uSol = backOutC(clamp01((lt - cur.tSol) / 0.32), 1.25);
    sol11Wrap.setAttribute('opacity', clamp01((lt - cur.tSol) / 0.20).toFixed(2));
    sol11Wrap.setAttribute('transform', 'translate(870,527) scale(' + Math.max(0.01, lerp(0.88, 1.0, uSol)).toFixed(3) + ') translate(-870,-527)');

    lockMouthIfSilent(raka11, speak11);
    setCharPosAndOpacity(raka11, 210, 825, 1.0, 0.78);
    animateSceneActor(raka11, t, [{ t: B, dur: 0, pose: 'presentRight' }], speak11, B);
  };
}

/* ============================================================================
   B12 (Slot 11, B = 495.0, dur = 14.100s) — Sintesis 6 Langkah -> Gedung Kokoh & Senja Penutup
   - 12a (0.00..9.07s): 6 Synthesis Badges + Completed NusaNet Service House/Building!
   - 12b (9.07..14.10s): Golden-Hour Courtyard Sunset + 4 Characters Waving (3.50s Serene Outro!)
============================================================================ */
{
  const B = 11 * SLOT_STRIDE;
  const s = createStage('b12_sintesis_gedung_closing', B, B + 42.0, 'dark');
  const env = buildKurzKokBisaWorld(s, 'warm_sunset', { horizonY: 825 });

  // 12a: 6 Synthesis Stones Flanking Completed Modern House/Hub (Callback to B01 Painting -> Real Building!)
  const act12a = G({}, env.hero);
  const completedHouseWrap12a = G({}, act12a);
  drawModernHouseModel(completedHouseWrap12a, 960, 775, 0.96);
  drawSolidPill(act12a, 960, 168, 'Dari Denah & Ukuran Menjadi Kebutuhan yang Siap Dibangun ✓', '#15254E', KK.GOLD_WARM, 22, B + 0.75, B + 8.95, 28);

  const syn6Specs = [
    { x: 355, y: 305, lbl: '1. Tulis Hasil ✓', t0: 0.95 },
    { x: 355, y: 445, lbl: '2. Sepakati Target ✓', t0: 2.81 },
    { x: 355, y: 585, lbl: '3. Timbang Jujur ✓', t0: 3.95 },
    { x: 1565, y: 305, lbl: '4. Uji Coba ✓', t0: 5.33 },
    { x: 1565, y: 445, lbl: '5. Satu Halaman ✓', t0: 6.05 },
    { x: 1565, y: 585, lbl: '6. Tinjau Berkala ✓', t0: 7.87 }
  ];
  const syn6Pills = syn6Specs.map((sy) => {
    const cg = G({}, act12a);
    R(sy.x - 195, sy.y - 46, 390, 92, KK.MINT_DEEP, 22, cg, { filter: 'url(#propRimShadow)' });
    TX_Compat(sy.x, sy.y + 8, sy.lbl, 21.5, 700, '#FFFFFF', cg, 'middle');
    return { el: cg, ...sy };
  });

  // 12b: Golden-Hour Courtyard Sunset + Completed Building + 4 Characters Waving (Pure Warm Focus — Zero Floating Text!)
  const act12b = G({}, env.hero);
  R(-420, 790, 2760, 330, '#163457', 0, act12b);
  R(95, 796, 1210, 28, KK.WOOD_WARM, 10, act12b);
  drawModernHouseModel(act12b, 1560, 795, 0.84);

  const atas12b = mkLu3Actor(act12b, 315, 825, 0.76, 'atasan', 1);
  const raka12b = mkLu3Actor(act12b, 585, 825, 0.80, 'raka', 1);
  const nad12b = mkLu3Actor(act12b, 855, 825, 0.77, 'nadia', -1);
  const tek12b = mkLu3Actor(act12b, 1115, 825, 0.77, 'teknisi', -1, { helmet: true });

  s.tick = (t) => {
    const lt = Math.max(0, t - B);
    const speak12b = lt >= 9.20 && lt <= 10.15; // Strict mouth lock during 3.50s silent sunset outro!
    const op12a = subSceneEnv(lt, 0.0, 9.02, 0.01, 0.25);
    const op12b = subSceneEnv(lt, 9.10, null, 0.25, 0.25);
    setActVis(act12a, op12a, 960, 520, 0.02);
    setActVis(act12b, op12b, 960, 520, 0.02);

    if (op12a > 0.01) {
      syn6Pills.forEach((sp) => animPop(sp.el, sp.x, sp.y, lt, sp.t0, 0.32, 14));
      animPop(completedHouseWrap12a, 960, 620, lt, 0.45, 0.45, 18);
    }
    if (op12b > 0.01) {
      lockMouthIfSilent(raka12b, speak12b);
      setCharPosAndOpacity(atas12b, 315, 825, op12b, 0.76);
      setCharPosAndOpacity(raka12b, 585, 825, op12b, 0.80);
      setCharPosAndOpacity(nad12b, 855, 825, op12b, 0.77);
      setCharPosAndOpacity(tek12b, 1115, 825, op12b, 0.77);
      animateSceneActor(atas12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], false, B);
      animateSceneActor(raka12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], speak12b, B);
      animateSceneActor(nad12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], false, B);
      animateSceneActor(tek12b, t, [{ t: B + 9.1, dur: 0, pose: 'wave' }], false, B);
      applyActorMood(atas12b, t, 'happy');
      applyActorMood(raka12b, t, 'happy', { isSpeaking: speak12b });
      applyActorMood(nad12b, t, 'happy');
      applyActorMood(tek12b, t, 'happy');
    }
  };
}

/* ============================================================================
   PERSISTENT TOP-LEFT STUDIO STEPPER HUD (1..6 Foundation Pillars Morphing from B01 1c!)
============================================================================ */
(function initKb3Lu3StepperHud() {
  const hudG = G({ id: 'kkPersistentStepperHud', 'pointer-events': 'none' }, rootSvg);
  const pillBg = R(24, 18, 430, 62, '#102048', 31, hudG, { opacity: '0' });
  const stepLbl = TX_Compat(239, 102, '', 14.5, 600, KK.GOLD_WARM, hudG, 'middle', { opacity: '0' });

  const morphSheetG = G({ transform: 'translate(399, 49)' }, hudG);
  R(-37, -22, 74, 44, '#0B1736', 6, morphSheetG, { stroke: '#7CC6CE', 'stroke-width': '1.5' });
  const thumbCells = [0, 1, 2, 3, 4, 5].map((idx) => {
    const cx = -32 + (idx % 2) * 34;
    const cy = -18 + Math.floor(idx / 2) * 13;
    return R(cx, cy, 30, 10, '#243B6B', 2, morphSheetG);
  });

  const stones = Array.from({ length: 6 }, (_, i) => {
    const sx = 58 + i * 50;
    const g = G({ transform: 'translate(' + sx + ', 49)' }, hudG);
    const halo = CI(0, 0, 22, KK.GOLD_WARM, g, { opacity: '0' });
    const stone = CI(0, 0, 17, '#243B6B', g);
    const num = TX_Compat(0, 6, String(i + 1), 15, 600, '#8FA8D6', g, 'middle');
    return { g, sx, halo, stone, num };
  });

  const slotStepMap = {
    1: { active: 0, done: 0, filled: 0, txt: 'Kasus NusaNet • Penyelarasan Lintas Fungsi' },
    2: { active: 1, done: 0, filled: 1, txt: 'Langkah 1 • Pernyataan Kebutuhan 5 Unsur' },
    3: { active: 2, done: 1, filled: 2, txt: 'Langkah 2 • Tetapkan Target Bersama' },
    4: { active: 3, done: 2, filled: 3, txt: 'Langkah 3 • Timbang 5 Hal & Biaya Tersembunyi' },
    5: { active: 4, done: 3, filled: 4, txt: 'Langkah 4 • Uji Coba & Pihak Terkait' },
    6: { active: 5, done: 4, filled: 5, txt: 'Langkah 5 • Satu Halaman 8 Bagian' },
    7: { active: 5, done: 4, filled: 5, txt: 'Langkah 5 • Wewenang & Keputusan Diminta' },
    8: { active: 6, done: 5, filled: 6, txt: 'Langkah 6 • Tinjau Berkala & Pemicu' }
  };

  function setDocked(info, alpha = 1.0) {
    hudG.setAttribute('opacity', alpha.toFixed(3));
    pillBg.setAttribute('opacity', (0.92 * alpha).toFixed(3));
    stepLbl.textContent = info.txt;
    stepLbl.setAttribute('opacity', (0.95 * alpha).toFixed(3));
    morphSheetG.setAttribute('opacity', alpha.toFixed(3));
    thumbCells.forEach((el, ci) => el.setAttribute('fill', ci < info.filled ? '#7CC6CE' : '#243B6B'));
    for (let i = 0; i < 6; i++) {
      const idx1 = i + 1;
      const se = stones[i];
      let sCol = '#243B6B', tCol = '#9BB4E2', haloOp = 0, sc = 1.0;
      if (idx1 <= info.done) { sCol = '#2796A3'; tCol = '#FFFFFF'; }
      else if (idx1 === info.active) { sCol = KK.GOLD_WARM; tCol = '#0E1C3D'; haloOp = 0.42; sc = 1.12; }
      se.stone.setAttribute('fill', sCol);
      se.num.setAttribute('fill', tCol);
      se.halo.setAttribute('opacity', haloOp.toFixed(2));
      se.g.setAttribute('opacity', '1');
      se.g.setAttribute('transform', 'translate(' + se.sx.toFixed(1) + ', 49) scale(' + sc.toFixed(3) + ')');
    }
  }

  const hudFn = (t) => {
    const activeSlot = window.__ACTIVE_SLOT !== undefined ? window.__ACTIVE_SLOT : Math.floor((t + 0.0005) / SLOT_STRIDE);
    const curLt = window.__CUR_LT !== undefined ? window.__CUR_LT : Math.max(0, t - activeSlot * SLOT_STRIDE);

    if (activeSlot === 0) {
      if (curLt < 10.10) { hudG.setAttribute('opacity', '0'); return; }
      hudG.setAttribute('opacity', '1');
      const MORPH_T0 = 13.45;
      const uCap = easeInOutCubic(clamp01((curLt - (MORPH_T0 + 0.40)) / 0.55));
      pillBg.setAttribute('opacity', (0.92 * uCap).toFixed(3));
      stepLbl.textContent = '6 Langkah • Kebutuhan Terukur 1 Halaman';
      stepLbl.setAttribute('opacity', (0.95 * uCap).toFixed(3));
      morphSheetG.setAttribute('opacity', uCap.toFixed(3));

      for (let i = 0; i < 6; i++) {
        const se = stones[i];
        const tDrop = 10.15 + i * 0.15;
        const dropU = clamp01((curLt - tDrop) / 0.30);
        if (dropU <= 0.001) { se.g.setAttribute('opacity', '0'); continue; }
        const sx0 = 345 + i * 165;
        const sy0 = 602 - (1 - backOutC(dropU, 1.30)) * 30;
        const uM = easeInOutCubic(clamp01((curLt - (MORPH_T0 + i * 0.03)) / 0.80));
        const curX = lerp(sx0, se.sx, uM);
        const curY = lerp(sy0, 49, uM) - Math.sin(uM * Math.PI) * 52;
        const curSc = lerp(1.28, i === 0 ? 1.12 : 1.0, uM);
        se.g.setAttribute('opacity', clamp01(dropU * 2.2).toFixed(3));
        se.g.setAttribute('transform', 'translate(' + curX.toFixed(1) + ',' + curY.toFixed(1) + ') scale(' + curSc.toFixed(3) + ')');
        se.stone.setAttribute('fill', i === 0 ? KK.GOLD_WARM : (uM > 0.65 ? '#243B6B' : '#2796A3'));
        se.num.setAttribute('fill', i === 0 ? '#0E1C3D' : (uM > 0.65 ? '#9BB4E2' : '#FFFFFF'));
      }
      return;
    }

    const info = slotStepMap[activeSlot];
    if (!info) { hudG.setAttribute('opacity', '0'); return; }
    setDocked(info, 1.0);
  };
  hudFn._stageIdx = -1;
  ANIMS.push(hudFn);
})();

/* ============================================================================
   MULTI-ANGLE LINEAR SPATIAL + EASY-EASE TEMPORAL CAMERA KEYS (Zero Wobble!)
============================================================================ */
KEYS = {
  b01_arsitek_denah_rumah: [
    [0.0,   960, 535, 1.00],
    [4.20,  980, 540, 1.03],
    [8.60,  960, 535, 1.00],
    [8.90,  960, 520, 0.98],
    [16.70, 980, 520, 1.01]
  ],
  b02_nusanet_lintas_fungsi: [
    [0.0,   945, 520, 1.00],
    [9.60,  985, 515, 1.03],
    [9.85,  960, 520, 0.99],
    [16.43, 960, 510, 1.03]
  ],
  b03_langkah1_lima_unsur: [
    [0.0,   960, 520, 0.98],
    [4.60,  960, 520, 0.98],
    [10.90, 960, 580, 1.24],
    [11.65, 960, 580, 1.24],
    [11.95, 960, 515, 0.99],
    [16.50, 980, 505, 1.05],
    [16.80, 960, 515, 0.99],
    [21.67, 985, 510, 1.03]
  ],
  b04_langkah2_target_bersama: [
    [0.0,   940, 520, 0.99],
    [11.15, 990, 520, 1.02],
    [11.40, 960, 515, 1.00],
    [14.33, 960, 505, 1.06]
  ],
  b05_langkah3_timbang_lima: [
    [0.0,   960, 515, 0.99],
    [13.95, 960, 515, 1.03],
    [14.20, 960, 515, 0.99],
    [21.05, 960, 505, 1.05],
    [21.30, 960, 520, 1.00],
    [25.60, 960, 530, 1.06]
  ],
  b06_langkah4_ujicoba_pihak: [
    [0.0,   960, 515, 0.99],
    [20.15, 980, 515, 1.03],
    [20.45, 960, 515, 0.99],
    [31.77, 960, 510, 1.03]
  ],
  b07_langkah5_delapan_bagian: [
    [0.0,   960, 515, 0.98],
    [4.80,  960, 515, 0.99],
    [15.60, 960, 485, 1.15],
    [16.80, 960, 485, 1.15]
  ],
  b08_wewenang_dan_pembuka: [
    [0.0,   940, 520, 0.99],
    [10.15, 990, 520, 1.02],
    [10.40, 960, 515, 0.99],
    [14.80, 960, 495, 1.08]
  ],
  b09_langkah6_tinjau_berkala: [
    [0.0,   940, 515, 0.99],
    [15.65, 990, 515, 1.02],
    [15.90, 960, 515, 0.99],
    [22.03, 960, 510, 1.05]
  ],
  b10_kebiasaan_lakukan_hindari: [
    [0.0,   960, 515, 1.00],
    [6.15,  960, 505, 1.06],
    [6.40,  960, 515, 0.99],
    [15.45, 960, 515, 1.02],
    [15.70, 960, 515, 0.99],
    [23.97, 960, 515, 1.02]
  ],
  b11_enam_kendala_lampiran: [
    [0.0,   945, 515, 0.99],
    [12.80, 970, 510, 1.02],
    [25.47, 990, 510, 1.04]
  ],
  b12_sintesis_gedung_closing: [
    [0.0,   960, 520, 0.99],
    [8.95,  960, 510, 1.04],
    [9.20,  960, 525, 0.99],
    [14.10, 950, 520, 0.97]
  ]
};
