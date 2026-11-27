#!/usr/bin/env python3
"""Word-level timestamps for a VO wav, aligned to the ORIGINAL script words.
Usage: align_vo.py <vo.wav> <tagged_script.txt> <out.json>
- Transcribes with faster-whisper (word_timestamps) then aligns to script tokens via difflib.
- Reports words missing/extra (TTS fidelity QC) and fills timestamps for unmatched script words by interpolation.
"""
import json, re, sys, subprocess, difflib
import numpy as np
from faster_whisper import WhisperModel

wav, script_path, out = sys.argv[1:4]
raw = open(script_path, encoding='utf-8').read()
clean = re.sub(r'\[[^\]]*\]', ' ', raw)
paras = [p.strip() for p in re.split(r'\n\s*\n', clean) if p.strip()]
script_words = []
for pi, p in enumerate(paras):
    for w in p.split():
        script_words.append({'w': w, 'para': pi})

def norm(s):
    s = s.lower()
    s = s.replace('b2b', 'b2b')
    return re.sub(r'[^a-z0-9]', '', s)

audio = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                                     capture_output=True).stdout, np.float32)
model = WhisperModel('medium', compute_type='int8')
segs, _ = model.transcribe(audio, language='id', word_timestamps=True, vad_filter=False)
asr = []
for s in segs:
    for w in s.words:
        asr.append({'w': w.word.strip(), 't0': float(w.start), 't1': float(w.end)})

A = [norm(w['w']) for w in script_words]
B = [norm(w['w']) for w in asr]
sm = difflib.SequenceMatcher(a=A, b=B, autojunk=False)
missing, extra = [], []
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == 'equal':
        for k in range(i2 - i1):
            script_words[i1 + k]['t0'] = asr[j1 + k]['t0']; script_words[i1 + k]['t1'] = asr[j1 + k]['t1']
    elif tag == 'replace':
        # spread ASR span over script words
        if j2 > j1:
            t0, t1 = asr[j1]['t0'], asr[j2 - 1]['t1']
            n = i2 - i1
            for k in range(n):
                script_words[i1 + k]['t0'] = t0 + (t1 - t0) * k / n
                script_words[i1 + k]['t1'] = t0 + (t1 - t0) * (k + 1) / n
        a_txt = ' '.join(w['w'] for w in script_words[i1:i2]); b_txt = ' '.join(w['w'] for w in asr[j1:j2])
        if norm(a_txt) != norm(b_txt):
            missing.append({'script': a_txt, 'heard': b_txt})
    elif tag == 'delete':
        missing.append({'script': ' '.join(w['w'] for w in script_words[i1:i2]), 'heard': ''})
    elif tag == 'insert':
        extra.append(' '.join(w['w'] for w in asr[j1:j2]))

# interpolate any gaps
for i, w in enumerate(script_words):
    if 't0' not in w:
        prev = next((script_words[j]['t1'] for j in range(i - 1, -1, -1) if 't1' in script_words[j]), 0.0)
        nxt = next((script_words[j]['t0'] for j in range(i + 1, len(script_words)) if 't0' in script_words[j]), prev + 0.3)
        w['t0'] = prev; w['t1'] = max(prev + 0.05, nxt)
for w in script_words:
    w['t0'] = round(w['t0'], 3); w['t1'] = round(w['t1'], 3)
    w['start'] = w['t0']; w['end'] = w['t1']

dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav],
                           capture_output=True, text=True).stdout)
json.dump({'audio': wav, 'duration': round(dur, 3), 'paragraphs': len(paras), 'words': script_words,
           'qc': {'script_words': len(script_words), 'asr_words': len(asr), 'mismatches': missing, 'extra_heard': extra}},
          open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'duration={dur:.2f}s script_words={len(script_words)} asr_words={len(asr)} mismatches={len(missing)} extra={len(extra)}')
for m in missing[:40]: print('  MISMATCH', m)
for e in extra[:20]: print('  EXTRA', e)
# paragraph start/end times
for pi in range(len(paras)):
    ws = [w for w in script_words if w['para'] == pi]
    print(f'  para{pi}: {ws[0]["t0"]:.2f}-{ws[-1]["t1"]:.2f}  "{ws[0]["w"]} ... {ws[-1]["w"]}"')
