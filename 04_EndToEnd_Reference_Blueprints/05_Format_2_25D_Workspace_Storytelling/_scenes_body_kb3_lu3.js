
// Illustrated Character Portrait Avatar inside CRM Customer Profile Cards (100% consistent with studio character rig)
let __portraitSeq = 0;
function drawCustomerPortraitAvatar(parent, cx, cy, r = 48) {
  const clipId = 'kakSariAvatarClip_' + (++__portraitSeq);
  const defs = N('defs', {}, parent);
  const cp = N('clipPath', { id: clipId }, defs);
  CI(0, 0, r - 2, WHITE, cp);

  const wrap = G({ transform: 'translate(' + cx + ',' + cy + ')' }, parent);
  CI(0, 0, r + 3, '#FDECEF', wrap, { stroke: '#F26B7A', 'stroke-width': 3.2 });
  CI(0, 0, r - 2, '#FFF5F6', wrap);

  const inner = G({ 'clip-path': 'url(#' + clipId + ')' }, wrap);
  PA('M -34 -18 C -36 -44 36 -44 34 -18 L 37 16 C 37 22 28 24 22 22 L -22 22 C -28 24 -37 22 -37 16 Z', '#1D2B5B', inner);
  R(-8, 12, 16, 16, '#FFFFFF', 6, inner);
  PA('M -36 52 C -34 26 -18 22 0 22 C 18 22 34 26 36 52 Z', '#F26B7A', inner);
  PA('M -13 23 L 0 50 L 13 23 Z', '#FFF7EB', inner);
  EL(0, -4, 23, 22, '#FFFFFF', inner);
  EL(-13, 1, 4.5, 2.6, '#FFB7C2', inner, { opacity: 0.55 });
  EL(13,  1, 4.5, 2.6, '#FFB7C2', inner, { opacity: 0.55 });
  EL(-8.5, -5, 3.2, 4.0, '#18244E', inner);
  EL(8.5,  -5, 3.2, 4.0, '#18244E', inner);
  CI(-7.5, -6.5, 1.2, WHITE, inner);
  CI(9.5,  -6.5, 1.2, WHITE, inner);
  PA('M -13 -12 Q -8.5 -14.5 -4.5 -12.5', 'none', inner, { stroke: '#1D2B5B', 'stroke-width': 1.8, 'stroke-linecap': 'round' });
  PA('M 4.5 -12.5 Q 8.5 -14.5 13 -12', 'none', inner, { stroke: '#1D2B5B', 'stroke-width': 1.8, 'stroke-linecap': 'round' });
  PA('M -5.5 5.5 Q 0 10.5 5.5 5.5', 'none', inner, { stroke: '#1D2B5B', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
  PA('M -25 -15 C -22 -34 22 -34 25 -15 C 14 -21 -2 -18 -14 -12 C -19 -9 -23 -11 -25 -15 Z', '#24356E', inner);
  return wrap;
}

/* ============================================================================
   BLOK 01 · TH01 (Slot 0: 0.0..15.0s | Video 00:00.00 – 00:07.82 · dur = 7.82s)
   - VO (lt = 2.00..7.82s):
     "Kesenjangan(2.03) sudah(2.58) ditemukan,(2.80) prioritasnya(3.36) sudah(4.24)
      ditentukan.(4.55) Tapi(5.42) analisis(5.76) saja(6.27) tidak(6.62) cukup.(6.90-7.64)"
   VISUAL METAFORA JEMBATAN ANALISIS YANG BELUM TERSAMBUNG (MINIM TEKS, 1-BY-1, 0% OVERLAP):
   - Raka di studio bersama Nadia & Agen CS di belakang
   - Kanan: Ilustrasi 3 Tahap Visual (1. Lensa Celah -> 2. Podium Prioritas -> 3. Jembatan Terputus "Analisis Saja Tidak Cukup!")
============================================================================ */
{
  const B = 0.0;
  const s = createStage('th01_gap_and_priority_not_enough', B, B + 14.8, 'dark');
  const room = buildInsightCommandRoom(s, { B, topic: 'tri_stream' });

  s.dofFn = (t) => {
    const lt = Math.max(0, t - B);
    const rf = easeInOutCubic(clamp01((lt - 1.30) / 0.78));
    return {
      far:   lerp(2.2, 6.0, rf),
      mid:   lerp(0.0, 4.4, rf),
      hero:  lerp(3.4, 0.0, rf),
      bokeh: lerp(9.0, 12.0, rf)
    };
  };

  const raka = mkInsightChar(room.hero, 395, 1005, 1.38, 'raka', 1, { frontGaze: true });

  const hubWrap = G({ transform: 'translate(1345, 485)' }, room.hero);

  // 1-by-1 Visual 1 ("Kesenjangan sudah ditemukan" @ B + 2.03s): Magnifying Lens over Gap Document
  const step1G = G({ transform: 'translate(-255, -75)' }, hubWrap);
  R(-115, -105, 230, 210, 'rgba(18, 38, 88, 0.95)', 24, step1G, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  // Document & Magnifying Glass Illustration
  R(-46, -72, 72, 88, '#17377A', 10, step1G, { stroke: WHITE, 'stroke-width': 2.2 });
  LN('M -30 -48 L 8 -48 M -30 -28 L -4 -28 M -30 -8 L 10 -8', TEAL_LIGHT, 4.0, step1G, { 'stroke-linecap': 'round' });
  CI(14, -14, 30, '#0D1C44', step1G, { stroke: GOLD_ACCENT, 'stroke-width': 4.2 });
  LN('M 36 8 L 56 28', GOLD_ACCENT, 6.0, step1G, { 'stroke-linecap': 'round' });
  TX(0, 68, 'Gap Ditemukan', 17.5, WHITE, step1G, { weight: 700 });
  drawAnimCheck(step1G, 82, -74, B + 2.75, 17, WHITE, MINT_OK);
  REV(step1G, B + 2.03, 0, -18);

  // 1-by-1 Visual 2 ("prioritasnya sudah ditentukan" @ B + 3.36s): 3-Step Golden Priority Podium
  const step2G = G({ transform: 'translate(15, -75)' }, hubWrap);
  R(-115, -105, 230, 210, 'rgba(18, 38, 88, 0.95)', 24, step2G, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  // Podium #1, #2, #3 Illustration
  R(-62, -16, 36, 42, TEAL_LIGHT, 6, step2G);
  R(-18, -58, 36, 84, GOLD_ACCENT, 6, step2G);
  TX(0, -30, '1', 20, NAVY_DEEP, step2G, { weight: 700 });
  R(26, -34, 36, 60, MINT_OK, 6, step2G);
  PA('M 0 -86 L 6 -72 L 20 -72 L 9 -63 L 13 -49 L 0 -57 L -13 -49 L -9 -63 L -20 -72 L -6 -72 Z', GOLD_ACCENT, step2G);
  TX(0, 68, 'Prioritas Jelas', 17.5, GOLD_ACCENT, step2G, { weight: 700 });
  drawAnimCheck(step2G, 82, -74, B + 4.45, 17, WHITE, MINT_OK);
  REV(step2G, B + 3.36, 0, -18);

  // 1-by-1 Visual 3 ("Tapi analisis saja tidak cukup" @ B + 5.42s): Unfinished Bridge Over Chasm Metaphor
  const step3G = G({ transform: 'translate(285, -75)' }, hubWrap);
  R(-115, -105, 230, 210, 'rgba(58, 20, 42, 0.96)', 24, step3G, {
    stroke: CORAL_ALERT,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  // Broken Bridge & Warning Triangle Illustration
  PA('M -88 18 L -24 18 L -24 38 L -88 38 Z', TEAL_LIGHT, step3G);
  PA('M 24 18 L 88 18 L 88 38 L 24 38 Z', '#4A6288', step3G);
  LN('M -20 18 L 20 18', CORAL_ALERT, 4.0, step3G, { 'stroke-dasharray': '7 6' });
  PA('M 0 -70 L 38 -6 L -38 -6 Z', CORAL_ALERT, step3G, { stroke: WHITE, 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
  TX(0, -16, '!', 32, WHITE, step3G, { weight: 700 });
  TX(0, 68, 'Belum Cukup!', 18.0, '#FFD4DC', step3G, { weight: 700 });
  REV(step3G, B + 5.42, 0, -18);

  // Connecting progress bar below (`B + 5.65s`)
  const warnBridgePill = G({ transform: 'translate(15, 118)' }, hubWrap);
  R(-245, -26, 490, 52, 'rgba(58, 22, 44, 0.96)', 26, warnBridgePill, { stroke: CORAL_ALERT, 'stroke-width': 2.8 });
  TX(0, 7, 'Analisis Saja Tidak Cukup', 19.0, GOLD_ACCENT, warnBridgePill, { weight: 700 });
  REV(warnBridgePill, B + 5.65, 0, 14);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 2.00 && lt <= 7.68;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 2.05, dur: 0.88, pose: 'presentRight' },
        { t: B + 3.36, dur: 0.88, pose: 'pointRight' },
        { t: B + 5.42, dur: 0.88, pose: 'presentBoth' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   BLOK 02 · B01 (Slot 1: 15.0..30.0s | Video 00:07.82 – 00:13.41 · dur = 5.59s)
   VO (lt = 0.00..5.59s):
   "Tanpa(0.14) opsi(0.47) tindak(0.75) lanjut(1.06) yang konkret,(1.26-1.86)
    semua temuan itu(1.86-2.70) tidak memberikan nilai apapun bagi organisasi.(2.70-5.40)"
   AKTIVITAS NYATA + METAFORA TIMBANGAN NILAI ORGANISASI (MINIM TEKS, 1-BY-1, 0% OVERLAP):
   - Kiri: Staf duduk pasif di meja kerja dengan map temuan mengendap
   - Tengah: Metafora Timbangan Nilai Organisasi yang jatuh ke angka "NILAI = 0"
   - Kanan: Raka membawa roda gigi & tablet tindak lanjut konkret
============================================================================ */
{
  const B = 15.0;
  const s = createStage('b01_findings_without_options_zero_value', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT REAL ACTIVITY: Seated staff with idle stack of gap-finding reports
  const idleDesk = mkSeatedWorkstationActor(env.hero, 215, 798, 0.85, 'analyst_m', 1, {
    monCol: '#8CA0B5',
    monScreen: '#32425A',
    deskBody: '#556780'
  });

  // Illustrated Stack of Idle Report Folders above left desk (`B + 0.25s`, minimal 2-word label)
  const idleStackG = G({ transform: 'translate(310, 340)' }, env.hero);
  R(-135, -56, 270, 112, '#1B2D58', 22, idleStackG, { stroke: CORAL_ALERT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  R(-95, -32, 64, 16, '#6E85A6', 4, idleStackG);
  R(-95, -12, 76, 16, '#8CA4C4', 4, idleStackG);
  R(-95, 8, 56, 16, '#5A7192', 4, idleStackG);
  TX(26, -4, 'Tanpa Opsi', 17.5, WHITE, idleStackG, { weight: 700 });
  TX(26, 22, 'Konkret', 17.5, CORAL_ALERT, idleStackG, { weight: 700 });
  drawAnimCross(idleStackG, 102, -32, B + 0.75, 16, CORAL_ALERT, WHITE);
  REV(idleStackG, B + 0.25, 0, -14);

  // 2. CENTER METAPHOR (`cx = 940, cy = 500`): Large Organizational Value Scale tipping down to 0
  const scaleWrap = G({ transform: 'translate(940, 505)' }, env.hero);
  R(-110, 155, 220, 24, '#1A2B56', 12, scaleWrap);
  R(-14, -95, 28, 255, '#273E74', 10, scaleWrap);
  CI(0, -95, 26, GOLD_ACCENT, scaleWrap, { stroke: NAVY_DEEP, 'stroke-width': 3.2 });

  const beamG = G({ transform: 'translate(0, -95)', 'data-self-tf': '1' }, scaleWrap);
  R(-250, -9, 500, 18, GOLD_ACCENT, 9, beamG, { stroke: NAVY_DEEP, 'stroke-width': 2.4 });
  // Left pan: Stack of findings ("Temuan Gap")
  const panL = G({ transform: 'translate(-195, 0)' }, beamG);
  LN('M -48 8 L 0 92 M 48 8 L 0 92', '#4A6282', 3.0, panL);
  R(-95, 88, 190, 18, '#1D3368', 9, panL);
  R(-78, 28, 156, 60, '#173475', 14, panL, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  TX(0, 64, 'Temuan Gap', 16.5, WHITE, panL, { weight: 700 });
  // Right pan: Organizational Value = 0
  const panR = G({ transform: 'translate(195, 0)' }, beamG);
  LN('M -48 8 L 0 92 M 48 8 L 0 92', '#4A6282', 3.0, panR);
  R(-95, 88, 190, 18, '#3B1830', 9, panR);
  R(-86, 18, 172, 70, CORAL_ALERT, 16, panR, { stroke: WHITE, 'stroke-width': 2.8 });
  TX(0, 50, 'NILAI = 0', 21.0, WHITE, panR, { weight: 700 });
  TX(0, 74, 'Bagi Organisasi', 13.5, '#FFE4E8', panR, { weight: 600 });
  REV(scaleWrap, B + 1.85, 0, 18);

  // 3. RIGHT PROTAGONIST ACTIVITY (`x = 1615, floorY = 800`): Raka stepping up with concrete action
  const raka = mkInsightChar(env.hero, 1615, 800, 0.94, 'raka', -1, { withTablet: true });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const tipU = easeOutBack(clamp01((lt - 1.95) / 1.10));
    const tiltDeg = lerp(0, -12.0, tipU);
    beamG.setAttribute('transform', 'translate(0, -95) rotate(' + tiltDeg.toFixed(2) + ')');

    animateLeadPresenter(
      idleDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'idleWaitSeated' },
        { t: B + 1.50, dur: 1.00, pose: 'confused' }
      ],
      false
    );
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 2.70, dur: 0.95, pose: 'pointLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 03 · TH02 (Slot 2: 30.0..45.0s | Video 00:13.41 – 00:18.85 · dur = 5.44s)
   VO (lt = 0.00..5.44s):
   "Bagaimana(0.04) merumuskan(0.29) rekomendasi(0.89) yang benar-benar bisa dijalankan?(1.43-3.25)
    Itu yang akan kita bahas di video ini.(3.25-5.23)"
   METAFORA KOMPAS EKSEKUSI REKOMENDASI DENGAN 3 IKON VISUAL MURNI (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 30.0;
  const s = createStage('th02_actionable_recommendation_compass', B, B + 14.8, 'dark');
  const room = buildInsightCommandRoom(s, { B, topic: 'tri_stream' });

  s.dofFn = () => ({ far: 5.8, mid: 4.2, hero: 0.0, bokeh: 11.6 });

  // Topic Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.55s`)
  addTopicPopUpCard(s, B, 0.08, 1.55, '', 'Actionable CRM Recommendation', GOLD_ACCENT);

  const raka = mkInsightChar(room.hero, 395, 1005, 1.38, 'raka', 1, { frontGaze: true });

  // Actionable Recommendation Compass Rig on Right (`x = 1365, y = 475`) — Pure Icons + 1 Short Keyword Pill
  const triG = G({ transform: 'translate(1365, 475)' }, room.hero);

  // 3 Pure Visual Icon Satellites (`B + 1.68s`, `B + 1.98s`, `B + 2.28s`)
  // Satellite 1 (Left): Jigsaw Puzzle Piece Icon (Opsi)
  const sat1 = G({ transform: 'translate(-235, -155)' }, triG);
  LN('M 35 35 L 135 125', TEAL_LIGHT, 3.2, sat1, { 'stroke-dasharray': '8 6' });
  CI(0, 0, 48, '#13285E', sat1, { stroke: TEAL_LIGHT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  R(-20, -20, 40, 40, TEAL_LIGHT, 8, sat1);
  CI(0, -24, 9, TEAL_LIGHT, sat1);
  CI(24, 0, 9, TEAL_LIGHT, sat1);
  REV(sat1, B + 1.68, 0, -16);

  // Satellite 2 (Top): Balance Scale Icon (Kelayakan)
  const sat2 = G({ transform: 'translate(0, -205)' }, triG);
  LN('M 0 48 L 0 145', GOLD_ACCENT, 3.2, sat2, { 'stroke-dasharray': '8 6' });
  CI(0, 0, 48, '#13285E', sat2, { stroke: GOLD_ACCENT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  R(-22, 18, 44, 6, GOLD_ACCENT, 3, sat2);
  R(-3, -18, 6, 38, GOLD_ACCENT, 3, sat2);
  R(-26, -14, 52, 5, WHITE, 2.5, sat2);
  CI(-22, 4, 8, TEAL_LIGHT, sat2);
  CI(22, 4, 8, MINT_OK, sat2);
  REV(sat2, B + 1.98, 0, -16);

  // Satellite 3 (Right): Customer Heart/Smile Icon (Dampak Pelanggan)
  const sat3 = G({ transform: 'translate(235, -155)' }, triG);
  LN('M -35 35 L -135 125', MINT_OK, 3.2, sat3, { 'stroke-dasharray': '8 6' });
  CI(0, 0, 48, '#13285E', sat3, { stroke: MINT_OK, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  CI(0, 0, 24, MINT_OK, sat3);
  CI(-8, -5, 3.2, NAVY_DEEP, sat3);
  CI(8, -5, 3.2, NAVY_DEEP, sat3);
  PA('M -10 5 Q 0 14 10 5', 'none', sat3, { stroke: NAVY_DEEP, 'stroke-width': 3.0, 'stroke-linecap': 'round' });
  REV(sat3, B + 2.28, 0, -16);

  // Active Magnetic Execution Compass Core ("yang benar-benar bisa dijalankan" @ B + 2.58s)
  const compWrap = G({ transform: 'translate(0, 24)', 'data-self-tf': '1' }, triG);
  const compG = G({}, compWrap);
  CI(0, 0, 138, 'rgba(17, 36, 84, 0.96)', compG, { stroke: GOLD_ACCENT, 'stroke-width': 4.4, filter: 'url(#cardShadow)' });
  CI(0, 0, 110, '#0D1C44', compG, { stroke: TEAL_LIGHT, 'stroke-width': 2.4, 'stroke-dasharray': '10 7' });
  const needleG = G({ 'data-self-tf': '1' }, compG);
  PA('M 0 -78 L 18 0 L 0 18 L -18 0 Z', GOLD_ACCENT, needleG);
  PA('M 0 78 L 14 0 L -14 0 Z', '#5C7699', needleG);
  CI(0, 0, 12, WHITE, needleG, { stroke: NAVY_DEEP, 'stroke-width': 3.2 });
  drawAnimCheck(compG, 114, -98, B + 3.45, 21, WHITE, MINT_OK);
  REV(compG, B + 2.58, 0, 20);

  // Single short reinforcement keyword pill (`3 kata`)
  drawObjectTagPill(triG, 0, 204, 'Rekomendasi Bisa Dijalankan', MINT_OK, NAVY_DEEP, B + 3.15);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const bob = Math.sin(t * 2.2) * 5.0;
    compWrap.setAttribute('transform', 'translate(0,' + (24 + bob).toFixed(2) + ')');

    const calU = easeOutBack(clamp01((lt - 2.65) / 1.15));
    const sweep = lt < 2.65 ? -58 : lerp(-58, 0, calU) + Math.sin(t * 3.1) * (1 - clamp01((lt - 3.5) / 0.8)) * 4;
    needleG.setAttribute('transform', 'rotate(' + sweep.toFixed(2) + ')');

    const speaking = lt >= 0.04 && lt <= 5.25;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 1.65, dur: 0.85, pose: 'presentRight' },
        { t: B + 2.65, dur: 0.85, pose: 'pointRight' },
        { t: B + 3.65, dur: 0.85, pose: 'presentBoth' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   BLOK 04 · B02 (Slot 3: 45.0..60.0s | Video 00:18.85 – 00:24.38 · dur = 5.53s)
   VO (lt = 0.00..5.53s):
   "Kesenjangan yang sudah diprioritaskan(0.04-1.87) perlu diterjemahkan(1.87-3.01)
    menjadi opsi-opsi konkret untuk menutupnya.(3.01-5.33)"
   AKTIVITAS NYATA + JEMBATAN RODA GIGI PENERJEMAH KE 3 IKON OPSI (MINIM TEKS, 0% OVERLAP):
   - Kiri: Raka + Ilustrasi Podium Prioritas Gap #1
   - Tengah: Mesin Roda Gigi Penerjemah Berputar
   - Kanan: Nadia duduk di workstation CRM memunculkan 3 Ikon Opsi Konkret (1-by-1)
============================================================================ */
{
  const B = 45.0;
  const s = createStage('b02_translate_prioritized_gap_to_options', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // Topic Transition Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.55s`)
  addTopicPopUpCard(s, B, 0.08, 1.55, '', 'Turn Priority Gaps into Concrete Options', TEAL_LIGHT);

  // 1. LEFT: Raka holding CRM smartphone + Visual Prioritized Gap Emblem (`B + 1.65s`)
  const raka = mkInsightChar(env.hero, 195, 798, 0.92, 'raka', 1, { withTablet: true });

  const gapCard = G({ transform: 'translate(515, 455)' }, env.hero);
  R(-155, -105, 310, 210, '#132A63', 24, gapCard, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  // Visual Podium #1 + Broken Pipe Gap Icon
  R(-36, -68, 72, 68, GOLD_ACCENT, 12, gapCard);
  TX(0, -24, '#1', 28, NAVY_DEEP, gapCard, { weight: 700 });
  LN('M -85 26 L -22 26 M 22 26 L 85 26', TEAL_LIGHT, 10, gapCard, { 'stroke-linecap': 'round' });
  CI(0, 26, 14, CORAL_ALERT, gapCard);
  TX(0, 74, 'Gap Prioritas', 18.0, WHITE, gapCard, { weight: 700 });
  REV(gapCard, B + 1.65, -18, 0);

  // 2. CENTER (`x = 835, y = 455`): Active Translation Gear Bridge ("perlu diterjemahkan" @ B + 2.15s)
  const bridgeG = G({ transform: 'translate(835, 455)' }, env.hero);
  LN('M -110 0 L 110 0', GOLD_ACCENT, 7, bridgeG);
  PA('M 88 -16 L 116 0 L 88 16', 'none', bridgeG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 6.5,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  const rotGearWrap = G({ 'data-self-tf': '1' }, bridgeG);
  CI(0, 0, 62, NAVY_DEEP, rotGearWrap, { stroke: GOLD_ACCENT, 'stroke-width': 3.4, filter: 'url(#cardShadow)' });
  const innerGear = gearShape(rotGearWrap, 0, 0, 36, 18, 8, TEAL_LIGHT, GOLD_ACCENT);
  REV(bridgeG, B + 2.15, 0, 16);

  // 3. RIGHT REAL ACTIVITY: Nadia seated at CRM Workstation + 3 Illustrated Concrete Option Badges (1-by-1)
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1735, 798, 0.88, 'nadia', -1, {
    monCol: MINT_OK
  });

  const optCards = [
    { y: 335, t0: B + 3.05, col: TEAL_LIGHT,  icon: 'puzzle', txt: 'Upgrade Fitur' },
    { y: 455, t0: B + 3.48, col: GOLD_ACCENT, icon: 'pipe',   txt: 'Integrasi Sistem' },
    { y: 575, t0: B + 3.92, col: MINT_OK,     icon: 'sop',    txt: 'SOP & Pelatihan' }
  ];
  optCards.forEach((oc) => {
    const cg = G({ transform: 'translate(1235,' + oc.y + ')' }, env.hero);
    R(-195, -42, 390, 84, 'rgba(17, 36, 84, 0.96)', 22, cg, {
      stroke: oc.col,
      'stroke-width': 2.8,
      filter: 'url(#cardShadow)'
    });
    CI(-132, 0, 28, '#0D1C44', cg, { stroke: oc.col, 'stroke-width': 2.6 });
    if (oc.icon === 'puzzle') {
      R(-144, -12, 24, 24, oc.col, 5, cg);
      CI(-132, -16, 6, oc.col, cg);
    } else if (oc.icon === 'pipe') {
      LN('M -148 0 L -116 0', oc.col, 6, cg, { 'stroke-linecap': 'round' });
      CI(-144, 0, 6, WHITE, cg);
      CI(-120, 0, 6, WHITE, cg);
    } else {
      R(-143, -14, 22, 28, WHITE, 4, cg);
      LN('M -138 -4 L -126 -4 M -138 4 L -126 4', TEAL, 2.6, cg);
    }
    TX(-82, 7, oc.txt, 18.5, WHITE, cg, { weight: 700, anchor: 'start' });
    drawAnimCheck(cg, 148, 0, oc.t0 + 0.55, 16, WHITE, MINT_OK);
    REV(cg, oc.t0, 18, 0);
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    innerGear.setAttribute('transform', 'rotate(' + ((t * 52) % 360).toFixed(1) + ')');
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.85, dur: 0.90, pose: 'pointRight' }
      ],
      false
    );
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 3.05, dur: 0.95, pose: 'pointLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 05 · B03 (Slot 4: 60.0..75.0s | Video 00:24.38 – 00:33.36 · dur = 8.98s)
   VO (lt = 0.00..8.98s):
   "Opsi ini bisa berupa(0.06-0.86) penambahan atau peningkatan fitur(0.86-2.74)
    pada solusi CRM yang sudah ada,(2.74-4.52) integrasi antar-sistem(4.90-5.81)
    agar data bisa mengalir lintas instrumen komunikasi,(6.08-8.82)"
   ANALOGI METAFORA VISUAL MURNI TANPA MOTION TEXT (1-BY-1, 0% OVERLAP):
   - Kiri: Nadia di konsol menggerakkan Derek Lengan Mekanis yang memasang Kepingan Puzzle
     Modul Fitur Baru ke atas Bangunan Modular Solusi CRM yang sudah ada
   - Kanan: Spesialis CS memantau Jembatan Pipa Transparan & Katup Emas yang mengalirkan
     Bola Data dari 3 Menara Instrumen (Chat, Suara, Tatap Muka) ke Tangki Inti CRM
============================================================================ */
{
  const B = 60.0;
  const s = createStage('b03_feature_upgrade_and_system_integration', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // 1. LEFT WORKSTATION & PURE VISUAL METAPHOR (`seatX = 185`, `cx = 585`):
  //    Mechanical Crane lowering a New Feature Puzzle Block into Existing CRM Modular Tower
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 185, 800, 0.84, 'nadia', 1, {
    monCol: TEAL_LIGHT
  });

  const modTowerWrap = G({ transform: 'translate(585, 520)' }, env.hero);
  // Glowing Base Pedestal
  EL(0, 168, 175, 22, 'rgba(92, 225, 230, 0.16)', modTowerWrap);
  R(-155, 142, 310, 24, '#183572', 12, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  // Existing CRM Base Block 1 (Bottom)
  R(-128, 52, 256, 88, '#13285E', 18, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  R(-98, 76, 84, 14, TEAL_LIGHT, 7, modTowerWrap, { opacity: 0.85 });
  R(-98, 100, 142, 12, '#4A78B8', 6, modTowerWrap, { opacity: 0.75 });
  CI(82, 96, 18, '#0D1C44', modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.4 });
  CI(82, 96, 7, TEAL_LIGHT, modTowerWrap);
  // Existing CRM Base Block 2 (Middle — with top puzzle socket notch)
  R(-128, -42, 256, 90, '#173475', 18, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  R(-32, -44, 64, 22, '#0B173D', 10, modTowerWrap, { stroke: TEAL_LIGHT, 'stroke-width': 2.2 });
  R(-98, -14, 110, 14, MINT_OK, 7, modTowerWrap, { opacity: 0.85 });
  R(-98, 10, 76, 12, '#5CE1E6', 6, modTowerWrap, { opacity: 0.75 });
  CI(82, 4, 18, '#0D1C44', modTowerWrap, { stroke: MINT_OK, 'stroke-width': 2.4 });
  CI(82, 4, 7, MINT_OK, modTowerWrap);
  REV(modTowerWrap, B + 0.35, 0, 18);

  // Crane & New Feature Puzzle Module descending and clicking in (`B + 0.86s`)
  const craneDropWrap = G({ transform: 'translate(585, 520)' }, env.hero);
  const craneClawG = G({ 'data-self-tf': '1' }, craneDropWrap);
  // Crane cable & prongs
  LN('M 0 -360 L 0 -208', GOLD_ACCENT, 5, craneClawG);
  R(-36, -214, 72, 16, GOLD_ACCENT, 8, craneClawG, { stroke: NAVY_DEEP, 'stroke-width': 2.2 });
  PA('M -32 -198 L -52 -172 L -38 -156', 'none', craneClawG, { stroke: GOLD_ACCENT, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  PA('M 32 -198 L 52 -172 L 38 -156', 'none', craneClawG, { stroke: GOLD_ACCENT, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  // Glowing Golden New Feature Puzzle Block with Bottom Interlocking Tab
  const newModBlock = G({}, craneClawG);
  R(-128, -142, 256, 92, '#1F4B6E', 18, newModBlock, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  // Interlocking bottom jigsaw tab that fits into the middle block's socket
  R(-28, -54, 56, 22, GOLD_ACCENT, 9, newModBlock, { stroke: WHITE, 'stroke-width': 2.0 });
  // Star / Plus feature upgrade icon inside the new module (pure visual, zero text)
  CI(-64, -96, 26, '#0E224D', newModBlock, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  LN('M -64 -110 L -64 -82 M -78 -96 L -50 -96', GOLD_ACCENT, 4.2, newModBlock, { 'stroke-linecap': 'round' });
  R(-20, -112, 108, 14, GOLD_ACCENT, 7, newModBlock);
  R(-20, -88, 78, 12, WHITE, 6, newModBlock, { opacity: 0.88 });
  drawAnimCheck(newModBlock, 106, -120, B + 2.55, 18, WHITE, MINT_OK);
  REV(craneDropWrap, B + 0.86, 0, -20);

  // 2. RIGHT WORKSTATION & PURE VISUAL METAPHOR (`seatX = 1735`, `cx = 1235`):
  //    3 Communication Instrument Silos (Chat, Voice, Tatap Muka) connected by Glass Pipes & Golden Valve into Core CRM Tank
  const csDesk = mkSeatedWorkstationActor(env.hero, 1735, 800, 0.84, 'cs_agent', -1, {
    withHeadset: true,
    monCol: MINT_OK
  });

  const pipeSystemWrap = G({ transform: 'translate(1235, 505)' }, env.hero);
  // Outer Glass Conduit Pipes from 3 Silos to Central Valve & Bottom CRM Reservoir
  PA('M -185 -105 L -185 -10 L 185 -10 L 185 -105', 'none', pipeSystemWrap, {
    stroke: '#1A3B75',
    'stroke-width': 24,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  LN('M 0 -105 L 0 95', '#1A3B75', 24, pipeSystemWrap, { 'stroke-linecap': 'round' });
  // Animated Glowing Liquid / Data Stream inside the pipes
  const flowLeftRight = PA('M -185 -105 L -185 -10 L 0 -10 M 185 -105 L 185 -10 L 0 -10', 'none', pipeSystemWrap, {
    stroke: TEAL_LIGHT,
    'stroke-width': 10,
    'stroke-dasharray': '14 12',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round'
  });
  const flowDownCore = LN('M 0 -105 L 0 95', MINT_OK, 10, pipeSystemWrap, {
    'stroke-dasharray': '14 12',
    'stroke-linecap': 'round'
  });
  REV(pipeSystemWrap, B + 4.85, 0, 16);

  // 3 Instrument Silo Domes on Top (`B + 5.10s`, `B + 5.45s`, `B + 5.80s` — Pure visual icons!)
  // Left Silo: Smartphone & Chat Bubble
  const siloChat = G({ transform: 'translate(-185, -145)' }, pipeSystemWrap);
  CI(0, 0, 48, '#102556', siloChat, { stroke: TEAL_LIGHT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  R(-20, -24, 26, 44, '#0B1739', 6, siloChat, { stroke: WHITE, 'stroke-width': 2.2 });
  R(-15, -16, 16, 26, TEAL_LIGHT, 3, siloChat);
  R(2, -22, 26, 20, GOLD_ACCENT, 6, siloChat);
  PA('M 6 -2 L 2 5 L 12 -2 Z', GOLD_ACCENT, siloChat);
  REV(siloChat, B + 5.10, 0, -16);

  // Center Silo: Headset & Soundwave
  const siloVoice = G({ transform: 'translate(0, -145)' }, pipeSystemWrap);
  CI(0, 0, 48, '#102556', siloVoice, { stroke: GOLD_ACCENT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  PA('M -22 4 C -22 -22 22 -22 22 4', 'none', siloVoice, { stroke: WHITE, 'stroke-width': 4.0, 'stroke-linecap': 'round' });
  R(-26, -2, 10, 18, GOLD_ACCENT, 5, siloVoice);
  R(16, -2, 10, 18, GOLD_ACCENT, 5, siloVoice);
  LN('M -8 2 L -8 12 M 0 -4 L 0 16 M 8 2 L 8 12', TEAL_LIGHT, 3.2, siloVoice, { 'stroke-linecap': 'round' });
  REV(siloVoice, B + 5.45, 0, -16);

  // Right Silo: Face-to-Face Kiosk / Two People Meeting Icon
  const siloMeet = G({ transform: 'translate(185, -145)' }, pipeSystemWrap);
  CI(0, 0, 48, '#102556', siloMeet, { stroke: MINT_OK, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  CI(-14, -10, 9, TEAL_LIGHT, siloMeet);
  PA('M -28 16 C -28 2 -2 2 -2 16 Z', TEAL_LIGHT, siloMeet);
  CI(14, -10, 9, GOLD_ACCENT, siloMeet);
  PA('M 2 16 C 2 2 28 2 28 16 Z', GOLD_ACCENT, siloMeet);
  REV(siloMeet, B + 5.80, 0, -16);

  // Central Rotating Golden Integration Valve Wheel (`y = -10`)
  const valveWheelG = G({ transform: 'translate(0, -10)', 'data-self-tf': '1' }, pipeSystemWrap);
  CI(0, 0, 34, '#0E204D', valveWheelG, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, filter: 'url(#cardShadow)' });
  LN('M -28 0 L 28 0 M 0 -28 L 0 28', GOLD_ACCENT, 4.5, valveWheelG);
  CI(0, 0, 12, MINT_OK, valveWheelG, { stroke: WHITE, 'stroke-width': 2.4 });

  // Bottom Unified CRM Reservoir Core (`y = +118`, `B + 6.35s`)
  const coreTankG = G({ transform: 'translate(0, 118)' }, pipeSystemWrap);
  R(-165, -44, 330, 88, '#122B64', 24, coreTankG, { stroke: MINT_OK, 'stroke-width': 3.4, filter: 'url(#cardShadow)' });
  R(-142, -22, 220, 16, MINT_OK, 8, coreTankG, { opacity: 0.90 });
  R(-142, 4, 165, 14, TEAL_LIGHT, 7, coreTankG, { opacity: 0.80 });
  drawAnimCheck(coreTankG, 118, 0, B + 7.10, 22, WHITE, MINT_OK);
  REV(coreTankG, B + 6.35, 0, 16);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    // Smooth crane lowering & locking into the top puzzle socket (`lt = 1.00..2.35s`)
    const dropU = easeOutBack(clamp01((lt - 1.00) / 1.35));
    const dropY = lerp(-68, 6, dropU);
    craneClawG.setAttribute('transform', 'translate(0,' + dropY.toFixed(2) + ')');

    // Continuous data stream & rotating golden integration valve
    flowLeftRight.setAttribute('stroke-dashoffset', (-t * 54).toFixed(1));
    flowDownCore.setAttribute('stroke-dashoffset', (-t * 54).toFixed(1));
    valveWheelG.setAttribute('transform', 'translate(0, -10) rotate(' + ((t * 46) % 360).toFixed(1) + ')');

    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.10, dur: 0.95, pose: 'pointRight' }
      ],
      false
    );
    animateLeadPresenter(
      csDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 5.10, dur: 0.95, pose: 'presentLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 06 · B04 (Slot 5: 75.0..90.0s | Video 00:33.36 – 00:38.18 · dur = 4.82s)
   VO (lt = 0.00..4.82s):
   "atau penyesuaian proses kerja(0.06-1.42) dan pelatihan pengguna(1.60-2.74)
    tanpa harus mengubah sistem itu sendiri.(2.74-4.64)"
   AKTIVITAS NYATA COACHING & PENYESUAIAN SOP DI MEJA KERJA (MINIM TEKS, 1-BY-1, 0% OVERLAP):
   - Kiri: Raka berdiri memandu langsung
   - Tengah: 2 Ilustrasi Ikon Besar (Papan Alur SOP & Lencana Pelatihan) + Kubah Perisai Sistem Utuh
   - Kanan: Nadia & Agen CS duduk di workstation CRM mempraktikkan SOP
============================================================================ */
{
  const B = 75.0;
  const s = createStage('b04_workflow_adjustment_and_user_training', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // Left: Raka standing coaching the team (`x = 185, floorY = 798`)
  const raka = mkInsightChar(env.hero, 185, 798, 0.92, 'raka', 1);

  // Right: Two frontline users seated at workstations receiving live SOP & training (`seatX = 1365 & 1740`)
  const agent1Desk = mkSeatedWorkstationActor(env.hero, 1365, 798, 0.80, 'nadia', -1, {
    monCol: TEAL_LIGHT
  });
  const agent2Desk = mkSeatedWorkstationActor(env.hero, 1740, 798, 0.80, 'cs_agent', -1, {
    withHeadset: true,
    monCol: MINT_OK
  });

  // Center-Left Illustrated Cards (`cx = 715` — short 2-3 word labels, generous spacing, 0% overlap!)
  // Visual 1 (`B + 0.20s`): Penyesuaian Proses Kerja (Illustrated 3-Step Flowchart Board)
  const sopCard = G({ transform: 'translate(555, 415)' }, env.hero);
  R(-135, -110, 270, 220, 'rgba(17, 36, 84, 0.96)', 24, sopCard, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  // Illustrated Workflow Clipboard & 3 Connected Steps
  R(-46, -74, 92, 96, '#0E214F', 12, sopCard, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  R(-22, -84, 44, 16, GOLD_ACCENT, 6, sopCard);
  CI(-22, -46, 8, TEAL_LIGHT, sopCard);
  LN('M -6 -46 L 28 -46', WHITE, 4.0, sopCard, { 'stroke-linecap': 'round' });
  CI(-22, -22, 8, GOLD_ACCENT, sopCard);
  LN('M -6 -22 L 28 -22', WHITE, 4.0, sopCard, { 'stroke-linecap': 'round' });
  CI(-22, 2, 8, MINT_OK, sopCard);
  LN('M -6 2 L 28 2', WHITE, 4.0, sopCard, { 'stroke-linecap': 'round' });
  TX(0, 68, 'Penyesuaian SOP', 18.0, WHITE, sopCard, { weight: 700 });
  drawAnimCheck(sopCard, 96, -78, B + 1.15, 17, WHITE, MINT_OK);
  REV(sopCard, B + 0.20, 0, -18);

  // Visual 2 (`B + 1.55s`): Pelatihan Pengguna (Illustrated Graduation Cap & Coaching Emblem)
  const trainCard = G({ transform: 'translate(875, 415)' }, env.hero);
  R(-135, -110, 270, 220, 'rgba(17, 36, 84, 0.96)', 24, trainCard, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(0, -26, 48, '#0E214F', trainCard, { stroke: GOLD_ACCENT, 'stroke-width': 2.6 });
  PA('M -34 -32 L 0 -50 L 34 -32 L 0 -14 Z', GOLD_ACCENT, trainCard);
  R(-18, -16, 36, 16, TEAL_LIGHT, 5, trainCard);
  LN('M 28 -30 L 28 -8', WHITE, 3.0, trainCard);
  TX(0, 68, 'Pelatihan Tim', 18.0, GOLD_ACCENT, trainCard, { weight: 700 });
  drawAnimCheck(trainCard, 96, -78, B + 2.42, 17, WHITE, MINT_OK);
  REV(trainCard, B + 1.55, 0, -18);

  // Visual 3 (`B + 2.78s`): Tanpa Ubah Sistem Pill (`y = 588` — 63px clear below cards!)
  const noCodePill = G({ transform: 'translate(715, 588)' }, env.hero);
  R(-215, -25, 430, 50, MINT_OK, 25, noCodePill, { stroke: WHITE, 'stroke-width': 2.5, filter: 'url(#cardShadow)' });
  TX(-18, 7, 'Tanpa Mengubah Sistem CRM', 17.5, NAVY_DEEP, noCodePill, { weight: 700 });
  drawAnimCheck(noCodePill, 178, 0, B + 3.40, 17, WHITE, NAVY);
  REV(noCodePill, B + 2.78, 0, 14);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.55, dur: 0.90, pose: 'pointRight' },
        { t: B + 2.80, dur: 0.90, pose: 'presentBoth' }
      ],
      false
    );
    animateLeadPresenter(
      agent1Desk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.65, dur: 0.95, pose: 'presentLeft' }
      ],
      false
    );
    animateLeadPresenter(agent2Desk.ch, t, B, [{ t: B, dur: 0, pose: 'typingSeated' }], false);
  });
}

/* ============================================================================
   BLOK 07 · B05 (Slot 6: 90.0..105.0s | Video 00:38.18 – 00:44.05 · dur = 5.87s)
   VO (lt = 0.00..5.87s):
   "Menutup kesenjangan(0.06-0.96) lewat kustomisasi sistem(1.10-2.28)
    perlu mempertimbangkan risiko kompleksitas(2.55-4.35) pemeliharaan di masa depan.(4.35-5.62)"
   METAFORA FISIK MENARA RODA GIGI RUMIT & BOLA BESI BEBAN PEMELIHARAAN (MINIM TEKS, 1-BY-1):
   - Kiri: Raka memegang tablet memberi peringatan arsitektur
   - Tengah: Menara Roda Gigi Kustomisasi Kusut + Bola Beban Besi Raksasa "BEBAN MAINTENANCE"
   - Kanan: Teknisi IT duduk kewalahan di meja kerja
============================================================================ */
{
  const B = 90.0;
  const s = createStage('b05_customization_maintenance_complexity_risk', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // Key Point Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.55s`)
  addTopicPopUpCard(s, B, 0.08, 1.55, '', 'Hidden Risk of Over-Customization', CORAL_ALERT);

  // 1. LEFT: Raka evaluating long-term maintenance risk (`x = 215, floorY = 800`)
  const raka = mkInsightChar(env.hero, 215, 800, 0.94, 'raka', 1, { withTablet: true });

  // 2. CENTER VISUAL METAPHOR (`cx = 895, cy = 465`):
  //    Step 1 (`B + 1.68s`): Tangled Custom Gear Tower ("kustomisasi sistem")
  const towerG = G({ transform: 'translate(735, 455)' }, env.hero);
  R(-175, -165, 350, 330, 'rgba(34, 18, 48, 0.95)', 26, towerG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.2,
    filter: 'url(#cardShadow)'
  });
  const gear1 = gearShape(towerG, -58, -42, 54, 26, 8, CORAL_ALERT, '#2A142D');
  const gear2 = gearShape(towerG, 56, -8, 44, 21, 8, GOLD_ACCENT, '#2A142D');
  const gear3 = gearShape(towerG, -18, 48, 38, 18, 7, '#9E7BB8', '#2A142D');
  TX(0, 128, 'Kustomisasi Sistem', 18.5, GOLD_ACCENT, towerG, { weight: 700 });
  REV(towerG, B + 1.68, -18, 0);

  //    Step 2 (`B + 2.65s`): Giant Heavy Iron Ball & Chain ("risiko kompleksitas pemeliharaan di masa depan")
  const ballWrap = G({ transform: 'translate(1165, 455)' }, env.hero);
  R(-165, -165, 330, 330, 'rgba(54, 16, 36, 0.95)', 26, ballWrap, {
    stroke: CORAL_ALERT,
    'stroke-width': 3.4,
    filter: 'url(#cardShadow)'
  });
  // Heavy chain & iron ball
  LN('M 0 -145 L 0 -62', '#9EB2C8', 8, ballWrap, { 'stroke-dasharray': '10 7', 'stroke-linecap': 'round' });
  CI(0, 12, 74, '#182238', ballWrap, { stroke: CORAL_ALERT, 'stroke-width': 4.0 });
  CI(-22, -14, 14, 'rgba(255,255,255,0.18)', ballWrap);
  TX(0, 6, 'BEBAN', 19.0, GOLD_ACCENT, ballWrap, { weight: 700 });
  TX(0, 32, 'MAINTENANCE', 14.5, WHITE, ballWrap, { weight: 700 });
  TX(0, 128, 'Risiko Kompleksitas !', 18.5, '#FFD4DC', ballWrap, { weight: 700 });
  drawAnimCross(ballWrap, 122, -124, B + 4.35, 18, CORAL_ALERT, WHITE);
  REV(ballWrap, B + 2.65, 18, 0);

  // 3. RIGHT REAL IT ACTIVITY (`seatX = 1715`): Stressed IT Staff at workstation
  const itStaff = mkSeatedWorkstationActor(env.hero, 1715, 800, 0.86, 'staff_manual', -1, {
    monCol: CORAL_ALERT,
    monScreen: '#3A1830',
    deskBody: '#3A2348'
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const wobble = Math.sin(t * 6.5) * 4.0;
    gear1.setAttribute('transform', 'translate(-58,-42) rotate(' + (t * 28 + wobble).toFixed(1) + ')');
    gear2.setAttribute('transform', 'translate(56,-8) rotate(' + (-t * 34 - wobble).toFixed(1) + ')');
    gear3.setAttribute('transform', 'translate(-18,48) rotate(' + (t * 22 + wobble).toFixed(1) + ')');

    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.50, dur: 0.90, pose: 'pointRight' }
      ],
      false
    );
    animateLeadPresenter(itStaff.ch, t, B, [{ t: B, dur: 0, pose: 'confused' }], false);
  });
}

/* ============================================================================
   BLOK 08 · B06 (Slot 7: 105.0..120.0s | Video 00:44.05 – 00:55.39 · dur = 11.34s)
   VO (lt = 0.00..11.34s):
   "Pada banyak kasus,(0.06-0.82) penyesuaian proses kerja atau pelatihan(0.82-3.14)
    justru menjadi opsi yang lebih proporsional(3.14-5.27) dibandingkan(5.27-5.73)
    menambah kustomisasi pada sistem,(5.73-7.49) terutama untuk kesenjangan
    yang sifatnya bukan kesenjangan fungsional murni.(7.81-11.13)"
   FULL-FRAME TIMBANGAN PROPORSIONAL -> SPLIT-SCREEN WIPE @ lt = 5.30s (MINIM TEKS, 0% OVERLAP):
   - Kiri: Nadia duduk di meja CRM + Timbangan Emas Proporsional Seimbang (SOP & Pelatihan ✓)
   - Kanan Split-Screen (`lt = 5.30s`): Staf IT kewalahan di bawah Roda Gigi Kustomisasi Berlebih (✕)
============================================================================ */
{
  const B = 105.0;
  const s = createStage('b06_proportional_workflow_vs_customization_split', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // 1. FULL-FRAME HERO GROUP: Centered at `x = 960` (`0..5.25s`), slides smoothly to Left (`x = 482`) at `lt = 5.30s`!
  const propWrap = G({ transform: 'translate(960, 495)', 'data-self-tf': '1' }, env.hero);

  // Nadia seated at her CRM Workstation (`floorY = 305` local -> `800` world!)
  const nadiaDesk = mkSeatedWorkstationActor(propWrap, -345, 305, 0.86, 'nadia', 1, {
    monCol: MINT_OK
  });

  // 1-by-1 Visual 1 (`B + 0.82s`): Illustrated SOP & Training Badges (`x = -10`)
  const sopBadge = G({ transform: 'translate(-10, -95)' }, propWrap);
  R(-125, -36, 250, 72, '#173475', 18, sopBadge, { stroke: TEAL_LIGHT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  TX(0, 7, 'Proses Kerja (SOP)', 17.5, WHITE, sopBadge, { weight: 700 });
  REV(sopBadge, B + 0.82, -16, 0);

  const trnBadge = G({ transform: 'translate(-10, 15)' }, propWrap);
  R(-125, -36, 250, 72, '#174A66', 18, trnBadge, { stroke: GOLD_ACCENT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  TX(0, 7, 'Pelatihan Tim', 17.5, GOLD_ACCENT, trnBadge, { weight: 700 });
  REV(trnBadge, B + 1.95, -16, 0);

  // 1-by-1 Visual 2 (`B + 3.14s`): Large Balanced Proportional Scale Emblem (`x = +285, y = -35`)
  const balG = G({ transform: 'translate(285, -35)' }, propWrap);
  CI(0, 0, 136, 'rgba(14, 34, 72, 0.96)', balG, { stroke: MINT_OK, 'stroke-width': 3.4, filter: 'url(#cardShadow)' });
  R(-82, 54, 164, 14, GOLD_ACCENT, 7, balG);
  R(-7, -58, 14, 114, GOLD_ACCENT, 6, balG);
  R(-92, -44, 184, 10, TEAL_LIGHT, 5, balG);
  CI(-72, -4, 28, '#143C5E', balG, { stroke: MINT_OK, 'stroke-width': 2.6 });
  CI(72, -4, 28, '#143C5E', balG, { stroke: MINT_OK, 'stroke-width': 2.6 });
  TX(0, 96, 'Lebih Proporsional', 16.5, MINT_OK, balG, { weight: 700 });
  drawAnimCheck(balG, 102, -96, B + 4.15, 19, WHITE, MINT_OK);
  REV(balG, B + 3.14, 18, 0);

  // 2. RIGHT SPLIT-SCREEN WIPE PANEL: Enters ONLY at `lt = 5.30s` ("dibandingkan menambah kustomisasi pada sistem")!
  const splitRightG = G({ transform: 'translate(1100, 0)', 'data-self-tf': '1' }, env.hero);
  R(968, -120, 1020, 1300, '#261D34', 0, splitRightG);
  LN('M 968 -80 L 968 1140', CORAL_ALERT, 6, splitRightG);

  const overCustDesk = mkSeatedWorkstationActor(splitRightG, 1715, 804, 0.86, 'staff_manual', -1, {
    monCol: CORAL_ALERT,
    monScreen: '#3A1830',
    deskBody: '#483454'
  });

  // 1-by-1 Right Visual (`B + 5.75s`): Heavy Customization Gear Overload Emblem
  const custWarn = G({ transform: 'translate(1255, 435)' }, splitRightG);
  R(-195, -125, 390, 250, '#3B1B36', 24, custWarn, { stroke: CORAL_ALERT, 'stroke-width': 3.0, filter: 'url(#cardShadow)' });
  gearShape(custWarn, -48, -32, 44, 20, 8, CORAL_ALERT, '#261024');
  gearShape(custWarn, 44, -18, 36, 16, 8, GOLD_ACCENT, '#261024');
  TX(0, 56, 'Kustomisasi Berlebih', 19.0, WHITE, custWarn, { weight: 700 });
  TX(0, 88, '(Gap Non-Fungsional)', 15.0, GOLD_ACCENT, custWarn, { weight: 600 });
  drawAnimCross(custWarn, 148, -82, B + 6.55, 19, CORAL_ALERT, WHITE);
  REV(custWarn, B + 5.75, 16, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const splitU = easeInOutCubic(clamp01((lt - 5.30) / 0.58));
    const heroX = lerp(960, 482, splitU);
    const heroSc = lerp(1.00, 0.87, splitU);
    propWrap.setAttribute('transform', 'translate(' + heroX.toFixed(1) + ', 495) scale(' + heroSc.toFixed(3) + ')');
    splitRightG.setAttribute('transform', 'translate(' + lerp(1100, 0, splitU).toFixed(1) + ', 0)');

    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 3.15, dur: 0.95, pose: 'presentRight' }
      ],
      false
    );
    animateLeadPresenter(overCustDesk.ch, t, B, [{ t: B, dur: 0, pose: 'confused' }], false);
  });
}

/* ============================================================================
   BLOK 09 · TH03 (Slot 8: 120.0..135.0s | Video 00:55.39 – 01:01.10 · dur = 5.71s)
   VO (lt = 0.00..5.71s):
   "Setiap opsi yang sudah disusun(0.30-1.81) perlu dinilai kelayakannya(2.13-3.34)
    sebelum diajukan sebagai rekomendasi akhir.(3.34-5.56)"
   MEDIUM OVER-THE-SHOULDER (OTS) 3/4 MEETING COMPOSITION (TAMPAK BELAKANG AUDIENS MELIHAT KE PRESENTASI):
   - Audiens depan tampak belakang melihat ke Smart Presentation Board
   - Di papan tampil Visual Corong / Gerbang Filter 3 Tahap dengan label singkat (0% overlap!)
============================================================================ */
{
  const B = 120.0;
  const s = createStage('th03_feasibility_assessment_gate_ots', B, B + 14.8, 'light');

  // 1. ARCHITECTURAL DAYLIGHT MEETING ROOM IN 3/4 PERSPECTIVE
  {
    const { bgFar, bgMid } = s;
    R(-320, -240, 2560, 1340, '#F3F7FB', 0, bgFar);
    PA('M -320 -240 L 352 -240 L 352 980 L -320 980 Z', '#E4ECF3', bgFar);
    LN('M 352 -180 L 352 960', '#D1DCE7', 3.0, bgFar);
    PA('M 1420 -240 L 2240 -240 L 2240 980 L 1420 980 Z', '#F0EEE9', bgFar);

    R(136, 152, 168, 560, '#1B2542', 4, bgFar);
    R(152, 168, 136, 530, '#DAE7F2', 2, bgFar);
    LN('M 152 365 L 288 365', '#1B2542', 10, bgFar);

    R(-42, 134, 152, 102, '#D5A26C', 6, bgFar);
    R(-48, 126, 164, 18, '#C08B55', 4, bgFar);
    [238, 434, 628].forEach((sy) => R(-64, sy, 194, 12, '#99A8B8', 3, bgFar));
    [276, 472].forEach((ry) => {
      [-44, -2, 40, 82].forEach((bx, bi) => {
        R(bx, ry, 36, 154, bi % 2 === 0 ? '#182344' : '#202E56', 4, bgFar);
        R(bx + 7, ry + 20, 22, 46, '#E8EFF6', 2, bgFar);
        CI(bx + 18, ry + 116, 6.5, '#C9D6E4', bgFar);
        CI(bx + 18, ry + 116, 3.5, '#182344', bgFar);
      });
    });

    const glassDefs = N('defs', {}, bgMid);
    const glassClip = N('clipPath', { id: 'th03Kb3GlassPartClip' }, glassDefs);
    PA('M 696 124 L 1416 14 L 1416 930 L 696 930 Z', WHITE, glassClip);

    const glassPaneG = G({ 'clip-path': 'url(#th03Kb3GlassPartClip)' }, bgMid);
    R(680, 0, 750, 940, '#EEF5FB', 0, glassPaneG);
    PA('M 680 400 L 1430 322 L 1430 940 L 680 940 Z', '#E1EEF8', glassPaneG);
    PA('M 760 0 L 895 0 L 735 930 L 615 930 Z', 'rgba(255,255,255,0.56)', glassPaneG);
    PA('M 1145 0 L 1320 0 L 1150 930 L 985 930 Z', 'rgba(255,255,255,0.62)', glassPaneG);

    LN('M 696 124 L 1416 14', '#19233E', 18, bgMid);
    LN('M 696 294 L 1416 204', '#19233E', 13, bgMid);
    [696, 902, 1108, 1416].forEach((mx, mi) => {
      const topY = 124 + ((mx - 696) / (1416 - 696)) * (14 - 124);
      R(mx - (mi === 3 ? 10 : 8), topY - 4, mi === 3 ? 20 : 16, 945 - topY, '#19233E', 2, bgMid);
    });

    R(1426, 692, 366, 268, '#D79452', 6, bgMid);
    R(1426, 684, 366, 14, '#E6AD73', 4, bgMid);

    LN('M 1712 -40 L 1712 84', '#2A3656', 4.5, bgMid);
    R(1697, 80, 30, 26, '#435375', 5, bgMid);
    drawVolumetricSpotlight(bgMid, 1712, 186, 1690, 720, 185, 420, 'rgba(255, 246, 208, 0.22)');
    PA('M 1600 186 C 1604 118 1650 106 1712 106 C 1774 106 1820 118 1824 186 Z', '#17203A', bgMid);
    EL(1712, 186, 112, 13, '#2B395C', bgMid);
  }

  s.dofFn = () => ({ far: 2.5, mid: 1.05, hero: 0.0, bokeh: 10.5 });

  // Topic Transition Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.58s`)
  addTopicPopUpCard(s, B, 0.08, 1.58, '', 'Feasibility Check Before Final Pitch', GOLD_ACCENT);

  // 2. MIDGROUND LEFT-CENTER: UPRIGHT SMART PRESENTATION BOARD (`cx = 675` — shifted left so Raka's hand has 60px+ clearance!)
  const boardRootG = G({}, s.hero);
  LN('M 481 824 L 449 978', '#151F3D', 15, boardRootG, { 'stroke-linecap': 'round' });
  LN('M 869 824 L 901 978', '#151F3D', 15, boardRootG, { 'stroke-linecap': 'round' });
  LN('M 675 824 L 687 972', '#0E162E', 11, boardRootG, { 'stroke-linecap': 'round' });
  R(461, 892, 428, 9, '#1E2D56', 4.5, boardRootG);

  const boardG = G({ transform: 'translate(675, 501)' }, boardRootG);
  R(-276, -325, 552, 650, '#0B132B', 20, boardG, {
    stroke: '#385582',
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  const uiWin = drawCrmWindowShell(boardG, 0, 1, 520, 616, 'FEASIBILITY FILTER', TEAL_LIGHT, 'GATE');

  // Visual Step 1 ("Setiap opsi yang sudah disusun" @ B + 1.72s): 3 Option Blocks Entering Funnel
  const w1 = G({ transform: 'translate(0, -172)' }, uiWin);
  R(-232, -62, 464, 124, '#13285E', 18, w1, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  CI(-155, 0, 32, '#0D1C44', w1, { stroke: TEAL_LIGHT, 'stroke-width': 2.6 });
  R(-170, -15, 30, 30, TEAL_LIGHT, 6, w1);
  TX(-95, 8, '01 · Daftar Opsi Solusi', 21.0, WHITE, w1, { weight: 700, anchor: 'start' });
  REV(w1, B + 1.72, 0, 16);

  // Visual Step 2 ("perlu dinilai kelayakannya" @ B + 2.35s): Golden Feasibility Filter Funnel
  const w2 = G({ transform: 'translate(0, -8)' }, uiWin);
  R(-232, -62, 464, 124, '#13285E', 18, w2, { stroke: GOLD_ACCENT, 'stroke-width': 2.8 });
  PA('M -182 -24 L -128 -24 L -144 4 L -144 24 L -166 24 L -166 4 Z', GOLD_ACCENT, w2);
  TX(-95, 8, '02 · Uji Kelayakan', 21.0, GOLD_ACCENT, w2, { weight: 700, anchor: 'start' });
  REV(w2, B + 2.35, 0, 16);

  // Visual Step 3 ("sebelum diajukan sebagai rekomendasi akhir" @ B + 3.45s): Verified Final Recommendation
  const w3 = G({ transform: 'translate(0, 156)' }, uiWin);
  R(-232, -62, 464, 124, '#13285E', 18, w3, { stroke: MINT_OK, 'stroke-width': 3.0 });
  CI(-155, 0, 32, '#0D1C44', w3, { stroke: MINT_OK, 'stroke-width': 2.8 });
  drawAnimCheck(w3, -155, 0, B + 4.15, 20, WHITE, MINT_OK);
  TX(-95, 8, '03 · Rekomendasi Akhir', 21.0, MINT_OK, w3, { weight: 700, anchor: 'start' });
  REV(w3, B + 3.45, 0, 16);

  // 3. MIDGROUND RIGHT-CENTER: RAKA IN MEDIUM SHOT (`x = 1315` so his pointing hand never touches the board!)
  const raka = mkInsightChar(s.hero, 1315, 1086, 1.92, 'raka', -1, { gazeTarget: 'left_audience' });
  if (raka && raka.torso && raka.torso.el) {
    const tEl = raka.torso.el;
    if (raka.Larm && raka.Larm.el && raka.Rarm && raka.Rarm.el && raka.head && raka.head.el) {
      tEl.insertBefore(raka.Larm.el, tEl.firstChild);
      tEl.insertBefore(raka.Rarm.el, raka.head.el);
      raka.Larm.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (raka.Lhand && raka.Lhand.el && raka.Lhand.el.contains(p)) return;
        const fl = p.getAttribute('fill');
        if (fl === '#22366E' || fl === '#1B2B59') p.setAttribute('fill', '#1B2D5E');
      });
      raka.Rarm.el.querySelectorAll('path, circle, rect').forEach((p) => {
        if (raka.Rhand && raka.Rhand.el && raka.Rhand.el.contains(p)) return;
        const fl = p.getAttribute('fill');
        if (fl === '#1A2A57' || fl === '#142044') p.setAttribute('fill', '#22366E');
        if (fl && fl.indexOf('rgba(12,26,58') === 0) p.setAttribute('opacity', '0');
      });
    }
    if (raka.Rhand && raka.Rhand.el && raka.Rhand.el.firstChild) {
      raka.Rhand.el.firstChild.removeAttribute('transform');
    }
    const threeQuarterShiftG = G({ transform: 'translate(-8, 0)' });
    Array.from(tEl.children).forEach((chNode) => {
      if (chNode !== (raka.Larm && raka.Larm.el) && chNode !== (raka.Rarm && raka.Rarm.el) && chNode !== (raka.head && raka.head.el)) {
        if (chNode.getAttribute('opacity') !== '0') threeQuarterShiftG.appendChild(chNode);
      }
    });
    threeQuarterShiftG.querySelectorAll('ellipse, path').forEach((el) => {
      const fl = el.getAttribute('fill');
      if (el.tagName.toLowerCase() === 'ellipse' && el.getAttribute('cx') === '-42') el.setAttribute('opacity', '0');
      else if (fl === '#EFF8FB') el.setAttribute('fill', '#D5EAF7');
      else if (fl === '#D6EEF6') el.setAttribute('fill', '#BCDCF0');
    });
    R(-15, 8, 30, 9, '#0F1836', 2, threeQuarterShiftG);
    R(-6.5, 7.5, 13, 10, 'none', 2, threeQuarterShiftG, { stroke: '#C8D8E8', 'stroke-width': 2.0 });
    if (raka.Rarm && raka.Rarm.el) tEl.insertBefore(threeQuarterShiftG, raka.Rarm.el);
  }

  // 4. FOREGROUND OTS MEETING TABLE & COLLEAGUES (TAMPAK BELAKANG MELIHAT KE PRESENTASI!)
  const fgMeetingG = G({}, s.root);
  if (s.fgBokeh && s.fgBokeh.parentNode === s.root) {
    s.root.insertBefore(fgMeetingG, s.fgBokeh);
  }
  const fgDefs = N('defs', {}, fgMeetingG);
  const fgDofFilter = N('filter', { id: 'th03Kb3FgOtsSoft', x: '-15%', y: '-15%', width: '130%', height: '130%' }, fgDefs);
  N('feGaussianBlur', { stdDeviation: '0.75' }, fgDofFilter);

  const fgPlaneG = G({ filter: 'url(#th03Kb3FgOtsSoft)' }, fgMeetingG);

  const origApplyCamTh03 = s.applyCam.bind(s);
  s.applyCam = () => {
    origApplyCamTh03();
    const cx = (s.cam.x + s.cam.ox) - 960;
    const cy = (s.cam.y + s.cam.oy) - 540;
    const z = s.cam.z;
    const zNear = 1 + (z - 1) * 1.18;
    fgPlaneG.setAttribute(
      'transform',
      'translate(' + (960 - (960 + cx * 1.16) * zNear).toFixed(2) + ', ' + (540 - (540 + cy * 1.16) * zNear).toFixed(2) + ') scale(' + zNear.toFixed(4) + ')'
    );
  };
  s.applyCam();

  const fgTableG = G({}, fgPlaneG);
  PA('M -80 946 L 1990 960 L 1990 1120 L -80 1120 Z', '#212942', fgTableG);
  PA('M -80 946 L 1990 960 L 1990 972 L -80 958 Z', '#39486E', fgTableG);

  // Foreground Left OTS Colleague (`tampak belakang` looking at presentation)
  const colleague = createPerfectedChar(fgPlaneG, 212, 1316, 2.02, { role: 'raka', back: true });
  colleague.customRig = true;
  if (colleague.backHalo) colleague.backHalo.setAttribute('display', 'none');
  if (colleague.floorShadow) colleague.floorShadow.setAttribute('display', 'none');
  if (colleague.place) colleague.place.removeAttribute('filter');
  if (colleague.Lthigh && colleague.Lthigh.el) colleague.Lthigh.el.setAttribute('display', 'none');
  if (colleague.Rthigh && colleague.Rthigh.el) colleague.Rthigh.el.setAttribute('display', 'none');
  if (colleague.torso && colleague.torso.el) {
    const ctEl = colleague.torso.el;
    Array.from(ctEl.children).forEach((chNode) => {
      if (chNode.tagName && chNode.tagName.toLowerCase() === 'path') chNode.setAttribute('display', 'none');
    });
    const cSuitG = G({}, ctEl);
    if (colleague.head && colleague.head.el) ctEl.insertBefore(cSuitG, colleague.head.el);
    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L 78 92 L 72 -38 C 65 -96 60 -136 48 -144 Z', '#1E3168', cSuitG);
    PA('M -48 -144 C -60 -136 -65 -96 -72 -38 L -78 92 L -46 92 C -49 -12 -46 -88 -36 -144 Z', '#172652', cSuitG);
    PA('M -27 -144 C -11 -150 13 -150 29 -143 L 25 -136 C 10 -141 -9 -141 -24 -137 Z', '#F5FAFD', cSuitG);
  }
  if (colleague.head && colleague.head.el) {
    const chTurnG = colleague.head.el.firstChild;
    if (chTurnG) {
      while (chTurnG.firstChild) chTurnG.removeChild(chTurnG.firstChild);
      PA('M 28 -134 C 66 -126 81 -94 76 -52 C 72 -20 50 -3 22 -1 L 12 -124 Z', '#FDFEFE', chTurnG);
      PA('M -8 -172 C -60 -172 -88 -134 -85 -74 C -82 -26 -50 -2 -4 -1 C 28 0 50 -14 60 -42 C 65 -56 62 -74 56 -90 C 69 -104 78 -120 76 -138 C 72 -162 38 -172 -8 -172 Z', '#1F2855', chTurnG);
    }
  }

  const fgLaptopG = G({}, fgPlaneG);
  PA('M 18 864 L 494 872 C 510 872 522 882 526 898 L 562 1095 L -22 1095 L -2 884 C 0 871 8 864 18 864 Z', '#5A6C86', fgLaptopG);

  // Foreground Right OTS Nadia (`tampak belakang` looking at presentation)
  const nadiaOts = createPerfectedChar(fgPlaneG, 1702, 1338, 2.00, { role: 'nadia', back: true });
  nadiaOts.customRig = true;
  if (nadiaOts.backHalo) nadiaOts.backHalo.setAttribute('display', 'none');
  if (nadiaOts.floorShadow) nadiaOts.floorShadow.setAttribute('display', 'none');
  if (nadiaOts.place) nadiaOts.place.removeAttribute('filter');
  if (nadiaOts.Lthigh && nadiaOts.Lthigh.el) nadiaOts.Lthigh.el.setAttribute('display', 'none');
  if (nadiaOts.Rthigh && nadiaOts.Rthigh.el) nadiaOts.Rthigh.el.setAttribute('display', 'none');
  if (nadiaOts.torso && nadiaOts.torso.el) {
    const ntEl = nadiaOts.torso.el;
    Array.from(ntEl.children).forEach((chNode) => {
      if (chNode.tagName && chNode.tagName.toLowerCase() === 'path') chNode.setAttribute('display', 'none');
    });
    const nSuitG = G({}, ntEl);
    if (nadiaOts.head && nadiaOts.head.el) ntEl.insertBefore(nSuitG, nadiaOts.head.el);
    PA('M -47 -144 C -59 -136 -64 -96 -71 -38 L -77 92 L 77 92 L 71 -38 C 64 -96 59 -136 47 -144 Z', '#1D808D', nSuitG);
    PA('M 47 -144 C 59 -136 64 -96 71 -38 L 77 92 L 45 92 C 48 -12 45 -88 35 -144 Z', '#15646F', nSuitG);
  }
  if (nadiaOts.head && nadiaOts.head.el) {
    const nTurnG = nadiaOts.head.el.firstChild;
    if (nTurnG) {
      while (nTurnG.firstChild) nTurnG.removeChild(nTurnG.firstChild);
      PA('M -28 -134 C -68 -126 -83 -94 -78 -50 C -74 -20 -52 -4 -24 -2 L -12 -124 Z', '#FDFEFE', nTurnG);
      PA('M 6 -176 C 56 -176 88 -140 94 -78 C 97 -46 101 -20 96 -6 C 68 8 -18 8 -54 -8 C -60 -24 -56 -56 -58 -88 C -70 -102 -79 -118 -77 -136 C -73 -162 -38 -176 6 -176 Z', '#1F2855', nTurnG);
    }
  }

  const evalRakaOtsPose = (mode, t) => {
    const breath = Math.sin(t * 1.75);
    const gl = Math.sin((t - 0.18) * 1.90);
    const baseNear = {
      torsoTy: -192 - breath * 1.0,
      torsoR:  -1.2 + breath * 0.35,
      headTx:  -5.0,
      headTy:  -142 - gl * 0.50,
      headR:   -1.4 + gl * 0.80,
      rArmR:    -7 + breath * 0.8,
      rForeR:   80 + gl * 2.2,
      rHandR:    8 + gl * 1.6,
      rVec:    HAND_VECS.openPalm
    };
    if (mode === 'pointCard1') {
      return Object.assign(baseNear, { headR: -2.2 + gl * 0.75, lArmR: 74 + gl * 1.5, lForeR: 35 + gl * 1.8, lHandR: -4, lVec: HAND_VECS.point });
    }
    if (mode === 'pointCard2') {
      return Object.assign(baseNear, { headR: -1.4 + gl * 0.75, lArmR: 58 + gl * 1.5, lForeR: 31 + gl * 1.8, lHandR: -4, lVec: HAND_VECS.point });
    }
    return Object.assign(baseNear, { headR: -0.8 + gl * 0.75, lArmR: 47 + gl * 1.5, lForeR: 26 + gl * 1.8, lHandR: -4, lVec: HAND_VECS.point });
  };

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.25 && lt <= 5.58;

    const segs = [
      { t: B + 0.00, dur: 0.00, mode: 'pointCard1' },
      { t: B + 2.05, dur: 0.85, mode: 'pointCard2' },
      { t: B + 3.40, dur: 0.85, mode: 'pointCard3' }
    ];
    let stPose = evalRakaOtsPose(segs[0].mode, t);
    for (let i = 1; i < segs.length; i++) {
      if (t <= segs[i].t) break;
      const tgt = evalRakaOtsPose(segs[i].mode, t);
      stPose = t >= segs[i].t + segs[i].dur ? tgt : blendStandingPoseStates(stPose, tgt, segs[i].t, segs[i].dur, t);
    }

    if (raka && raka.root && raka.torso && raka.head) {
      raka.root.x = 0; raka.root.y = 0; raka.root.apply();
      raka.torso.tx = 0; raka.torso.ty = stPose.torsoTy; raka.torso.r = stPose.torsoR; raka.torso.apply();
      raka.head.tx  = stPose.headTx; raka.head.ty = stPose.headTy; raka.head.r = stPose.headR; raka.head.apply();
      if (raka.Larm && raka.Lfore && raka.Lhand) {
        raka.Larm.r  = stPose.lArmR;  raka.Larm.apply();
        raka.Lfore.r = stPose.lForeR; raka.Lfore.apply();
        raka.Lhand.r = stPose.lHandR; raka.Lhand.apply();
        applyHandVecDeterministic(raka.Lhand, stPose.lVec);
      }
      if (raka.Rarm && raka.Rfore && raka.Rhand) {
        raka.Rarm.r  = stPose.rArmR;  raka.Rarm.apply();
        raka.Rfore.r = stPose.rForeR; raka.Rfore.apply();
        raka.Rhand.r = stPose.rHandR; raka.Rhand.apply();
        applyHandVecDeterministic(raka.Rhand, stPose.rVec);
      }
      updateCharSpeech(raka, t, speaking);
    }

    const nodL = Math.sin((t + 0.3) * 1.75);
    if (colleague && colleague.root && colleague.torso && colleague.head) {
      colleague.root.x = 0; colleague.root.y = 0; colleague.root.apply();
      colleague.torso.tx = 0; colleague.torso.ty = -192 - nodL * 0.45; colleague.torso.r = 1.4; colleague.torso.apply();
      colleague.head.tx = 2.0; colleague.head.ty = -142 - nodL * 0.35; colleague.head.r = 1.8 + nodL * 0.65; colleague.head.apply();
    }
    const nodR = Math.sin((t + 1.1) * 1.85);
    if (nadiaOts && nadiaOts.root && nadiaOts.torso && nadiaOts.head) {
      nadiaOts.root.x = 0; nadiaOts.root.y = 0; nadiaOts.root.apply();
      nadiaOts.torso.tx = 0; nadiaOts.torso.ty = -192 - nodR * 0.45; nadiaOts.torso.r = -1.4; nadiaOts.torso.apply();
      nadiaOts.head.tx = -2.2; nadiaOts.head.ty = -142 - nodR * 0.35; nadiaOts.head.r = -2.0 - nodR * 0.65; nadiaOts.head.apply();
    }
  });
}

/* ============================================================================
   BLOK 10 · B07 (Slot 9: 135.0..150.0s | Video 01:01.10 – 01:13.25 · dur = 12.15s)
   VO (lt = 0.00..12.15s):
   "Penilaian ini mencakup(0.24-1.25) estimasi biaya dan waktu implementasi,(1.25-3.73)
    kesiapan sumber daya manusia yang akan menjalankannya,(4.15-6.59)
    serta keselarasan opsi tersebut dengan rancangan solusi CRM yang sudah ditetapkan sebelumnya.(7.09-11.98)"
   AKTIVITAS EVALUASI 3 PILAR VISUAL KELAYAKAN OLEH NADIA & RAKA (MINIM TEKS, 1-BY-1, 0% OVERLAP):
   - Kiri: Nadia duduk di meja CRM
   - Tengah: 3 Ilustrasi Ikon Besar (1. Koin & Jam, 2. Tim SDM, 3. Puzzle Blueprint CRM)
   - Kanan: Raka berdiri menginspeksi
============================================================================ */
{
  const B = 135.0;
  const s = createStage('b07_three_feasibility_criteria_evaluation', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Nadia anatomically seated at her CRM Workstation (`seatX = 195, floorY = 798`)
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 195, 798, 0.86, 'nadia', 1, {
    monCol: TEAL_LIGHT
  });

  // 2. RIGHT: Raka standing with CRM smartphone verifying alignment (`x = 1735, floorY = 798`)
  const raka = mkInsightChar(env.hero, 1735, 798, 0.92, 'raka', -1, { withTablet: true });

  // 3. CENTER: 3 Large Visual Pillar Cards appearing strictly 1-by-1 (`cx = 965`, 0% overlap!)
  const critWrap = G({ transform: 'translate(965, 465)' }, env.hero);

  // Pillar 01 (`B + 1.25s`): Coin & Stopwatch Illustration + "Biaya & Waktu"
  const c1 = G({ transform: 'translate(-320, 0)' }, critWrap);
  R(-135, -135, 270, 270, 'rgba(17, 36, 84, 0.96)', 24, c1, {
    stroke: TEAL_LIGHT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(-44, -24, 38, '#0D1C44', c1, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  TX(-44, -16, 'Rp', 21, GOLD_ACCENT, c1, { weight: 700 });
  CI(44, -24, 38, '#0D1C44', c1, { stroke: TEAL_LIGHT, 'stroke-width': 3.0 });
  LN('M 44 -24 L 44 -44 M 44 -24 L 60 -12', WHITE, 3.4, c1, { 'stroke-linecap': 'round' });
  TX(0, 68, 'Biaya & Waktu', 19.0, WHITE, c1, { weight: 700 });
  drawAnimCheck(c1, 96, -96, B + 2.85, 17, WHITE, MINT_OK);
  REV(c1, B + 1.25, 0, -18);

  // Pillar 02 (`B + 4.15s`): Team Readiness Illustration + "Kesiapan SDM"
  const c2 = G({ transform: 'translate(0, 0)' }, critWrap);
  R(-135, -135, 270, 270, 'rgba(17, 36, 84, 0.96)', 24, c2, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(0, -24, 48, '#0D1C44', c2, { stroke: GOLD_ACCENT, 'stroke-width': 3.0 });
  CI(-14, -36, 11, TEAL_LIGHT, c2);
  PA('M -32 -8 C -32 -22 4 -22 4 -8 Z', TEAL_LIGHT, c2);
  CI(16, -34, 10, MINT_OK, c2);
  PA('M 0 -8 C 0 -20 32 -20 32 -8 Z', MINT_OK, c2);
  TX(0, 68, 'Kesiapan SDM', 19.0, GOLD_ACCENT, c2, { weight: 700 });
  drawAnimCheck(c2, 96, -96, B + 5.65, 17, WHITE, MINT_OK);
  REV(c2, B + 4.15, 0, -18);

  // Pillar 03 (`B + 7.09s`): Interlocking Blueprint Illustration + "Selaras Solusi CRM"
  const c3 = G({ transform: 'translate(320, 0)' }, critWrap);
  R(-135, -135, 270, 270, 'rgba(17, 36, 84, 0.96)', 24, c3, {
    stroke: MINT_OK,
    'stroke-width': 3.0,
    filter: 'url(#cardShadow)'
  });
  CI(0, -24, 48, '#0D1C44', c3, { stroke: MINT_OK, 'stroke-width': 3.0 });
  R(-26, -42, 52, 36, '#174A66', 6, c3, { stroke: WHITE, 'stroke-width': 2.2 });
  LN('M -14 -24 L 14 -24 M 0 -36 L 0 -12', GOLD_ACCENT, 3.0, c3);
  TX(0, 68, 'Selaras Solusi CRM', 18.5, MINT_OK, c3, { weight: 700 });
  drawAnimCheck(c3, 96, -96, B + 8.95, 17, WHITE, MINT_OK);
  REV(c3, B + 7.09, 0, -18);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.25, dur: 0.95, pose: 'pointRight' },
        { t: B + 7.05, dur: 0.95, pose: 'presentRight' }
      ],
      false
    );
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 4.15, dur: 0.95, pose: 'pointLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 11 · TH04 (Slot 10: 150.0..165.0s | Video 01:13.25 – 01:24.80 · dur = 11.55s)
   VO (lt = 0.00..11.55s):
   "Namun,(0.06) rekomendasi yang baik(0.75-1.91) tidak berhenti pada aspek teknologi semata(2.17-4.27)
    — penilaian dampak juga perlu dilakukan dari sudut pandang pelanggan,(4.81-8.31)
    bukan hanya dari sudut pandang kemudahan teknis penerapannya.(8.31-11.33)"
   ANALOGI METAFORA DUA LENSA TEROPONG (LENSA PENGALAMAN PELANGGAN ★ VS LENSA KEMUDAHAN TEKNIS ✕)
============================================================================ */
{
  const B = 150.0;
  const s = createStage('th04_beyond_technology_customer_perspective', B, B + 14.8, 'dark');
  const room = buildInsightCommandRoom(s, { B, topic: 'voc' });

  s.dofFn = () => ({ far: 6.0, mid: 4.3, hero: 0.0, bokeh: 11.8 });

  // Key Point Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.85s`)
  addTopicPopUpCard(s, B, 0.08, 1.85, '', 'Customer Impact Over Tech Convenience', MINT_OK);

  const raka = mkInsightChar(room.hero, 395, 1005, 1.38, 'raka', 1, { frontGaze: true });

  const lensWrap = G({ transform: 'translate(1355, 485)' }, room.hero);

  // 1-by-1 Reveal 1 (`B + 4.81s`): Lensa Utama — Sudut Pandang Pelanggan (Large Bright Magnifying Lens with Kak Sari)
  const custLens = G({ transform: 'translate(-155, -20)' }, lensWrap);
  // Magnifying glass handle
  LN('M 92 92 L 152 152', MINT_OK, 16, custLens, { 'stroke-linecap': 'round' });
  CI(0, 0, 128, 'rgba(16, 58, 86, 0.96)', custLens, {
    stroke: MINT_OK,
    'stroke-width': 5.0,
    filter: 'url(#cardShadow)'
  });
  CI(0, 0, 108, 'rgba(92, 225, 230, 0.14)', custLens, { stroke: TEAL_LIGHT, 'stroke-width': 2.0, 'stroke-dasharray': '8 6' });
  drawCustomerPortraitAvatar(custLens, 0, -16, 56);
  // Heart / Smile satisfaction badge inside lens with generous padding
  R(-98, 54, 196, 34, MINT_OK, 17, custLens);
  TX(0, 76, 'Pengalaman Pelanggan', 13.0, NAVY_DEEP, custLens, { weight: 700 });
  drawAnimCheck(custLens, 96, -88, B + 6.50, 22, WHITE, MINT_OK);
  REV(custLens, B + 4.81, -22, 0);

  // 1-by-1 Reveal 2 (`B + 2.15s` & `B + 8.35s`): Lensa Kecil — Kemudahan Teknis Semata (Gear Lens + Cross)
  const techLens = G({ transform: 'translate(195, 25)' }, lensWrap);
  LN('M 68 68 L 114 114', GOLD_ACCENT, 12, techLens, { 'stroke-linecap': 'round' });
  CI(0, 0, 94, 'rgba(38, 26, 58, 0.95)', techLens, {
    stroke: CORAL_ALERT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });
  gearShape(techLens, -18, -14, 34, 16, 8, GOLD_ACCENT, '#1A1836');
  gearShape(techLens, 26, 12, 22, 10, 6, TEAL_LIGHT, '#1A1836');
  R(-82, 48, 164, 30, '#4A1F38', 15, techLens, { stroke: CORAL_ALERT, 'stroke-width': 1.8 });
  TX(0, 68, 'Teknis Semata', 13.2, '#FFD4DC', techLens, { weight: 700 });
  drawAnimCross(techLens, 72, -68, B + 8.85, 20, CORAL_ALERT, WHITE);
  REV(techLens, B + 2.15, 22, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.06 && lt <= 11.35;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 1.85, dur: 0.88, pose: 'presentRight' },
        { t: B + 4.80, dur: 0.88, pose: 'pointRight' },
        { t: B + 8.30, dur: 0.88, pose: 'presentBoth' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   BLOK 12 · B08 (Slot 11: 165.0..180.0s | Video 01:24.80 – 01:34.55 · dur = 9.75s)
   VO (lt = 0.00..9.75s):
   "Sebuah opsi yang murah dan cepat diterapkan(0.06-2.42) tetap perlu dinilai dulu
    bagaimana pengaruhnya(2.90-5.29) terhadap pengalaman pelanggan setelah diterapkan,(5.56-7.72)
    sebelum benar-benar diajukan.(7.72-9.39)"
   AKTIVITAS PELANGGAN NYATA KAK SARI DI KAFE + SIMULASI LAYAR SMARTPHONE (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 165.0;
  const s = createStage('b08_cheap_fast_option_customer_experience_test', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'customer_lounge_full');

  // 1. FULL-FRAME HERO (`0.00..7.40s` centered at `x = 960`, slides to `x = 485` at `lt = 7.45s`!)
  const cxHeroWrap = G({ transform: 'translate(960, 495)', 'data-self-tf': '1' }, env.hero);

  drawCafeSideTable(cxHeroWrap, -225, 305);
  drawConcentricSignalEmitter(cxHeroWrap, -290, -15, MINT_OK, 108, B + 0.45);
  // Kak Sari (`facing = 1, withPhone: true` — RIGHT arm layered ON TOP of LEFT arm!)
  const kakSari = mkInsightChar(cxHeroWrap, -375, 305, 0.98, 'customer_f', 1, { withPhone: true });

  // Visual Metaphor: Large Smartphone Experience Simulator Screen (`x = +145, y = -10`)
  const simPhone = G({ transform: 'translate(145, -10)' }, cxHeroWrap);
  R(-215, -165, 430, 330, '#102554', 32, simPhone, {
    stroke: MINT_OK,
    'stroke-width': 4.0,
    filter: 'url(#cardShadow)'
  });
  R(-195, -138, 390, 276, '#173778', 22, simPhone);
  // Top speaker notch
  R(-46, -154, 92, 8, '#3962A8', 4, simPhone);
  REV(simPhone, B + 0.45, 22, 0);

  // Step 1 (`B + 0.65s`): Candidate Option Tag (Price Tag + Stopwatch Icon)
  const optBadge = G({ transform: 'translate(0, -88)' }, simPhone);
  R(-165, -28, 330, 56, '#1E4694', 16, optBadge, { stroke: GOLD_ACCENT, 'stroke-width': 2.4 });
  CI(-122, 0, 18, GOLD_ACCENT, optBadge);
  TX(-122, 6, '$', 16, NAVY_DEEP, optBadge, { weight: 700 });
  TX(18, 6, 'Opsi Murah & Cepat', 17.5, WHITE, optBadge, { weight: 700 });
  REV(optBadge, B + 0.65, 0, -12);

  // Step 2 (`B + 2.95s`): Customer Experience Journey Flow on Screen (3 Connected Visual Nodes -> Smile)
  const cxFlow = G({ transform: 'translate(0, 6)' }, simPhone);
  LN('M -115 0 L 115 0', MINT_OK, 4.5, cxFlow);
  [-115, 0, 115].forEach((nx, idx) => {
    CI(nx, 0, 28, idx === 2 ? MINT_OK : '#102C64', cxFlow, { stroke: MINT_OK, 'stroke-width': 3.0 });
  });
  // Step icons inside nodes: Touch -> Fast Sync -> Happy Smile
  CI(-115, 0, 10, TEAL_LIGHT, cxFlow);
  PA('M -12 0 L 8 -10 L 8 10 Z', GOLD_ACCENT, cxFlow);
  CI(107, -5, 3.5, NAVY_DEEP, cxFlow);
  CI(123, -5, 3.5, NAVY_DEEP, cxFlow);
  PA('M 105 5 Q 115 15 125 5', 'none', cxFlow, { stroke: NAVY_DEEP, 'stroke-width': 3.0, 'stroke-linecap': 'round' });
  REV(cxFlow, B + 2.95, 18, 0);

  // Step 3 (`B + 5.56s`): Customer Experience Verified Stamp (`Uji Pengalaman ✓`)
  const passStamp = G({ transform: 'translate(0, 92)' }, simPhone);
  R(-165, -24, 330, 48, MINT_OK, 24, passStamp, { stroke: WHITE, 'stroke-width': 2.2 });
  TX(-16, 6, 'Nyaman bagi Pelanggan', 16.5, NAVY_DEEP, passStamp, { weight: 700 });
  drawAnimCheck(passStamp, 132, 0, B + 6.25, 17, WHITE, NAVY);
  REV(passStamp, B + 5.56, 0, 14);

  // 2. RIGHT SPLIT-SCREEN WIPE PANEL: Enters at `lt = 7.45s` ("sebelum benar-benar diajukan")!
  const rushRightG = G({ transform: 'translate(1100, 0)', 'data-self-tf': '1' }, env.hero);
  R(968, -120, 1020, 1300, '#231836', 0, rushRightG);
  LN('M 968 -80 L 968 1140', CORAL_ALERT, 6, rushRightG);

  const rushDesk = mkSeatedWorkstationActor(rushRightG, 1705, 804, 0.88, 'assumption_exec', -1, {
    monCol: CORAL_ALERT,
    monScreen: '#351B38',
    deskBody: '#36234A'
  });

  // Visual Metaphor of Unverified Shortcut: Tangled Red Maze Screen + Cross
  const rushMaze = G({ transform: 'translate(1265, 445)' }, rushRightG);
  R(-195, -110, 390, 220, '#3D1D38', 24, rushMaze, { stroke: CORAL_ALERT, 'stroke-width': 3.2, filter: 'url(#cardShadow)' });
  PA('M -135 -35 L -55 -35 L -55 25 L 35 -25 L 35 35 L 125 -15', 'none', rushMaze, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.5,
    'stroke-dasharray': '8 6',
    'stroke-linecap': 'round'
  });
  R(-145, 46, 290, 42, CORAL_ALERT, 21, rushMaze, { stroke: WHITE, 'stroke-width': 2.0 });
  TX(-16, 73, 'Tanpa Uji Pelanggan', 16.2, WHITE, rushMaze, { weight: 700 });
  drawAnimCross(rushMaze, 114, 67, B + 8.25, 16, CORAL_ALERT, WHITE);
  REV(rushMaze, B + 7.62, 16, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const splitU = easeInOutCubic(clamp01((lt - 7.45) / 0.56));
    const hx = lerp(960, 485, splitU);
    const hSc = lerp(1.00, 0.85, splitU);
    cxHeroWrap.setAttribute('transform', 'translate(' + hx.toFixed(1) + ', 495) scale(' + hSc.toFixed(3) + ')');
    rushRightG.setAttribute('transform', 'translate(' + lerp(1100, 0, splitU).toFixed(1) + ', 0)');

    animateLeadPresenter(kakSari,     t, B, [{ t: B, dur: 0, pose: 'usePhone' }], false);
    animateLeadPresenter(rushDesk.ch, t, B, [{ t: B, dur: 0, pose: 'confused' }], false);
  });
}

/* ============================================================================
   BLOK 13 · B09 (Slot 12: 180.0..195.0s | Video 01:34.55 – 01:44.15 · dur = 9.60s)
   VO (lt = 0.00..9.60s):
   "Seluruh proses ini(0.30-1.49) — mulai dari identifikasi jenis kesenjangan,(1.81-4.08)
    analisis lintas instrumen komunikasi dan tatap muka,(4.08-7.28)
    hingga penilaian kelayakan opsi —(7.64-9.25)"
   KOLABORASI RAKA & NADIA MERANGKAI 3 SIMPUL VISUAL TONGGAK ANALISIS (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 180.0;
  const s = createStage('b09_end_to_end_kb3_synthesis_chain', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  const raka = mkInsightChar(env.hero, 175, 800, 0.94, 'raka', 1);
  const nadiaDesk = mkSeatedWorkstationActor(env.hero, 1735, 800, 0.86, 'nadia', -1, {
    monCol: GOLD_ACCENT
  });

  const chainWrap = G({ transform: 'translate(925, 470)' }, env.hero);

  // Golden connecting thread (`B + 1.80s`)
  const threadG = G({}, chainWrap);
  const goldArc = PA(
    'M -340 0 L 340 0',
    'none',
    threadG,
    {
      stroke: GOLD_ACCENT,
      'stroke-width': 7.0,
      'stroke-linecap': 'round',
      pathLength: '1',
      'stroke-dasharray': '1',
      'stroke-dashoffset': '1'
    }
  );

  // 3 Visual Milestone Nodes appearing strictly 1-by-1 (`B + 1.85s`, `B + 4.10s`, `B + 7.45s`)
  const milestones = [
    { x: -340, t0: B + 1.85, col: TEAL_LIGHT,  kind: 'gap',   label: 'Identifikasi Gap' },
    { x: 0,    t0: B + 4.10, col: GOLD_ACCENT, kind: 'multi', label: 'Lintas Instrumen' },
    { x: 340,  t0: B + 7.45, col: MINT_OK,     kind: 'scale', label: 'Uji Kelayakan' }
  ];

  milestones.forEach((ms) => {
    const mg = G({ transform: 'translate(' + ms.x + ', 0)' }, chainWrap);
    CI(0, -18, 92, '#152E69', mg, {
      stroke: ms.col,
      'stroke-width': 4.0,
      filter: 'url(#cardShadow)'
    });
    if (ms.kind === 'gap') {
      // Magnifying Glass over Puzzle Gap
      CI(-8, -26, 30, 'rgba(92,225,230,0.20)', mg, { stroke: TEAL_LIGHT, 'stroke-width': 3.5 });
      LN('M 14 -4 L 36 18', TEAL_LIGHT, 6, mg, { 'stroke-linecap': 'round' });
    } else if (ms.kind === 'multi') {
      // 3 Connected Instrument Nodes (Digital, Voice, Face-to-Face)
      LN('M -38 -8 L 0 -42 L 38 -8 Z', GOLD_ACCENT, 2.8, mg);
      CI(-38, -8, 13, TEAL_LIGHT, mg);
      CI(0, -42, 13, GOLD_ACCENT, mg);
      CI(38, -8, 13, MINT_OK, mg);
    } else {
      // Balance Scale Icon
      LN('M 0 -52 L 0 10', MINT_OK, 4.5, mg);
      LN('M -38 -32 L 38 -32', GOLD_ACCENT, 4.0, mg);
      PA('M -52 -12 L -24 -12 L -38 2 Z', MINT_OK, mg);
      PA('M 24 -12 L 52 -12 L 38 2 Z', MINT_OK, mg);
    }
    R(-118, 56, 236, 40, '#102556', 20, mg, { stroke: ms.col, 'stroke-width': 2.4 });
    TX(0, 82, ms.label, 16.5, WHITE, mg, { weight: 700 });
    drawAnimCheck(mg, 74, -74, ms.t0 + 0.65, 17, WHITE, MINT_OK);
    REV(mg, ms.t0, 0, 18);
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const weaveU = easeOutCubic(clamp01((lt - 2.10) / 5.60));
    goldArc.setAttribute('stroke-dashoffset', (1 - weaveU).toFixed(3));

    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 4.10, dur: 0.95, pose: 'pointRight' }
      ],
      false
    );
    animateLeadPresenter(
      nadiaDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 7.40, dur: 0.95, pose: 'presentLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 14 · B10 (Slot 13: 195.0..210.0s | Video 01:44.15 – 01:54.60 · dur = 10.45s)
   VO (lt = 0.00..10.45s):
   "pada akhirnya dituangkan dalam satu laporan rekomendasi(0.11-2.94)
    yang merangkum kesenjangan yang ditemukan,(3.32-5.28) prioritasnya,(5.28-6.12)
    opsi penutupan yang diajukan,(6.12-7.82) serta penilaian kelayakan dan dampaknya.(8.18-10.26)"
   NADIA MENYUSUN MAP BINDER LAPORAN REKOMENDASI + 4 MODUL VISUAL MASUK 1-BY-1 (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 195.0;
  const s = createStage('b10_four_pillars_recommendation_report', B, B + 14.8, 'dark');
  const env = buildRealWorldWorkspace(s, 'voc_command_dark');

  // Topic Transition Pop-Up BG Text Card with Blurred Background Scene (`lt = 0.08..1.85s`)
  addTopicPopUpCard(s, B, 0.08, 1.85, '', 'The Final Recommendation Blueprint', GOLD_ACCENT);

  // 1. LEFT: Nadia anatomically seated on ergonomic office chair compiling the Report!
  const nadiaSeated = mkSeatedWorkstationActor(env.hero, 235, 798, 0.95, 'nadia', 1, {
    monCol: MINT_OK,
    deskW: 260
  });

  // 2. RIGHT: Visual Metaphor of an Open Executive Recommendation Binder (`cx = 1210, cy = 465`)
  const binderG = G({ transform: 'translate(1210, 465)' }, env.hero);
  R(-460, -215, 920, 430, '#132A60', 30, binderG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });
  // Binder spine & rings in center
  LN('M 0 -195 L 0 195', 'rgba(246,196,83,0.45)', 4, binderG);
  [-110, 0, 110].forEach((ry) => {
    R(-18, ry - 6, 36, 12, GOLD_ACCENT, 6, binderG);
  });
  REV(binderG, B + 2.00, 18, 0);

  // 4 Illustrated Report Modules slotting in 1-by-1 (`B + 3.45s`, `B + 5.28s`, `B + 6.12s`, `B + 8.18s`)
  const modules = [
    { x: -230, y: -92, t0: B + 3.45, col: TEAL_LIGHT,  kind: 'gap',      label: 'Temuan Gap' },
    { x:  230, y: -92, t0: B + 5.28, col: GOLD_ACCENT, kind: 'priority', label: 'Skala Prioritas' },
    { x: -230, y:  92, t0: B + 6.12, col: '#69B8FF',   kind: 'option',   label: 'Opsi Penutupan' },
    { x:  230, y:  92, t0: B + 8.18, col: MINT_OK,     kind: 'impact',   label: 'Kelayakan & Dampak' }
  ];

  modules.forEach((m) => {
    const mg = G({ transform: 'translate(' + m.x + ',' + m.y + ')' }, binderG);
    R(-190, -68, 380, 136, '#1B3B82', 20, mg, {
      stroke: m.col,
      'stroke-width': 2.8
    });
    // Left icon circle
    CI(-122, 0, 38, 'rgba(10, 22, 54, 0.85)', mg, { stroke: m.col, 'stroke-width': 2.6 });
    if (m.kind === 'gap') {
      CI(-126, -4, 14, 'none', mg, { stroke: m.col, 'stroke-width': 3.0 });
      LN('M -115 7 L -104 18', m.col, 3.5, mg, { 'stroke-linecap': 'round' });
    } else if (m.kind === 'priority') {
      PA('M -122 -20 L -116 -6 L -101 -6 L -113 4 L -108 18 L -122 9 L -136 18 L -131 4 L -143 -6 L -128 -6 Z', m.col, mg);
    } else if (m.kind === 'option') {
      R(-138, -16, 32, 32, m.col, 6, mg);
      CI(-122, -22, 8, m.col, mg);
    } else {
      LN('M -140 -6 L -104 -6', m.col, 3.2, mg);
      LN('M -122 -20 L -122 16', m.col, 3.2, mg);
      CI(-138, 6, 7, m.col, mg);
      CI(-106, 6, 7, m.col, mg);
    }
    TX(-68, 7, m.label, 16.5, WHITE, mg, { weight: 700, anchor: 'start' });
    drawAnimCheck(mg, 158, 0, m.t0 + 0.50, 15, WHITE, MINT_OK);
    REV(mg, m.t0, 18, 0);
  });

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      nadiaSeated.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 6.10, dur: 1.00, pose: 'presentRight' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 15 · TH05 (Slot 14: 210.0..225.0s | Video 01:54.60 – 01:59.37 · dur = 4.77s)
   VO (lt = 0.00..4.77s):
   "Laporan ini(0.16-0.61) disusun dengan tanggung jawab penuh(0.61-2.57)
    atas simpulan dan rekomendasi yang diajukan,(2.80-4.70)"
   METAFORA PERISAI & SEGEL TANGGUNG JAWAB PENUH PADA DOKUMEN REKOMENDASI (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 210.0;
  const s = createStage('th05_full_accountability_for_recommendation', B, B + 14.8, 'dark');
  const room = buildInsightCommandRoom(s, { B, topic: 'tri_stream' });

  s.dofFn = () => ({ far: 6.0, mid: 4.3, hero: 0.0, bokeh: 11.8 });

  const raka = mkInsightChar(room.hero, 395, 1005, 1.38, 'raka', 1, { frontGaze: true });

  // Visual Metaphor: Official Signed Recommendation Document + Golden Shield of Full Responsibility (`cx = 1365, cy = 480`)
  const accWrap = G({ transform: 'translate(1365, 480)' }, room.hero);
  R(-235, -195, 470, 390, 'rgba(16, 34, 78, 0.96)', 28, accWrap, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.6,
    filter: 'url(#cardShadow)'
  });
  REV(accWrap, B + 0.25, 22, 0);

  // Step 1 (`B + 0.55s`): Large Golden Shield of Accountability (`y = -42`)
  const shG = G({ transform: 'translate(0, -42)' }, accWrap);
  CI(0, 8, 96, 'rgba(46, 213, 152, 0.12)', shG, { stroke: TEAL_LIGHT, 'stroke-width': 2.2, 'stroke-dasharray': '8 6' });
  PA('M 0 -76 L 68 -50 L 62 18 C 54 64 26 92 0 106 C -26 92 -54 64 -62 18 L -68 -50 Z', '#174A66', shG, {
    stroke: GOLD_ACCENT,
    'stroke-width': 4.2
  });
  drawAnimCheck(shG, 0, 12, B + 1.15, 28, WHITE, MINT_OK);
  REV(shG, B + 0.55, 0, -14);

  // Step 2 (`B + 1.85s`): 1-Phrase Reinforcement Stamp (`y = +122`)
  const fullTag = G({ transform: 'translate(0, 122)' }, accWrap);
  R(-185, -24, 370, 48, MINT_OK, 24, fullTag, { stroke: WHITE, 'stroke-width': 2.4 });
  TX(0, 6, 'Tanggung Jawab Penuh', 18.0, NAVY_DEEP, fullTag, { weight: 700 });
  REV(fullTag, B + 1.85, 0, 12);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.15 && lt <= 4.70;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 0.60, dur: 0.85, pose: 'presentRight' },
        { t: B + 2.75, dur: 0.85, pose: 'pointRight' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   BLOK 16 · B11 (Slot 15: 225.0..240.0s | Video 01:59.37 – 02:06.36 · dur = 6.99s)
   VO (lt = 0.00..6.99s):
   "siap disampaikan langsung(0.06-1.53) kepada pelanggan atau organisasi(1.53-3.40)
    sebagai keluaran akhir dari keseluruhan proses analisis.(3.86-6.75)"
   AKTIVITAS NYATA SERAH TERIMA LAPORAN REKOMENDASI KEPADA PELANGGAN & ORGANISASI (MINIM TEKS, 0% OVERLAP)
============================================================================ */
{
  const B = 225.0;
  const s = createStage('b11_direct_delivery_to_customer_and_organization', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Raka (`x = 215`) presenting the final Recommendation Deliverable
  const raka = mkInsightChar(env.hero, 215, 798, 0.95, 'raka', 1, { withTablet: true });

  // 2. RIGHT: Seated Organization Stakeholder & Customer Representative at Executive Desk (`seatX = 1365 & 1715`)
  const orgExecDesk = mkSeatedWorkstationActor(env.hero, 1365, 798, 0.85, 'analyst_m', -1, {
    monCol: GOLD_ACCENT
  });
  const custRepDesk = mkSeatedWorkstationActor(env.hero, 1715, 798, 0.85, 'customer_f', -1, {
    monCol: MINT_OK
  });

  // 3. CENTER VISUAL HANDOVER ILLUSTRATION (`cx = 765, cy = 465` — Executive Report Folio + Dual Delivery Arrows)
  const handG = G({ transform: 'translate(765, 465)' }, env.hero);

  // Step 1 (`B + 0.25s`): Final Recommendation Folio Document
  const folioCard = G({ transform: 'translate(-110, 0)' }, handG);
  R(-135, -145, 270, 290, '#142D69', 24, folioCard, {
    stroke: GOLD_ACCENT,
    'stroke-width': 3.5,
    filter: 'url(#cardShadow)'
  });
  R(-100, -110, 200, 150, '#1D4191', 16, folioCard, { stroke: TEAL_LIGHT, 'stroke-width': 2.0 });
  // Document bars & verified seal inside folio
  R(-72, -82, 110, 12, GOLD_ACCENT, 6, folioCard);
  R(-72, -56, 144, 10, WHITE, 5, folioCard);
  R(-72, -34, 126, 10, TEAL_LIGHT, 5, folioCard);
  drawAnimCheck(folioCard, 0, 8, B + 1.10, 22, WHITE, MINT_OK);
  R(-108, 66, 216, 42, MINT_OK, 21, folioCard);
  TX(0, 93, 'Keluaran Akhir', 16.5, NAVY_DEEP, folioCard, { weight: 700 });
  REV(folioCard, B + 0.25, -18, 0);

  // Step 2 (`B + 1.55s`): Delivery Arrows to Pelanggan & Organisasi Badges
  const recivG = G({ transform: 'translate(165, 0)' }, handG);
  PA('M -125 -10 L -45 -68', 'none', recivG, { stroke: GOLD_ACCENT, 'stroke-width': 4.5, 'stroke-linecap': 'round' });
  PA('M -125 10 L -45 68', 'none', recivG, { stroke: MINT_OK, 'stroke-width': 4.5, 'stroke-linecap': 'round' });

  // Organisasi Receiver Node (`y = -68`)
  R(-40, -112, 220, 88, '#163372', 20, recivG, { stroke: GOLD_ACCENT, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  CI(70, -78, 18, 'rgba(246,196,83,0.22)', recivG, { stroke: GOLD_ACCENT, 'stroke-width': 2.0 });
  R(62, -86, 16, 16, GOLD_ACCENT, 3, recivG);
  TX(70, -38, 'Organisasi', 16.5, WHITE, recivG, { weight: 700 });

  // Pelanggan Receiver Node (`y = +68`)
  R(-40, 24, 220, 88, '#163372', 20, recivG, { stroke: MINT_OK, 'stroke-width': 2.8, filter: 'url(#cardShadow)' });
  CI(70, 58, 18, 'rgba(46,213,152,0.22)', recivG, { stroke: MINT_OK, 'stroke-width': 2.0 });
  CI(70, 54, 6, MINT_OK, recivG);
  PA('M 60 66 Q 70 59 80 66', 'none', recivG, { stroke: MINT_OK, 'stroke-width': 2.6, 'stroke-linecap': 'round' });
  TX(70, 98, 'Pelanggan', 16.5, WHITE, recivG, { weight: 700 });
  REV(recivG, B + 1.55, 18, 0);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 1.55, dur: 0.90, pose: 'pointRight' },
        { t: B + 3.85, dur: 0.90, pose: 'presentBoth' }
      ],
      false
    );
    animateLeadPresenter(
      orgExecDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'typingSeated' },
        { t: B + 1.65, dur: 0.95, pose: 'presentLeft' }
      ],
      false
    );
    animateLeadPresenter(
      custRepDesk.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 3.90, dur: 0.95, pose: 'pointLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 17 · TH06 (Slot 16: 240.0..255.0s | Video 02:06.36 – 02:18.55 · dur = 12.19s)
   VO (lt = 0.00..12.19s):
   "Rekomendasi penutupan kesenjangan yang baik(0.15-2.10) menerjemahkan temuan menjadi opsi konkret,(2.10-4.44)
    dinilai kelayakannya dari sisi biaya, kesiapan, dan dampak terhadap pelanggan,(4.44-8.80)
    lalu dirangkum dalam laporan yang siap ditindaklanjuti.(8.80-11.98)"
   PENYAMPAIAN PRESENTASI DI LAYAR MONITOR BESAR DALAM RUANGAN RAPAT (SESUAI KOMENTAR USER!)
   - Raka berdiri di kiri (`x = 185`) mempresentasikan di depan Layar Monitor Rapat (`cx = 760, cy = 445`)
   - Nadia & Pimpinan Organisasi duduk di kursi meja ruang rapat di sisi kanan (`seatX = 1415 & 1745`)
============================================================================ */
{
  const B = 240.0;
  const s = createStage('th06_closing_recommendation_synthesis', B, B + 14.8, 'light');
  const env = buildRealWorldWorkspace(s, 'crm_office_warm');

  // 1. LEFT: Raka presenting in the Meeting Room (`x = 185, y = 798`)
  const raka = mkInsightChar(env.hero, 185, 798, 0.96, 'raka', 1);

  // 2. RIGHT: Meeting Room Participants (Nadia & Pimpinan Organisasi) seated facing the Presentation Monitor
  const nadiaMeeting = mkSeatedWorkstationActor(env.hero, 1415, 798, 0.85, 'nadia', -1, {
    monCol: TEAL_LIGHT
  });
  const execMeeting = mkSeatedWorkstationActor(env.hero, 1745, 798, 0.85, 'analyst_m', -1, {
    monCol: GOLD_ACCENT
  });

  // 3. CENTER: Large Meeting Room Presentation Monitor on Dual Pedestal Stand (`cx = 760, cy = 435`)
  const monG = G({ transform: 'translate(760, 435)' }, env.hero);
  // Monitor pedestal stand touching floor (`y = +363` -> floor `798`)
  R(-95, 210, 190, 145, '#243B6B', 10, monG);
  R(-155, 345, 310, 20, '#172952', 10, monG);
  // Outer Widescreen Monitor Bezel (`w = 780, h = 430`)
  R(-390, -215, 780, 430, '#0D1C42', 26, monG, {
    stroke: TEAL_LIGHT,
    'stroke-width': 5.0,
    filter: 'url(#cardShadow)'
  });
  // Inner Monitor Display Screen
  R(-366, -191, 732, 382, '#132A60', 18, monG);
  // Top Presentation Status Bar on Monitor
  R(-366, -191, 732, 42, '#1B3B82', 14, monG);
  CI(-336, -170, 7, CORAL_ALERT, monG);
  CI(-314, -170, 7, GOLD_ACCENT, monG);
  CI(-292, -170, 7, MINT_OK, monG);

  // 3 Visual Slide Modules inside the Monitor appearing 1-by-1 synced to VO (`2.10s`, `4.44s`, `8.80s`)
  const slides = [
    { x: -228, t0: B + 2.10, col: TEAL_LIGHT,  kind: 'puzzle', label: 'Opsi Konkret' },
    { x:    0, t0: B + 4.44, col: GOLD_ACCENT, kind: 'scale',  label: 'Uji Kelayakan' },
    { x:  228, t0: B + 8.80, col: MINT_OK,     kind: 'report', label: 'Laporan Akhir' }
  ];

  slides.forEach((sl) => {
    const sg = G({ transform: 'translate(' + sl.x + ', -12)' }, monG);
    R(-102, -110, 204, 220, '#19387C', 18, sg, {
      stroke: sl.col,
      'stroke-width': 2.8
    });
    CI(0, -28, 48, 'rgba(10, 22, 54, 0.85)', sg, { stroke: sl.col, 'stroke-width': 2.8 });
    if (sl.kind === 'puzzle') {
      R(-22, -50, 44, 44, sl.col, 8, sg);
      CI(0, -58, 11, sl.col, sg);
    } else if (sl.kind === 'scale') {
      LN('M 0 -56 L 0 0', sl.col, 4.0, sg);
      LN('M -28 -38 L 28 -38', GOLD_ACCENT, 3.6, sg);
      PA('M -38 -20 L -18 -20 L -28 -8 Z', MINT_OK, sg);
      PA('M 18 -20 L 38 -20 L 28 -8 Z', MINT_OK, sg);
    } else {
      R(-22, -54, 44, 54, WHITE, 6, sg);
      R(-14, -42, 28, 6, NAVY, 3, sg);
      R(-14, -30, 22, 6, TEAL, 3, sg);
      drawAnimCheck(sg, 0, -12, sl.t0 + 0.60, 14, WHITE, MINT_OK);
    }
    R(-86, 48, 172, 38, sl.col, 19, sg);
    TX(0, 73, sl.label, 15.0, NAVY_DEEP, sg, { weight: 700 });
    REV(sg, sl.t0, 0, 16);
  });

  // Bottom Status Bar inside Monitor (`B + 9.45s`)
  const monReady = G({ transform: 'translate(0, 142)' }, monG);
  R(-235, -22, 470, 44, MINT_OK, 22, monReady);
  TX(-14, 6, 'Siap Ditindaklanjuti', 16.5, NAVY_DEEP, monReady, { weight: 700 });
  drawAnimCheck(monReady, 196, 0, B + 10.15, 16, WHITE, NAVY);
  REV(monReady, B + 9.45, 0, 12);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.9) return;
    const lt = t - B;
    const speaking = lt >= 0.12 && lt <= 12.00;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentRight' },
        { t: B + 2.05, dur: 0.88, pose: 'pointRight' },
        { t: B + 4.45, dur: 0.88, pose: 'presentRight' },
        { t: B + 8.80, dur: 0.88, pose: 'presentBoth' }
      ],
      speaking
    );
    animateLeadPresenter(
      nadiaMeeting.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 4.50, dur: 0.95, pose: 'typingSeated' },
        { t: B + 8.85, dur: 0.95, pose: 'presentLeft' }
      ],
      false
    );
    animateLeadPresenter(
      execMeeting.ch,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'presentLeft' },
        { t: B + 8.85, dur: 0.95, pose: 'pointLeft' }
      ],
      false
    );
  });
}

/* ============================================================================
   BLOK 18 · TH07 (Slot 17: 255.0..270.0s | Video 02:18.55 – 02:23.37 · dur = 4.82s)
   VO (lt = 0.00..1.62s + 3.20s Deep-Focus Team Finale):
   "Sampai jumpa(0.06-0.55) di video lainnya.(0.55-1.62)"
   PENUTUP SEDERHANA FOKUS KE PARA KARAKTER TANPA BANYAK DISTRAKSI (SESUAI KOMENTAR USER!)
   - Kotak/emblem melayang dihilangkan sepenuhnya
   - Fokus hangat pada Raka, Nadia, dan Agen CS yang melambaikan tangan bersama
============================================================================ */
{
  const B = 255.0;
  const s = createStage('th07_command_finale_outro', B, B + 14.95, 'dark');
  const room = buildInsightCommandRoom(s, { B, topic: 'voc', teamWaveAfter: 0.45 });

  // Crisp optical focus on both Raka and the background team so all characters shine without distraction
  s.dofFn = (t) => {
    const lt = Math.max(0, t - B);
    const rf = easeInOutCubic(clamp01((lt - 0.35) / 1.10));
    return {
      far:   lerp(4.2, 1.0, rf),
      mid:   lerp(2.4, 0.0, rf),
      hero:  0.0,
      bokeh: lerp(10.0, 7.5, rf)
    };
  };

  const raka = mkInsightChar(room.hero, 520, 1005, 1.36, 'raka', 1, { frontGaze: true });

  drawKokBisaBubble(room.hero, 540, 250, 'Sampai Jumpa!', 1, MINT_OK, B + 0.25);

  ANIM((t) => {
    if (t < B - 0.1 || t > B + 14.98) return;
    const lt = t - B;
    const speaking = lt >= 0.05 && lt <= 1.68;
    animateLeadPresenter(
      raka,
      t,
      B,
      [
        { t: B + 0.00, dur: 0.00, pose: 'calmFront' },
        { t: B + 0.35, dur: 0.80, pose: 'wave' }
      ],
      speaking
    );
  });
}

/* ============================================================================
   POPULATE OPTICAL DEPTH-OF-FIELD FOREGROUND BOKEH ACROSS ALL 18 STAGES
============================================================================ */
STAGES.forEach((st) => {
  populateInsightFgBokeh(st, st.mode === 'dark' ? 'command' : 'office');
});

/* ============================================================================
   18-STAGE CINEMATIC CAMERA CONTROLLER (`KEYS[st.id]` + `camNull`)
   - 4 Prinsip Kamera Sinematik Stabil:
     1. Less is More (2–3 keyframes per scene)
     2. Null Object Controller (100% bebas Math.sin/cos camera shake)
     3. Linear Spatial (lerp) + Easy-Ease Temporal (easeInOutCubic)
     4. Character Focus Zoom saat narasi pengantar -> 1x Smooth Zoom-Out saat grafis muncul,
        serta Full-Frame 1.00x Lock pada B06 & B08 (Full-Frame -> Split-Screen Wipe)!
============================================================================ */
const KEYS = {
  // 01 · TH01 (0.0..15.0s, dur=7.82s): Focus Zoom on Raka (0..2.00s) -> 1x Smooth Zoom-Out as visual metaphors appear
  th01_gap_and_priority_not_enough: [
    { t: 0.00,  cx: 550, cy: 520, z: 1.28 },
    { t: 2.00,  cx: 550, cy: 520, z: 1.28 },
    { t: 3.10,  cx: 960, cy: 520, z: 1.00 },
    { t: 14.80, cx: 960, cy: 520, z: 1.00 }
  ],

  // 02 · B01 (15.0..30.0s, dur=5.59s): Linear Horizontal Camera Truck across Value Scale (cy=490 LOCKED!)
  b01_findings_without_options_zero_value: [
    { t: 15.00, cx: 925, cy: 490, z: 1.00 },
    { t: 17.60, cx: 965, cy: 490, z: 1.02 },
    { t: 29.80, cx: 965, cy: 490, z: 1.02 }
  ],

  // 03 · TH02 (30.0..45.0s, dur=5.44s): Focus Zoom on Raka -> 1x Zoom-Out as Actionable Recommendation Compass appears
  th02_actionable_recommendation_compass: [
    { t: 30.00, cx: 540, cy: 520, z: 1.24 },
    { t: 30.45, cx: 540, cy: 520, z: 1.24 },
    { t: 31.45, cx: 960, cy: 520, z: 1.00 },
    { t: 44.80, cx: 960, cy: 520, z: 1.00 }
  ],

  // 04 · B02 (45.0..60.0s, dur=5.53s): Linear Camera Truck from Prioritized Gap to Concrete Options Bridge (cy=490 LOCKED!)
  b02_translate_prioritized_gap_to_options: [
    { t: 45.00, cx: 925, cy: 490, z: 1.00 },
    { t: 48.00, cx: 968, cy: 490, z: 1.02 },
    { t: 59.80, cx: 968, cy: 490, z: 1.02 }
  ],

  // 05 · B03 (60.0..75.0s, dur=8.98s): Linear Camera Truck from Modular Crane Upgrade to Glass Integration Pipe (cy=490 LOCKED!)
  b03_feature_upgrade_and_system_integration: [
    { t: 60.00, cx: 920, cy: 490, z: 1.00 },
    { t: 65.10, cx: 975, cy: 490, z: 1.03 },
    { t: 74.80, cx: 975, cy: 490, z: 1.03 }
  ],

  // 06 · B04 (75.0..90.0s, dur=4.82s): Steady Coaching & Workflow Adjustment Framing (cy=490 LOCKED!)
  b04_workflow_adjustment_and_user_training: [
    { t: 75.00, cx: 945, cy: 490, z: 1.00 },
    { t: 77.60, cx: 968, cy: 490, z: 1.02 },
    { t: 89.80, cx: 968, cy: 490, z: 1.02 }
  ],

  // 07 · B05 (90.0..105.0s, dur=5.87s): Linear Camera Truck to Custom Maintenance Complexity Tower (cy=490 LOCKED!)
  b05_customization_maintenance_complexity_risk: [
    { t: 90.00,  cx: 935, cy: 490, z: 1.00 },
    { t: 93.20,  cx: 975, cy: 490, z: 1.03 },
    { t: 104.80, cx: 975, cy: 490, z: 1.03 }
  ],

  // 08 · B06 (105.0..120.0s, dur=11.34s): Full-Frame 1.00x Lock for Proportional Workflow -> Split-Screen Customization Wipe
  b06_proportional_workflow_vs_customization_split: [
    { t: 105.00, cx: 960, cy: 495, z: 1.00 },
    { t: 119.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 09 · TH03 (120.0..135.0s, dur=5.71s): Medium OTS 3/4 Rear-View Audience Looking at Presentation Board
  th03_feasibility_assessment_gate_ots: [
    { t: 120.00, cx: 984, cy: 520, z: 1.06 },
    { t: 121.20, cx: 984, cy: 520, z: 1.06 },
    { t: 122.30, cx: 960, cy: 540, z: 1.00 },
    { t: 134.80, cx: 960, cy: 540, z: 1.00 }
  ],

  // 10 · B07 (135.0..150.0s, dur=12.15s): Linear Camera Truck across 3 Feasibility Criteria (cy=490 LOCKED!)
  b07_three_feasibility_criteria_evaluation: [
    { t: 135.00, cx: 935, cy: 490, z: 1.00 },
    { t: 142.20, cx: 975, cy: 490, z: 1.03 },
    { t: 149.80, cx: 975, cy: 490, z: 1.03 }
  ],

  // 11 · TH04 (150.0..165.0s, dur=11.55s): Focus Zoom on Raka -> 1x Zoom-Out as Dual Customer/Technical Lenses appear
  th04_beyond_technology_customer_perspective: [
    { t: 150.00, cx: 540, cy: 520, z: 1.28 },
    { t: 151.60, cx: 540, cy: 520, z: 1.28 },
    { t: 152.75, cx: 960, cy: 520, z: 1.00 },
    { t: 164.80, cx: 960, cy: 520, z: 1.00 }
  ],

  // 12 · B08 (165.0..180.0s, dur=9.75s): Full-Frame 1.00x Lock for Customer Lounge Kak Sari -> Split-Screen Wipe
  b08_cheap_fast_option_customer_experience_test: [
    { t: 165.00, cx: 960, cy: 495, z: 1.00 },
    { t: 179.80, cx: 960, cy: 495, z: 1.00 }
  ],

  // 13 · B09 (180.0..195.0s, dur=9.60s): Wide End-to-End KB 3 Synthesis Chain Framing (cy=490 LOCKED!)
  b09_end_to_end_kb3_synthesis_chain: [
    { t: 180.00, cx: 940, cy: 490, z: 1.00 },
    { t: 187.20, cx: 968, cy: 490, z: 1.03 },
    { t: 194.80, cx: 968, cy: 490, z: 1.03 }
  ],

  // 14 · B10 (195.0..210.0s, dur=10.45s): Linear Camera Truck across Open Executive Binder (cy=490 LOCKED!)
  b10_four_pillars_recommendation_report: [
    { t: 195.00, cx: 930, cy: 490, z: 1.00 },
    { t: 201.50, cx: 975, cy: 490, z: 1.04 },
    { t: 209.80, cx: 975, cy: 490, z: 1.04 }
  ],

  // 15 · TH05 (210.0..225.0s, dur=4.77s): Focus Zoom on Raka -> 1x Zoom-Out as Full Accountability Shield appears
  th05_full_accountability_for_recommendation: [
    { t: 210.00, cx: 545, cy: 520, z: 1.24 },
    { t: 210.45, cx: 545, cy: 520, z: 1.24 },
    { t: 211.40, cx: 960, cy: 520, z: 1.00 },
    { t: 224.80, cx: 960, cy: 520, z: 1.00 }
  ],

  // 16 · B11 (225.0..240.0s, dur=6.99s): Linear Horizontal Camera Truck from Raka to Seated Organization & Customer (cy=490 LOCKED!)
  b11_direct_delivery_to_customer_and_organization: [
    { t: 225.00, cx: 935, cy: 490, z: 1.00 },
    { t: 228.80, cx: 975, cy: 490, z: 1.03 },
    { t: 239.80, cx: 975, cy: 490, z: 1.03 }
  ],

  // 17 · TH06 (240.0..255.0s, dur=12.19s): Meeting Room Monitor Presentation — Linear Camera Truck across Monitor & Seated Participants
  th06_closing_recommendation_synthesis: [
    { t: 240.00, cx: 930, cy: 490, z: 1.00 },
    { t: 244.50, cx: 965, cy: 490, z: 1.02 },
    { t: 254.80, cx: 965, cy: 490, z: 1.02 }
  ],

  // 18 · TH07 (255.0..270.0s, dur=4.82s): Simple Character-Focused Team Finale -> Smooth Wide Deep-Focus Pull-Back
  th07_command_finale_outro: [
    { t: 255.00, cx: 880, cy: 520, z: 1.02 },
    { t: 256.20, cx: 880, cy: 520, z: 1.02 },
    { t: 258.20, cx: 920, cy: 505, z: 0.90 },
    { t: 269.95, cx: 920, cy: 505, z: 0.90 }
  ]
};
