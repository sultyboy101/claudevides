# Reference notes

Study of `reference-1.mp4` and `reference-2.mp4`. Style reference only. We copy none of their words, audio, music, characters, logos or footage.

How these notes were made: frames pulled at 2 per second (106 and 101 frames) and read as contact sheets, speech transcribed with openai-whisper (small model), sound measured with librosa (beat tracker, onset strength, RMS per second). The script is `tools/analyze_refs.py`.

## Basic numbers

| | reference-1 | reference-2 |
|---|---|---|
| Length | 53.1 s | 50.4 s |
| Source size | 576 x 1024, 24 fps | 576 x 1024, 30 fps |
| Tempo (librosa) | about 129 BPM | about 117 BPM |
| Onsets per second | 3.9 | 2.7 |
| Silences over 0.25 s | only in the first 1.6 s (before the music starts) | none |
| Loudness | steady, -8 to -15 dB RMS per second for the whole video | steady, -6 to -15 dB RMS per second |
| Loudest hits | 1.2, 1.7, 2.1, 4.7, 17.2, 18.1, 19.2, 21.3, 25.9, 27.0, 30.2, 32.7, 36.5, 43.7, 46.2 s | 0.2, 0.8, 1.7, 9.3, 10.3, 15.9, 20.2, 21.3, 24.6, 29.3, 31.3, 34.9, 37.4, 40.3, 43.1 s |

Both are a phone filming a laptop that plays a promo. The promo itself is what we study. The "Claude cooked" sticker on the phone footage is not part of the promo.

## reference-1 (a profit dashboard product)

Structure, from frames and transcript:

- 0 to 4 s, hook: a revenue card on a flat vermilion screen, then a two-word slam headline in very heavy black type, followed by a small italic serif tail ("...to you."). The hook is a claim that the viewer's own number is wrong.
- 4 to 9 s: one big number in a circle, label above in small type, an italic serif word under it. The number counts down from the "made" figure to the "kept" figure.
- 9 to 19 s: "where did the rest go?" Each cost arrives as its own beat (about 2 s each): a small character or object takes a bite out of the number, a negative amount pops up beside it in the accent color, and the main number ticks down.
- 19 to 23 s: mood change to a dark night scene with a clock, then "14 TABS open." in heavy type with an italic serif word, tab cards flying in around it.
- 23 to 31 s: product reveal. Cards and charts fly in and collapse into one large number in a pill, which gets a hand-drawn circle and a stamped label.
- 31 to 43 s: benefits, one per 2 s: alert drips, a toggle switch with a stamped italic word, a check mark, a phone with a time.
- 43 to 51 s: two-line slogan (heavy sans line, italic serif line), product name, then a meta "made with AI" outro.

Speech: one narrator, short sentences, one clause per 2 seconds. Every number spoken is also on screen.

## reference-2 (an ad-writing product)

- 0 to 6 s, hook: "Your customers are 3 people." The number appears on its own first, then the word; then "Not 10,482 reviews" counts up inside a tunnel of review cards.
- 6 to 12 s: a question ("And honestly?") then the statement, then a split-flap board spells out a generic ad line, then a wall of identical ad cards that the viewer "scrolls past".
- 12 to 22 s: product reveal: logo forms from three dots, dashboard slides in at an angle, words fly from the reviews into cards.
- 22 to 35 s: three personas, one per ~4 s, each with a flip-clock number counting to a value.
- 35 to 43 s: three ad cards side by side, then a bar chart: one grey bar and three colored bars grow from the baseline, values on top, then a big "3x" lands with a burst.
- 43 to 48 s: rewind effect to earlier scenes, meta outro.

Speech: same style as reference-1, short sentences on the beat.

## Motion and pacing patterns seen in both

- A new visual idea every 1.5 to 2.5 s. Scene cuts land on loud hits in the music.
- Text enters word by word or line by line with a fast overshoot ease (about 0.3 s), never a slow fade.
- Numbers always animate: count up, count down, or flip like a clock, with a tick sound per step.
- The key number is huge (a third of the screen width) and everything else is small.
- Two typefaces play against each other: a very heavy sans for the claim, a light italic serif for the soft word after it.
- Emphasis is drawn on top: a hand-drawn circle, a stamp, a check mark.
- Bars grow from a flat baseline with values printed on them.
- Whip transitions: the outgoing scene slides fast with blur, the next one snaps in.
- The music runs from the first second to the last with no gaps and a steady beat; loud hits mark each new beat of the story.
- The voice sits on top of everything and never pauses for more than half a second.

What we will not use: purple and blue gradients, neon colors, cartoon characters, the "made with AI" outro, the dark night scenes, glowing borders, motion blur heavy enough to look like a glow.

## Techniques we borrow (7)

1. Count-up and count-down numbers with a soft tick sound on each step, landing on the exact figure from the brief (40%, 28.6%, $166.67, 9.55%, $125,000).
2. Heavy Archivo headline followed by a small italic Source Serif tail word, the same two-type contrast as the reference slogans, in our own colors.
3. One idea per beat: a new line, card or number every 1.5 to 2.5 s, with scene changes timed to the music beat at 120 BPM.
4. Pieces that subtract: the true cost appears as a vermilion chunk next to the main number (for example the $25,000 of interest on top of the $100,000 loan).
5. Cards that slide in with a quick overshoot and a soft pop, side by side, so the viewer compares them (the three loan offers, the three books).
6. Drawn emphasis on the key number: a hand-drawn vermilion circle or underline that draws itself on, plus a short stamp label ("TRUE COST", "MARGIN").
7. Square bars that grow from a baseline with values printed on them, green for the good number, vermilion for the bad one, grey for context.

---

## Addendum (2026-12-15, explainroo batch)

These notes come from the earlier run on branch `claude/sharp-goodall-95ss8r`. For this batch I checked them against one frame per second of the first 20 seconds of each reference. They hold: reference 1 keeps one large number in the middle while costs take pieces off it and it ticks down, with a new picture about every second. Reference 2 relies on purple and blue gradients, which the brief bans, so only its pacing applies. Nothing from either video was copied.

Where each borrowed technique is used now:

| Technique | Used in |
|---|---|
| 1. Counting numbers with ticks | `markup-margin-motion-15s` (40% down to 28.6%, $140 up to $166.67), `loan-cost-motion-15s` ($100,000 up to $125,000), and $166.67 in markup-margin |
| 2. Heavy sans with a serif tail | Not used: there's no italic Source Serif file, and a faked italic would look cheap |
| 3. One idea per beat | The motion videos change something about every second; the first batch is slower |
| 4. Pieces that subtract or add | `loan-cost-motion-15s`: the red +$25,000 chunk on the $100,000 bar |
| 5. Cards that slide in side by side | The three loan offers and the three books |
| 6. Drawn emphasis | Hand-drawn circle on 28.6% and 9.55%, underline on $166.67 (helpers `drawCircle`, `drawUnderline`) |
| 7. Square bars with values | Every video |
