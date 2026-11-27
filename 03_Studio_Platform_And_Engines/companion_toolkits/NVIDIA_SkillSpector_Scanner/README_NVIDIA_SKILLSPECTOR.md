# NVIDIA SkillSpector — Security Scanner Setup for Unit Programmer

Ekosistem SOGTM mewajibkan audit keamanan setiap *Agent Skill* eksternal sebelum instalasi menggunakan **NVIDIA SkillSpector** (dipadukan dengan skill `01_Orchestrator_And_Core_Rules/core_51_sogtm_skills/skill-inspector/SKILL.md`).

> **Mengapa YARA Signature Database & Malicious Test Fixtures Tidak Disertakan Mentah di Dalam ZIP?**
> Repositori penuh `NVIDIA/SkillSpector` menyertakan kamus tanda tangan `webshells.yar`, `cryptominers.yar`, `hacktools.yar`, serta ratusan *unit-test payload* simulasi serangan (`tests/`). Apabila berkas tanda tangan mentah tersebut dimasukkan ke dalam arsip `.zip`, pemindai virus *cloud* (seperti **Google Drive / Gmail / Corporate DLP**) akan salah mendeteksinya (*false-positive*) sebagai konten berbahaya.
> Oleh karena itu, instalasi CLI `skillspector` dilakukan langsung dari repositori resmi NVIDIA melalui perintah 1 baris di bawah ini.

## Cara Instalasi Resmi (1 Baris)

```bash
# Menggunakan uv (direkomendasikan):
uv tool install git+https://github.com/NVIDIA/SkillSpector.git

# Atau menggunakan pip di dalam virtualenv:
pip install git+https://github.com/NVIDIA/SkillSpector.git
```

## Cara Memindai Skill Baru (Static Scan Bebas Biaya LLM)

```bash
skillspector scan ./path/ke/skill-baru --no-llm --format json --output ./skillspector-report.json
```

Lihat prosedur *Dual-Line Triage* (`SkillSpector Static Scan` + `Semantic Source Review`) selengkapnya di:
`../../01_Orchestrator_And_Core_Rules/core_51_sogtm_skills/skill-inspector/SKILL.md`
