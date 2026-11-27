/* ============================================================================
 * SOGTM Studio — Semi-3D Pixel Art Virtual Office Engine v10.0 (0 AI Credit)
 * - True 2x Nearest-Neighbor Integer Pixel Buffer (490x270 -> 980x540 crispEdges)
 * - Authentic 3/4 Oblique Semi-3D Pixel Art Architecture (extruded walls, windows
 *   with dithered light shafts, 3D wooden cabinets, Work Plan pinboard, 3D desks,
 *   glowing pixel monitors, woven rugs, 65" Pixel TV, Sanji's Espresso Bar,
 *   Monopoly pixel board, Sunny Conference Table, & UKS Dr. Chopper Clinic)
 * - All 9 One Piece Straw Hat Crew (Luffy..Chopper) as chunky 16-bit Pixel Sprites
 * - Auto-Sleeps (0% CPU/GPU) whenever Kantor Agent tab is hidden!
 * ========================================================================== */
(function (root) {
  'use strict';

  var PERSONAS = {
    0: {
      step: 0, code: 'KP-00', name: 'Luffy', fullName: 'Monkey D. Luffy',
      epithet: 'Kapten Topi Jerami', role: 'Kapten Studio & Lead Orchestrator',
      hair: '#18181B', skin: '#FAD6B8', top: '#DC2626', accent: '#EF4444', hat: '#FACC15'
    },
    1: {
      step: 1, code: 'AG-01', name: 'Nami', fullName: 'Nami',
      epithet: 'Navigator Cuaca & Kuota', role: 'Naskah, Voice Over & Estimasi Biaya',
      hair: '#F97316', skin: '#FDE2C8', top: '#2563EB', accent: '#F97316', hat: null
    },
    2: {
      step: 2, code: 'AG-02', name: 'Usopp', fullName: 'Usopp',
      epithet: 'Sniper Storyboard', role: 'Storyboard & Ilustrasi Metafora',
      hair: '#18181B', skin: '#EAB88F', top: '#785A3C', accent: '#84CC16', hat: '#A3A352'
    },
    3: {
      step: 3, code: 'AG-03', name: 'Robin', fullName: 'Nico Robin',
      epithet: 'Arkeolog Style & Riset', role: 'Riset Style, Skill & Kontras WCAG',
      hair: '#1E1B2E', skin: '#FCE3CC', top: '#5B21B6', accent: '#A855F7', hat: null
    },
    4: {
      step: 4, code: 'AG-04', name: 'Zoro', fullName: 'Roronoa Zoro',
      epithet: 'Pendekar 3-Engine', role: 'Motion camNull & Tri-Engine',
      hair: '#10B981', skin: '#F5CCA8', top: '#F8FAFC', accent: '#10B981', hat: null
    },
    5: {
      step: 5, code: 'AG-05', name: 'Brook', fullName: 'Brook',
      epithet: 'Soul King Audio', role: 'Audio Mixing, SFX & -14 LUFS',
      hair: '#18181B', skin: '#F8FAFC', top: '#18181B', accent: '#38BDF8', hat: '#27272A'
    },
    6: {
      step: 6, code: 'AG-06', name: 'Sanji', fullName: 'Sanji',
      epithet: 'Koki Visual & Colorist', role: 'Color Grading, NLE & Subtitle',
      hair: '#FACC15', skin: '#FBE0C6', top: '#1E293B', accent: '#EAB308', hat: null
    },
    7: {
      step: 7, code: 'AG-07', name: 'Franky', fullName: 'Franky',
      epithet: 'Shipwright Render', role: 'Encoder MP4 & QC Gate SUPER!',
      hair: '#0EA5E9', skin: '#F3C6A0', top: '#E11D48', accent: '#06B6D4', hat: null
    },
    8: {
      step: 8, code: 'UKS-08', name: 'Chopper', fullName: 'Tony Tony Chopper',
      epithet: 'Dokter UKS Studio', role: 'Diagnostik & Auto-Healing Kru',
      hair: '#92400E', skin: '#D99B66', top: '#F43F5E', accent: '#FB7185', hat: '#F43F5E'
    }
  };

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ========================================================================
   * CRISP 16-BIT PIXEL-ART AVATAR BADGE SVG (shape-rendering="crispEdges")
   * ====================================================================== */
  function renderAvatarSVG(step, state) {
    var p = PERSONAS[step] || PERSONAS[0];
    var isSick = state === 'sick';
    var bg = isSick ? '#3b1222' : '#182032';
    var rim = isSick ? '#fb7185' : p.accent;
    var px = '';

    if (step === 5) {
      // Brook: Pixel Afro + Top Hat + Skull
      px += '<rect x="3" y="3" width="10" height="8" fill="#18181b"/>';
      px += '<rect x="2" y="5" width="12" height="5" fill="#18181b"/>';
      px += '<rect x="3" y="1" width="5" height="3" fill="#27272a"/><rect x="3" y="3" width="6" height="1" fill="#facc15"/>';
      px += '<rect x="5" y="6" width="6" height="6" fill="#f8fafc"/>';
      px += '<rect x="6" y="7" width="1" height="2" fill="#18181b"/><rect x="9" y="7" width="1" height="2" fill="#18181b"/>';
      px += '<rect x="6" y="10" width="4" height="1" fill="#18181b"/>';
      px += '<rect x="4" y="12" width="8" height="4" fill="#18181b"/><rect x="7" y="12" width="2" height="3" fill="#38bdf8"/>';
    } else if (step === 8) {
      // Chopper: Pixel Antlers + Tall Pink X Hat + Blue Nose
      px += '<rect x="1" y="5" width="3" height="2" fill="#78350f"/><rect x="12" y="5" width="3" height="2" fill="#78350f"/>';
      px += '<rect x="4" y="2" width="8" height="5" fill="#f43f5e"/>';
      px += '<rect x="3" y="6" width="10" height="2" fill="#fb7185"/>';
      px += '<rect x="7" y="3" width="2" height="3" fill="#ffffff"/><rect x="6" y="4" width="4" height="1" fill="#ffffff"/>';
      px += '<rect x="5" y="8" width="6" height="4" fill="#d99b66"/>';
      px += '<rect x="6" y="9" width="1" height="1" fill="#18181b"/><rect x="9" y="9" width="1" height="1" fill="#18181b"/>';
      px += '<rect x="7" y="10" width="2" height="1" fill="#2563eb"/>';
      px += '<rect x="5" y="12" width="6" height="4" fill="#7c3aed"/>';
    } else {
      // Base face & torso
      if (step === 3) px += '<rect x="4" y="4" width="8" height="8" fill="#18181b"/>';
      px += '<rect x="5" y="6" width="6" height="6" fill="' + p.skin + '"/>';
      if (step === 0) {
        px += '<rect x="4" y="3" width="8" height="2" fill="#facc15"/><rect x="2" y="5" width="12" height="1" fill="#facc15"/>';
        px += '<rect x="4" y="4" width="8" height="1" fill="#dc2626"/><rect x="5" y="6" width="6" height="1" fill="#18181b"/>';
      } else if (step === 1) {
        px += '<rect x="4" y="4" width="8" height="3" fill="#f97316"/><rect x="4" y="6" width="1" height="4" fill="#f97316"/><rect x="11" y="6" width="1" height="4" fill="#f97316"/>';
      } else if (step === 2) {
        px += '<rect x="4" y="4" width="8" height="3" fill="#a3a352"/><rect x="5" y="5" width="2" height="1" fill="#bae6fd"/><rect x="9" y="5" width="2" height="1" fill="#bae6fd"/>';
        px += '<rect x="3" y="7" width="2" height="3" fill="#18181b"/><rect x="11" y="7" width="2" height="3" fill="#18181b"/>';
        px += '<rect x="9" y="9" width="3" height="1" fill="' + p.skin + '"/>';
      } else if (step === 3) {
        px += '<rect x="4" y="4" width="8" height="3" fill="#18181b"/>';
      } else if (step === 4) {
        px += '<rect x="4" y="3" width="8" height="4" fill="#10b981"/><rect x="5" y="2" width="2" height="1" fill="#10b981"/><rect x="9" y="2" width="2" height="1" fill="#10b981"/>';
      } else if (step === 6) {
        px += '<rect x="4" y="4" width="8" height="3" fill="#fde047"/><rect x="8" y="6" width="3" height="3" fill="#fde047"/>';
      } else if (step === 7) {
        px += '<rect x="5" y="2" width="6" height="4" fill="#0ea5e9"/><rect x="7" y="1" width="2" height="1" fill="#0ea5e9"/><rect x="5" y="6" width="6" height="2" fill="#0f172a"/>';
      }
      if (step !== 7) {
        px += '<rect x="6" y="8" width="1" height="2" fill="#18181b"/>';
        if (step !== 6) px += '<rect x="9" y="8" width="1" height="2" fill="#18181b"/>';
      }
      px += '<rect x="7" y="10" width="2" height="1" fill="#451a03"/>';
      px += '<rect x="4" y="12" width="8" height="4" fill="' + p.top + '"/>';
      if (step === 0) px += '<rect x="7" y="12" width="2" height="4" fill="' + p.skin + '"/>';
      if (step === 4) px += '<rect x="4" y="14" width="8" height="2" fill="#059669"/>';
      if (step === 6) px += '<rect x="7" y="12" width="2" height="3" fill="#38bdf8"/>';
    }

    return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="16" height="16" fill="' + bg + '"/>' +
      '<rect x="0" y="0" width="16" height="1" fill="' + rim + '"/>' +
      '<rect x="0" y="15" width="16" height="1" fill="' + rim + '"/>' +
      '<rect x="0" y="0" width="1" height="16" fill="' + rim + '"/>' +
      '<rect x="15" y="0" width="1" height="16" fill="' + rim + '"/>' +
      px + '</svg>';
  }

  /* ========================================================================
   * MAIN SEMI-3D PIXEL OFFICE MOUNT
   * ====================================================================== */
  function mount(canvas, opts) {
    opts = opts || {};
    var CW = 980, CH = 540;          // Logical display coordinates
    var PW = 490, PH = 270;          // 2x chunky pixel-art offscreen buffer!
    var SCALE_PX = 2;

    var dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = CW * dpr;
    canvas.height = CH * dpr;
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingEnabled = false;

    // Offscreen low-res pixel canvas for genuine crisp pixel-art edges!
    var pxCanvas = document.createElement('canvas');
    pxCanvas.width = PW;
    pxCanvas.height = PH;
    var g = pxCanvas.getContext('2d');
    g.imageSmoothingEnabled = false;

    var styleMode = opts.style || opts.initialStyle || 'isometric'; // 'isometric' = Cozy Semi-3D Pixel Studio, 'rpg' = Pixel Sunny Deck
    var T = 0;
    var lastTs = 0;
    var FPS = 10; // Authentic lightweight pixel-art animation cadence (0 lag!)
    var alive = true;
    var paused = !!opts.startPaused;
    var docVisible = !document.hidden;
    var raf = 0;
    var hitBoxes = [];
    var deferredBubbles = [];
    var healAnimUntil = 0;

    var telemetry = {
      is_backend_idle: true,
      is_meeting_active: false,
      shift_label: 'Sunny Pixel Studio',
      is_night: false,
      headline: 'Backend Idle (0 Kredit) · Kru santai: Nonton TV, Ngopi di Bar Sanji, Main Monopoli & Zoro Tidur',
      agents: [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
        var acts = ['watching_tv', 'coffee_chat', 'watching_tv', 'coffee_chat', 'sleeping', 'playing_monopoly', 'making_coffee', 'playing_monopoly'];
        return {
          step: i,
          code: PERSONAS[i].code,
          name: PERSONAS[i].name,
          role: PERSONAS[i].role,
          activity: acts[i],
          health: 'healthy',
          status_label: 'Santai',
          bubble: i === 0 ? 'Shishishi! Acara TV seru!' : (i === 6 ? 'Espresso spesial siap~' : (i === 5 ? 'Yohoho! Daduku 12!' : ''))
        };
      }),
      doctor: { step: 8, name: 'Chopper', activity: 'uks_standby', status_label: 'UKS Siaga', bubble: 'UKS siaga! Permen kapas~' },
      clinic: { sick_count: 0, healthy_count: 8, status: 'optimal' },
      handoff_chat: null,
      active_meeting: null
    };

    // Tooltip DOM
    var host = canvas.parentElement || document.body;
    var tip = document.createElement('div');
    tip.style.cssText = 'position:absolute;pointer-events:none;z-index:30;background:rgba(15,20,34,0.97);color:#f8fafc;border:2px solid #facc15;border-radius:6px;padding:7px 10px;font-size:11px;line-height:1.4;box-shadow:0 8px 20px rgba(0,0,0,0.55);display:none;max-width:285px;font-family:Inter,sans-serif;';
    host.appendChild(tip);

    /* ---------------- PIXEL PRIMITIVES ON OFFSCREEN BUFFER `g` ---------------- */
    function P(x, y, w, h, col) {
      g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    // Semi-3D Extruded Block (3/4 Oblique Pixel Art Box with 1px dark outline + ground shadow!)
    function box3D(x, y, w, d, h, topCol, frontCol, outlineCol, noShadow) {
      x = Math.round(x); y = Math.round(y); w = Math.round(w); d = Math.round(d); h = Math.round(h);
      var out = outlineCol || '#1b1726';
      if (!noShadow) {
        P(x + 1, y + d + h, w, 2, 'rgba(15,18,30,0.22)');
      }
      // Outer dark pixel silhouette
      P(x - 1, y - 1, w + 2, d + h + 2, out);
      // Top surface
      P(x, y, w, d, topCol);
      // Top specular 1px highlight
      P(x, y, w, 1, 'rgba(255,255,255,0.24)');
      // Divider edge between top & front
      P(x, y + d, w, 1, 'rgba(0,0,0,0.22)');
      // Extruded 3D front face
      if (h > 1) {
        P(x, y + d + 1, w, h - 1, frontCol);
      }
    }

    // Semi-3D Pixel Monitor on Desk
    function drawPixelMonitor(mx, my, activeGlow, accentCol) {
      mx = Math.round(mx); my = Math.round(my);
      // Stand base & neck
      P(mx + 4, my + 10, 8, 2, '#334155');
      P(mx + 6, my + 8, 4, 2, '#475569');
      // Bezel with 1px pixel outline
      P(mx - 1, my - 1, 18, 10, '#0f172a');
      P(mx, my, 16, 8, '#1e293b');
      if (activeGlow) {
        P(mx + 1, my + 1, 14, 6, '#0c2438');
        var tick = Math.floor(T * 4) % 4;
        P(mx + 2, my + 2, 5 + tick, 1, accentCol || '#38bdf8');
        P(mx + 2, my + 4, 10 - tick, 1, '#34d399');
        P(mx + 2, my + 6, 8, 1, '#facc15');
      } else {
        P(mx + 1, my + 1, 14, 6, '#111827');
        P(mx + 13, my + 6, 1, 1, '#10b981'); // Standby LED
      }
    }

    // Potted Semi-3D Pixel Plant (like Reference Image 1!)
    function drawPixelPlant(px, py) {
      px = Math.round(px); py = Math.round(py);
      P(px + 1, py + 11, 8, 2, 'rgba(15,18,30,0.22)');
      // Pot
      P(px + 1, py + 6, 8, 6, '#1b1726');
      P(px + 2, py + 7, 6, 4, '#c27838');
      P(px + 2, py + 7, 2, 4, '#d99152');
      // Stem & pixel foliage bush
      P(px + 4, py + 4, 2, 3, '#5c3a21');
      P(px, py - 1, 10, 6, '#14532d');
      P(px + 1, py - 2, 8, 6, '#16a34a');
      P(px + 2, py - 1, 3, 2, '#4ade80');
      P(px + 6, py, 2, 2, '#22c55e');
    }

    // Pixel Desk Lamp + Optional Warm Dithered Glow
    function drawPixelLamp(lx, ly, on) {
      lx = Math.round(lx); ly = Math.round(ly);
      P(lx + 1, ly + 5, 4, 1, '#475569');
      P(lx + 2, ly + 2, 2, 3, '#94a3b8');
      P(lx, ly, 6, 3, '#1b1726');
      P(lx + 1, ly + 1, 4, 2, on ? '#fde047' : '#eab308');
      if (on) {
        P(lx - 2, ly + 3, 10, 4, 'rgba(253,224,71,0.16)');
      }
    }

    // Semi-3D Crew Workstation Desk (Desk + Swivel Chair + Monitor + Keyboard + Character Prop!)
    function drawWorkstation(d, isWorking) {
      var x = d.dx, y = d.dy, w = d.dw;
      var p = PERSONAS[d.step] || PERSONAS[0];
      // Swivel chair tucked behind desk when empty, or seat cushion
      P(x + Math.floor(w / 2) - 5, y - 5, 10, 6, '#1b1726');
      P(x + Math.floor(w / 2) - 4, y - 4, 8, 5, d.step === 0 ? '#991b1b' : '#334155');
      // 3D Desk Body
      var topC = d.step === 0 ? '#c97b3d' : '#e5be83';
      var frtC = d.step === 0 ? '#8c4d1f' : '#b8894c';
      box3D(x, y, w, 11, 8, topC, frtC, '#1b1726');
      // Drawer lines on right side of front face
      P(x + w - 11, y + 12, 9, 6, 'rgba(0,0,0,0.14)');
      P(x + w - 8, y + 14, 3, 1, '#fde68a');
      // Pixel Keyboard & Papers on desk
      P(x + Math.floor(w / 2) - 5, y + 7, 9, 2, '#475569');
      P(x + 3, y + 4, 6, 4, '#f8fafc');
      P(x + 4, y + 5, 4, 1, '#94a3b8');
      // Monitor
      drawPixelMonitor(x + Math.floor(w / 2) - 8, y - 3, isWorking, p.accent);
      // Signature crew prop on desk
      if (d.step === 0) {
        drawPixelLamp(x + w - 9, y + 1, true);
        // Luffy's Meat on plate!
        P(x + 4, y + 2, 6, 3, '#f8fafc');
        P(x + 5, y + 1, 4, 3, '#b91c1c');
      } else if (d.step === 1) {
        // Nami's mini tangerine & gold coins
        P(x + w - 7, y + 3, 3, 3, '#f97316');
        P(x + w - 6, y + 2, 1, 1, '#22c55e');
      } else if (d.step === 3) {
        // Robin's book stack
        P(x + w - 8, y + 2, 5, 4, '#6d28d9');
        P(x + w - 8, y + 4, 5, 1, '#fde68a');
      } else if (d.step === 5) {
        // Brook's teacup
        P(x + w - 7, y + 4, 3, 3, '#f8fafc');
      } else if (d.step === 7) {
        // Franky's Cola bottle
        P(x + w - 6, y + 2, 2, 4, '#7c2d12');
        P(x + w - 6, y + 3, 2, 1, '#ef4444');
      }
    }

    /* ---------------- 16-BIT CHIBI PIXEL-ART STRAW HAT SPRITES ---------------- */
    function drawPixelStrawHat(sx, sy, step, pose, bubbleTxt, highlightSpeaker) {
      var x = Math.round(sx / SCALE_PX);
      var y = Math.round(sy / SCALE_PX);
      var p = PERSONAS[step] || PERSONAS[0];
      var bob = (pose === 'lying') ? 0 : ((Math.floor(T * (pose === 'working' ? 4 : 2) + step) % 2 === 0) ? 0 : -1);
      var armTick = (pose === 'working' || pose === 'coffee' || pose === 'monopoly') ? (Math.floor(T * 5 + step) % 2) : 0;

      // Speaker golden pixel aura on floor during Rapat Kru
      if (highlightSpeaker) {
        P(x - 9, y + 3, 18, 6, 'rgba(250,204,21,0.38)');
        P(x - 7, y + 4, 14, 4, 'rgba(250,204,21,0.55)');
      }

      // Grounded pixel drop shadow
      if (pose === 'lying') {
        P(x - 9, y + 3, 18, 4, 'rgba(15,18,30,0.28)');
      } else {
        P(x - 6, y + 5, 12, 3, 'rgba(15,18,30,0.32)');
      }

      if (pose === 'lying') {
        // Horizontal Pixel Sprite (Sleeping in Nap Room or Sick in UKS)
        P(x - 10, y - 4, 20, 8, '#181425');
        // Body under blanket / torso
        var bodyC = step === 4 ? '#10b981' : (pose === 'sick' ? '#fda4af' : p.top);
        P(x - 2, y - 3, 11, 6, bodyC);
        // Head on pillow
        P(x - 9, y - 3, 7, 6, p.skin);
        var hairC = step === 4 ? '#10b981' : (step === 1 ? '#f97316' : (step === 6 ? '#facc15' : (step === 7 ? '#0ea5e9' : '#18181b')));
        P(x - 10, y - 4, 5, 4, hairC);
        // Closed peaceful eye or X sick eye
        P(x - 6, y - 1, 2, 1, pose === 'sick' ? '#be123c' : '#181425');
      } else {
        var oy = y + bob;

        // 1) Legs / Shoes (pixel-outlined)
        var pantsC = step === 0 ? '#2563eb' : (step === 1 ? '#f8fafc' : (step === 8 ? '#6d28d9' : '#1e293b'));
        P(x - 4, oy + 2, 3, 4, '#181425');
        P(x + 1, oy + 2, 3, 4, '#181425');
        P(x - 3, oy + 2, 2, 3, pantsC);
        P(x + 1, oy + 2, 2, 3, pantsC);

        // 2) Torso & Arms
        var torsoW = step === 7 ? 10 : 8;
        var tx = x - Math.floor(torsoW / 2);
        P(tx - 1, oy - 4, torsoW + 2, 7, '#181425'); // Outline
        P(tx, oy - 3, torsoW, 5, p.top);

        // Outfit pixel details
        if (step === 0) {
          P(x - 1, oy - 3, 2, 5, p.skin); // Luffy open red vest
        } else if (step === 1) {
          P(tx, oy, torsoW, 2, '#ffffff'); // Nami white stripe/skirt
        } else if (step === 2) {
          P(x - 2, oy - 2, 4, 4, '#a16207'); // Usopp overall bib
        } else if (step === 3) {
          P(x - 1, oy - 3, 2, 2, p.skin); // Robin V-neck
        } else if (step === 4) {
          P(tx, oy, torsoW, 2, '#059669'); // Zoro green haramaki
          // 3 Katana hilts sticking out left!
          P(tx - 3, oy, 3, 1, '#facc15');
          P(tx - 3, oy + 2, 3, 1, '#facc15');
        } else if (step === 5) {
          P(x - 1, oy - 3, 2, 4, '#38bdf8'); // Brook blue cravat
        } else if (step === 6) {
          P(x - 1, oy - 3, 2, 3, '#38bdf8'); // Sanji blue shirt + tie
          P(x, oy - 2, 1, 3, '#0f172a');
        } else if (step === 7) {
          P(x - 2, oy - 3, 4, 5, p.skin); // Franky open shirt
        }

        // Pixel Arms
        var armC = step === 7 ? '#38bdf8' : (step === 4 ? '#f8fafc' : (step === 6 ? '#1e293b' : p.skin));
        P(tx - 2, oy - 3 + armTick, 2, 4, '#181425');
        P(tx - 1, oy - 2 + armTick, 1, 3, armC);
        P(tx + torsoW, oy - 3 - armTick, 2, 4, '#181425');
        P(tx + torsoW, oy - 2 - armTick, 1, 3, armC);

        // 3) Chibi Pixel Head & Signature One Piece Hats/Hair!
        if (step === 5) {
          // Brook: Big Round Pixel Afro + Top Hat + White Pixel Skull
          P(x - 7, oy - 15, 14, 10, '#18181b');
          P(x - 6, oy - 16, 12, 12, '#18181b');
          // Top Hat
          P(x - 5, oy - 19, 5, 3, '#27272a');
          P(x - 6, oy - 17, 7, 1, '#facc15');
          // White Skull Face
          P(x - 4, oy - 11, 8, 7, '#f8fafc');
          P(x - 3, oy - 9, 2, 2, '#18181b');
          P(x + 1, oy - 9, 2, 2, '#18181b');
          P(x - 2, oy - 6, 4, 1, '#18181b');
        } else if (step === 8) {
          // Chopper: Pixel Antlers + Pink X Cylinder Hat + Blue Nose!
          P(x - 8, oy - 13, 3, 3, '#78350f');
          P(x + 5, oy - 13, 3, 3, '#78350f');
          // Tall Pink Hat + Brim
          P(x - 6, oy - 17, 12, 7, '#181425');
          P(x - 5, oy - 16, 10, 6, '#f43f5e');
          P(x - 7, oy - 11, 14, 2, '#fb7185');
          // White X on Hat
          P(x - 1, oy - 15, 2, 4, '#ffffff');
          P(x - 2, oy - 14, 4, 2, '#ffffff');
          // Chibi Reindeer Face + Blue Nose
          P(x - 4, oy - 9, 8, 6, '#181425');
          P(x - 3, oy - 9, 6, 5, p.skin);
          P(x - 2, oy - 7, 1, 1, '#18181b');
          P(x + 1, oy - 7, 1, 1, '#18181b');
          P(x - 1, oy - 6, 2, 1, '#2563eb');
        } else {
          // Standard Chibi Head (10x8 pixel block with 1px dark outline)
          if (step === 3) P(x - 6, oy - 12, 12, 9, '#18181b'); // Robin back hair
          if (step === 2) { P(x - 7, oy - 10, 2, 4, '#18181b'); P(x + 5, oy - 10, 2, 4, '#18181b'); } // Usopp curls

          P(x - 5, oy - 12, 10, 8, '#181425');
          P(x - 4, oy - 11, 8, 6, p.skin);

          if (step === 0) {
            // Luffy Straw Hat + Red Band + Black Bangs
            P(x - 8, oy - 13, 16, 2, '#181425');
            P(x - 7, oy - 13, 14, 1, '#facc15');
            P(x - 5, oy - 16, 10, 3, '#181425');
            P(x - 4, oy - 15, 8, 2, '#facc15');
            P(x - 4, oy - 13, 8, 1, '#dc2626');
            P(x - 4, oy - 11, 8, 1, '#18181b');
          } else if (step === 1) {
            // Nami bright orange hair
            P(x - 5, oy - 13, 10, 3, '#f97316');
            P(x - 5, oy - 11, 1, 5, '#f97316');
            P(x + 4, oy - 11, 1, 5, '#f97316');
          } else if (step === 2) {
            // Usopp olive cap + cyan goggles + long pixel nose!
            P(x - 5, oy - 13, 10, 3, '#a3a352');
            P(x - 3, oy - 13, 2, 2, '#bae6fd');
            P(x + 1, oy - 13, 2, 2, '#bae6fd');
            P(x + 3, oy - 8, 4, 2, p.skin); // Long nose
          } else if (step === 3) {
            // Robin sleek dark bangs
            P(x - 5, oy - 13, 10, 3, '#18181b');
          } else if (step === 4) {
            // Zoro spiky marimo green hair
            P(x - 5, oy - 13, 10, 3, '#10b981');
            P(x - 4, oy - 15, 2, 2, '#10b981');
            P(x - 1, oy - 16, 2, 3, '#10b981');
            P(x + 2, oy - 15, 2, 2, '#10b981');
          } else if (step === 6) {
            // Sanji golden hair sweeping over right eye
            P(x - 5, oy - 13, 10, 3, '#fde047');
            P(x, oy - 11, 4, 4, '#fde047');
          } else if (step === 7) {
            // Franky cyan pompadour + sunglasses
            P(x - 4, oy - 15, 8, 4, '#0ea5e9');
            P(x - 1, oy - 17, 3, 2, '#38bdf8');
            P(x - 4, oy - 9, 8, 2, '#0f172a');
          }

          // Pixel Eyes
          if (step !== 7) {
            P(x - 3, oy - 9, 1, 2, '#181425');
            if (step !== 6) P(x + 2, oy - 9, 1, 2, '#181425');
          }
          // Smile
          P(x - 1, oy - 6, 2, 1, '#451a03');
        }
      }

      // Queue Crisp Pixel-Bordered Name Tag & Speech Bubble for High-DPI Overlay Pass!
      deferredBubbles.push({
        sx: sx,
        sy: sy,
        step: step,
        pose: pose,
        p: p,
        bubbleTxt: (pose !== 'lying' && bubbleTxt) ? bubbleTxt : '',
        isZzz: (pose === 'lying' && step !== 8 && (bubbleTxt || '').indexOf('🤒') === -1),
        highlightSpeaker: !!highlightSpeaker
      });

      hitBoxes.push({ x: sx - 24, y: sy - 38, w: 48, h: 64, type: 'agent', step: step });
    }

    // Crisp Stepped Pixel-Art Box on Main Display `ctx` (for ultra-sharp text inside authentic pixel boxes!)
    function drawPixelSpeechBox(cx, cy, w, h, fillCol, borderCol, pointerDown) {
      cx = Math.round(cx); cy = Math.round(cy); w = Math.round(w); h = Math.round(h);
      ctx.fillStyle = '#181425';
      ctx.fillRect(cx - 2, cy, w + 4, h);
      ctx.fillRect(cx, cy - 2, w, h + 4);
      ctx.fillStyle = borderCol;
      ctx.fillRect(cx - 1, cy - 1, w + 2, h + 2);
      ctx.fillStyle = fillCol;
      ctx.fillRect(cx + 1, cy + 1, w - 2, h - 2);
      if (pointerDown) {
        var px = Math.round(cx + w / 2);
        ctx.fillStyle = '#181425';
        ctx.fillRect(px - 4, cy + h, 8, 3);
        ctx.fillRect(px - 2, cy + h + 3, 4, 2);
        ctx.fillStyle = fillCol;
        ctx.fillRect(px - 2, cy + h - 1, 4, 3);
      }
    }

    function flushOverlayLabels() {
      // 1) Name tags first
      deferredBubbles.forEach(function (b) {
        var nm = b.p.name;
        ctx.font = '700 9.5px "JetBrains Mono", monospace, Inter, sans-serif';
        var nw = Math.ceil(ctx.measureText(nm).width) + 10;
        var nx = Math.round(b.sx - nw / 2);
        var ny = Math.round(b.sy + 14);
        drawPixelSpeechBox(nx, ny, nw, 14, 'rgba(15,20,34,0.94)', b.p.accent, false);
        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.fillText(nm, nx + nw / 2, ny + 10.5);

        // Pixel Zzz for sleeping crew
        if (b.isZzz) {
          var zf = Math.floor(T * 2) % 3;
          ctx.font = '800 11px monospace';
          ctx.fillStyle = '#7dd3fc';
          ctx.fillText('z', b.sx + 10, b.sy - 16 - zf * 3);
          ctx.fillText('Z', b.sx + 18, b.sy - 24 - zf * 3);
        }
      });

      // 2) RPG Pixel Speech Bubbles on very top (zero occlusion!)
      deferredBubbles.forEach(function (b) {
        if (!b.bubbleTxt) return;
        var maxLen = b.highlightSpeaker ? 38 : 24;
        var shortB = b.bubbleTxt.length > maxLen ? b.bubbleTxt.slice(0, maxLen - 1) + '…' : b.bubbleTxt;
        ctx.font = (b.highlightSpeaker ? '700 10.5px' : '700 9.5px') + ' Inter, sans-serif';
        var bw = Math.ceil(ctx.measureText(shortB).width) + 16;
        var bx = clamp(Math.round(b.sx - bw / 2), 18, CW - bw - 18);
        var by = Math.round(b.sy - (b.step === 8 || b.step === 5 ? 54 : 48));
        var fillC = b.pose === 'sick' ? '#ffe4e6' : (b.highlightSpeaker ? '#fef9c3' : '#ffffff');
        var brdC = b.pose === 'sick' ? '#f43f5e' : (b.highlightSpeaker ? '#eab308' : '#334155');
        drawPixelSpeechBox(bx, by, bw, 18, fillC, brdC, true);
        ctx.fillStyle = '#0f172a';
        ctx.textAlign = 'center';
        ctx.fillText(shortB, bx + bw / 2, by + 12.5);
      });

      deferredBubbles = [];
    }

    /* ========================================================================
     * RENDER SEMI-3D PIXEL ART 1-FLOOR DIORAMA
     * ====================================================================== */
    function renderSemi3DPixelWorld() {
      var sunny = (styleMode === 'rpg');
      var hasSick = telemetry.clinic && telemetry.clinic.sick_count > 0;
      var isMeeting = !!telemetry.is_meeting_active;
      var monGlow = !telemetry.is_backend_idle;

      // 0. Clear Offscreen Pixel Canvas
      P(0, 0, PW, PH, '#0d111c');

      // 1. Exterior 3D Cutaway Building Shell (x=6..484, y=19..255)
      P(6, 19, 478, 237, '#181425'); // Outer pixel outline
      // Top Wall Thickness Cap (3D architectural roof cut!)
      P(7, 20, 476, 4, sunny ? '#7c4a21' : '#475569');
      P(7, 20, 476, 1, sunny ? '#a1622a' : '#64748b');

      // 2. North Back Wall (3/4 Oblique Depth: y=24..53)
      // Left-Center Office Wall (x=8..350)
      P(8, 24, 342, 22, sunny ? '#e7c996' : '#f4e6c3'); // Upper plaster/timber
      P(8, 44, 342, 8, sunny ? '#9a5b25' : '#c68f56');  // Wainscoting wood paneling
      P(8, 52, 342, 2, '#5c3a21');                      // Baseboard molding
      // Right Nap Room Wall (x=352..482)
      P(352, 24, 130, 22, '#d8d4f2');
      P(352, 44, 130, 8, '#7c6f9f');
      P(352, 52, 130, 2, '#3b3355');

      // 3. Main 1-Floor Parquet / Thousand Sunny Ship Deck Floor (y=54..253)
      var flA = sunny ? '#c78846' : '#ead9ba';
      var flB = sunny ? '#b57435' : '#e1cea9';
      P(8, 54, 474, 199, flA);
      // Subtle 10x10 pixel floor tile / ship plank grid!
      for (var ty = 54; ty < 252; ty += 10) {
        P(8, ty, 474, 1, sunny ? 'rgba(62,34,14,0.28)' : 'rgba(92,58,33,0.11)');
        for (var tx = 8 + ((ty % 20 === 0) ? 0 : 8); tx < 480; tx += 16) {
          P(tx, ty + 1, 8, 9, flB);
        }
      }
      if (sunny) {
        // Iconic Thousand Sunny Emerald Lawn Deck Turf in central walkway!
        P(94, 58, 250, 74, '#22c55e');
        for (var gy = 60; gy < 130; gy += 8) {
          for (var gx = 98 + ((gy % 16 === 0) ? 0 : 6); gx < 340; gx += 14) {
            P(gx, gy, 4, 3, '#16a34a');
          }
        }
      }
      // Wall floor shadow
      P(8, 54, 474, 3, 'rgba(15,18,30,0.16)');

      // 4. Back Wall Props: Panoramic Pixel Windows, 3D Wooden Cabinets & Work Plan Board!
      // Window 1 (x=76..130) & Window 2 (x=204..258)
      [76, 204].forEach(function (wx) {
        P(wx - 1, 26, 56, 20, '#3e2723');
        P(wx + 1, 28, 52, 16, sunny ? '#38bdf8' : (telemetry.is_night ? '#0f1e3d' : '#38bdf8'));
        if (!sunny && telemetry.is_night) {
          // Pixel Stars & Moon
          P(wx + 8, 31, 1, 1, '#fef08a'); P(wx + 22, 30, 2, 2, '#fde047'); P(wx + 41, 33, 1, 1, '#ffffff');
          // Distant city skyline pixels
          P(wx + 4, 39, 8, 5, '#1e293b'); P(wx + 14, 37, 10, 7, '#334155'); P(wx + 32, 38, 12, 6, '#1e293b');
        } else {
          // Grand Line Blue Sea + White Pixel Waves & Clouds
          P(wx + 1, 38, 52, 6, '#0284c7');
          P(wx + 5, 40, 8, 1, '#bae6fd'); P(wx + 24, 42, 10, 1, '#bae6fd'); P(wx + 40, 39, 8, 1, '#e0f2fe');
          P(wx + 8, 31, 11, 3, '#ffffff'); P(wx + 31, 30, 13, 3, '#f8fafc');
        }
        // Mullions
        P(wx + 18, 28, 2, 16, '#5d4037');
        P(wx + 35, 28, 2, 16, '#5d4037');
        // Diagonal Dithered Sunlight/Moonlight Beam on Floor!
        P(wx + 4, 54, 46, 8, 'rgba(255,251,235,0.16)');
        P(wx + 8, 62, 42, 6, 'rgba(255,251,235,0.09)');
      });

      // 3D Wooden Wall Cabinets (like Reference Image 1!)
      [16, 140, 268].forEach(function (cx) {
        box3D(cx, 27, 48, 5, 21, '#d99b52', '#a86b32', '#2b1b12', true);
        P(cx + 15, 33, 1, 14, '#5c3a21');
        P(cx + 31, 33, 1, 14, '#5c3a21');
        P(cx + 12, 39, 2, 2, '#fde68a');
        P(cx + 18, 39, 2, 2, '#fde68a');
        P(cx + 34, 39, 2, 2, '#fde68a');
      });

      // Back Wall "WORK PLAN" Pixel Pinboard (x=320..346)
      P(320, 28, 26, 16, '#334155');
      P(321, 29, 24, 14, '#f8fafc');
      P(323, 31, 6, 4, '#fda4af');
      P(331, 31, 6, 4, '#93c5fd');
      P(339, 31, 4, 4, '#fde047');
      P(323, 37, 18, 2, '#cbd5e1');

      // Potted Pixel Plants along back wall
      drawPixelPlant(65, 43);
      drawPixelPlant(191, 43);

      // 5. Internal Semi-3D Low Partition Dividers (with wide open doorways — 1 Unified Floor!)
      // Vertical divider between Workstations & Nap/UKS (x=350), open doorway at y=118..142 & y=216..240
      box3D(349, 20, 4, 92, 6, '#94a3b8', '#64748b', '#1b1726', true);
      box3D(349, 144, 4, 68, 6, '#94a3b8', '#64748b', '#1b1726', true);
      // Horizontal low divider separating Upper Desks & Lower Lounge/Meeting/UKS (y=147), with 3 wide open archways!
      box3D(8, 146, 98, 4, 5, '#94a3b8', '#64748b', '#1b1726', true);
      box3D(142, 146, 86, 4, 5, '#94a3b8', '#64748b', '#1b1726', true);
      box3D(268, 146, 82, 4, 5, '#94a3b8', '#64748b', '#1b1726', true);
      box3D(353, 146, 62, 4, 5, '#94a3b8', '#64748b', '#1b1726', true);
      // Divider between Lounge & Meeting Room (x=206, y=152..218 — open walkway below!)
      box3D(205, 150, 4, 66, 5, '#94a3b8', '#64748b', '#1b1726', true);

      // =====================================================================
      // ZONE A: CAPTAIN LUFFY & 7 CREW SEMI-3D WORKSTATIONS (TOP-LEFT/CENTER)
      // =====================================================================
      // Captain Luffy's Teal/Crimson Woven Pixel Rug (like CEO rug in Reference Image 1!)
      P(15, 65, 86, 60, '#164e63');
      P(17, 67, 82, 56, '#0e7490');
      P(19, 69, 78, 52, '#155e75');
      P(17, 67, 82, 2, '#facc15');
      P(17, 121, 82, 2, '#facc15');

      var deskDefs = [
        { step: 0, dx: 26,  dy: 82,  dw: 62, sx: 114, sy: 162 }, // KP-00 Luffy Captain Desk
        { step: 1, dx: 112, dy: 74,  dw: 46, sx: 270, sy: 146 }, // AG-01 Nami
        { step: 2, dx: 170, dy: 74,  dw: 46, sx: 386, sy: 146 }, // AG-02 Usopp
        { step: 3, dx: 228, dy: 74,  dw: 46, sx: 502, sy: 146 }, // AG-03 Robin
        { step: 4, dx: 286, dy: 74,  dw: 46, sx: 618, sy: 146 }, // AG-04 Zoro
        { step: 5, dx: 126, dy: 115, dw: 48, sx: 300, sy: 228 }, // AG-05 Brook
        { step: 6, dx: 194, dy: 115, dw: 48, sx: 436, sy: 228 }, // AG-06 Sanji
        { step: 7, dx: 262, dy: 115, dw: 48, sx: 572, sy: 228 }  // AG-07 Franky
      ];

      var agentMap = {};
      (telemetry.agents || []).forEach(function (a) { agentMap[a.step] = a; });
      deskDefs.forEach(function (d) {
        var ag = agentMap[d.step];
        var workingHere = ag && ag.activity === 'working';
        drawWorkstation(d, workingHere || monGlow);
      });

      // =====================================================================
      // ZONE B: RUANG TIDUR & SOFA SIANG (TOP-RIGHT, x=354..480, y=55..144)
      // =====================================================================
      P(358, 59, 118, 82, '#312e81');
      P(360, 61, 114, 78, '#3730a3');
      // 2 Semi-3D Pixel Daybeds
      box3D(364, 64, 48, 16, 7, '#34d399', '#059669', '#1b1726'); // Zoro's green quilt bed!
      P(366, 66, 12, 12, '#ffffff'); // Pillow
      box3D(420, 64, 48, 16, 7, '#c084fc', '#7e22ce', '#1b1726'); // Second bed
      P(422, 66, 12, 12, '#ffffff');
      // Cozy Semi-3D Nap Sofa
      box3D(374, 108, 72, 14, 8, '#475569', '#1e293b', '#1b1726');
      P(376, 110, 68, 4, '#64748b');
      drawPixelLamp(454, 106, false);

      // =====================================================================
      // ZONE C: RUANG SANTAI — SMART TV, BAR KOPI SANJI, MONOPOLI (BOTTOM-LEFT)
      // =====================================================================
      // Cozy Lounge Pixel Rug
      P(14, 158, 186, 90, '#78350f');
      P(16, 160, 182, 86, '#92400e');
      P(18, 162, 178, 82, '#b45309');

      // 1) 65" Semi-3D Pixel Smart TV + Media Console (top-left of Lounge)
      box3D(24, 160, 56, 5, 6, '#334155', '#1e293b', '#1b1726');
      P(26, 153, 52, 11, '#0f172a'); // TV Frame
      var tvTick = Math.floor(T * 2) % 3;
      P(28, 154, 48, 9, tvTick === 0 ? '#0284c7' : (tvTick === 1 ? '#0f766e' : '#4338ca'));
      P(32 + tvTick * 8, 156, 12, 4, '#fde047'); // Animated pixel island/sun on TV
      P(28, 161, 48, 2, '#38bdf8');
      // Plush Sofa facing TV
      box3D(24, 184, 56, 9, 6, '#e2e8f0', '#94a3b8', '#1b1726');

      // 2) Sanji's All-Blue Semi-3D Espresso Bar (bottom-left of Lounge)
      box3D(20, 218, 86, 10, 12, '#d99b52', '#78350f', '#1b1726');
      // Wood vertical slats on bar front
      for (var bx = 26; bx < 102; bx += 8) { P(bx, 230, 2, 10, '#451a03'); }
      // Chrome Pixel Espresso Machine + Rising Steam!
      box3D(26, 210, 14, 7, 5, '#cbd5e1', '#64748b', '#1b1726', true);
      P(30, 206 - (Math.floor(T * 3) % 3), 2, 2, 'rgba(255,255,255,0.75)');
      P(34, 204 - ((Math.floor(T * 3) + 1) % 3), 2, 2, 'rgba(255,255,255,0.55)');
      // Coffee cups & pastries on counter
      P(48, 220, 3, 3, '#ffffff'); P(64, 220, 3, 3, '#ffffff'); P(82, 220, 6, 3, '#fde047');
      // 3 Round Pixel Barstools
      [44, 66, 88].forEach(function (stx) {
        P(stx, 239, 7, 5, '#1b1726');
        P(stx + 1, 240, 5, 3, '#dc2626');
      });

      // 3) Semi-3D Pixel Monopoly Game Table (right half of Lounge!)
      // Stools around Monopoly table
      P(118, 198, 7, 7, '#334155'); P(183, 198, 7, 7, '#334155'); P(150, 174, 8, 6, '#334155');
      box3D(128, 184, 52, 30, 9, '#d99b52', '#92400e', '#1b1726');
      // Detailed Pixel Monopoly Board on tabletop!
      P(135, 187, 38, 24, '#1b1726');
      P(136, 188, 36, 22, '#ecfdf5');
      // Colored pixel property tiles around perimeter!
      P(137, 189, 8, 3, '#ef4444'); P(147, 189, 8, 3, '#facc15'); P(157, 189, 14, 3, '#22c55e');
      P(137, 206, 12, 3, '#38bdf8'); P(151, 206, 10, 3, '#f97316'); P(163, 206, 8, 3, '#8b5cf6');
      P(137, 193, 3, 12, '#ec4899'); P(168, 193, 3, 12, '#2563eb');
      // Center Monopoly red banner & pixel dice
      P(146, 197, 16, 4, '#dc2626');
      var diceOff = Math.floor(T * 3) % 2;
      P(150 + diceOff, 194, 3, 3, '#ffffff');
      P(156, 202 - diceOff, 3, 3, '#ffffff');

      // =====================================================================
      // ZONE D: MEJA RAPAT SUNNY & OPERAN PIPELINE (BOTTOM-CENTER, x=210..348)
      // =====================================================================
      // Standing Pixel Whiteboard on Easel (like Reference Image 1!)
      P(216, 155, 28, 18, '#334155');
      P(218, 157, 24, 14, '#ffffff');
      P(221, 165, 3, 4, '#ef4444'); P(226, 162, 3, 7, '#3b82f6'); P(231, 160, 3, 9, '#10b981');
      P(220, 173, 2, 5, '#475569'); P(238, 173, 2, 5, '#475569');

      // Chairs tucked around Conference Table
      [246, 268, 290].forEach(function (cx) {
        P(cx, 179, 9, 6, '#334155');
        P(cx, 224, 9, 6, '#334155');
      });
      // Large Semi-3D Pixel Conference Table
      var mtTop = isMeeting ? '#eab308' : '#d99b52';
      var mtFrt = isMeeting ? '#a16207' : '#92400e';
      box3D(236, 185, 84, 28, 10, mtTop, mtFrt, '#1b1726');
      // Blueprints, charts & coffee mugs on conference table
      P(248, 193, 14, 9, '#eff6ff'); P(250, 195, 10, 2, '#3b82f6');
      P(274, 194, 10, 8, '#fef3c7'); P(277, 192, 4, 4, '#f59e0b'); // Vase
      P(294, 195, 12, 8, '#f8fafc');
      hitBoxes.push({ x: 420, y: 310, w: 276, h: 185, type: 'meeting_table' });

      // =====================================================================
      // ZONE E: RUANG UKS DR. CHOPPER (BOTTOM-RIGHT, 1 LANTAI! x=354..480)
      // =====================================================================
      // Mint-White Checkered Pixel Clinic Floor!
      for (var uy = 154; uy < 252; uy += 8) {
        for (var ux = 354; ux < 482; ux += 8) {
          P(ux, uy, 8, 8, ((ux + uy) % 16 === 0) ? '#ecfdf5' : '#d1fae5');
        }
      }
      // Sakura Cross Sign + Animated Pixel ECG Monitor on UKS Header Wall
      P(358, 155, 14, 14, '#e11d48');
      P(363, 157, 4, 10, '#ffffff');
      P(360, 160, 10, 4, '#ffffff');

      // Pixel ECG Heartbeat Monitor
      P(378, 155, 52, 14, '#0f172a');
      P(380, 157, 48, 10, '#022c22');
      var ecgShift = Math.floor(T * 6) % 44;
      P(380, 162, 48, 1, hasSick ? '#fb7185' : '#34d399');
      P(382 + ecgShift, 159, 2, 3, hasSick ? '#fda4af' : '#6ee7b7');
      P(384 + ecgShift, 163, 2, 3, hasSick ? '#fda4af' : '#6ee7b7');

      // Medicine & Cotton Candy Pixel Shelf
      box3D(436, 155, 38, 5, 12, '#f8fafc', '#cbd5e1', '#1b1726', true);
      P(440, 161, 4, 4, '#38bdf8'); P(448, 161, 4, 4, '#f43f5e'); P(458, 160, 6, 5, '#fbcfe8');

      // 2 Semi-3D Pixel Hospital Beds
      var uksBeds = [
        { bx: 362, by: 184, sx: 772, sy: 386 },
        { bx: 422, by: 184, sx: 892, sy: 386 }
      ];
      uksBeds.forEach(function (b) {
        box3D(b.bx, b.by, 48, 17, 8, '#ffffff', '#cbd5e1', '#334155');
        P(b.bx + 2, b.by + 2, 11, 13, '#f1f5f9'); // Pillow
        P(b.bx + 15, b.by + 2, 31, 13, '#fbcfe8'); // Pink Sakura Blanket
        P(b.bx + 28, b.by + 6, 6, 2, '#e11d48');
        P(b.bx + 30, b.by + 4, 2, 6, '#e11d48');
      });
      drawPixelPlant(466, 232);
      hitBoxes.push({ x: 708, y: 308, w: 256, h: 192, type: 'uks_zone' });

      // =====================================================================
      // PLACE ALL 9 STRAW HAT PIXEL SPRITES BASED ON LIVE BACKEND TELEMETRY!
      // =====================================================================
      var meetingSeats = {
        0: { sx: 556, sy: 356 }, // Luffy at head of Conference Table
        1: { sx: 492, sy: 366 }, // Nami
        2: { sx: 620, sy: 366 }, // Usopp
        3: { sx: 462, sy: 406 }, // Robin
        4: { sx: 652, sy: 406 }, // Zoro
        5: { sx: 492, sy: 454 }, // Brook
        6: { sx: 622, sy: 454 }, // Sanji
        7: { sx: 536, sy: 462 }, // Franky
        8: { sx: 580, sy: 462 }  // Chopper
      };

      var loungeSpots = {
        watching_tv: [
          { sx: 74,  sy: 366 },
          { sx: 132, sy: 366 },
          { sx: 176, sy: 356 }
        ],
        making_coffee: [
          { sx: 84,  sy: 432 }
        ],
        coffee_chat: [
          { sx: 134, sy: 472 },
          { sx: 184, sy: 472 },
          { sx: 214, sy: 444 }
        ],
        playing_monopoly: [
          { sx: 244, sy: 404 },
          { sx: 374, sy: 404 },
          { sx: 308, sy: 352 }
        ],
        sleeping: [
          { sx: 776, sy: 146, pose: 'lying' },
          { sx: 888, sy: 146, pose: 'lying' },
          { sx: 820, sy: 228, pose: 'lying' }
        ]
      };
      var loungeCounters = { watching_tv: 0, making_coffee: 0, coffee_chat: 0, playing_monopoly: 0, sleeping: 0 };
      var sickIdx = 0;

      var allAgents = (telemetry.agents || []).slice();
      allAgents.forEach(function (ag) {
        var st = ag.step;
        var act = ag.activity;
        var d = deskDefs[st] || deskDefs[0];

        if (ag.health === 'sick' || act === 'uks' || act === 'clinic') {
          var bed = uksBeds[sickIdx % uksBeds.length];
          sickIdx++;
          drawPixelStrawHat(bed.sx, bed.sy, st, 'lying', ag.bubble || '🤒 Butuh Chopper!', false);
          return;
        }

        if (act === 'meeting' || isMeeting) {
          var ms = meetingSeats[st] || { sx: 556, sy: 400 };
          drawPixelStrawHat(ms.sx, ms.sy, st, 'working', ag.is_speaking_meeting ? ag.bubble : '', !!ag.is_speaking_meeting);
          return;
        }

        if (act === 'handoff' && telemetry.handoff_chat) {
          var isFrom = (st === telemetry.handoff_chat.from_step);
          drawPixelStrawHat(isFrom ? 506 : 606, 358, st, 'working', ag.bubble, true);
          return;
        }

        if (act === 'working') {
          drawPixelStrawHat(d.sx, d.sy, st, 'working', ag.bubble || 'Fokus kerja!', true);
          return;
        }

        if (loungeSpots[act]) {
          var arr = loungeSpots[act];
          var idx = loungeCounters[act] % arr.length;
          loungeCounters[act]++;
          var sp = arr[idx];
          var poseName = sp.pose || (act === 'making_coffee' ? 'coffee' : (act === 'playing_monopoly' ? 'monopoly' : 'standby'));
          var turnCoffee = Math.floor(T / 4) % 2;
          var showBub = (act === 'watching_tv' && idx === 0)
            || (act === 'making_coffee' && turnCoffee === 0)
            || (act === 'coffee_chat' && idx === 0 && turnCoffee === 1)
            || (act === 'playing_monopoly' && idx === 0);
          drawPixelStrawHat(sp.sx, sp.sy, st, poseName, showBub ? ag.bubble : '', false);
          return;
        }

        drawPixelStrawHat(d.sx, d.sy, st, 'standby', '', false);
      });

      // Dr. Chopper (Step 8)
      var doc = telemetry.doctor || { step: 8, activity: 'uks_standby', bubble: 'UKS Siaga! 🩺' };
      if (isMeeting) {
        var cms = meetingSeats[8];
        var chSpeak = telemetry.active_meeting && doc.bubble && allAgents.every(function (a) { return !a.is_speaking_meeting; });
        drawPixelStrawHat(cms.sx, cms.sy, 8, 'working', chSpeak ? doc.bubble : '', chSpeak);
      } else {
        var healingNow = (Date.now() < healAnimUntil) || hasSick;
        var chSx = healingNow ? 816 : 842;
        var chSy = healingNow ? 426 : 458;
        var chBub = Date.now() < healAnimUntil ? '🌸 Rumble Heal! Sembuh!' : doc.bubble;
        drawPixelStrawHat(chSx, chSy, 8, healingNow ? 'working' : 'standby', chBub, healingNow);
      }

      // =====================================================================
      // BLIT 2X NEAREST-NEIGHBOR PIXEL WORLD TO DISPLAY CANVAS + CRISP HUD
      // =====================================================================
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(pxCanvas, 0, 0, PW, PH, 0, 0, CW, CH);

      // Zone Header Micro-Badges (Pixel-Art Signplates!)
      function drawZoneSign(zx, zy, txt, bgCol, txtCol) {
        ctx.font = '800 9.5px "JetBrains Mono", monospace, Inter, sans-serif';
        var zw = Math.ceil(ctx.measureText(txt).width) + 12;
        drawPixelSpeechBox(zx, zy, zw, 15, bgCol, '#181425', false);
        ctx.fillStyle = txtCol || '#ffffff';
        ctx.textAlign = 'left';
        ctx.fillText(txt, zx + 6, zy + 11);
      }

      drawZoneSign(22, 110, '💻 MEJA KERJA LUFFY & 7 KRU', 'rgba(15,23,42,0.88)', '#fde047');
      drawZoneSign(714, 110, '💤 RUANG TIDUR', 'rgba(49,46,129,0.92)', '#c4b5fd');
      drawZoneSign(22, 294, '📺 RUANG SANTAI · TV · KOPI SANJI · MONOPOLI', 'rgba(120,53,15,0.92)', '#fde68a');
      drawZoneSign(422, 294, isMeeting ? '📣 RAPAT KRU LIVE!' : '🤝 MEJA RAPAT SUNNY', isMeeting ? '#b45309' : 'rgba(15,23,42,0.88)', '#fef08a');
      drawZoneSign(714, 294, '➕ UKS DR. CHOPPER', 'rgba(136,19,55,0.92)', '#fecdd3');

      // Top Pixel RPG Header Strip
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 14px "JetBrains Mono", monospace, Inter, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('🎮 KANTOR AGENT · SEMI-3D PIXEL ART (1 LANTAI · KRU TOPI JERAMI)', 16, 24);

      var liveCol = hasSick ? '#f43f5e' : (isMeeting ? '#f59e0b' : (telemetry.is_backend_idle ? '#10b981' : '#38bdf8'));
      var liveTxt = hasSick ? 'UKS AKTIF' : (isMeeting ? 'RAPAT LIVE' : (telemetry.is_backend_idle ? 'IDLE SANTAI' : 'KERJA LIVE'));
      drawPixelSpeechBox(CW - 126, 9, 110, 20, '#1e293b', liveCol, false);
      ctx.fillStyle = liveCol;
      ctx.fillRect(CW - 118, 16, 6, 6);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '800 10px monospace';
      ctx.fillText(liveTxt, CW - 106, 22.5);

      // Flush Character Name Pills & RPG Speech Bubbles
      flushOverlayLabels();

      // Bottom Pixel Status Ticker
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 11.5px Inter, sans-serif';
      ctx.textAlign = 'left';
      var hl = telemetry.headline || '';
      ctx.fillText(hl.length > 118 ? hl.slice(0, 117) + '…' : hl, 16, CH - 9);
    }

    function renderFrame(ts) {
      if (!alive) return;
      if (paused || !docVisible) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(renderFrame);
      if (ts - lastTs < 1000 / FPS) return;
      var dt = lastTs ? Math.min(0.15, (ts - lastTs) / 1000) : (1 / FPS);
      lastTs = ts;
      T += dt;
      hitBoxes = [];
      renderSemi3DPixelWorld();
    }

    function ensureRunning() {
      if (!alive || paused || !docVisible) return;
      if (!raf) {
        lastTs = 0;
        raf = requestAnimationFrame(renderFrame);
      }
    }

    function canvasPoint(ev) {
      var r = canvas.getBoundingClientRect();
      return {
        x: (ev.clientX - r.left) * (CW / Math.max(1, r.width)),
        y: (ev.clientY - r.top) * (CH / Math.max(1, r.height))
      };
    }
    function hitAt(pt) {
      for (var i = hitBoxes.length - 1; i >= 0; i--) {
        var b = hitBoxes[i];
        if (pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) return b;
      }
      return null;
    }

    canvas.addEventListener('mousemove', function (ev) {
      var pt = canvasPoint(ev);
      var h = hitAt(pt);
      canvas.style.cursor = h ? 'pointer' : 'default';
      if (h && h.type === 'agent') {
        var p = PERSONAS[h.step] || PERSONAS[0];
        var ag = (telemetry.agents || []).find(function (x) { return x.step === h.step; }) || (h.step === 8 ? telemetry.doctor : {});
        var healthTxt = h.step === 8
          ? '<span style="color:#fb7185;font-weight:700;">🩺 Dokter UKS Topi Jerami Siaga</span>'
          : (ag.health === 'sick'
            ? '<span style="color:#fb7185;font-weight:700;">🤒 Di UKS: ' + esc(ag.cause) + '</span>'
            : '<span style="color:#34d399;font-weight:700;">● Stamina Optimal (100%)</span>');
        tip.innerHTML =
          '<div style="font-weight:800;color:#facc15;">' + esc(p.code + ' · ' + p.name) + ' <span style="color:#cbd5e1;font-weight:500;">(' + esc(p.epithet) + ')</span></div>' +
          '<div style="color:#94a3b8;font-size:10.5px;">Spesialis: ' + esc(p.role) + '</div>' +
          '<div style="margin-top:4px;color:#f8fafc;">Aktivitas: <b>' + esc(ag.status_label || 'Siaga') + '</b></div>' +
          (ag.bubble ? '<div style="margin-top:2px;color:#bae6fd;font-style:italic;">"' + esc(ag.bubble) + '"</div>' : '') +
          '<div style="margin-top:4px;font-size:10.5px;">' + healthTxt + '</div>';
        tip.style.display = 'block';
      } else if (h && h.type === 'meeting_table') {
        tip.innerHTML = '<div style="font-weight:800;color:#facc15;">📣 Meja Rapat Sunny (Klik untuk Rapat Kru!)</div>' +
          '<div style="color:#cbd5e1;margin-top:3px;">Memanggil 9 Kru Topi Jerami untuk mengaudit &amp; menulis perbaikan nyata ke disk (HyperFrames_Stage.html, Captions_Verified.srt, &amp; audit LUFS)!</div>';
        tip.style.display = 'block';
      } else if (h && h.type === 'uks_zone') {
        tip.innerHTML = '<div style="font-weight:800;color:#fb7185;">🩺 Ruang UKS Dr. Chopper (1 Lantai Menyatu)</div>' +
          '<div style="color:#cbd5e1;margin-top:3px;">Klik untuk menjalankan pemeriksaan &amp; pemulihan otomatis pada kru yang terkendala.</div>';
        tip.style.display = 'block';
      } else {
        tip.style.display = 'none';
        return;
      }
      var hr = host.getBoundingClientRect();
      tip.style.left = clamp(ev.clientX - hr.left + 14, 8, Math.max(8, hr.width - 295)) + 'px';
      tip.style.top = clamp(ev.clientY - hr.top - 28, 8, Math.max(8, hr.height - 110)) + 'px';
    });

    canvas.addEventListener('mouseleave', function () {
      tip.style.display = 'none';
    });

    canvas.addEventListener('click', function (ev) {
      var h = hitAt(canvasPoint(ev));
      if (!h) return;
      if (h.type === 'meeting_table') {
        if (opts.onTriggerMeeting) opts.onTriggerMeeting();
      } else if (h.type === 'uks_zone') {
        if (opts.onTriggerHeal) opts.onTriggerHeal();
      } else if (h.type === 'agent') {
        if (h.step === 8 && opts.onTriggerHeal) opts.onTriggerHeal();
        else if (opts.onSelectAgent) opts.onSelectAgent(h.step);
      }
    });

    document.addEventListener('visibilitychange', function () {
      docVisible = !document.hidden;
      if (docVisible) ensureRunning();
    });

    // Render 1 initial frame cleanly, then run loop if active
    renderSemi3DPixelWorld();
    ensureRunning();

    return {
      updateTelemetry: function (data) {
        if (data && data.agents) {
          telemetry = data;
          if (!paused) renderSemi3DPixelWorld();
        }
      },
      update: function (legacyState) {
        if (legacyState && legacyState.agents && !legacyState.clinic) {
          var anyRun = legacyState.agents.some(function (a) { return a.status === 'running'; });
          telemetry.is_backend_idle = !anyRun;
        }
      },
      setStyle: function (mode) {
        styleMode = mode === 'rpg' ? 'rpg' : 'isometric';
        renderSemi3DPixelWorld();
      },
      getStyle: function () { return styleMode; },
      setPaused: function (p) {
        paused = !!p;
        if (paused && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else if (!paused) {
          ensureRunning();
        }
      },
      setFloor: function () {},
      getFloor: function () { return 1; },
      triggerHealAnimation: function () {
        healAnimUntil = Date.now() + 3000;
        renderSemi3DPixelWorld();
      },
      destroy: function () {
        alive = false;
        if (raf) cancelAnimationFrame(raf);
        if (tip.parentNode) tip.parentNode.removeChild(tip);
      }
    };
  }

  root.PixelOffice = {
    mount: mount,
    renderAvatarSVG: renderAvatarSVG,
    PERSONAS: PERSONAS
  };
})(typeof window !== 'undefined' ? window : this);
