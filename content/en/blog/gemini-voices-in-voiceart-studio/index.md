---
title: "How to Direct Expressive AI Voiceovers with Gemini 3.8 Flash TTS"
description: "Make an AI voiceover that sounds acted, not read: use Gemini 3.8 Flash TTS voices in TTSReader VoiceArt Studio, give each line its own style and instructions, and add laughs, sighs and pauses. No code needed."
excerpt: "A step-by-step guide to expressive AI voiceovers with Gemini 3.8 Flash TTS in TTSReader VoiceArt Studio: the model behind the voices, how to direct each line, and what it costs per minute."
date: 2026-12-16T12:30:00+02:00
lastmod: 2026-12-16T12:30:00+02:00
draft: false
weight: 50
images: ["02-delivery.jpg"]
categories: ["How-To", "Features"]
tags: ["gemini 3.8 flash tts", "voiceart studio", "ai voices", "voiceover", "text to speech", "emotion"]
contributors: ["Ronen"]
pinned: false
homepage: false
---

Some voiceovers need acting more than reading: an ad that smiles, a story with a nervous character, a lesson where the
teacher laughs. This guide shows how to make one with **Gemini 3.8 Flash TTS**, Google's text-to-speech (TTS) model, inside
**TTSReader VoiceArt Studio**, a web app that runs in your browser. You don't write any code, and you can start for free.
It starts from zero: you don't need to have used TTSReader before.

## The model behind the Gemini voices

The Studio's Gemini voices are made with **Gemini 3.8 Flash TTS**. At its launch in September 2026, Google
[reported it #1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-text-to-speech/) on
Hume AI's Overall Quality Index and #1 overall on Hume AI's Voice Design Benchmark (Hume AI is a company that builds
and compares voice AI). Google also makes a lighter
Flash-Lite model for high volume; the Studio uses Flash.

What this means in practice: you can tell a Gemini voice how to say a line in plain words, such as "smile while you
talk" or "slower, almost a whisper", and place sounds like a laugh or a sigh exactly where they belong in the text.

Rankings differ between leaderboards and change as new models arrive, which is one reason the Studio is not tied to a
single model.

## The models in the Studio

The Studio has 70 voices from three makers. You can mix them in one project: each voice actor in your cast can use a
voice from a different maker.

| Maker | Model | Voices | How you direct them |
|---|---|---|---|
| Gemini (Google) | Gemini 3.8 Flash TTS | 30 | A style (Neutral, Warm, Cheerful, Calm, Serious, Excited, Sad), written instructions, and sounds such as laugh, sigh and gasp |
| Azure HD (Microsoft) | Azure HD voices | 12 | A style (Neutral, Cheerful, Calm, Serious, Excited, Sad) and a few sounds, such as laugh and sigh |
| xAI | xAI voices | 28 | Sounds, and styles on part of a line, such as whisper or singing |

Only the Gemini voices read written instructions. Gemini and Azure HD voices take one style per line; to change the
style in the middle of a sentence, split it into two lines (the Studio tells you this when you try).

We add more models when creators ask for them, or when a new model makes the Studio better.

## What you need

- A web browser, such as Chrome, Edge, Safari or Firefox. A computer is easiest; a phone's browser works too.
- A Google or Apple account, to sign in.
- Nothing to pay at first: every new account gets 3,000 free characters, enough to try every voice.

## Step 1: Open the Studio and sign in

Go to [ttsreader.com/studio](https://ttsreader.com/studio/) and click **Start free**. Choose **Continue with Google** or
**Continue with Apple**. For a closer look at this step, see [How to Make an AI Voiceover with Multiple Voices and Download the MP3](/blog/how-to-make-an-ai-voiceover-with-multiple-voices-and-download-the-mp3/).

## Step 2: Add a voice actor with a Gemini voice

A voice actor is one voice in your script, with a name you choose, such as "Narrator". On your first visit, the
**Add a voice actor** window opens by itself. Later, use the **+** button at the top of the **Cast** column.

The window has four short steps. Click **Continue** after each one:

1. **Role name:** for example "Narrator".
2. **Language:** the language this voice will speak.
3. **Voice:** a gallery of voices opens. To see only Gemini voices, click **Gemini** under **Made by**. Each card shows
   its maker at the bottom left and has a **Test** button, so you can hear the voice first. Click a card to choose
   that voice.

![The voice gallery, with the Made by filter (Gemini, Azure HD, xAI) and a Test button on each voice.](01-voice-gallery.jpg)

4. **Delivery:** this is where you direct the voice. Pick a **Style**, such as Warm or Excited, and write
   **Instructions** in plain words, for example "Smile while you talk. Slow down on the numbers." Click **Test** to hear
   the sentence in the box with this delivery; you can type your own sentence there.

![The Add a voice actor window at its Delivery step: speed, style, instructions and a Test button.](02-delivery.jpg)

After the last **Continue**, click **Add voice actor**. The voice actor appears in the **Cast** column, where you can
change the style and instructions later (there, the field is called **Instructions to TTS engine**).

## Step 3: Write a line

A small window asks what's next: click **Write the script**. In the **Add a speech block** window, choose who speaks, type what they say, and click
**Add speech block**. Each block is one line, said by one voice actor.

## Step 4: Add a laugh, a sigh or a pause

Click in the line's text where the sound should happen. Then, in the line's toolbar:

- **Tag** adds a sound at your cursor. With a Gemini voice, the list includes laugh, chuckle, sigh, gasp and many more.
- **Pause** adds a short or a long pause.

The sound appears in the text in square brackets, such as `[laugh]`. The voice performs it; it doesn't read the word.

The **Style** button between them styles part of a line, for the voices that can do that (the xAI voices). With a
Gemini voice, give the whole line a style instead, as in the next step.

![A line with its toolbar: Tag, Style and Pause above the text, and Customize below it.](03-block-tools.jpg)

## Step 5: Give one line its own delivery

The voice actor's style and instructions apply to all of their lines. To change just one line, click **Customize** under
it. Then set the line's own **Style**, and write **Instructions to TTS engine**, for example "Slower, almost a whisper"
or "Tense, as if someone might hear you".

To go back to the voice actor's usual delivery, click **Reset block settings to** (the voice actor's name) **'s default**
at the bottom of the line's settings.

## Step 6: Listen, and keep the best take

Click **Generate & play** on the line (once a line is recorded, the button says **Play**). The Studio records it with
that voice; this recording is called a take. If it's not quite right, change the line's instructions (Step 5) and
click **Regenerate**. Each new take is kept next to the old ones: click the take's name above the text, such as
**Take 2 · 0:04**, and click **Choose** next to the take you want.

Each recording uses the line's characters, a regenerated one too. Playing a take again uses none.

![A line with its takes menu open: Take 2 chosen, Take 1 still there to pick.](04-takes.jpg)

## Step 7: Make the MP3

Click **Generate MP3** in the **Render Audio** column. When you see **Your MP3 is ready**, click **Download MP3**. Next to
it you'll find **Subtitles .srt** for your video editor and **Block timings**, the start and end of each line. Each
MP3 is kept for 30 days, so download the ones you want to keep. If you choose a different take later, click
**Generate MP3** again to make a new version.

Downloading comes with any pack. On the free characters you can make and play everything; there, **Download MP3**
opens the checkout first, and the download starts by itself once you've paid.

## Why use Gemini 3.8 Flash TTS inside a studio

You can reach Gemini's speech model directly through Google's API, with code and a Google Cloud billing account. In the
Studio, you use it without either, and you get the work around the voice:

- **A cast:** several voice actors, each with a voice, a language, a style and a speed, in one project.
- **Pronunciations:** on the **Pronunciation** page, tell the Studio once how to say a name or a word, and every voice
  says it that way in every project.
- **Takes:** every recording of a line is kept, so you can compare and choose.
- **Files for your edit:** the MP3, SRT subtitles and block timings.
- **Your AI agent:** the Studio's API and MCP server let an assistant such as Claude build the same projects for you.

## What it costs

- **Free to start:** 3,000 free characters, to make and play everything. Downloading, and the right to publish what
  you make, come with any pack.
- **Then packs, with no subscription:** 100,000 characters for $9, or 500,000 characters for $19. A character is any
  letter, space or punctuation mark a voice speaks, and every voice costs the same.
- **Per minute:** at about 850 characters a minute of speech, the $9 pack is about 115 minutes, or about $0.08 a minute,
  and the $19 pack is about 585 minutes, or about $0.03 a minute.
- **Packs last a whole year,** and can be extended for even more with any new pack.

At $9 for 100,000 characters (about 115 minutes of audio) with no monthly subscription, getting flagship Gemini 3.8 Flash
TTS inside a structured multi-voice studio is probably the best value proposition on the market.

![The pricing on the Studio home page: 3,000 free characters, then 100,000 characters for $9 or 500,000 for $19.](05-pricing.jpg)

## Common questions

**Which Gemini model does the Studio use?**
Gemini 3.8 Flash TTS, for every Gemini voice. Not Flash-Lite.

**Can I clone my own voice?**
No. The Studio has 70 ready-made voices, and you direct them with styles, instructions and sounds.

**Do all voices follow written instructions?**
No. Only the Gemini voices read instructions. Azure HD voices take a style; xAI voices take sounds and styles inside the
text.

**Can I use the audio commercially?**
Yes, once you have any pack: you get full copyright in the audio you make, for commercial use and publishing. Audio
made with the free characters is for personal use.

**Are my scripts used to train AI?**
No. Your scripts and audio are used only to make your audio.

**Which languages can the voices speak?**
89 languages. Many voices speak many languages, so you pick a language for each voice actor, then a voice.

## Related posts

- [Introducing TTSReader VoiceArt Studio: AI Voiceovers, an API and MCP](/blog/introducing-ttsreader-voiceart-studio-ai-voiceovers-an-api-and-mcp/)
- [How to Make an AI Voiceover with Multiple Voices and Download the MP3](/blog/how-to-make-an-ai-voiceover-with-multiple-voices-and-download-the-mp3/)
