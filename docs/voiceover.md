# Demo voice-over

A ~2-minute narration for the demo video. It matches the beats in `DEMO.md` and the captions in `subtitles.srt`.

Two ways to use it:
- **Record it yourself** — read the plain script below, following the delivery cues in *(italics)*.
- **Generate a voice** — paste the SSML block into a text-to-speech service that supports SSML (e.g. ElevenLabs, Azure, Google Cloud TTS). The SSML carries the intonation and the correct name pronunciations.

## Name pronunciations

- **Dafina** — dah-FEE-nah, Albanian IPA `daˈfina` (stress on the middle syllable; every *a* as in "father").
- **Zana** — ZAH-nah, Albanian IPA `ˈzana` (stress on the first syllable; both *a*'s as in "father").

## Plain script (with delivery cues)

*(Warm, welcoming — a genuine smile in the voice.)*
Hi, I'm Dafina. With my teammate Zana, I built **Dual-Stack Worm**.

*(Curious, slowing down, a little wonder.)*
A worm's brain has just three hundred and two cells. They talk in two ways — fast **wires**, *(lift)* and slower **wireless** chemical messages. So we asked one question: *(beat)* if you cut a wire, is there a wireless plan B?

*(Brighter, hands-on — "let's actually try this".)*
Let's try it. This is AVAL, a cell that helps the worm reverse. I'll cut one of its wires… *(small pause for the click)* and — *(pleasantly surprised, rising)* still linked! A wireless message can reach the same cell.

*(Confident, building.)*
Now cut all of them at once. *(land it)* Forty of AVAL's forty-two wires still have a backup — far more than chance.

*(Shift — gentler, a touch of sympathy.)*
But not every cell is so lucky. Here's RIAL. Cut its wires, and… *(flat, deliberate)* nothing. Zero of twenty-seven. RIAL sends no wireless message at all. No plan B.

*(Measured, explaining — guiding the eye across the chart.)*
This chart puts every tested cell against what chance alone would give. Most sit right on the line — the overlap is mostly just neighbours. *(lift)* But a few stand out, above or below. Those are the cells worth testing first.

*(Sincere, grounded — the honesty beat.)*
One honest note: a backup only means a route is possible on paper. We did not test behaviour. Everything you saw comes from published maps — and all of our code and sources are open.

*(Warm, a confident sign-off.)*
Dual-Stack Worm. Thanks for watching!

## SSML (for text-to-speech)

Use a natural/neural voice. `<phoneme>` sets the Albanian name pronunciations; `<prosody>` and `<emphasis>` keep it from sounding flat. Trim or stretch the `<break>` values to line up with your screen recording.

```xml
<speak>
  <prosody rate="98%">
    <p>Hi, I'm <phoneme alphabet="ipa" ph="daˈfina">Dafina</phoneme>. With my teammate <phoneme alphabet="ipa" ph="ˈzana">Zana</phoneme>, I built <emphasis level="moderate">Dual-Stack Worm</emphasis>.</p>

    <p><prosody rate="95%">A worm's brain has just three hundred and two cells. They talk in two ways<break time="200ms"/> fast <emphasis level="moderate">wires</emphasis>,<break time="150ms"/> and slower <emphasis level="moderate">wireless</emphasis> chemical messages.</prosody> So we asked one question:<break time="300ms"/> <prosody pitch="+6%">if you cut a wire, is there a wireless plan B?</prosody></p>

    <p><prosody pitch="+4%">Let's try it.</prosody> This is A-V-A-L, a cell that helps the worm reverse. I'll cut one of its wires<break time="500ms"/> and<break time="200ms"/> <prosody pitch="+12%" rate="97%">still linked!</prosody> A wireless message can reach the same cell.</p>

    <p>Now cut all of them at once.<break time="300ms"/> <emphasis level="strong">Forty</emphasis> of A-V-A-L's forty-two wires still have a backup<break time="150ms"/> far more than chance.</p>

    <p><prosody rate="96%" pitch="-4%">But not every cell is so lucky. Here's R-I-A-L. Cut its wires, and<break time="400ms"/> <prosody rate="90%">nothing.</prosody> Zero of twenty-seven.</prosody> R-I-A-L sends no wireless message at all. <emphasis level="moderate">No plan B.</emphasis></p>

    <p>This chart puts every tested cell against what chance alone would give. Most sit right on the line<break time="150ms"/> the overlap is mostly just neighbours. <prosody pitch="+5%">But a few stand out, above or below.</prosody> Those are the cells worth testing first.</p>

    <p><prosody rate="95%">One honest note: a backup only means a route is possible on paper. We did not test behaviour. Everything you saw comes from published maps<break time="150ms"/> and all of our code and sources are open.</prosody></p>

    <p><prosody pitch="+4%">Dual-Stack Worm. Thanks for watching!</prosody></p>
  </prosody>
</speak>
```

If your TTS tool does not read `A-V-A-L` and `R-I-A-L` as letters, write them as `AVAL` / `RIAL` and check how it sounds, or spell them `AY-VAL` / `RYE-AL`.
