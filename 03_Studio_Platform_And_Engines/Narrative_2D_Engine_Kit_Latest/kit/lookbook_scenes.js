/* ============================================================================
   TC-032 LEVEL 3 · "KEBUN HUBUNGAN" — LOOKBOOK COMPOSITIONS (LB01 .. LB11)
   Uses TC032 kit (tc032_kit.js) to render all 11 1920x1080 lookbook plates.
   ============================================================================ */
(function (global) {
  'use strict';

  const T = global.TC032;
  const {
    TC032_PALETTE: P,
    G, R, CI, EL, PA, LN, TX, TXS,
    createStage,
    drawCharacter,
    drawNameRoleCapsule,
    drawMeteranHubungan,
    drawPagarKewenangan,
    drawPapanMusim,
    drawKartuSatuHalaman,
    drawKalenderMusimBumper,
    drawStepperHud,
    buildSetA,
    buildSetB,
    buildSetC,
    addTagPill
  } = T;

  function clearSceneSvg() {
    const svg = document.getElementById('scene');
    Array.from(svg.children).forEach((ch) => {
      if (ch.tagName && ch.tagName.toLowerCase() !== 'defs') svg.removeChild(ch);
    });
    return svg;
  }

  function drawSheetHeader(parent, title, subtitle, badgeText) {
    R(0, 0, 1920, 82, '#0E1329', 0, parent);
    R(0, 79, 1920, 3, '#057A7C', 0, parent);
    TXS(48, 37, title, 21, '#FDFEFE', parent, { weight: 600, 'letter-spacing': '0.048em' });
    TXS(48, 63, subtitle, 13.5, '#5CE1E6', parent, { weight: 500, 'letter-spacing': '0.036em' });
    if (badgeText) {
      addTagPill(parent, 1730, 41, badgeText, '#15254E', '#F4B942', { size: 13.5, h: 36, w: 270 });
    }
  }

  const LOOKBOOK_SCENES = {
    LB00_size_comparison_chart() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB00');
      R(0, 0, 1920, 1080, '#0E1329', 0, st.bgFar);
      R(0, 0, 1920, 1080, 'url(#tcBlueprintPat)', 0, st.bgFar, { opacity: '0.45' });

      drawSheetHeader(
        st.ui,
        'BAGAN PERBANDINGAN UKURAN & SKALA ASET (SIZE COMPARISON CHART · TC-032 L3)',
        'Skala Metrik 0–200 cm · 7 Sudut View & 7 Pemeran · Furnitur Set A/B/C & Benda Pendukung',
        'Skala Terkunci 1:1'
      );

      // ----------------------------------------------------------------------
      // ZONE 1: RULER GRID 0..200 CM (floorY = 478, 1 cm = 1.62 px -> 200 cm = 324 px -> y = 154..478)
      // ----------------------------------------------------------------------
      const floorY = 478;
      const cmPx = 1.62;
      R(48, 96, 1824, 436, '#15254E', 16, st.bgMid, { filter: 'url(#cardShadow)' });
      R(48, floorY, 1824, 54, '#101C3B', 12, st.bgMid);
      LN(`M 88 ${floorY} L 1852 ${floorY}`, '#5CE1E6', 2.4, st.bgMid);

      [
        { cm: 200, lbl: '200 cm' },
        { cm: 180, lbl: '180 cm' },
        { cm: 165, lbl: '165 cm' },
        { cm: 150, lbl: '150 cm' },
        { cm: 100, lbl: '100 cm' },
        { cm: 75,  lbl: '75 cm'  },
        { cm: 45,  lbl: '45 cm'  },
        { cm: 0,   lbl: '0 cm'   }
      ].forEach((mk) => {
        const gy = Math.round(floorY - mk.cm * cmPx);
        LN(`M 118 ${gy} L 1848 ${gy}`, mk.cm === 165 ? 'rgba(92,225,230,0.42)' : 'rgba(230,242,250,0.16)', mk.cm === 165 ? 1.6 : 1.0, st.bgMid, {
          'stroke-dasharray': mk.cm === 0 ? 'none' : '6 6'
        });
        TXS(56, gy + 4, mk.lbl, 11, mk.cm === 165 ? '#5CE1E6' : '#8FA4BC', st.bgMid, { weight: 600 });
      });

      // Section 1A Header: Characters Across All 7 Views (x = 128..950)
      TXS(128, 122, 'A. Proporsi Karakter Lintas 7 View (Tinggi 165 cm · Kepala 0.255 · L1=54, L2=48)', 13.5, '#F4B942', st.ui, { weight: 600 });
      const charSc = 0.53;
      const charViews = [
        { x: 180, id: 'raka', pose: 'idle',         facing: 'front',        lbl: 'Depan 0°' },
        { x: 298, id: 'raka', pose: 'presentRight', facing: 'threeQuarter', lbl: 'Sudut 3/4' },
        { x: 416, id: 'raka', pose: 'idle',         facing: 'side',         lbl: 'Samping 90°' },
        { x: 534, id: 'raka', pose: 'idle',         facing: 'rear34',       lbl: 'OTS 140°' },
        { x: 652, id: 'raka', pose: 'seated',       facing: 'threeQuarter', lbl: 'Duduk 128cm', yOff: -32 },
        { x: 770, id: 'raka', pose: 'kneel',        facing: 'threeQuarter', lbl: 'Bungkuk 138' },
        { x: 888, id: 'raka', pose: 'idle',         facing: 'drone',        lbl: 'Drone 65°' }
      ];
      charViews.forEach((cv) => {
        if (cv.pose === 'seated') {
          R(cv.x - 24, floorY - 74, 48, 8, '#1F2855', 4, st.hero);
          R(cv.x - 4, floorY - 66, 8, 66, '#526885', 2, st.hero);
        }
        drawCharacter(st.hero, cv.x, floorY + (cv.yOff || 0), cv.sc || charSc, cv.id, cv.pose, cv.facing);
        TX(cv.x, floorY + 26, cv.lbl, 11.5, '#FDFEFE', st.ui, { weight: 600 });
      });

      // Vertical divider between Characters and Environment/Furniture
      LN(`M 956 110 L 956 ${floorY + 42}`, 'rgba(92,225,230,0.28)', 1.5, st.bgMid);
      TXS(976, 122, 'B. Skala Furnitur Set A/B/C, Gudang & Elemen Kebun (0–200 cm)', 13.5, '#5CE1E6', st.ui, { weight: 600 });

      // 1. Pintu & Jendela Kantor Set A (200 cm = 324px) at x = 1024
      const doorX = 1024, doorH = Math.round(200 * cmPx);
      R(doorX - 30, floorY - doorH, 60, doorH, '#1F2855', 4, st.hero);
      R(doorX - 24, floorY - doorH + 8, 48, 152, '#5CE1E6', 3, st.hero, { opacity: '0.65' });
      R(doorX - 24, floorY - doorH + 168, 48, doorH - 174, '#27466E', 3, st.hero);
      CI(doorX + 16, floorY - Math.round(98 * cmPx), 4, '#F4B942', st.hero);
      TX(doorX, floorY + 26, 'Pintu 200cm', 11, '#FDFEFE', st.ui, { weight: 600 });

      // 2. Rak Gudang Set B (195 cm = 316px) at x = 1126
      const shfX = 1126, shfH = Math.round(195 * cmPx);
      R(shfX - 34, floorY - shfH, 7, shfH, '#2B3A63', 2, st.hero);
      R(shfX + 27, floorY - shfH, 7, shfH, '#2B3A63', 2, st.hero);
      [0.24, 0.50, 0.76, 1.0].forEach((fr) => {
        const sy = Math.round(floorY - shfH * fr);
        R(shfX - 34, sy, 68, 7, '#F28C28', 2, st.hero);
        R(shfX - 24, sy - 34, 22, 34, '#C98A55', 3, st.hero);
        R(shfX + 2, sy - 28, 22, 28, '#B37340', 3, st.hero);
      });
      TX(shfX, floorY + 26, 'Rak 195cm', 11, '#FDFEFE', st.ui, { weight: 600 });

      // 3. Forklift Gudang Set B (185 cm = 300px) at x = 1236
      const fkX = 1236, fkH = Math.round(185 * cmPx);
      R(fkX + 18, floorY - fkH, 8, fkH - 12, '#1F2855', 2, st.hero);
      R(fkX + 24, floorY - 38, 24, 6, '#526885', 2, st.hero);
      R(fkX - 32, floorY - 94, 52, 72, '#F4B942', 8, st.hero);
      R(fkX - 24, floorY - 156, 38, 64, '#1F2855', 5, st.hero);
      R(fkX - 20, floorY - 150, 30, 52, '#5CE1E6', 3, st.hero, { opacity: '0.50' });
      CI(fkX - 18, floorY - 14, 14, '#0E1329', st.hero);
      CI(fkX + 8, floorY - 12, 12, '#0E1329', st.hero);
      TX(fkX, floorY + 26, 'Forklift 185', 11, '#FDFEFE', st.ui, { weight: 600 });

      // 4. Peta Strategi Akun Set A (180 cm top = 292px) at x = 1344
      const pmX = 1344, pmTop = Math.round(180 * cmPx), pmH = 124;
      R(pmX - 38, floorY - pmTop, 76, pmH, '#0E1A38', 6, st.hero);
      R(pmX - 32, floorY - pmTop + 6, 64, pmH - 12, '#15254E', 4, st.hero);
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          R(pmX - 26 + c * 19, floorY - pmTop + 14 + r * 34, 14, 24, r === 0 ? '#2EB3C0' : '#243B6B', 2, st.hero);
        }
      }
      TX(pmX, floorY + 26, 'Peta 180cm', 11, '#FDFEFE', st.ui, { weight: 600 });

      // 5. Konsol Penanggung Jawab Akun Set C (150 cm = 243px) at x = 1448
      const rackX = 1448, rackH = Math.round(150 * cmPx);
      R(rackX - 34, floorY - rackH, 8, rackH, '#0E1A38', 3, st.hero);
      R(rackX + 26, floorY - rackH, 8, rackH, '#0E1A38', 3, st.hero);
      R(rackX - 40, floorY - rackH + 10, 80, 9, '#057A7C', 4, st.hero);
      PA(`M ${rackX - 44} ${floorY - rackH + 12} L ${rackX} ${floorY - rackH - 10} L ${rackX + 44} ${floorY - rackH + 12} Z`, '#15254E', st.hero);
      R(rackX - 20, floorY - rackH + 26, 16, 28, '#057A7C', 5, st.hero);
      R(rackX + 4, floorY - rackH + 26, 16, 28, '#2796A3', 5, st.hero);
      TX(rackX, floorY + 26, 'Konsol 150cm', 11, '#FDFEFE', st.ui, { weight: 600 });

      // 6. Kursi (92 cm) + Meja Kerja (75 cm = 122px) + Monitor (+42 cm) at x = 1564
      const deskX = 1564, deskH = Math.round(75 * cmPx), chairH = Math.round(92 * cmPx);
      R(deskX - 52, floorY - chairH, 24, 72, '#27466E', 6, st.hero);
      R(deskX - 42, floorY - 76, 6, 76, '#526885', 2, st.hero);
      R(deskX - 44, floorY - deskH + 10, 92, deskH - 10, '#182B52', 6, st.hero);
      R(deskX - 50, floorY - deskH, 104, 11, '#C98A55', 5, st.hero);
      R(deskX - 8, floorY - deskH - 14, 16, 14, '#526B87', 2, st.hero);
      R(deskX - 34, floorY - deskH - 58, 68, 46, '#0E1329', 5, st.hero);
      R(deskX - 30, floorY - deskH - 54, 60, 38, '#2796A3', 3, st.hero);
      TX(deskX, floorY + 26, 'Meja & Kursi', 11, '#FDFEFE', st.ui, { weight: 600 });

      // 7. Batas Kewenangan (85 cm) & Shredder (72 cm) at x = 1684
      const shX = 1684, shH = Math.round(72 * cmPx), pgH = Math.round(85 * cmPx);
      R(shX - 42, floorY - pgH, 8, pgH, '#2EB3C0', 3, st.hero);
      R(shX - 24, floorY - pgH, 8, pgH, '#2EB3C0', 3, st.hero);
      R(shX - 46, floorY - pgH + 22, 34, 7, '#5CE1E6', 2, st.hero);
      R(shX - 6, floorY - shH, 52, shH, '#1F2855', 7, st.hero);
      R(shX - 2, floorY - shH, 44, 16, '#0E1329', 4, st.hero);
      R(shX + 4, floorY - shH + 6, 32, 4, '#D9534F', 2, st.hero);
      TX(shX, floorY + 26, 'Batas & Shred', 11, '#FDFEFE', st.ui, { weight: 600 });

      // 8. Gateway Data (60 cm) & Pod Buying Center (45 cm) at x = 1800
      const gateX = 1800, gateH = Math.round(60 * cmPx), bedH = Math.round(45 * cmPx);
      R(gateX - 42, floorY - gateH, 8, gateH, '#0E1A38', 2, st.hero);
      R(gateX - 6, floorY - gateH, 8, gateH, '#0E1A38', 2, st.hero);
      R(gateX - 46, floorY - gateH - 7, 52, 8, '#057A7C', 3, st.hero);
      R(gateX - 34, floorY - gateH + 12, 28, gateH - 16, '#2796A3', 3, st.hero);
      CI(gateX - 20, floorY - gateH - 15, 9, 'none', st.hero, { stroke: '#5CE1E6', 'stroke-width': '3.5' });
      R(gateX + 6, floorY - bedH, 42, bedH, '#15254E', 6, st.hero);
      R(gateX + 6, floorY - bedH, 42, 8, '#2EB3C0', 3, st.hero);
      T.drawMeteranPlant(st.hero, gateX + 27, floorY - bedH, 0.72, 1, { withMound: true });
      TX(gateX, floorY + 26, 'Pod Peran B2B', 11, '#FDFEFE', st.ui, { weight: 600 });

      // ----------------------------------------------------------------------
      // ZONE 2: ANATOMICAL LOCK + 7 CAST SCALE LINEUP & SUPPORTING PROPS (y = 550..838)
      // ----------------------------------------------------------------------
      R(48, 550, 720, 288, '#15254E', 16, st.bgMid, { filter: 'url(#cardShadow)' });
      R(48, 550, 720, 6, '#2EB3C0', 3, st.bgMid);
      TXS(68, 582, 'C. Kunci Anatomi & Perbandingan 7 Pemeran (164–170 cm)', 14, '#FDFEFE', st.ui, { weight: 600 });

      const anatRows = [
        { k: 'Kepala & Leher',  v: '0.255 · Leher 25×22' },
        { k: 'Lengan 2-Bone',   v: 'L1=54 · L2=48 · Tgn 22' },
        { k: 'Top-Down 90° IK', v: 'L1=98 · L2=90 (Anti-Melar)' },
        { k: 'Tungkai & Kaki',  v: 'Paha 86 · Betis 84 · 46' },
        { k: 'Sudut Kamera',    v: 'Eye 0° ↔ Drone View 65°' }
      ];
      anatRows.forEach((ar, idx) => {
        const ry = 616 + idx * 42;
        R(68, ry - 18, 336, 34, '#101C3B', 8, st.hero);
        TXS(80, ry + 4, ar.k, 11.5, '#5CE1E6', st.hero, { weight: 600 });
        TX(392, ry + 4, ar.v, 11, '#FDFEFE', st.hero, { anchor: 'end', weight: 500 });
      });

      // Right sub-panel inside Card C: All 7 Named Characters scale comparison (Rani, Nadia, Darma, Wulan, Joko, Riko, Sinta)
      R(416, 596, 336, 224, '#101C3B', 12, st.hero);
      const miniFloorY = 774;
      LN(`M 426 ${miniFloorY} L 742 ${miniFloorY}`, '#5CE1E6', 1.6, st.hero);
      LN(`M 426 ${miniFloorY - 126} L 742 ${miniFloorY - 126}`, 'rgba(92,225,230,0.28)', 1, st.hero, { 'stroke-dasharray': '4 4' });
      const sevenCast = [
        { id: 'raka',  lbl: 'Rani',  sc: 0.245 },
        { id: 'nadia', lbl: 'Nadia', sc: 0.245 },
        { id: 'darma', lbl: 'Darma', sc: 0.252 },
        { id: 'wulan', lbl: 'Wulan', sc: 0.244 },
        { id: 'joko',  lbl: 'Joko',  sc: 0.250 },
        { id: 'riko',  lbl: 'Riko',  sc: 0.246 },
        { id: 'sinta', lbl: 'Sinta', sc: 0.242 }
      ];
      sevenCast.forEach((scItem, idx) => {
        const cx = 446 + idx * 46;
        drawCharacter(st.hero, cx, miniFloorY, scItem.sc, scItem.id, 'idle', 'front');
        TX(cx, miniFloorY + 24, scItem.lbl, 10, '#FDFEFE', st.ui, { weight: 600 });
      });

      // Right Card D: Supporting Handheld & Scene Props at 1:1 Human Scale (x = 784, y = 550, w = 1088, h = 288)
      R(784, 550, 1088, 288, '#15254E', 16, st.bgMid, { filter: 'url(#cardShadow)' });
      R(784, 550, 1088, 6, '#F4B942', 3, st.bgMid);
      TXS(808, 582, 'D. Skala Benda Pendukung B2B (Prop Scaling Sheet 0–60 cm · Proporsional Terhadap Tangan & Karakter)', 14, '#FDFEFE', st.ui, { weight: 600 });

      const shelfY = 760;
      LN(`M 812 ${shelfY} L 1848 ${shelfY}`, 'rgba(92,225,230,0.38)', 2, st.bgMid);
      [60, 30, 15].forEach((cm) => {
        const py = Math.round(shelfY - cm * 2.2);
        LN(`M 812 ${py} L 1848 ${py}`, 'rgba(230,242,250,0.14)', 1, st.bgMid, { 'stroke-dasharray': '4 5' });
      });

      // 1. Kaca Pembesar Diagnosa (Ø 21 cm · r = 32) at x = 852
      T.drawPropMagnifier(st.hero, 852, shelfY - 4, 0.90, 0);
      TX(852, shelfY + 26, 'Kaca Pembesar', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(852, shelfY + 45, 'Ø 21cm (r=32)', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 2. Tablet Strategi Akun (28 cm) at x = 976
      T.drawPropWaterCan(st.hero, 976, shelfY - 8, 0.84);
      TX(976, shelfY + 26, 'Tablet Strategi', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(976, shelfY + 45, '28 × 22 cm', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 3. Koper Dokumen B2B (28 cm) at x = 1096
      T.drawGardenBucket(st.hero, 1096, shelfY, 0.90);
      TX(1096, shelfY + 26, 'Koper Dokumen', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(1096, shelfY + 45, '28 × 24 cm', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 4. Terminal Data Portabel (20 cm) at x = 1210
      T.drawSeedlingPot(st.hero, 1210, shelfY, 0.92, 1);
      TX(1210, shelfY + 26, 'Terminal Data', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(1210, shelfY + 45, '20 × 18 cm', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 5. Pilar Telemetri Studio (58 cm) at x = 1324
      T.drawPlantPot(st.hero, 1324, shelfY, 0.56);
      TX(1324, shelfY + 26, 'Pilar Telemetri', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(1324, shelfY + 45, 'Tinggi 58 cm', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 6. Parsel Hadiah / Gift Box (28 cm) at x = 1440
      const gfG = G({ transform: `translate(1440, ${shelfY - 26})` }, st.hero);
      R(-32, -26, 64, 52, '#F4B942', 8, gfG);
      R(-6, -26, 12, 52, '#D9534F', 2, gfG);
      R(-32, -5, 64, 10, '#D9534F', 2, gfG);
      CI(-8, -31, 6.5, '#D9534F', gfG);
      CI(8, -31, 6.5, '#D9534F', gfG);
      TX(1440, shelfY + 26, 'Parsel Hadiah', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(1440, shelfY + 45, '28 × 21 cm', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 7. Buku Strategi & Pena (30 cm & 14 cm) at x = 1558
      const bkG = G({ transform: `translate(1558, ${shelfY - 28})` }, st.hero);
      R(-30, -24, 60, 48, '#FDFEFE', 6, bkG);
      R(-30, -24, 60, 12, '#057A7C', 5, bkG);
      R(36, -22, 7, 44, '#1F2855', 3, bkG);
      PA('M 36 -22 L 39.5 -32 L 43 -22 Z', '#F4B942', bkG);
      TX(1558, shelfY + 26, 'Buku & Pena', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(1558, shelfY + 45, '30 & 14 cm', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 8. Cangkir Kopi + Tatakan / Mug + Saucer (11 × 14 cm) at x = 1678
      EL(1678, shelfY - 3, 24, 5.5, '#DCE9F2', st.hero);
      EL(1678, shelfY - 4, 16, 3.2, '#A7C2D6', st.hero);
      T.drawMotifMug(st.hero, 1678, shelfY - 4, 0.88, 'warm');
      TX(1678, shelfY + 26, 'Kopi & Tatakan', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(1678, shelfY + 45, '11 × 14 cm', 10, '#5CE1E6', st.ui, { weight: 500 });

      // 9. Ponsel / Smartphone (15 × 7.5 cm) at x = 1794
      R(1782, shelfY - 40, 24, 40, '#0E1329', 4, st.hero);
      R(1784, shelfY - 36, 20, 32, '#5CE1E6', 2, st.hero);
      CI(1794, shelfY - 3, 1.8, '#8FA4BC', st.hero);
      TX(1794, shelfY + 26, 'Ponsel', 11, '#FDFEFE', st.ui, { weight: 600 });
      TX(1794, shelfY + 45, '15 × 7.5 cm', 10, '#5CE1E6', st.ui, { weight: 500 });
    },

    LB01_cast_lineup() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB01');
      R(0, 0, 1920, 825, '#4A627A', 0, st.bgFar);
      R(0, 0, 1920, 825, 'url(#tcBlueprintPat)', 0, st.bgFar, { opacity: '0.45' });
      R(0, 822, 1920, 258, '#1B2D4E', 0, st.bgMid);
      R(0, 822, 1920, 4, '#5CE1E6', 0, st.bgMid, { opacity: '0.72' });

      drawSheetHeader(
        st.ui,
        'TC-032 LEVEL 3 · 7 PEMERAN KB1 LU1 & SKALA METRIK (0–200 CM)',
        'Rani · Nadia · Pak Darma · Bu Wulan · Mas Joko · Riko · Sinta · Skala Kepala 0.255 · 0% Stroke',
        '7 Pemeran · Skala 1:1'
      );

      // Metric height alignment grid (0 cm .. 200 cm) across studio backdrop
      const sc = 0.74, floorY = 820;
      const cmToPx = (500 * sc) / 165;
      [
        { cm: 200, lbl: '200 cm' },
        { cm: 165, lbl: '165 cm (Crown)' },
        { cm: 128, lbl: '128 cm (Mata)' },
        { cm: 110, lbl: '110 cm (Dagu)' },
        { cm: 63,  lbl: '63 cm (Pinggul)' },
        { cm: 0,   lbl: '0 cm' }
      ].forEach((mk) => {
        const gy = Math.round(floorY - mk.cm * cmToPx);
        LN(`M 124 ${gy} L 1868 ${gy}`, mk.cm === 165 ? 'rgba(92,225,230,0.45)' : 'rgba(230,242,250,0.22)', mk.cm === 165 ? 1.5 : 1.1, st.bgMid, {
          'stroke-dasharray': mk.cm === 0 ? 'none' : '6 6'
        });
        TXS(24, gy + 4, mk.lbl, 11, mk.cm === 165 ? '#5CE1E6' : '#E6F2FA', st.bgMid, { weight: 600 });
      });

      const lineup = [
        { id: 'raka',  name: 'Rani',      role: 'Pengelola Hubungan', pose: 'idle',       accent: '#057A7C', sc: 0.74 },
        { id: 'nadia', name: 'Nadia',     role: 'Team Lead',          pose: 'idle',       accent: '#5B3A6E', sc: 0.74 },
        { id: 'darma', name: 'Pak Darma', role: 'Kepala Ops Mitra',   pose: 'idle',       accent: '#5CE1E6', sc: 0.76 },
        { id: 'wulan', name: 'Bu Wulan',  role: 'Manajer Pengadaan',  pose: 'phone',      accent: '#B5523B', sc: 0.74 },
        { id: 'joko',  name: 'Mas Joko',  role: 'Koordinator Gudang', pose: 'holdHelmet', accent: '#F28C28', sc: 0.75 },
        { id: 'riko',  name: 'Riko',      role: 'Staf Operasional',   pose: 'idle',       accent: '#2B5B84', sc: 0.74 },
        { id: 'sinta', name: 'Sinta',     role: 'Admin Mitra',        pose: 'holdFolder', accent: '#3D7A80', sc: 0.73 }
      ];

      lineup.forEach((c, idx) => {
        const cx = 210 + idx * 252;
        drawNameRoleCapsule(st.hero, cx, 292, c.name, c.role, { w: 204, h: 58, accent: c.accent });
        drawCharacter(st.hero, cx, floorY, c.sc, c.id, c.pose, 'front');
      });
    },

    LB02_cast_turnaround_raka() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB02');
      R(0, 0, 1920, 825, '#4A627A', 0, st.bgFar);
      R(0, 0, 1920, 825, 'url(#tcBlueprintPat)', 0, st.bgFar, { opacity: '0.45' });
      R(0, 822, 1920, 258, '#1B2D4E', 0, st.bgMid);
      R(0, 822, 1920, 4, '#5CE1E6', 0, st.bgMid, { opacity: '0.72' });

      drawSheetHeader(
        st.ui,
        'TURNAROUND 7 VIEW RANI — PROTAGONIS KEBUN HUBUNGAN (SKALA METRIK 0–180 CM)',
        'Front 0° · 3/4 +42° · Side +90° · Rear-3/4 OTS +140° · Duduk 128cm · Membungkuk 138cm · Bird/Drone View 65°',
        '7 Sudut · Animator Rig'
      );

      const sc = 0.78, floorY = 820;
      const guides = [
        { dy: -500 * sc, lbl: '165 cm · Crown' },
        { dy: -387 * sc, lbl: '128 cm · Mata' },
        { dy: -334 * sc, lbl: '110 cm · Dagu' },
        { dy: -192 * sc, lbl: '63 cm · Pinggul' }
      ];
      guides.forEach((gd) => {
        const gy = Math.round(floorY + gd.dy);
        LN(`M 138 ${gy} L 1868 ${gy}`, 'rgba(230,242,250,0.28)', 1.3, st.bgMid, { 'stroke-dasharray': '6 6' });
        TXS(24, gy + 4, gd.lbl, 11, '#E6F2FA', st.bgMid, { weight: 600 });
      });

      const angles = [
        { x: 210,  facing: 'front',        pose: 'idle',         name: 'Tampak Depan',   role: '0° Front (165 cm)' },
        { x: 462,  facing: 'threeQuarter', pose: 'presentRight', name: 'Tiga-Perempat',  role: '+42° Sudut 3/4' },
        { x: 714,  facing: 'side',         pose: 'idle',         name: 'Profil Samping', role: '+90° Side' },
        { x: 966,  facing: 'rear34',       pose: 'idle',         name: 'Sudut OTS',      role: '+140° Rear 3/4' },
        { x: 1218, facing: 'threeQuarter', pose: 'seated',       name: 'Posisi Duduk',   role: 'Seated (128 cm)', yOff: -44 },
        { x: 1470, facing: 'threeQuarter', pose: 'kneel',        name: 'Membungkuk',     role: 'Crouch (138 cm)' },
        { x: 1722, facing: 'drone',        pose: 'idle',         name: 'Bird / Drone',   role: 'Drone View 65°' }
      ];

      angles.forEach((a) => {
        drawNameRoleCapsule(st.hero, a.x, 286, a.name, a.role, { w: 204, h: 58, accent: '#057A7C' });
        if (a.pose === 'seated') {
          R(a.x - 34, floorY - 106, 68, 10, '#1F2855', 4, st.hero);
          R(a.x - 5, floorY - 96, 10, 96, '#526885', 2, st.hero);
        }
        drawCharacter(st.hero, a.x, floorY + (a.yOff || 0), sc, 'raka', a.pose, a.facing);
      });
    },

    LB03_setA_kantor_KB1_pagi() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB03');
      buildSetA(st, 'KB1', { papanFilled: 1 });
      addTagPill(st.ui, 152, 46, 'Set A · Pagi', '#15254E', '#E6F2FA', { size: 13.5, h: 34, w: 196, dotColor: '#7BC67E' });
      addTagPill(st.ui, 1710, 46, '5-Role Crew · DoP × ArtDir', '#15254E', '#5CE1E6', { size: 12.5, h: 34, w: 280 });
    },

    LB04_setA_kantor_KB2_siang() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB04');
      buildSetA(st, 'KB2', { papanFilled: 5 });
      addTagPill(st.ui, 154, 46, 'Set A · Siang', '#15254E', '#CFE3EE', { size: 13.5, h: 34, w: 200, dotColor: '#5CE1E6' });
      addTagPill(st.ui, 1710, 46, '5-Role Crew · DoP × ArtDir', '#15254E', '#5CE1E6', { size: 12.5, h: 34, w: 280 });
    },

    LB05_setA_kantor_KB3_goldenhour() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB05');
      buildSetA(st, 'KB3', { papanFilled: 8 });
      addTagPill(st.ui, 174, 46, 'Set A · Golden Hour', '#15254E', '#F3E3C8', { size: 13.5, h: 34, w: 240, dotColor: '#F4B942' });
      addTagPill(st.ui, 1710, 46, '5-Role Crew · DoP × ArtDir', '#15254E', '#F4B942', { size: 12.5, h: 34, w: 280 });
    },

    LB06_setB_mitra_cutaway() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB06');
      buildSetB(st);
      addTagPill(st.ui, 166, 46, 'Set B · Mitra Logistik', '#15254E', '#FDFEFE', { size: 13.5, h: 34, w: 224, dotColor: '#F4B942' });
      addTagPill(st.ui, 1710, 46, '5-Role Crew · Cutaway 2 Lt', '#15254E', '#5CE1E6', { size: 12.5, h: 34, w: 280 });
    },

    LB07_setC_kebun_KB1() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB07');
      buildSetC(st, 'KB1', { uDrone: 0.12 });
      addTagPill(st.ui, 178, 46, 'Set C · Hall Buying Center', '#15254E', '#EBF3F5', { size: 13.5, h: 34, w: 248, dotColor: '#2EB3C0' });
      addTagPill(st.ui, 1710, 46, 'Eye-Level View (12°)', '#15254E', '#2EB3C0', { size: 12.5, h: 34, w: 280 });
    },

    LB08_setC_kebun_KB2() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB08');
      buildSetC(st, 'KB2', { uDrone: 0.52 });
      addTagPill(st.ui, 182, 46, 'Set C · Fase Eksekusi B2B', '#15254E', '#E5EEF6', { size: 13.5, h: 34, w: 256, dotColor: '#5CE1E6' });
      addTagPill(st.ui, 1710, 46, 'Crane Mid-Angle (38°)', '#15254E', '#5CE1E6', { size: 12.5, h: 34, w: 280 });
    },

    LB09_setC_kebun_KB3() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB09');
      buildSetC(st, 'KB3', { uDrone: 0.88 });
      addTagPill(st.ui, 182, 46, 'Set C · Fase Evaluasi B2B', '#15254E', '#F3E3C8', { size: 13.5, h: 34, w: 256, dotColor: '#F4B942' });
      addTagPill(st.ui, 1710, 46, 'Bird / Drone View (65°)', '#15254E', '#F4B942', { size: 12.5, h: 34, w: 280 });
    },

    LB10_hud_motifs() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB10');
      R(0, 0, 1920, 1080, '#0E1329', 0, st.bgFar);
      R(0, 0, 1920, 1080, 'url(#tcBlueprintPat)', 0, st.bgFar, { opacity: '0.55' });

      // Live Top-Left Stepper HUD at exact bible coordinate (x=54, y=44)
      drawStepperHud(st.ui, 54, 44, 2, 1, 6, { subtitle: 'Stepper Kiri Atas', subtitleInline: true });

      TX(960, 58, 'MOTIF HUD & KONTINUITAS STRATEGI AKUN B2B (DIRECTOR × DESIGNER)', 21, '#FDFEFE', st.ui, { weight: 600, 'letter-spacing': '0.050em' });
      addTagPill(st.ui, 1735, 52, '5 Carrier Motifs · 0% Chrome', '#15254E', '#5CE1E6', { size: 13, h: 36, w: 266 });

      const drawCard = (x, y, w, h, title, accent) => {
        R(x, y, w, h, '#15254E', 18, st.bgMid, { filter: 'url(#cardShadow)' });
        R(x, y, w, 6, accent, 3, st.bgMid);
        TXS(x + 24, y + 36, title, 16, '#FDFEFE', st.bgMid, { weight: 600 });
      };

      // Panel 1: Meteran Sinyal Hubungan B2B (x=54, y=126, w=1360, h=300) -> ends y=426
      drawCard(54, 126, 1360, 300, 'Meteran Sinyal Hubungan B2B (U, -3 s.d. +3)', '#2EB3C0');
      drawMeteranHubungan(st.hero, 734, 298, { w: 1260 });

      // Panel 2: Rencana 1 Halaman (x=1466, y=126, w=400, h=446) -> ends y=572
      drawCard(1466, 126, 400, 446, 'Rencana 1 Halaman (7 Unsur)', '#057A7C');
      drawKartuSatuHalaman(st.hero, 1666, 366, 0.88);

      // Panel 3: Zona Batas Kewenangan + Gerbang Eskalasi (x=54, y=476, w=640, h=350)
      drawCard(54, 476, 640, 350, 'Zona Batas Kewenangan & Eskalasi', '#2796A3');
      drawPagarKewenangan(st.hero, 326, 672, 336, 178);

      // Panel 4: Peta Strategi Akun 9 Modul (x=746, y=476, w=668, h=350)
      drawCard(746, 476, 668, 350, 'Peta Strategi Akun (9 Modul)', '#5CE1E6');
      drawPapanMusim(st.hero, 1080, 670, 480, 250, 3);

      // Panel 5: Agenda Strategi Akun Bumper (x=1466, y=624, w=400, h=202)
      drawCard(1466, 624, 400, 202, 'Agenda Strategi Akun B2B', '#F4B942');
      drawKalenderMusimBumper(st.hero, 1666, 742, 'Minggu ke-2', 'Fase Pemetaan', { w: 364, h: 118 });
    },

    LB11_palette_colorscript() {
      const svg = clearSceneSvg();
      const st = createStage(svg, 'LB11');
      R(0, 0, 1920, 1080, '#0E1329', 0, st.bgFar);

      drawSheetHeader(
        st.ui,
        'PALET WARNA, MOTION-LANGUAGE SPEC & COLOR SCRIPT — 9 VIDEO',
        'Palet Brand Telkom CorpU HSL + Motion-Art-Direction Spec · Strip Mood 9 Video (KB1V1 – KB3V3)',
        '9 Mood · Art Director'
      );

      TXS(146, 122, 'Palet Brand & Aksen Musim', 17, '#FDFEFE', st.ui, { weight: 600 });

      const swatches = [
        // Row 1: Brand Telkom CorpU
        { name: 'Navy',       hex: '#1F2855', light: false },
        { name: 'Deep Navy',  hex: '#0E1329', light: false },
        { name: 'Teal',       hex: '#057A7C', light: false },
        { name: 'Teal-2',     hex: '#2796A3', light: false },
        { name: 'Cyan',       hex: '#5CE1E6', light: true  },
        { name: 'Putih',      hex: '#FDFEFE', light: true  },
        { name: 'Emas',       hex: '#F4B942', light: true  },
        // Row 2: Season Accents & Crisis
        { name: 'Fill KB1',   hex: '#E6F2FA', light: true  },
        { name: 'Daun KB1',   hex: '#7BC67E', light: true  },
        { name: 'Fill KB2',   hex: '#CFE3EE', light: true  },
        { name: 'Fill KB3',   hex: '#F3E3C8', light: true  },
        { name: 'Daun KB3',   hex: '#E2A44B', light: true  },
        { name: 'Bahaya',     hex: '#D9534F', light: false },
        { name: 'Krisis Plum',hex: '#1E0F29', light: false }
      ];

      // 7 cols x 2 rows, w=188, gapX=52, h=110, gapY=50 -> x0=146..1774, y=144..414
      swatches.forEach((sw, idx) => {
        const c = idx % 7;
        const r = Math.floor(idx / 7);
        const sx = 146 + c * 240;
        const sy = 144 + r * 160;
        R(sx, sy, 188, 110, '#15254E', 14, st.hero, { filter: 'url(#propRimShadow)' });
        R(sx + 8, sy + 8, 172, 56, sw.hex, 9, st.hero, {
          stroke: sw.hex === '#0E1329' || sw.hex === '#1E0F29' ? 'rgba(255,255,255,0.25)' : 'none',
          'stroke-width': '1.2'
        });
        TXS(sx + 12, sy + 82, sw.name, 13.5, '#FDFEFE', st.hero, { weight: 600 });
        TXS(sx + 12, sy + 100, sw.hex, 12, '#5CE1E6', st.hero, { weight: 500 });
      });

      TXS(104, 492, 'Color Script 9 Video (KB1V1 – KB3V3)', 17, '#FDFEFE', st.ui, { weight: 600 });

      // 9 Mood Tiles: w=144, gap=52 -> 9*144 + 8*52 = 1712, x0=104
      const tiles = [
        { code: 'KB1·V1', mood: 'Pagi Segar',      skyA: '#2E6991', skyB: '#E6F2FA', land: '#7BC67E', acc: '#F4B942' },
        { code: 'KB1·V2', mood: 'Krisis → Cerah',  skyA: '#1E0F29', skyB: '#D9534F', land: '#E6F2FA', acc: '#5CE1E6', splitCrisis: true },
        { code: 'KB1·V3', mood: 'Irigasi Pagi',    skyA: '#2E6991', skyB: '#E6F2FA', land: '#2796A3', acc: '#7BC67E' },
        { code: 'KB2·V1', mood: 'Siang Teknis',    skyA: '#1D5075', skyB: '#CFE3EE', land: '#057A7C', acc: '#5CE1E6' },
        { code: 'KB2·V2', mood: 'Alur Otomatis',   skyA: '#1F2855', skyB: '#CFE3EE', land: '#2796A3', acc: '#5CE1E6' },
        { code: 'KB2·V3', mood: 'Bawah Tanah',     skyA: '#CFE3EE', skyB: '#1F2855', land: '#0E1329', acc: '#5CE1E6', cutaway: true },
        { code: 'KB3·V1', mood: 'Sore Hangat',     skyA: '#223861', skyB: '#F4B942', land: '#E2A44B', acc: '#F3E3C8' },
        { code: 'KB3·V2', mood: 'Sortir Emas',     skyA: '#303F63', skyB: '#F3E3C8', land: '#E2A44B', acc: '#057A7C' },
        { code: 'KB3·V3', mood: 'Senja Finale',    skyA: '#0E1329', skyB: '#5E4B6E', land: '#F4B942', acc: '#7BC67E', dusk: true }
      ];

      tiles.forEach((tl, i) => {
        const tx = 104 + i * 196;
        const ty = 516;
        const tw = 144, th = 280;
        R(tx, ty, tw, th, '#15254E', 16, st.hero, { filter: 'url(#cardShadow)' });

        // Mini atmospheric thumbnail art inside tile (tx+10, ty+10, 124x168)
        const ax = tx + 10, ay = ty + 10, aw = 124, ah = 166;
        if (tl.splitCrisis) {
          // Left crisis plum/crimson lightning -> Right clearing morning daylight!
          R(ax, ay, aw / 2, ah, '#1E0F29', 8, st.hero);
          R(ax + aw / 2 - 4, ay, aw / 2 + 4, ah, '#E6F2FA', 8, st.hero);
          PA(`M ${ax + 34} ${ay + 22} L ${ax + 18} ${ay + 52} L ${ax + 30} ${ay + 52} L ${ax + 20} ${ay + 84} L ${ax + 48} ${ay + 44} L ${ax + 34} ${ay + 44} Z`, '#D9534F', st.hero);
          CI(ax + 96, ay + 48, 16, '#5CE1E6', st.hero);
          R(ax, ay + 114, aw / 2, 52, '#3D1536', 4, st.hero);
          R(ax + aw / 2, ay + 114, aw / 2, 52, '#7BC67E', 4, st.hero);
        } else if (tl.cutaway) {
          // Top noon garden + sprout -> Bottom deep navy subsurface pipe cutaway
          R(ax, ay, aw, ah * 0.45, '#CFE3EE', 8, st.hero);
          R(ax + 58, ay + 48, 8, 22, '#3A8247', 4, st.hero);
          CI(ax + 62, ay + 46, 8, '#7BC67E', st.hero);
          R(ax, ay + ah * 0.42, aw, 16, '#58B37C', 0, st.hero);
          R(ax, ay + ah * 0.50, aw, ah * 0.50, '#1F2855', 6, st.hero);
          LN(`M ${ax + 16} ${ay + 112} L ${ax + 108} ${ay + 112}`, '#5CE1E6', 5, st.hero);
          CI(ax + 64, ay + 112, 8, '#F4B942', st.hero);
        } else {
          R(ax, ay, aw, ah, tl.skyA, 8, st.hero);
          R(ax, ay + ah * 0.42, aw, ah * 0.34, tl.skyB, 0, st.hero, { opacity: '0.88' });
          R(ax, ay + ah * 0.70, aw, ah * 0.30, tl.land, 6, st.hero);
          if (tl.dusk) {
            CI(ax + aw / 2, ay + ah * 0.64, 22, '#F4B942', st.hero, { opacity: '0.92' });
            CI(ax + aw / 2, ay + ah * 0.85, 8, '#7BC67E', st.hero);
          } else {
            CI(ax + aw * 0.72, ay + 42, 16, tl.acc, st.hero, { opacity: '0.90' });
          }
        }

        // 3-swatch mood palette bar
        R(tx + 12, ty + 188, 36, 14, tl.skyA, 4, st.hero);
        R(tx + 54, ty + 188, 36, 14, tl.skyB, 4, st.hero);
        R(tx + 96, ty + 188, 36, 14, tl.land, 4, st.hero);

        // Concise 1-3 word labels
        TX(tx + tw / 2, ty + 230, tl.code, 16, '#F4B942', st.hero, { weight: 600 });
        TX(tx + tw / 2, ty + 256, tl.mood, 12.5, '#FDFEFE', st.hero, { weight: 500 });
      });
    }
  };

  global.TC032_LOOKBOOK = LOOKBOOK_SCENES;
})(typeof window !== 'undefined' ? window : globalThis);
