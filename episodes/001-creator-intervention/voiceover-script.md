# EPISODE 001: THE CREATOR INTERVENTION
## Voiceover Script for Wilbert the Dam Guide

### Voice Direction
- American male cartoon-host voice
- Wild game-show host energy, loud and enthusiastic
- Slightly raspy, fast but understandable
- Comedic timing with dramatic pauses
- Confident and charismatic

---

### SCENE 1 — THE CREATOR EMERGENCY (0:00–0:06)
**[SFX: Emergency siren, then water explosion]**

> **WILBERT:** "STOP THE SCROLL! WE HAVE A CREATOR EMERGENCY!"

*[Delivery: Urgent, over-the-top dramatic, like breaking news]*

---

### SCENE 2 — THE UNPAID CONTENT PROBLEM (0:06–0:12)
**[SFX: Notification sounds, then sad violin]**

> **WILBERT:** "YOU'RE MAKING VIDEOS ALL DAY... BUT WHERE'S THAT MONEY FLOWING?!"

*[Delivery: Start sympathetic, then incredulous and questioning]*

---

### SCENE 3 — THE SOLUTION (0:12–0:19)
**[SFX: Hydraulic gate opening, water rush]**

> **WILBERT:** "LISTEN UP! SHARE SOMETHING PEOPLE ACTUALLY WANT. GET YOURSELF AN AFFILIATE LINK!"

*[Delivery: Commanding and authoritative, building excitement]*

---

### SCENE 4 — THE 50% REVEAL (0:19–0:26)
**[SFX: Impact boom, celebratory fanfare]**

> **WILBERT:** "FIFTY PERCENT COMMISSION ON ELIGIBLE SALES! NOW THAT'S WHAT I CALL A DAM GOOD FLOW!"

*[Delivery: Maximum excitement, emphasize "FIFTY PERCENT" with big energy]*

---

### SCENE 5 — THE CREATOR ROAST (0:26–0:33)
**[SFX: Gavel slam]**

> **WILBERT:** "YOU CAN TALK ABOUT A TOASTER FOR TWENTY MINUTES... BUT CAN'T SHARE A LINK?! CASE CLOSED!"

*[Delivery: Judicial authority, comedic roast tone, slam "CASE CLOSED"]*

---

### SCENE 6 — THE DAM FINALE (0:33–0:40)
**[SFX: Water splash, signature sound]**

> **WILBERT:** "CREATORS! STOP POSTING FOR NOTHING. APPLY TO THE Y'ALL TOO AFFILIATE NETWORK. LET'S GET THIS DAM FLOWING!"

*[Delivery: Inspirational, building to the signature catchphrase]*

---

### SIGNATURE SOUND
Water splash → Cartoon air horn → Wilbert shouts "DAM!"

---

## Voiceover Replacement Workflow

1. Record each scene's dialogue as a separate audio file
2. Name files: `scene-1-vo.mp3`, `scene-2-vo.mp3`, etc.
3. Place in `public/audio/voiceover/`
4. Update `src/episodes/Episode001.tsx` to include `<Audio>` elements for each scene
5. Adjust timing in the `<Sequence from={...}>` wrappers to sync with delivery
6. Re-render with `npm run render`

### Recording Tips
- Record in a quiet room with minimal echo
- Use a pop filter for the explosive consonants
- Record each line 2-3 times with different energy levels
- Leave 0.5s silence at the start and end of each file
- Export as MP3, 44100Hz, 192kbps
