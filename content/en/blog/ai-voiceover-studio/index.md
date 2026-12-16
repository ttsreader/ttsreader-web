---
title: "How to Make an AI Voiceover with Multiple Voices and Download the MP3"
description: "Step by step, from zero: cast AI voices, write a script, make the MP3 with subtitles in TTSReader VoiceArt Studio, and let your own AI agent (through MCP) work on the same project."
excerpt: "Make a voiceover for a reel, an ad or a lesson with several AI voices, and download it as an MP3 with subtitles. A guide from zero, including how your AI agent and the Studio work on the same project."
date: 2026-12-14T01:00:00+02:00
lastmod: 2026-12-16T01:00:00+02:00
draft: false
weight: 50
images: ["04-mp3-ready.jpg"]
categories: ["How-To", "Features"]
tags: ["voiceover", "mp3", "multiple voices", "ai voices", "mcp", "subtitles"]
contributors: ["Ronen"]
pinned: false
homepage: false
---

> **Update: 2026-12-16:** The Studio's Gemini voices are made with **Gemini 3.8 Flash TTS**. At its launch in September
> 2026, Google [reported it #1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-text-to-speech/)
> on Hume AI's Overall Quality Index and its Voice Design Benchmark. You can give each line its own style and
> instructions, and place laughs, sighs and pauses in the text. At $9 for 100,000 characters (about 115 minutes of
> audio) with no monthly subscription, getting flagship Gemini 3.8 Flash TTS inside a structured multi-voice studio is
> probably the best value proposition on the market. Packs last a whole year, and can be extended for even more with
> any new pack. More about the voices and how to direct them:
> [How to Direct Expressive AI Voiceovers with Gemini 3.8 Flash TTS](/blog/how-to-direct-expressive-ai-voiceovers-with-gemini-3.8-flash-tts/).

You can make a voiceover for a reel, an ad, a course or a short story, with one AI voice or several, and download it as
an MP3 file with subtitles. This guide uses TTSReader VoiceArt Studio, a web app that runs in your browser and that you
can start for free. It starts from zero: you don't need to have used TTSReader before.

If you use an AI assistant that supports MCP (such as Claude Code or Cursor), the last part shows how it can work on
the same project with you.

![The TTSReader VoiceArt Studio home page, with a radio ad in two voices playing on the right.](01-studio-home.jpg)

## What you need

- A current browser (Chrome, Safari, Edge or Firefox). A computer is easiest; a phone's browser works too.
- A Google or Apple account, to sign in. There is no separate email sign-in.
- The text you want spoken. You can also let the Studio's AI write it for you.

## Part 1: Make your first voiceover

### Step 1: Open the Studio and sign in

Go to [ttsreader.com/studio/](https://ttsreader.com/studio/). Before you sign in, you can press **Listen to demo** to
hear a short radio ad the Studio made with two voices.

Click **Start free**. A small window opens. Click **Continue with Google** or **Continue with Apple**, and pick your
account.

![The Start free window, with the buttons Continue with Google and Continue with Apple.](00-sign-in.jpg)

You are in when the Studio opens: three columns, **1. Cast**, **2. Script** and **3. Render Audio**, with the window of
Step 2 on top of them. New accounts start with 3,000 free characters, shown at the top of the page.

### Step 2: Add your first voice actor

A voice actor is one voice in your script, with a name you choose, such as "Host" or "Narrator". On your first visit,
the **Add a voice actor** window opens by itself. Later, use the **+** button at the top of the **Cast** column.

![The Add a voice actor window, with its four steps: Role name, Language, Voice and Delivery.](02-add-voice-actor.jpg)

The window has four short steps. Click **Continue** after each one:

1. **Role name:** how this voice is called in your script, for example "Host".
2. **Language:** the language this voice will speak.
3. **Voice:** pick a voice. Each one has a play button, so you can hear it first.
4. **Delivery:** optional. A style (for example cheerful or calm) and a short instruction, such as "Smile while you
   talk". You can leave both as they are.

After the last **Continue**, click **Add voice actor**. The voice actor appears in the **Cast** column, and a small window asks what's next:
**Add another voice actor**, **Write the script**, or **Let AI write it**.

### Step 3: Add a second voice (optional)

For a dialogue, click **Add another voice actor** and repeat Step 2, for example for a "Customer". You can add as many
voice actors as your script needs. If you are not sure which voices fit, click **let AI pick it** in the **Cast**
column, and the Studio suggests a cast for you, with a reason for each choice.

### Step 4: Write the script

Click **Write the script**. The **Add a speech block** window opens. Choose who speaks, type what they say, and click
**Add speech block**. Each block is one line, said by one voice actor, and it now appears in the **Script** column.

![The Add a speech block window, with who speaks and what they say.](03-write-a-line.jpg)

To add the next line, click a **+** in the **Script** column (the one at the top, or the one under the last block) and
choose **Speech Block**. A block holds up to 5,000 characters. You can also click **let AI write it** and describe what
you need, and the AI writes the lines for your cast.

Each block counts its characters. Letters, spaces and punctuation all count, and about 850 characters make a minute of
speech, so a 20-second ad is about 280 characters. Under **Generate MP3**, the Studio shows the total and an estimated
duration.

### Step 5: Listen, and fix what you don't like

Click **Generate & play** on a block to hear it. The Studio makes the audio of that line with that voice (nothing uses
your microphone). This recording is called a take, and it is kept: from then on the block's button says **Play**, and
the take shows above the text as **Take 1** with its length.

If a line doesn't sound right, change its words or the voice actor's style, and click **Regenerate**. The new take is
added next to the old one: click **Take 1**, **Take 2** and so on above the text to choose which one is used. Each
recording uses the line's characters, a regenerated one too; playing a take again doesn't.

To make the whole voiceover a little faster or slower, change the voice actor's **Speed** in the **Cast** column. That
records nothing again and uses no characters.

To hear the whole script in order, click the button at the bottom left: **Render & play all** records any line that
has no take yet, then plays them all. Once every line is recorded, it's called **Play all**.

### Step 6: Make the MP3 and download it

Click **Generate MP3** in the **Render Audio** column. It records any line that has no take yet, then joins them into
one MP3, usually in a few seconds to a minute. When it's done, you'll see **Your MP3 is ready**. If you leave the page
meanwhile, the MP3 is still made, and it's there when you come back.

![The Render Audio column with Your MP3 is ready, and the Download MP3 button circled.](04-mp3-ready.jpg)

Click **Download MP3**. Downloading comes with any pack: if you're still on the free characters, the checkout opens
first, and the download starts by itself once you've paid. Next to it you'll also find:

- **Subtitles .srt**, for your video editor.
- **Block timings**, a file with the start and end of each line.

Each MP3 you make is a version, listed under **Past versions rendered**. Each version is kept for 30 days from when you
make it. Download the ones you want to keep. You can also download a single line: click the download icon on its
block.

That's the whole voiceover. The next part is for you if you use an AI assistant.

## Part 2: Let your AI agent work on the same project

This part is optional, and only for people who already use an AI assistant that can connect to outside tools, such as
Claude (the Claude Code app) or Cursor (a code editor with an AI assistant). The standard these assistants use to
connect to tools is called MCP (Model Context Protocol), and TTSReader VoiceArt Studio offers an MCP server: the
connection point your assistant plugs into. Connected to the Studio, your assistant (also called an agent) can make
projects, add voice actors, write and translate scripts, record lines and make the MP3.

**Your agent and the Studio's screen work on the same projects.** Nothing is exported or copied between them:

- **Ask your agent for a first draft, then fine-tune it by hand.** The project the agent made is in your Studio, with its
  cast, its lines and its takes. Open it to change a word, swap a voice or regenerate a single line.
- **Start by hand, then hand the work to your agent.** Your agent reads the project as you left it, with your edits, and
  continues from there, for example: "translate this project into French and Spanish and make the MP3 of each".
- **See the agent's changes while you have the project open.** When anything outside this window changes the project
  you are looking at, your agent included, the Studio shows **Updated on another device** with a **Refresh** button.
  Click it, and the agent's lines appear.

![The Studio showing Updated on another device, with the Refresh button circled.](05-agent-change-refresh.jpg)

### How to connect your agent

1. In the Studio, open the menu (the three lines at the top left) and choose **API & agents**.
2. Under **Your API key**, click **Copy**. Your agent uses this key to act on your account, with your characters. Keep it
   private, like a password. If it ever leaks, make a new key on the same page, and the old one stops working.
3. Under **Connect your agent (MCP)**, choose your tool: **Claude Code**, **Cursor**, or **Any MCP client** for any
   other assistant that supports MCP. The page shows the command or settings for that tool, and where to put them.

![The Connect your agent (MCP) section, with the choices Claude Code, Cursor and Any MCP client.](06-connect-your-agent.jpg)

Then ask your agent in plain words. For example: "In TTSReader Studio, make a new project called Corner Crumb: a
20-second radio ad for a bakery, with a host and a customer, and make the MP3." Then open the project in the Studio to
listen and fine-tune it.

Recordings made by your agent use the same characters as recordings you make in the Studio.

## How much it costs

- **Free to start:** every new account gets 3,000 free characters, enough to try every voice and to make and play an
  MP3. Downloading, and the right to publish it, come with any pack.
- **Then packs, with no subscription:** 100,000 characters for $9, or 500,000 characters for $19.
- **Packs last a whole year,** and can be extended for even more with any new pack. With the $9 pack, a minute of
  speech costs about $0.08; with the $19 pack, about $0.03.
- **Every voice costs the same.** A character is any letter, space or punctuation mark a voice speaks.
- **You pay for recording lines.** **Generate MP3** uses characters only for lines that aren't recorded yet; joining the
  takes into the MP3, playing and downloading use none.

## What else the Studio does

- **Translate a whole project** in one step. The translation is a new project, ready to generate, and every voice actor
  speaks the new language with the same voice.
- **Add your own audio:** an MP3 of up to 50 MB, such as music, a jingle or your own recording, anywhere in the script.
- **Pronunciations:** on the **Pronunciation** page, tell the Studio once how to say a name or a word. It's saved on
  your account, for all your projects.
- **70 voices in 89 languages,** from Gemini (Google), Azure HD (Microsoft) and xAI. Many voices speak many languages,
  which is why there are more languages than voices.

## What else your TTSReader account includes

The same account works in the TTSReader text player at [ttsreader.com/player/](https://ttsreader.com/player/), which
reads any text, PDF or web page out loud. The player's own voiceover tools, described in
[Generating MP3 Voice Overs](/docs/guides/voiceover/) and
[Creating Multi-Voice & Multi-Languages in TTSReader](/blog/creating-multi-voice-multi-languages-in-ttsreader/), still
work. You can also open them from the Studio's home page: **Open the classic Studio**.

## Common questions

**Who owns the audio I make?**
You do, once you have any pack: full copyright in the audio you make, for commercial use and publishing. Audio made
with the free characters is for personal use.

**Are my scripts private?**
Your scripts and audio are private to your account and are used only to make your audio. To make it, the text of each
line is sent to the company behind its voice (Google for Gemini voices, Microsoft for Azure HD, xAI). TTSReader does not
train AI on your scripts. You can delete your Studio data at any time: open the menu (the three lines at the top left)
and choose **Account**.

**Do I need a subscription?**
No. You start with 3,000 free characters, then buy a pack when you need more.

**Which files do I get?**
An MP3 of the whole script, SRT subtitles and a block timings file. You can also download any single line as its own
MP3. Downloads come with any pack.

**How long are my MP3s kept?**
Each version is kept for 30 days. Your projects and their recorded lines stay. Download the versions you want to keep.

**Does it work on a phone?**
Yes, in the phone's browser. A computer is easier for long scripts.

**Do I need an AI agent to use the Studio?**
No. Everything in Part 1 works in the browser on its own. The agent is an extra way to work on the same projects.

**What happens to the voiceover tools in the TTSReader player?**
They still work. The Studio is a separate app for voiceovers with several voices, and the player stays as it is.
