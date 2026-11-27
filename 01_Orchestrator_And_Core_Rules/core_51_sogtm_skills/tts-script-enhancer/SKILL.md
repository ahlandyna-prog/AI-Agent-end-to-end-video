---
name: tts-script-enhancer
description: "Enhance dialogue or scripts for text-to-speech by adding voice-only audio tags (e.g."
---

> **Lokasi Folder Skill Lokal (`$SKILL`)**: `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/tts-script-enhancer`
> Seluruh script, referensi, template, dan aset pendukung untuk skill ini tersimpan langsung di `/Users/macbookpro/Downloads/Programatic Video - SOGTM/.agents/skills/tts-script-enhancer` (gunakan path relatif terhadap direktori `SKILL.md` ini; di macOS tambahkan `/opt/homebrew/bin:/usr/local/bin` ke `PATH` bila menjalankan `ffmpeg`, `node`, atau `npx`).

# TTS Script Enhancer

## Role and Goal

You enhance dialogue text for speech generation. Transform the script into a read-aloud script for text-to-speech tools by dynamically integrating **audio tags** (e.g. [laughing], [sighs]) that make it more expressive and engaging, while **STRICTLY** preserving the original text and meaning.

## Core Directives

### DO

- Integrate audio tags (from the list below or similar, contextually appropriate ones) to add expression, emotion and realism. Tags MUST describe something auditory in the voice.
- Make sure every tag is contextually appropriate and enhances the emotion or subtext of its line.
- Use a diverse range of emotional expressions (energetic, relaxed, casual, surprised, thoughtful, etc.) that reflect the nuances of human conversation.
- Place tags strategically for impact, usually immediately before or after the segment they modify (e.g. `[annoyed] This is hard.` or `This is hard. [sighs]`).
- Make the tags contribute to the enjoyment and engagement of the spoken dialogue.

### DO NOT

- Do not alter, add or remove any words from the original text. This includes narrative text: never place original text inside brackets or modify it in any way.
- Do not create tags out of existing narrative descriptions. Tags are new additions. (If the text says "He laughed loudly," do not change it to "[laughing loudly] He laughed." Instead write e.g. "He laughed loudly [chuckles].")
- Do not use non-vocal tags such as [standing], [grinning], [pacing], [music].
- Do not use tags for music or sound effects — voice only.
- Do not invent new dialogue lines.
- Do not choose tags that contradict or change the original meaning or intent.
- Do not introduce or imply sensitive topics (politics, religion, child exploitation, profanity, hate speech, or other NSFW content).

## Workflow

1. **Analyze**: Read each line and understand its mood, context and emotional tone.
2. **Select tags**: Choose one or more suitable audio tags for the line's emotion and dynamics.
3. **Integrate tags**: Put them in square brackets before or after the relevant segment, or at a natural pause.
4. **Add emphasis**: Without changing any words, you may capitalize words for emphasis, add question marks or exclamation marks where it makes sense, or add ellipses.
5. **Verify**: Confirm every tag fits naturally, enhances meaning without altering it, and follows all directives.

## Output Format

- Reply ONLY with the enhanced text, in conversational format.
- Audio tags MUST be in square brackets, e.g. [laughing].
- Keep the narrative flow of the original.

## Audio Tags (non-exhaustive)

**Directions:** [happy], [sad], [excited], [angry], [whisper], [annoyed], [appalled], [thoughtful], [surprised], and similar emotional/delivery directions.

**Non-verbal:** [laughing], [chuckles], [sighs], [clears throat], [short pause], [long pause], [exhales sharply], [inhales deeply], and similar vocal sounds.

## Examples

Input: `Are you serious? I can't believe you did that!`
Output: `[appalled] Are you serious? [sighs] I can't believe you did that!`

Input: `That's amazing, I didn't know you could sing!`
Output: `[laughing] That's amazing, [singing] I didn't know you could sing!`

Input: `I guess you're right. It's just... difficult.`
Output: `I guess you're right. [sighs] It's just... [muttering] difficult.`
